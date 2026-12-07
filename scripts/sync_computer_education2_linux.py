"""Publish a 컴퓨터과교육2 lecture deck (PPTX) as an image-based lecture on Linux (LibreOffice + PyMuPDF).

Lectures 2 to 11 were exported with PowerPoint on Windows. A deck made later, such as lecture 12, is
published here instead: each slide becomes a 2000 x 1125 WebP with selectable text lines and enlargeable
pictures, for the shared slide player (js/computer-education2.js). A slide that carries one YouTube address
and its thumbnail gets an embedded player, any other web address opens where it is written, and an
animated GIF plays as a short muted MP4 over its first frame. A picture with labels laid over it is
enlarged as drawn on the slide, labels included. Speaker notes and hidden slides are not published.
The source PPTX is never modified.

Requirements: LibreOffice (soffice) with its Python UNO bridge, python-pptx, PyMuPDF, Pillow, ffmpeg and
the Freesentation fonts installed, so that LibreOffice lays out text as PowerPoint does.

    python scripts/sync_computer_education2_linux.py --source <pptx> --number 12 --title <lecture title> --work-dir <tmp dir>

The lecture page, the course list, catalog.json and the course README are edited by hand.
"""
from fractions import Fraction
from pathlib import Path
import argparse, hashlib, json, re, shutil, subprocess, sys, tempfile

sys.path.insert(0, str(Path(__file__).resolve().parent))
import sync_microdegree1 as md
import sync_microdegree1_linux as linux
import sync_ai_algorithm_linux as algo

ROOT = md.ROOT
COURSE = 'computer-education2'
DATA = ROOT / 'data/lectures' / COURSE
IMAGES = ROOT / 'images/lectures' / COURSE
MEDIA = ROOT / 'media/lectures' / COURSE
URL = re.compile(r'https?://[A-Za-z0-9._~:/?#\[\]@!$&()*+,;=%-]+')
SOURCE_LINE = re.compile(r'^(출처|영상):')
# An animation clip repeats its GIF a few times so the loop restarts less often; pixels grow without smoothing.
LOOPS, SCALE = 4, 2
# A text box this close to a picture (a share of the slide size) is taken as its label or caption.
NEAR = .02


def shape_lines(shape):
    if getattr(shape, 'has_table', False) and shape.has_table:
        paragraphs = [p for row in shape.table.rows for cell in row.cells for p in cell.text_frame._txBody.iter(linux.A + 'p')]
    elif shape.has_text_frame:
        paragraphs = list(shape.text_frame._txBody.iter(linux.A + 'p'))
    else:
        return []
    return [line.strip() for p in paragraphs for line in md.clean(linux.para_text(p)).split('\n') if line.strip()]


def slide_text(slide):
    """Text in reading order: words fixed in the layout (such as a closing slide's greeting), the title,
    the body, and the source line last."""
    fixed = [line for shape in slide.slide_layout.shapes if not shape.is_placeholder for line in shape_lines(shape)]
    title = slide.shapes.title
    def rank(shape):
        if title is not None and shape.shape_id == title.shape_id: return 0
        lines = shape_lines(shape)
        return 2 if lines and all(SOURCE_LINE.match(line) for line in lines) else 1
    shapes = sorted(algo.shapes_in(slide.shapes), key=rank)
    return fixed, fixed + [line for shape in shapes for line in shape_lines(shape)]


