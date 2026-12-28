"""Insert the slides of an add-on PPTX into an AI교육의 이해 chapter that is already converted.

For slides that are ready before they are merged into the chapter's source PPTX. The add-on PPTX uses
the same template and page size, and its slides become pages the same way as in
sync_ai_education_linux.py. Running it again replaces the pages it inserted before.

sync_ai_education_linux.py rebuilds a chapter from its source PPTX alone and drops these pages, so
merge the add-on slides into the source PPTX before the next sync.

Usage: python3 scripts/insert_ai_education_slides.py --chapter 1 --source <add-on pptx> --work-dir <tmp dir>
Needs LibreOffice with its Python bridge (python3-uno) and the Freesentation fonts.
"""
from pathlib import Path
from zipfile import ZipFile
import argparse, hashlib, io, json, subprocess, time
from lxml import etree as ET
from PIL import Image
import pymupdf as fitz
import uno
from com.sun.star.beans import PropertyValue
from com.sun.star.connection import NoConnectException
from sync_ai_education_linux import A, NS, ROOT, chart_boxes, ordered_parts, page_runs, restore_spacing, transparent_copy

# chapter: [(number of the original slide to insert after, count of add-on slides)] in add-on order.
# An activity that follows the original slide stays right behind it.
POSITIONS = {'1': [(14, 7), (26, 1), (28, 5), (30, 1)]}


def remove_script_gap(shape):
    """Impress adds a gap between Hangul and Latin text that PowerPoint does not have.
    It moves centred text and wraps lines early, so switch it off in every paragraph."""
    if 'Group' in shape.ShapeType:
        for i in range(shape.Count):
            remove_script_gap(shape.getByIndex(i))
    elif 'Table' in shape.ShapeType:
        for row in range(shape.Model.Rows.Count):
            for column in range(shape.Model.Columns.Count):
                shape.Model.getCellByPosition(column, row).ParaIsCharacterDistance = False
    elif hasattr(shape, 'createEnumeration'):
        paragraphs = shape.createEnumeration()
        while paragraphs.hasMoreElements():
            paragraphs.nextElement().ParaIsCharacterDistance = False


def export_pdfs(sources, work):
    pipe = f'pipe,name=insert-slides-{time.time_ns()};urp;'
    office = subprocess.Popen(['soffice', '--headless', '--norestore', f'--accept={pipe}',
                               f'-env:UserInstallation={(work / "office-profile").as_uri()}'])
    try:
        context = uno.getComponentContext()
        resolver = context.ServiceManager.createInstanceWithContext('com.sun.star.bridge.UnoUrlResolver', context)
        for attempt in range(120):
            try:
                context = resolver.resolve(f'uno:{pipe}StarOffice.ComponentContext')
                break
            except NoConnectException:
                if attempt == 119:
                    raise
                time.sleep(0.5)
        desktop = context.ServiceManager.createInstanceWithContext('com.sun.star.frame.Desktop', context)
        pdfs = []
        for source in sources:
            document = desktop.loadComponentFromURL(source.as_uri(), '_blank', 0, (PropertyValue(Name='Hidden', Value=True),))
            for i in range(document.DrawPages.Count):
                page = document.DrawPages.getByIndex(i)
                for j in range(page.Count):
                    remove_script_gap(page.getByIndex(j))
            pdfs.append(source.with_suffix('.pdf'))
            document.storeToURL(pdfs[-1].as_uri(), (PropertyValue(Name='FilterName', Value='impress_pdf_Export'),))
            document.close(True)
        desktop.terminate()
        office.wait(30)
        return [fitz.open(pdf) for pdf in pdfs]
    finally:
        if office.poll() is None:
            office.kill()


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('--chapter', required=True, choices=sorted(POSITIONS))
    ap.add_argument('--source', required=True, type=Path)
    ap.add_argument('--work-dir', required=True, type=Path)
    args = ap.parse_args()
    source, work = args.source.resolve(), args.work_dir.resolve()
    work.mkdir(parents=True, exist_ok=True)
    sha = hashlib.sha256(source.read_bytes()).hexdigest()
    data_file = ROOT / f'data/lectures/ai-education/{args.chapter}.json'
    data = json.loads(data_file.read_text(encoding='utf-8'))
    slides = [s for s in data['slides'] if 'addonSha256' not in s]
    folder = ROOT / f'images/lectures/ai-education/{args.chapter}'
    for old in folder.glob('add-*-background.webp'):
        old.unlink()

    full, background = work / 'addon-full.pptx', work / 'addon-background.pptx'
    full.write_bytes(source.read_bytes())
    with ZipFile(source) as z:
        parts = ordered_parts(z)
        slide_xml = [ET.fromstring(z.read(part)) for part in parts]
    assert len(parts) == sum(count for _, count in POSITIONS[args.chapter]), 'POSITIONS does not cover the add-on slides'
    transparent_copy(full, background, set(parts))
    full_pdf, background_pdf = export_pdfs([full, background], work)
    assert len(full_pdf) == len(background_pdf) == len(parts)
    size = full_pdf[0].rect
    assert abs(size.width - data['width']) < 0.01 and abs(size.height - data['height']) < 0.01, 'Page size differs from the chapter'

    pages = []
    for number, (part, xml) in enumerate(zip(parts, slide_xml), 1):
        tree = xml.find('p:cSld/p:spTree', NS)
        assert tree.find('p:pic', NS) is None, f'{part}: pictures are not supported here'
        title = next(''.join(t.text or '' for t in sp.iter(A + 't')).strip() for sp in tree.findall('p:sp', NS)
                     if sp.find('p:nvSpPr/p:nvPr/p:ph[@type="title"]', NS) is not None)
        texts = [t.text for t in xml.iter(A + 't') if t.text and t.text.strip()]
        pixels = background_pdf[number - 1].get_pixmap(matrix=fitz.Matrix(2000 / size.width, 2000 / size.width), alpha=False)
        image = folder / f'add-{number:02}-background.webp'
        Image.open(io.BytesIO(pixels.tobytes('png'))).save(image, format='WEBP', lossless=True)
        charts = chart_boxes(xml)
        runs = [r for r in page_runs(full_pdf[number - 1])
                if not any(x0 <= r['x'] + r['w'] / 2 <= x1 and y0 <= r['y'] + r['h'] / 2 <= y1 for x0, y0, x1, y1 in charts)]
        pages.append(dict(title=title, sourceSlide=number, sourcePart=part, addonSha256=sha, text=texts,
                          runs=restore_spacing(runs, texts), pictures=[], links=[],
                          background='/' + image.relative_to(ROOT).as_posix()))

    first = 0
    for after, count in POSITIONS[args.chapter]:
        index = max(i for i, s in enumerate(slides)
                    if 'addonSha256' not in s and after in (s.get('sourceSlide'), s.get('sourceAfter'))) + 1
        slides[index:index] = pages[first:first + count]
        first += count
    data['slides'] = slides
    data_file.write_text(json.dumps(data, ensure_ascii=False, separators=(',', ':')) + '\n', encoding='utf-8')
    print(json.dumps(dict(count=len(slides), inserted=[i for i, s in enumerate(slides, 1) if 'addonSha256' in s], addonSha256=sha)))


if __name__ == '__main__':
    main()
