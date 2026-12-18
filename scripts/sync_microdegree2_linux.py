"""Publish the 마이크로디그리 과정2 decks (PPTX) as image-based web decks on Linux (LibreOffice + PyMuPDF).

과정2 생성형 인공지능 활용 교과융합 수업 프로젝트 uses the slide player, the activity engine
(js/microdegree1-labs.js) and the page frame of 과정1. Every slide is drawn with LibreOffice into a
2000 x 1125 WebP, with selectable text lines, enlargeable pictures and, on a slide that carries one
YouTube address and its thumbnail, an embedded player.

Before drawing, the working copy loses what ties the pages to one run of the course: instructor names
(also inside parentheses, such as "(합반, 마대성)"), affiliations, session dates, 오전 and 오후, and video
running times. Slides that only introduce instructors are left out. Speaker notes are not published.
The source PPTX files are never modified.

Requirements: LibreOffice (soffice) with its Python UNO bridge, python-pptx, PyMuPDF, Pillow, and the
Freesentation fonts installed, as for sync_ai_algorithm_linux.py.

    python scripts/sync_microdegree2_linux.py --source-dir <PPTX folder> --work-dir <tmp dir> [--only 2-1]
    python scripts/sync_microdegree2_linux.py --pages-only

The source folder holds one deck per week, named as the course keeps them: "1주차(12.05)_오후_..."
Activities listed in labs/<session>.json and SVG diagrams are merged after their anchor slides.
The course and session pages are rewritten from the catalog.
"""
from pathlib import Path
from html import escape
import argparse, hashlib, json, re, shutil, subprocess, sys
from lxml import etree

sys.path.insert(0, str(Path(__file__).resolve().parent))
import sync_microdegree1 as md
import sync_microdegree1_linux as linux
import sync_ai_algorithm_linux as algo

ROOT = md.ROOT
COURSE = 'microdegree2'
COURSE_NAME = '마이크로디그리 과정2'
COURSE_SUBTITLE = '생성형 인공지능 활용 교과융합 수업 프로젝트'
COURSE_TITLE = f'{COURSE_NAME} {COURSE_SUBTITLE}'
DATA = ROOT / 'data/lectures' / COURSE
IMAGES = ROOT / 'images/lectures' / COURSE
PAGES = ROOT / 'lectures' / COURSE
# Data, images and activity scripts of a session share this version, so no browser pairs old data with new images.
VERSION = '20261212b'
SESSION_VERSIONS = {'3-1': '20261218a'}

# Source PPTX page -> diagram. Keep SVGs outside the session folders replaced by sync().
DIAGRAMS = {'3-1': {17: 'wireframe', 19: 'quiz-data-flow', 22: 'html-css-javascript'}}

# id, week, half, title, card summary, source slides left out because they only introduce instructors.
# The third week runs in two classes, A in the morning and B in the afternoon, with the same deck.
SESSIONS = [
    ('1-2', 1, '오후', '개강식 및 오리엔테이션', '과정 2 안내, 시간표와 이수 기준, AI 동향 새 소식, 국제 AI 역량 기준과 연구 동향', [5]),
    ('2-1', 2, '오전', 'AI융합교육의 이해', 'AI의 제안과 교사의 판단, AI융합교육의 개념과 수업 유형, 바이브 코딩', []),
    ('3-1', 3, '분반', '생성형 AI 도구 실습', '단원 확인 퀴즈를 기획부터 배포까지 열 단계로 만들기, 도구별 빠른 실습, 수업에 쓰기 전 검토', []),
]
NAMES = ['전인성', '마대성', '조재성', '최은선', '호창수', '김다원', '이규혁', '박지영', '최지선', '김한솔', '송자영',
         '박수진', '박혁', '김희수', '심수정', '허진웅']