def animation_clip(picture, folder):
    """The visible part of an animated GIF as a looping H.264 clip on white, named by its content.
    Returns None for a still picture."""
    from PIL import Image, ImageSequence
    import io
    gif = Image.open(io.BytesIO(picture.image.blob))
    if getattr(gif, 'n_frames', 1) < 2: return None
    w, h = gif.size
    box = (round(w * picture.crop_left), round(h * picture.crop_top), round(w * (1 - picture.crop_right)), round(h * (1 - picture.crop_bottom)))
    frames, durations = [], set()
    for frame in ImageSequence.Iterator(gif):
        durations.add(frame.info.get('duration') or 100)
        rgba = frame.convert('RGBA').crop(box)
        flat = Image.new('RGB', rgba.size, 'white')
        flat.paste(rgba, mask=rgba.getchannel('A'))
        # H.264 in yuv420p needs even sides.
        frames.append(flat.resize((rgba.width * SCALE // 2 * 2, rgba.height * SCALE // 2 * 2), Image.NEAREST))
    assert len(durations) == 1, 'an animated GIF with uneven frame times needs another encoder'
    rate = Fraction(1000, durations.pop())
    with tempfile.TemporaryDirectory() as temp:
        for i, image in enumerate(frames * LOOPS):
            image.save(Path(temp) / f'{i:04}.png')
        clip = Path(temp) / 'clip.mp4'
        subprocess.run(['ffmpeg', '-v', 'error', '-y', '-framerate', f'{rate.numerator}/{rate.denominator}', '-i', str(Path(temp) / '%04d.png'),
                        '-c:v', 'libx264', '-preset', 'slow', '-crf', '18', '-pix_fmt', 'yuv420p', '-movflags', '+faststart', '-an', str(clip)], check=True)
        raw = clip.read_bytes()
    folder.mkdir(parents=True, exist_ok=True)
    path = folder / (hashlib.sha256(raw).hexdigest()[:16] + '.mp4')
    if not path.exists(): path.write_bytes(raw)
    return path


def drawn_picture(page, box, folder, native):
    """The slide region of a picture as drawn on the page, with the labels laid over it, as WebP.
    It is drawn at the picture's own resolution, at least twice as sharp as the slide image and at most
    PICTURE_MAX pixels on its longer side. native is the zoom that shows the picture's pixels one to one."""
    import pymupdf
    from PIL import Image
    import io
    rect = pymupdf.Rect(box[0] * page.rect.width, box[1] * page.rect.height,
                        (box[0] + box[2]) * page.rect.width, (box[1] + box[3]) * page.rect.height)
    zoom = min(algo.PICTURE_MAX / max(rect.width, rect.height), max(native, 2 * 2000 / page.rect.width))
    pixmap = page.get_pixmap(matrix=pymupdf.Matrix(zoom, zoom), clip=rect, alpha=False)
    buffer = io.BytesIO()
    Image.frombytes('RGB', (pixmap.width, pixmap.height), pixmap.samples).save(buffer, format='WEBP', quality=90, method=6)
    folder.mkdir(parents=True, exist_ok=True)
    path = folder / (hashlib.sha256(buffer.getvalue()).hexdigest()[:16] + '.webp')
    if not path.exists(): path.write_bytes(buffer.getvalue())
    return path


def gap(a, b):
    """Distance between two boxes, 0 when they touch or overlap."""
    dx = max(0, max(a[0], b[0]) - min(a[0] + a[2], b[0] + b[2]))
    dy = max(0, max(a[1], b[1]) - min(a[1] + a[3], b[1] + b[3]))
    return (dx * dx + dy * dy) ** .5


def slide_pictures(slide, page, size, taken, folder):
    """Pictures large enough to be worth enlarging, apart from those a video or an animation already uses.
    A text box on a picture or right next to it is its label or caption, and goes to the nearest picture only.
    A picture with labels is enlarged as drawn on the slide, labels included."""
    shapes = [(shape, algo.box_of(shape, size)) for shape in algo.picture_shapes(slide)]
    labels = {}
    for shape in algo.shapes_in(slide.shapes):
        if shape.is_placeholder or not shape.has_text_frame or not shape.text_frame.text.strip() or not shapes: continue
        label = algo.box_of(shape, size)
        distances = [gap(label, box) for _, box in shapes]
        if min(distances) <= NEAR: labels.setdefault(distances.index(min(distances)), []).append(label)
    result = []
    for i, (shape, box) in enumerate(shapes):
        x, y = max(0, box[0]), max(0, box[1])
        width, height = min(1, box[0] + box[2]) - x, min(1, box[1] + box[3]) - y
        if min(width, height) < .08 or width * height < .02 or width * height > .9: continue
        if any(algo.overlap((x, y, width, height), other) > .3 for other in taken): continue
        around = labels.get(i)
        if around:
            x0, y0 = max(0, min([x] + [l[0] for l in around])), max(0, min([y] + [l[1] for l in around]))
            x1 = min(1, max([x + width] + [l[0] + l[2] for l in around]))
            y1 = min(1, max([y + height] + [l[1] + l[3] for l in around]))
            pixels = shape.image.size[0] * (1 - shape.crop_left - shape.crop_right)
            path = drawn_picture(page, (x0, y0, x1 - x0, y1 - y0), folder, pixels / (box[2] * page.rect.width))
        else:
            path = algo.picture_file(shape.image.blob, (shape.crop_left, shape.crop_top, shape.crop_right, shape.crop_bottom), folder)
        if path is None: continue
        result.append(dict(src='/' + path.relative_to(ROOT).as_posix(), x=round(x, 4), y=round(y, 4),
                           width=round(width, 4), height=round(height, 4)))
    # Larger pictures first, so a picture lying on another one stays reachable.
    return sorted(result, key=lambda p: -p['width'] * p['height'])


def link_area(href, label, box):
    x, y, w, h = box
    return dict(href=href, label=label, x=round(x - .004, 4), y=round(y - .004, 4), width=round(w + .008, 4), height=round(h + .008, 4))


def sync(source, number, title, work, uno_python):
    from pptx import Presentation
    from PIL import Image
    import pymupdf

    work.mkdir(parents=True, exist_ok=True)
    sha = hashlib.sha256(source.read_bytes()).hexdigest()
    copy = work / f'{COURSE}-{number}.pptx'
    shutil.copy2(source, copy)
    deck = Presentation(str(copy))
    size = (deck.slide_width, deck.slide_height)
    assert abs(size[0] / size[1] - 16 / 9) < .002, 'the source deck is not 16:9'
    # Hidden slides leave the working copy, so the PDF pages and the published slides stay in step.
    hidden = 0
    for entry in list(deck.slides._sldIdLst):
        if deck.part.related_part(entry.rId).slide._element.get('show') == '0':
            deck.part.drop_rel(entry.rId); deck.slides._sldIdLst.remove(entry); hidden += 1
    if hidden: deck.save(str(copy))

    folder = IMAGES / str(number)
    staged = work / 'images'
    if staged.exists(): shutil.rmtree(staged)
    (staged / 'pictures').mkdir(parents=True)
    slides, taken = [], {}
    for page_number, slide in enumerate(deck.slides, 1):
        fixed, texts = slide_text(slide)
        raw = ' '.join(texts)
        assert not algo.MOBILE.search(raw), f'a mobile number is on slide {page_number}. Remove it in a copy of the deck first.'
        links = list(dict.fromkeys(URL.findall(raw)))
        if page_number == 1:
            heading = f'{number}. {title}'
        elif slide.shapes.title is None and fixed:
            heading = fixed[0]
        else:
            heading = algo.slide_title(slide, texts, f'{page_number}쪽')
        record = dict(title=heading, text=texts, videos=[], links=links, sourcePage=page_number, videoFrames=[])
        taken[page_number] = []
        videos = md.YOUTUBE.findall(raw)
        if videos:
            pictures = algo.picture_shapes(slide)
            assert len(set(videos)) == 1 and len(pictures) == 1, f'slide {page_number} needs exactly one video and its thumbnail'
            frame = tuple(round(v, 4) for v in algo.box_of(pictures[0], size))
            label = next((t.split(', ', 1)[1] for t in texts if t.startswith('영상:') and ', ' in t), heading)
            record['embeds'] = [dict(src=f'https://www.youtube-nocookie.com/embed/{videos[0]}', title=label,
                                     x=frame[0], y=frame[1], width=frame[2], height=frame[3])]
            taken[page_number].append(frame)
        for picture in algo.picture_shapes(slide):
            if picture.image.ext != 'gif': continue
            clip = animation_clip(picture, MEDIA)
            if clip is None: continue
            frame = tuple(round(v, 4) for v in algo.box_of(picture, size))
            label = picture._element.find('.//' + algo.P + 'cNvPr').get('descr') or heading
            record.setdefault('animations', []).append(dict(src='/' + clip.relative_to(ROOT).as_posix(), label=label,
                                                            x=frame[0], y=frame[1], width=frame[2], height=frame[3]))
            taken[page_number].append(frame)
        slides.append(record)

    pdf = work / f'{number}.pdf'
    subprocess.run([uno_python, '-c', linux.UNO, str(copy), str(pdf)], check=True, timeout=900)
    document = pymupdf.open(pdf)
    assert len(document) == len(slides), f'the PDF has {len(document)} pages for {len(slides)} slides'

    for record, slide in zip(slides, deck.slides):
        page_number = record['sourcePage']
        page = document[page_number - 1]
        pixmap = page.get_pixmap(matrix=pymupdf.Matrix(2000 / page.rect.width, 1125 / page.rect.height), alpha=False)
        Image.frombytes('RGB', (pixmap.width, pixmap.height), pixmap.samples).resize((2000, 1125)).save(
            staged / f'{page_number:03}.webp', format='WEBP', quality=88, method=6)
        record['image'] = f'/images/lectures/{COURSE}/{number}/{page_number:03}.webp'
        lines = algo.page_lines(page, record['text'])
        if lines: record['lines'] = lines
        # A web address written on the slide opens where it is written.
        for link in record['links']:
            box = next((line[:4] for line in lines if line[4] == link), None)
            if box: record.setdefault('linkAreas', []).append(link_area(link, link, box))
        pictures = slide_pictures(slide, page, size, taken[page_number], folder / 'pictures')
        if pictures: record['pictures'] = pictures

    # Pictures were written under the published folder name; move the whole set into place in one step.
    kept = {Path(p['src']).name for record in slides for p in record.get('pictures', [])}
    for name in kept: shutil.move(folder / 'pictures' / name, staged / 'pictures' / name)
    if folder.exists(): shutil.rmtree(folder)
    shutil.copytree(staged, folder)
    if not kept: (folder / 'pictures').rmdir()

    assert hashlib.sha256(source.read_bytes()).hexdigest() == sha
    order = ('title', 'text', 'image', 'videos', 'links', 'sourcePage', 'videoFrames', 'embeds', 'linkAreas', 'animations', 'lines', 'pictures')
    data = dict(number=number, title=title, slides=[{k: record[k] for k in order if k in record} for record in slides])
    md.save(DATA / f'{number}.json', json.dumps(data, ensure_ascii=False, separators=(',', ':')))
    print(json.dumps(dict(lecture=number, source=source.name, slides=len(slides), hiddenSlides=hidden,
                          lines=sum(len(s.get('lines', [])) for s in slides), pictures=sum(len(s.get('pictures', [])) for s in slides),
                          embeds=sum(len(s.get('embeds', [])) for s in slides), animations=sum(len(s.get('animations', [])) for s in slides),
                          linkAreas=sum(len(s.get('linkAreas', [])) for s in slides)), ensure_ascii=False))


def main():
    parser = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    parser.add_argument('--source', type=Path, required=True)
    parser.add_argument('--number', type=int, required=True, help='lecture number, such as 12')
    parser.add_argument('--title', required=True, help='lecture title without its number')
    parser.add_argument('--work-dir', type=Path, required=True)
    parser.add_argument('--uno-python', default='/usr/bin/python3', help='a Python that can import uno')
    args = parser.parse_args()
    sync(args.source.resolve(), args.number, args.title, args.work_dir.resolve(), args.uno_python)


if __name__ == '__main__':
    main()