NAME = '(?:' + '|'.join(NAMES) + ')'
# A paragraph line that is only a name, or only an affiliation ending in a department, is removed.
ONLY_PERSON = re.compile(rf'\(?\s*{NAME}\s*\)?(\s*(교수|강사|박사))?|\S*대학교\s+\S+(학과|교육과|전공)')
# Names inside a timetable cell: "(합반, 마대성)" keeps "(합반)", "실습(전인성)" keeps "실습".
INLINE = [(re.compile(rf'\((합반),\s*{NAME}\)'), r'(\1)'), (re.compile(rf'\s*\({NAME}\)'), '')]
LEFTOVER = re.compile(rf'{NAME}|컴퓨터교육과')
# The cover of the split week names both classes after the date.
SCHEDULE = [(re.compile(r'(\d주차)\s*\d{1,2}월\s*\d{1,2}일\([월화수목금토일]\)\s*A반 오전, B반 오후'), lambda m: m[1])] + md.SCHEDULE
# Whole lines of the timetable slides that only give a date: {session: {slide: pattern}}.
SCHEDULE_LINES = {'1-2': {12: re.compile(r'\d{1,2}/\d{1,2}'), 13: re.compile(r'\d{1,2}/\d{1,2}|\d{1,2}월 \d{1,2}일 휴강.*')}}
SCHEDULE_LEFT = re.compile(md.SCHEDULE_LEFT.pattern + r'|[AB]반 오[전후]|\d{1,2}월 \d{1,2}일 휴강')
# Text edits in the working copy: (slide, find, replace). Class times and "the afternoon" belong to one run of the course.
FIXES = {'2-1': [(31, '결과는 오후 교과융합', '결과는 교과융합'), (48, ', A반 오전, B반 오후', '')]}
A = linux.A
R = '{http://schemas.openxmlformats.org/officeDocument/2006/relationships}'


def rewrite(p, new):
    """Give a paragraph new text in the format of its first run, with \\v as line breaks."""
    runs = p.findall(A + 'r')
    if not new.strip():
        parent = p.getparent()
        if len(parent.findall(A + 'p')) > 1: parent.remove(p)
        else:
            for run in runs: p.remove(run)
            for br in p.findall(A + 'br'): p.remove(br)
        return
    first = runs[0]
    for extra in runs[1:] + p.findall(A + 'br'): p.remove(extra)
    parts = new.split('\v')
    first.find(A + 't').text = parts[0]
    at = first
    for part in parts[1:]:
        br = etree.Element(A + 'br'); at.addnext(br)
        run = etree.fromstring(etree.tostring(first)); run.find(A + 't').text = part
        br.addnext(run); at = run


def redact(slide, extra=None):
    """Remove instructor names, affiliations, session dates and running times. Returns the number of edits."""
    edits = 0
    drop = lambda line: bool(ONLY_PERSON.fullmatch(line.strip()) or md.RUNNING_TIME.fullmatch(line.strip())
                             or extra and extra.fullmatch(line.strip()))
    for p in list(algo.paragraphs(slide)):
        text = linux.para_text(p)
        new = '\v'.join(line for line in text.split('\v') if not drop(line))
        for pattern, replacement in INLINE + SCHEDULE:
            new = pattern.sub(replacement, new)
        if new != text:
            rewrite(p, new); edits += 1
    return edits


def fix(slide, find, replace):
    """Replace text inside one run when it fits there, so emphasis elsewhere in the paragraph stays."""
    for p in algo.paragraphs(slide):
        text = linux.para_text(p)
        if find not in text: continue
        for t in p.iter(A + 't'):
            if t.text and find in t.text:
                t.text = t.text.replace(find, replace); return True
        rewrite(p, text.replace(find, replace)); return True
    return False


def linked(slide):
    """Web addresses linked from slide text, such as a source line, join the related links of the page."""
    rels = slide.part.rels
    found = []
    for link in slide._element.iter(A + 'hlinkClick'):
        rel = rels.get(link.get(R + 'id'))
        if rel is not None and rel.is_external and re.match(r'https?://', rel.target_ref): found.append(rel.target_ref)
    return found


def video_info(video):
    """Embedding answers recorded for 과정1 are reused. An unknown video opens on YouTube from its thumbnail."""
    known = json.loads((md.DATA / 'videos.json').read_text(encoding='utf-8'))
    return known.get(video, dict(title='', embeddable=False))


def sync(source, key, work, uno_python):
    from pptx import Presentation
    from PIL import Image
    import pymupdf

    _, week, half, title, _, drop = next(s for s in SESSIONS if s[0] == key)
    work.mkdir(parents=True, exist_ok=True)
    sha = hashlib.sha256(source.read_bytes()).hexdigest()
    copy = work / f'{COURSE}-{key}.pptx'
    shutil.copy2(source, copy)
    deck = Presentation(str(copy))
    size = (deck.slide_width, deck.slide_height)
    assert abs(size[0] / size[1] - 16 / 9) < .002, f'{key}: source is not 16:9'
    for number, find, replace in FIXES.get(key, []):
        assert fix(deck.slides[number - 1], find, replace), f'{key}: slide {number} no longer contains {find!r}'
    entries = list(deck.slides._sldIdLst)
    numbers = [n for n in range(1, len(entries) + 1) if n not in drop]
    hidden = [n for n, entry in enumerate(entries, 1) if deck.part.related_part(entry.rId).slide._element.get('show') == '0']
    assert not hidden, f'{key}: hidden slides {hidden} would shift the pages'
    # Left-out slides leave the working copy, so the PDF pages and the published slides stay in step.
    for n in drop:
        entry = entries[n - 1]
        deck.part.drop_rel(entry.rId); deck.slides._sldIdLst.remove(entry)

    folder = IMAGES / key
    staged = work / 'images'
    if staged.exists(): shutil.rmtree(staged)
    (staged / 'pictures').mkdir(parents=True)
    slides, taken, edits = [], {}, 0
    for position, (number, slide) in enumerate(zip(numbers, deck.slides), 1):
        edits += redact(slide, SCHEDULE_LINES.get(key, {}).get(number))
        texts = algo.slide_text(slide)
        raw = ' '.join(texts)
        assert not LEFTOVER.search(raw), f'{key}: instructor text remains on slide {number}: {LEFTOVER.findall(raw)}'
        assert not SCHEDULE_LEFT.search(raw), f'{key}: a session date or running time remains on slide {number}: {SCHEDULE_LEFT.findall(raw)}'
        links = list(dict.fromkeys(re.findall(r'https?://[A-Za-z0-9._~:/?#\[\]@!$&()*+,;=%-]+', raw) + linked(slide)))
        record = dict(title=title if number == 1 else algo.slide_title(slide, texts, f'{number}쪽'), text=texts, links=links, sourcePage=number)
        videos = md.YOUTUBE.findall(raw)
        taken[number] = []
        if videos:
            pictures = algo.picture_shapes(slide)
            assert len(set(videos)) == 1 and len(pictures) == 1, f'{key}: slide {number} needs exactly one video and its thumbnail'
            frame = tuple(round(v, 4) for v in algo.box_of(pictures[0], size))
            info = video_info(videos[0])
            if info.get('embeddable'):
                record['embeds'] = [dict(src=f'https://www.youtube-nocookie.com/embed/{videos[0]}', title=info.get('title') or record['title'],
                                         x=frame[0], y=frame[1], width=frame[2], height=frame[3])]
                record['video'] = next(link for link in links if md.YOUTUBE.search(link))
            else:
                record['linkAreas'] = [dict(href=f'https://youtu.be/{videos[0]}', label='유튜브에서 영상 보기',
                                            x=frame[0], y=frame[1], width=frame[2], height=frame[3])]
            taken[number].append(frame)
        record['position'] = position
        slides.append(record)
    deck.save(str(copy))

    pdf = work / f'{key}.pdf'
    subprocess.run([uno_python, '-c', linux.UNO, str(copy), str(pdf)], check=True, timeout=900)
    document = pymupdf.open(pdf)
    assert len(document) == len(slides), f'{key}: the PDF has {len(document)} pages for {len(slides)} slides'

    for record, slide in zip(slides, deck.slides):
        number, position = record['sourcePage'], record.pop('position')
        page = document[position - 1]
        pixmap = page.get_pixmap(matrix=pymupdf.Matrix(2000 / page.rect.width, 1125 / page.rect.height), alpha=False)
        Image.frombytes('RGB', (pixmap.width, pixmap.height), pixmap.samples).resize((2000, 1125)).save(
            staged / f'{position:03}.webp', format='WEBP', quality=88, method=6)
        record['image'] = f'/images/lectures/{COURSE}/{key}/{position:03}.webp'
        lines = algo.page_lines(page, record['text'])
        if lines: record['lines'] = lines
        href = record.pop('video', None)
        area = next((line[:4] for line in lines if line[4] == href), None) if href else None
        if area:
            x, y, w, h = area
            record['linkAreas'] = [dict(href=href, label=href, x=round(x - .004, 4), y=round(y - .004, 4), width=round(w + .008, 4), height=round(h + .008, 4))]
        # A web address on any other slide opens where it is written.
        for link in record['links']:
            if href == link or md.YOUTUBE.search(link): continue
            box = next((line[:4] for line in lines if link in line[4]), None)
            if box:
                x, y, w, h = box
                record.setdefault('linkAreas', []).append(dict(href=link, label=link, x=round(x - .004, 4), y=round(y - .004, 4),
                                                               width=round(w + .008, 4), height=round(h + .008, 4)))
        pictures = algo.slide_pictures(slide, size, taken[number], folder / 'pictures')
        if pictures: record['pictures'] = pictures

    # Pictures were written under the published folder name; move the whole set into place in one step.
    kept = {Path(p['src']).name for record in slides for p in record.get('pictures', [])}
    for name in kept: shutil.move(folder / 'pictures' / name, staged / 'pictures' / name)
    if folder.exists(): shutil.rmtree(folder)
    shutil.copytree(staged, folder)
    if not kept: (folder / 'pictures').rmdir()

    assert hashlib.sha256(source.read_bytes()).hexdigest() == sha
    order = ('title', 'text', 'links', 'sourcePage', 'embeds', 'linkAreas', 'image', 'lines', 'pictures')
    data = dict(id=key, week=week, half=half, title=title, course=COURSE_TITLE, sourceSha256=sha,
                slides=[{k: record[k] for k in order if k in record} for record in slides])
    DATA.mkdir(parents=True, exist_ok=True)
    md.save(DATA / f'{key}.json', json.dumps(data, ensure_ascii=False, separators=(',', ':')) + '\n')
    print(json.dumps(dict(session=key, source=source.name, slides=len(slides), left_out=drop, redactions=edits,
                          lines=sum(len(s.get('lines', [])) for s in slides), pictures=sum(len(s.get('pictures', [])) for s in slides),
                          embeds=sum(len(s.get('embeds', [])) for s in slides)), ensure_ascii=False))


def diagram_slide(key, after, name):
    """Use the SVG's title and introduction as selectable text, its description for reading mode."""
    path = IMAGES / 'diagrams' / key / f'{name}.svg'
    svg = etree.parse(str(path)).getroot()
    src = '/' + path.relative_to(ROOT).as_posix()
    lines = []
    # Only the two top-level text elements are outside the enlargeable diagram.
    for line in svg.findall('{*}text'):
        x, y, width, size = (int(line.get(attr)) for attr in ('x', 'y', 'textLength', 'font-size'))
        lines.append([x / 2000, round((y - size) / 1125, 4), width / 2000, round(1.2 * size / 1125, 4), line.text])
    title, intro = (line[4] for line in lines)
    description = [s.strip() for s in svg.findtext('{*}desc').splitlines() if s.strip()]
    return dict(title=title, text=[title, intro, *description], links=[], diagramId=name, sourceAfter=after,
                image=src, lines=lines, pictures=[dict(src=src, x=.04, y=.23, width=.92, height=.72)])


def merge_supplements(only=None):
    """Rebuild the activities and diagrams from their original PPTX page numbers."""
    for key, *_ in SESSIONS:
        path, lab_path = DATA / f'{key}.json', DATA / 'labs' / f'{key}.json'
        if not path.exists() or only and key not in only: continue
        labs = json.loads(lab_path.read_text(encoding='utf-8')) if lab_path.exists() else []
        data = json.loads(path.read_text(encoding='utf-8'))
        slides = [s for s in data['slides'] if s.get('kind') != 'lab' and 'diagramId' not in s]
        anchors = {s['sourcePage'] for s in slides}
        diagrams = DIAGRAMS.get(key, {})
        assert diagrams.keys() <= anchors, f'{key}: missing diagram anchor'
        for lab in labs:
            assert lab['after'] in anchors, f"{key}: activity anchor {lab['after']} is not a published slide"
        assert len({lab['labId'] for lab in labs}) == len(labs), f'{key}: activity ids must be unique'
        data['slides'] = []
        for slide in slides:
            page = slide['sourcePage']
            data['slides'].append(slide)
            if page in diagrams:
                data['slides'].append(diagram_slide(key, page, diagrams[page]))
            data['slides'].extend(
                dict(title=lab['title'], text=lab.get('text', []), links=[], kind='lab', labId=lab['labId'], sourceAfter=page)
                for lab in labs if lab['after'] == page)
        md.save(path, json.dumps(data, ensure_ascii=False, separators=(',', ':')) + '\n')


def session_label(week, half):
    return f'{week}주차 {half}'


def write_pages(only=None):
    PAGES.mkdir(parents=True, exist_ok=True)
    catalog = []
    for key, week, half, title, summary, _ in SESSIONS:
        path = DATA / f'{key}.json'
        if path.exists():
            catalog.append(dict(id=key, week=week, half=half, title=title, summary=summary,
                                count=len(json.loads(path.read_text(encoding='utf-8'))['slides'])))
    md.save(DATA / 'catalog.json', json.dumps(catalog, ensure_ascii=False, indent=2) + '\n')
    cards = ''.join(f'<a class="ce-card" href="/lectures/{COURSE}/{c["id"]}/"><div class="ce-number md-number">{c["week"]}<small>{c["half"]}</small></div>'
                    f'<div><h2>{escape(c["title"])}</h2><p>{escape(c["summary"])}</p></div></a>' for c in catalog)
    head = md.HEAD.format(print_js='', print_css='', catalog_js='<script src="/js/lecture-catalog.js?v=20261024ui" defer></script>', version=md.VERSION,
                          path=f'/lectures/{COURSE}/', description='AI융합교육의 개념과 수업 유형부터 생성형 AI로 수업 도구를 만드는 실습까지 과정 2의 HTML 강의자료',
                          title=f'{COURSE_TITLE} | 강의자료 | 전인성')
    md.save(PAGES / 'index.html',
            head + f'<main class="ce-course" id="main-content" tabindex="-1"><p class="ce-eyebrow"><a href="/lectures/">강의자료</a> › {COURSE_NAME}</p>'
            f'<h1><span class="title-line">{COURSE_NAME}</span> <span class="title-line">{COURSE_SUBTITLE}</span></h1>'
            f'<p class="ce-intro">AI융합교육의 개념에서 생성형 AI로 수업 도구를 만드는 실습까지. 슬라이드로 개념을 살펴보고 브라우저에서 직접 체험합니다.</p>'
            f'<div class="ce-grid">{cards}</div><section class="activity-links"><h2>관련 실습 바로가기</h2><a href="/webcam-classifier/">웹캠 사물 분류기</a>'
            f'<a href="/ai-understanding-lab/">AI 이해 실습</a><a href="/lectures/microdegree1/">마이크로디그리 과정1</a></section></main></body></html>\n')
    symbols = ''.join(f'<symbol id="ce-icon-{name}" viewBox="0 0 24 24">{body}</symbol>' for name, body in md.ICONS.items())
    button = md.button
    for i, c in enumerate(catalog):
        if only and c['id'] not in only: continue
        label = f'{session_label(c["week"], c["half"])} {c["title"]}'
        near = lambda j: f'{session_label(catalog[j]["week"], catalog[j]["half"])} {catalog[j]["title"]}'
        previous = f'<a href="/lectures/{COURSE}/{catalog[i-1]["id"]}/">← {escape(near(i-1))}</a>' if i else '<span></span>'
        following = f'<a href="/lectures/{COURSE}/{catalog[i+1]["id"]}/">{escape(near(i+1))} →</a>' if i + 1 < len(catalog) else '<span></span>'
        toolbar = (button('ce-prev', 'chevron-left', '이전 슬라이드', cls='ce-prev') + button('ce-next', 'chevron-right', '다음 슬라이드', cls='ce-next')
                   + button('ce-open-toc', 'list-filter', '목차 검색') + button('ce-open-page', 'hash', '페이지 이동')
                   + button('ce-open-links', 'link', '관련 링크', 'hidden') + button('ce-zoom', 'zoom-in', '확대', 'aria-pressed="false"')
                   + button('ce-fullscreen', 'maximize', '전체 화면', 'aria-keyshortcuts="f"') + button('ce-print', 'printer', '인쇄'))
        close = lambda ident: button(ident, 'x', '닫기', 'data-close')
        version = SESSION_VERSIONS.get(c['id'], VERSION)
        lab_script = f'<script src="/js/{COURSE}-labs-{c["id"]}.js?v={version}"></script>' if (ROOT / f'js/{COURSE}-labs-{c["id"]}.js').exists() else ''
        head = md.HEAD.format(print_js=md.GATE + f'<script src="/js/lecture-print.js?v={md.UI_VERSION}"></script>',
                              print_css='<link rel="stylesheet" href="/css/lecture-print.css?v=20260915print1">', catalog_js='',
                              version=md.VERSION, path=f'/lectures/{COURSE}/{c["id"]}/', description=escape(c['summary']),
                              title=f'{escape(label)} | {COURSE_NAME} | 전인성')
        body = (f'\n<main class="ce-viewer md-viewer" data-chapter="{c["id"]}" data-course="{COURSE}" data-course-title="{COURSE_NAME}" data-version="{version}" id="main-content" tabindex="-1">'
                f'<div class="ce-heading"><div><a href="/lectures/">강의자료</a> <span aria-hidden="true">›</span> <a href="/lectures/{COURSE}/">{COURSE_NAME}</a><h1>{escape(label)}</h1></div><a href="/lectures/{COURSE}/">전체 강의 보기</a></div>\n'
                f'<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>{symbols}</defs></svg>'
                f'<div class="ce-stage" id="ce-stage"><div class="ce-viewport"><div class="ce-canvas"><img class="ce-slide-image" id="ce-image" width="2000" height="1125" alt="강의 슬라이드" aria-describedby="ce-slide-text" src="/images/lectures/{COURSE}/{c["id"]}/001.webp"><div id="ce-media"></div><section class="ce-lab md-lab" id="ce-lab" hidden aria-label="체험 슬라이드"></section></div></div>'
                f'<div class="ce-toolbar" role="toolbar" aria-label="슬라이드 도구">{toolbar}</div><span class="ce-loading" id="ce-loading">불러오는 중</span></div>'
                f'<p id="ce-status" class="sr-only" aria-live="polite"></p><p id="ce-slide-text" class="sr-only"></p><span id="ce-page-label" class="sr-only"></span>'
                f'<nav class="ce-after" aria-label="이전과 다음 강의">{previous}{following}</nav>\n'
                f'<dialog class="ce-dialog" id="ce-dialog"><header><h2>목차 검색</h2>{close("ce-close-toc")}</header><label for="ce-search">제목 또는 본문으로 찾기</label><input id="ce-search" type="search" placeholder="검색어를 입력하세요"><div class="ce-toc" id="ce-toc"></div></dialog>\n'
                f'<dialog class="ce-dialog ce-small-dialog" id="ce-page-dialog"><header><h2>페이지 이동</h2>{close("ce-close-page")}</header><form id="ce-go-page"><label for="ce-page">전체 <span id="ce-total">{c["count"]}</span>쪽</label><input id="ce-page" type="number" min="1" max="{c["count"]}" value="1" required><button class="ce-submit" type="submit">이동</button></form></dialog>\n'
                f'<dialog class="ce-dialog ce-small-dialog" id="ce-links-dialog"><header><h2>관련 링크</h2>{close("ce-close-links")}</header><div class="ce-links" id="ce-links"></div></dialog></main>'
                f'<noscript><p>슬라이드 이동과 체험에는 자바스크립트가 필요합니다.</p></noscript>'
                f'<script src="/js/microdegree1-labs.js?v={md.VERSION}"></script>{lab_script}<script src="/js/lecture-image-zoom.js?v={md.VIEWER_VERSION}"></script>\n<script src="/js/local-progress.js" defer></script>\n<script src="/js/site-learning.js" defer></script>\n'
                f'<script src="/js/lecture-tools.js?v=20261107ui" defer></script>\n<script defer src="/js/computer-education2.js?v={md.PLAYER_VERSION}"></script></body></html>\n')
        folder = PAGES / c['id']
        folder.mkdir(exist_ok=True)
        md.save(folder / 'index.html', head + body)
    print(f'pages: {len(catalog)} sessions')


def main():
    parser = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    parser.add_argument('--source-dir', type=Path)
    parser.add_argument('--work-dir', type=Path)
    parser.add_argument('--only', help='comma-separated session ids, such as 1-2,2-1')
    parser.add_argument('--pages-only', action='store_true')
    parser.add_argument('--uno-python', default='/usr/bin/python3', help='a Python that can import uno')
    args = parser.parse_args()
    only = set(args.only.split(',')) if args.only else None
    if not args.pages_only:
        assert args.source_dir and args.work_dir, '--source-dir and --work-dir are required'
        work = args.work_dir.resolve()
        assert not any(part.lower() in ('onedrive', 'dropbox', 'google drive') for part in work.parts)
        for key, week, *_ in SESSIONS:
            if only and key not in only: continue
            matches = [f for f in args.source_dir.glob('*.pptx') if re.match(rf'{week}주차\(', f.name)]
            assert len(matches) == 1, f'{key}: expected one source deck for week {week}, found {len(matches)}'
            sync(matches[0].resolve(), key, work, args.uno_python)
    merge_supplements(only)
    write_pages(only)


if __name__ == '__main__':
    main()
