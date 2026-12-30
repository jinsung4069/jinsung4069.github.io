"""Convert an AI교육의 이해 chapter PPTX to the web viewer data (LibreOffice or PowerPoint + PyMuPDF).

Same method as sync_ai_education_chapter5_linux.py, with the chapter settings in CHAPTERS.
Text positions come from the full PDF and the background from a copy with transparent text and
without top-level pictures. Pictures are copied byte for byte. The source PPTX is never modified.

Usage: python scripts/sync_ai_education_linux.py --chapter 6 --source <pptx> --work-dir <tmp dir>
       add --engine powerpoint on Windows to export the PDFs with PowerPoint instead of LibreOffice.
       add --engine uno (python3-uno) to export with LibreOffice without its gap between Hangul and Latin text.
"""
from pathlib import Path
from zipfile import ZipFile
import argparse, hashlib, io, json, posixpath, re, shutil, subprocess
from lxml import etree as ET
from PIL import Image, ImageFont
import pymupdf as fitz
from lecture_sources import clean_source_text

ROOT = Path(__file__).resolve().parents[1]
NS = {'a': 'http://schemas.openxmlformats.org/drawingml/2006/main',
      'p': 'http://schemas.openxmlformats.org/presentationml/2006/main',
      'r': 'http://schemas.openxmlformats.org/officeDocument/2006/relationships'}
A, P, R = ('{%s}' % NS[k] for k in 'apr')
EMU = 12700

# Slides of lecture 10 without a title placeholder, or with part of the title drawn as a picture.
LECTURE10_TITLES = {
    1: '전문가 시스템의 이해와 언플러그드 활동', 3: '콤비의 부품', 4: '콤비의 두 가지 게임 방법',
    6: '스피드게임 1. 준비', 7: '스피드게임 2. 미션 카드 펼치기', 8: '스피드게임 3. 조작 카드 맞추기',
    9: '스피드게임 3. 조작 카드 맞추기', 10: '외계인 미션 카드', 11: '스피드게임 4. 검증과 점수',
    12: '스피드게임 4. 검증과 점수', 15: '알고리즘게임 1. 준비', 16: '알고리즘게임 1. 준비',
    18: '알고리즘게임 2. 카드 조작', 19: '조작 방법 1, 밀기', 20: '조작 방법 2, 돌리기',
    21: '조작 방법 3, 뒤집기', 22: '조작 방법 3, 뒤집기', 23: '알고리즘게임 3. 횟수 말하기',
    24: '알고리즘게임 4. 검증', 29: '검증 방법', 30: '검증 방법', 32: '절차적 사고력으로 게임 즐기기',
}

# lab: (insert after original slide number, lab id, title, intro)
# clean_sources: drop citations to reused lecture decks from the web copy.
CHAPTERS = {
    '1': dict(number=1, title='인공지능 사회와 인공지능 교육 동향', version='2026-12-28', clean_sources=True,
              titles={1: 'Chapter 1 인공지능 사회와 인공지능 교육 동향', 4: '01 사회 변화와 AI', 17: '02 생활 속 인공지능',
                      26: '03 AI 교육 동향과 교사의 역할', 34: '04 AI의 개념과 발전 과정'}, labs=[
        (7, 'automation', '자동화와 AI, 판단 기준 찾아보기', '학생 직접 체험'),
        (14, 'tasks', '일 하나를 여러 과업으로 나누기', '학생 직접 체험'),
        (20, 'recommendation', '추천 기준을 바꾸면 무엇이 보일까요?', '학생 직접 체험'),
        (25, 'evidence', 'AI 응답, 근거를 확인해 보기', '학생 직접 체험'),
    ]),
    '2': dict(number=2, title='인공지능 이해', version='v1',
              titles={1: 'Chapter 2 인공지능 이해', 4: '01 인공지능의 이해', 12: '02 인공지능과 머신러닝, 딥러닝의 관계',
                      29: '03 인공지능의 활용 분야', 37: '04 인공지능의 한계', 47: '05 실습과 사례 분석'}, labs=[
        (11, 'functions', '서비스에 쓰인 기능 찾기', '서비스마다 주로 쓰인 기능을 고르고 자동문이 인공지능에 속하는지 판단합니다.'),
        (22, 'neuron', '인공 뉴런으로 소풍 결정하기', '입력과 가중치, 임계값을 바꾸며 출력이 언제 달라지는지 확인합니다.'),
        (28, 'relation', '포함 관계로 사례 구분하기', '데이터로 학습하는지, 여러 층의 신경망을 쓰는지 차례로 판단해 사례를 구분합니다.'),
        (34, 'threshold', '불량 판정 기준값 정하기', '기준값을 움직이며 놓친 불량과 재검사할 정상 제품의 수를 비교합니다.'),
        (51, 'case', '활용 사례 분석표 작성하기', '관심 있는 서비스나 연구를 입력, 결과, 사람의 역할로 나누어 분석합니다.'),
        (53, 'quiz', '형성평가 답안 작성하기', '문항마다 답을 쓴 뒤 예시 답안과 비교합니다.'),
    ]),
    '3': dict(number=3, title='인공지능 교육의 이해', version='v4',
              titles={1: 'Chapter 3 인공지능 교육의 이해', 4: '01 AI 교육의 필요성', 8: '02 AI 교육의 관점',
                      24: '03 교육과정과 AI 소양 기준', 37: '04 사례 분석과 수업 바꾸기', 48: '05 교사의 AI 역량'}, labs=[
        (13, 'perspectives', '같은 AI 도구, 다른 학습 목표', '번역기를 쓰는 수업의 목표와 증거를 읽고 관점과 유형을 판단합니다.'),
        (35, 'alignment', '목표와 활동, 평가 증거 연결하기', '수업 계획에서 학습 목표와 맞지 않는 부분을 골라 고칩니다.'),
        (44, 'cases', '수업 사례의 관점 판단하기', '사례의 목표와 제출물을 읽고 관점을 고른 뒤 이유를 적습니다.'),
        (47, 'idea', '나의 수업 아이디어 작성하기', '담당 교과와 학년을 정하고 목표, 증거, 활동의 순서로 적습니다.'),
        (51, 'selfcheck', '나의 AI 역량 점검하기', '역량마다 지금의 단계를 고르고 근거가 되는 수업 경험을 적습니다.'),
        (52, 'quiz', '형성평가 답안 작성하기', '문항마다 답을 쓴 뒤 예시 답안과 비교합니다.'),
    ]),
    '6': dict(number=6, title='인공지능과 데이터과학', version='v2', titles={1: '인공지능과 데이터과학'}, labs=[
        (39, 'clean', '정제 결정 연습', '실제 자료의 문제 행을 보고 처리 방법과 근거를 고릅니다.'),
        (40, 'chart', '질문에 맞는 그래프 고르기', '질문을 읽고 알맞은 그래프와 이유를 확인합니다.'),
        (56, 'colab', 'Colab 실습 기록', '예상을 먼저 기록한 뒤 노트북을 실행하고 결과를 옮겨 적습니다.'),
        (62, 'quality', '데이터 품질과 편향 점검', '상황을 읽고 품질 문제와 편향의 경로를 판단합니다.'),
    ]),
    '7-1': dict(number='7-1', title='인공지능 프로그래밍 Ⅰ', version='v1', titles={1: '인공지능 프로그래밍 Ⅰ'}, labs=[
        (19, 'problem', '문제 정의서 작성', '해결할 문제와 입력, 출력, 데이터, 평가 기준을 적습니다.'),
        (23, 'knn', 'k 최근접 이웃 탐색', '학습 자료의 펭귄 위에 새 점을 놓고 k를 바꾸어 봅니다.'),
        (30, 'colab', 'Colab 실습 기록', '예상을 먼저 기록한 뒤 노트북을 실행하고 결과를 옮겨 적습니다.'),
        (38, 'interpret', '모델 결과 해석 확인', '결과 문장을 읽고 타당한 해석을 고릅니다.'),
    ]),
    '7-2': dict(number='7-2', title='인공지능 프로그래밍 Ⅱ', version='v1', titles={1: '인공지능 프로그래밍 Ⅱ'}, labs=[
        (9, 'plan', '미니 프로젝트 계획서', '과제 2의 문제, 데이터, 도구와 평가 계획을 작성합니다.'),
        (17, 'tests', '테스트 계획표', '확인할 입력과 기대 결과를 적고 실제 결과를 기록합니다.'),
        (19, 'errors', '오류 종류 판별', '증상을 읽고 오류의 종류와 먼저 확인할 곳을 고릅니다.'),
        (29, 'checklist', '제출 전 점검', '제출물과 평가 기준을 하나씩 확인합니다.'),
    ]),
    'lecture9': dict(number=9, title='언플러그드 활동의 이해 및 실제', version='v1', titles={1: '언플러그드 활동의 이해 및 실제'}, labs=[
        (15, 'grid', '모눈종이 프로그래밍', '명령 카드로 점선 칸만 칠하며 순차, 반복, 함수를 찾습니다.'),
        (27, 'alligator', '규칙표 악어 체스', '규칙표 악어, 빈칸이 있는 규칙표, 스스로 배우는 악어와 차례로 대결합니다.'),
        (36, 'monkey', '무는 원숭이를 찾아라', '훈련 카드로 의사결정트리를 만들고 테스트 카드로 확인합니다.'),
        (44, 'neuron', '뉴런 퍼즐', '가중치와 임계값을 맞추어 AND, OR, XOR을 계산합니다.'),
    ]),
    'lecture10': dict(number=10, title='전문가 시스템의 이해와 언플러그드 활동', version='v1', titles=LECTURE10_TITLES, labs=[
        (38, 'alligator', '규칙표 악어 체스', '규칙표 악어, 빈칸이 있는 규칙표, 스스로 배우는 악어와 차례로 대결합니다.'),
    ]),
    'lecture11': dict(number=11, title='피지컬 AI 교육 사례와 인공지능 융합 교육', version='v1',
                      titles={1: '피지컬 AI 교육 사례와 인공지능 융합 교육', 4: '01 피지컬 컴퓨팅과 피지컬 AI',
                              12: '02 센서와 장치, AI의 연계', 17: '03 피지컬 AI와 VLA 모델', 24: '04 초등 피지컬 AI 교육 사례',
                              30: '05 언플러그드와 연결 설계', 34: '06 인공지능 융합 교육', 39: '07 교육과정과 생활문제 연계'}, labs=[
        (7, 'rule', '규칙으로 움직이는 장치', '밝기와 기준값을 바꾸며 사람이 쓴 규칙이 장치를 움직이는 모습을 봅니다.'),
        (13, 'loop', '감지, 판단, 행동 따라가기', '로봇이 장애물을 피하는 동안 감지, 판단, 행동이 되풀이되는 모습을 봅니다.'),
        (23, 'vla', '말을 행동으로 잇는 로봇', '지시를 고르고 영상, 언어, 행동이 이어지는 단계를 따라갑니다.'),
        (28, 'wheelchair', '스마트 휠체어 따라가기', '경사가 바뀔 때 기울기 감지, 경사 판단, 의자 각도 조절이 이어지는 모습을 봅니다.'),
        (32, 'cards', '규칙 카드와 예시 카드', '같은 물건을 규칙 카드와 예시 카드로 두 번 분류하고 결과를 비교합니다.'),
        (33, 'design', '센서와 AI, 장치 연결 설계', '생활문제를 정하고 감지, 판단, 행동과 오판 대비를 설계합니다.'),
        (47, 'topic', '융합 주제 선정과 수업 개요', '점검 질문으로 주제를 확인하고 수업 개요를 작성합니다.'),
    ]),
    'lecture12': dict(number=12, title='인공지능과 TPACK, TPACK 관점의 사례 분석', version='v2',
                      titles={1: '인공지능과 TPACK, TPACK 관점의 사례 분석', 4: '01 TPACK의 등장', 7: '02 TPACK의 일곱 지식',
                              15: '03 맥락 지식과 달라진 환경', 19: '04 TPACK의 발달과 측정', 25: '05 교과 적용 사례',
                              30: '06 AI-TPACK', 34: '07 TPACK 관점의 사례 분석', 40: '08 수업 설계 요소 점검'}, labs=[
        (14, 'memo', 'TPACK 그림에 메모 놓기', '수업 설계 메모를 하나씩 읽고 TPACK 그림의 영역을 고릅니다.'),
        (37, 'tools', '같은 목표, 다른 테크놀로지', '같은 목표에서 테크놀로지마다 기여하는 점을 고르고 TCK, TPK, XK를 비교합니다.'),
        (39, 'cases', '사례 속 TPACK 찾기', '사례 문장을 읽고 관련 지식과 잘된 점, 보완할 점을 확인합니다.'),
        (42, 'table', 'AI-TPACK 표 작성', '11강 수업 개요를 불러와 AI-TPACK 표를 채우고 보완할 지식을 고릅니다.'),
        (43, 'selfcheck', 'TPACK 자기 점검', '문항마다 1부터 5까지 표시하고 보완 방법을 적습니다.'),
    ]),
    'lecture13': dict(number=13, title='인공지능 융합수업, 학습 목표와 활동, 평가의 연계', version='v2',
                      titles={1: '인공지능 융합수업, 학습 목표와 활동, 평가의 연계', 5: '01 AI 활용 융합수업 설계 절차',
                              11: '02 학습 환경과 교육과정 분석', 16: '03 학습 목표 쓰기', 20: '04 평가 계획',
                              28: '05 교수학습 활동과 AI의 역할', 35: '06 목표, 활동, 평가의 연계 점검', 39: '07 융합수업 사례 분석'}, labs=[
        (10, 'order', '설계 순서 놓기', '설계 단계 카드를 순서대로 놓고 백워드 설계의 순서와 비교합니다.'),
        (19, 'goals', '평가할 수 있는 목표일까', '목표 문장마다 평가할 수 있는지 판단하고 고쳐 쓴 예를 확인합니다.'),
        (24, 'match', '목표와 평가 증거 짝짓기', '목표에 맞는 평가 증거를 고르고 연계가 맞지 않는 계획을 찾아 고칩니다.'),
        (32, 'flow', 'AI 사용 전, 중, 후 배치', '자연재해 수업의 활동 카드를 AI 사용 전, 중, 후로 나눕니다.'),
        (45, 'plan', '융합수업 설계안 작성', '12강 AI-TPACK 표를 불러와 목표, 평가, 활동이 연계된 설계안을 씁니다.'),
        (46, 'rubric', '루브릭으로 판단해 보기', '예시 문장을 루브릭으로 판단하고 내 설계안을 점검합니다.'),
    ]),
}
# Pictures a browser cannot show (EMF, WMF, TIFF) stay in the rendered background.
WEB_IMAGES = {'.png', '.jpg', '.jpeg', '.gif', '.webp', '.svg'}


def web_picture(pic, rel):
    blip = pic.find('.//a:blip', NS)
    target = rel.get(blip.get(R + 'embed')) if blip is not None else None
    return target if target and Path(target).suffix.lower() in WEB_IMAGES else None

def rels(z, part):
    name = posixpath.join(posixpath.dirname(part), '_rels', posixpath.basename(part) + '.rels')
    if name not in z.namelist():
        return {}
    return {e.get('Id'): (e.get('Target') if e.get('TargetMode') == 'External'
                          else posixpath.normpath(posixpath.join(posixpath.dirname(part), e.get('Target'))))
            for e in ET.fromstring(z.read(name))}


def ordered_parts(z):
    rel = rels(z, 'ppt/presentation.xml')
    return [rel[e.get(R + 'id')] for e in ET.fromstring(z.read('ppt/presentation.xml')).find('p:sldIdLst', NS)]


def powerpoint_pdf(src, outdir):
    import win32com.client
    app = win32com.client.DispatchEx('PowerPoint.Application')
    try:
        pres = app.Presentations.Open(str(src), True, False, False)
        try:
            out = outdir / (src.stem + '.pdf')
            pres.SaveAs(str(out), 32)  # ppSaveAsPDF
        finally:
            pres.Close()
    finally:
        app.Quit()
    return out


def soffice_pdf(src, outdir):
    subprocess.run(['soffice', '--headless', '--convert-to', 'pdf', '--outdir', str(outdir), str(src)],
                   check=True, capture_output=True, timeout=600)
    return outdir / (src.stem + '.pdf')


def uno_pdf(src, outdir):
    """LibreOffice through its Python bridge, without the gap it adds between Hangul and Latin text."""
    from insert_ai_education_slides import export_pdfs  # needs python3-uno, so only this engine loads it
    export_pdfs([src], outdir)
    return src.with_suffix('.pdf')


def chart_boxes(xml):
    """Charts stay in the rendered background; their labels are not in the slide XML."""
    boxes = []
    for frame in xml.find('p:cSld/p:spTree', NS).findall('p:graphicFrame', NS):
        data = frame.find('a:graphic/a:graphicData', NS)
        off, ext = frame.find('p:xfrm/a:off', NS), frame.find('p:xfrm/a:ext', NS)
        if data is not None and data.get('uri', '').endswith('/chart') and off is not None:
            x, y = int(off.get('x')) / EMU, int(off.get('y')) / EMU
            boxes.append((x, y, x + int(ext.get('cx')) / EMU, y + int(ext.get('cy')) / EMU))
    return boxes


def text_boxes(xml):
    """Frame and text (without spaces) of each text box, to tell labels laid over a chart from the chart's own."""
    boxes = []
    for sp in xml.find('p:cSld/p:spTree', NS).findall('p:sp', NS):
        off, ext = sp.find('p:spPr/a:xfrm/a:off', NS), sp.find('p:spPr/a:xfrm/a:ext', NS)
        text = re.sub(r'\s', '', ''.join(t.text or '' for t in sp.iter(A + 't')))
        if off is not None and ext is not None and text:
            x, y = int(off.get('x')) / EMU, int(off.get('y')) / EMU
            boxes.append((x, y, x + int(ext.get('cx')) / EMU, y + int(ext.get('cy')) / EMU, text))
    return boxes


def drawn_by_chart(run, charts, labels):
    x, y = run['x'] + run['w'] / 2, run['y'] + run['h'] / 2
    text = re.sub(r'\s', '', run['text'])
    return (any(x0 <= x <= x1 and y0 <= y <= y1 for x0, y0, x1, y1 in charts)
            and not any(x0 <= x <= x1 and y0 <= y <= y1 and text in label for x0, y0, x1, y1, label in labels))


def rotated_text(node):
    """Vertical or rotated text stays in the rendered background instead of HTML runs."""
    while node is not None and node.tag != P + 'sp':
        node = node.getparent()
    if node is None:
        return False
    body = node.find('p:txBody/a:bodyPr', NS)
    xfrm = node.find('p:spPr/a:xfrm', NS)
    return (body is not None and body.get('vert', 'horz') != 'horz') or (xfrm is not None and xfrm.get('rot', '0') != '0')


def transparent_copy(source, target, parts):
    """Copy the PPTX with invisible text and without top-level pictures."""
    with ZipFile(source) as zin, ZipFile(target, 'w') as zout:
        for item in zin.infolist():
            data = zin.read(item.filename)
            if item.filename in parts:
                xml = ET.fromstring(data)
                for tag in ('rPr', 'endParaRPr', 'defRPr'):
                    for rpr in xml.iter(A + tag):
                        if rotated_text(rpr):
                            continue
                        for fill in rpr.findall(A + 'solidFill') + rpr.findall(A + 'gradFill') + rpr.findall(A + 'noFill'):
                            rpr.remove(fill)
                        fill = ET.Element(A + 'solidFill')
                        clr = ET.SubElement(fill, A + 'srgbClr', val='FFFFFF')
                        ET.SubElement(clr, A + 'alpha', val='0')
                        rpr.insert(1 if rpr.find(A + 'ln') is not None else 0, fill)
                for link in [e for e in xml.iter(A + 'hlinkClick') if e.getparent().tag == A + 'rPr']:
                    link.getparent().remove(link)  # PowerPoint draws linked text in the theme colour, even when it is transparent
                for r in xml.iter(A + 'r'):
                    if r.find(A + 'rPr') is None and not rotated_text(r):
                        rpr = ET.Element(A + 'rPr')
                        fill = ET.SubElement(rpr, A + 'solidFill')
                        clr = ET.SubElement(fill, A + 'srgbClr', val='FFFFFF')
                        ET.SubElement(clr, A + 'alpha', val='0')
                        r.insert(0, rpr)
                tree = xml.find('p:cSld/p:spTree', NS)
                rel = rels(zin, item.filename)
                for pic in tree.findall('p:pic', NS):
                    if web_picture(pic, rel):
                        tree.remove(pic)
                timing = xml.find('p:timing', NS)  # media animations point at the removed pictures
                if timing is not None:
                    xml.remove(timing)
                data = ET.tostring(xml, xml_declaration=True, encoding='UTF-8', standalone=True)
            zout.writestr(item, data)


def cleaned_copy(source, target, parts):
    """Copy the PPTX without citations to reused lecture decks."""
    with ZipFile(source) as zin, ZipFile(target, 'w') as zout:
        for item in zin.infolist():
            data = zin.read(item.filename)
            if item.filename in parts:
                xml = ET.fromstring(data)
                for p in xml.iter(A + 'p'):
                    texts = [t for t in p.iter(A + 't') if t.text]
                    before = ''.join(t.text for t in texts)
                    after = clean_source_text(before)
                    if texts and after != before:
                        texts[0].text = after
                        for t in texts[1:]:
                            t.text = ''
                data = ET.tostring(xml, xml_declaration=True, encoding='UTF-8', standalone=True)
            zout.writestr(item, data)


WEIGHTS = {'1': 'Thin', '2': 'ExtraLight', '3': 'Light', '4': 'Regular', '5': 'Medium',
           '6': 'SemiBold', '7': 'Bold', '8': 'ExtraBold', '9': 'Black'}


def font_name(raw):
    name = raw.split('+')[-1]
    m = re.match(r'Freesentation-?(\d)', name)
    return f'Freesentation {m.group(1)} {WEIGHTS[m.group(1)]}' if m else name


def page_runs(page):
    runs = []
    for block in page.get_text('dict')['blocks']:
        for line in block.get('lines', []):
            if abs(line['dir'][0] - 1) > 1e-3:
                continue
            for span in line['spans']:
                text = span['text']
                if not text.strip() or span['size'] < 3:  # PowerPoint writes a linked picture's alt text as 1pt text
                    continue
                x0, y0, x1, y1 = span['bbox']
                c = span['color']
                runs.append(dict(text=text, x=round(x0, 4), y=round(y0, 4), w=round(x1 - x0, 4), h=round(y1 - y0, 4),
                                 size=round(span['size'], 3), font=font_name(span['font']),
                                 bold=bool(span['flags'] & 16), italic=bool(span['flags'] & 2),
                                 color='#%06x' % c))
    return runs


FONT_DIRS = [d for d in (Path.home() / '.fonts', Path('/usr/share/fonts'), Path.home() / '.local/share/fonts',
                          Path.home() / 'AppData/Local/Microsoft/Windows/Fonts', Path('C:/Windows/Fonts')) if d.exists()]
_fonts = {}


def natural_width(text, font, size):
    """Advance width of the text in the web font, so the viewer does not stretch it (scaleX near 1)."""
    m = re.match(r'Freesentation (\d) (\w+)', font)
    if not m:
        return None
    name = f'Freesentation-{m.group(1)}{m.group(2)}.ttf'
    key = (name, round(size * 10))
    if key not in _fonts:
        path = next((p for d in FONT_DIRS for p in d.rglob(name)), None)
        _fonts[key] = ImageFont.truetype(str(path), key[1]) if path else None
    f = _fonts[key]
    return f.getlength(text) / 10 if f else None


def restore_spacing(runs, texts):
    """LibreOffice widens the gap between Hangul and Latin text; PDF extraction turns it into spaces.
    PowerPoint PDFs drop the space characters and keep only the gap.
    Keep exactly the spaces that exist in the PPTX text."""
    source = '\n'.join(texts)
    for run in runs:
        if run['text'] in source:
            continue
        # An automatic list number ("1. ") is drawn by PowerPoint and is not in the PPTX text.
        prefix, body = re.match(r'(\d+\.\s*)?(.*)', run['text'], re.S).groups()
        for lead, text in (('', run['text']), (prefix or '', body)):
            chars = [ch for ch in text if not ch.isspace()]
            pattern = r'\s*'.join(re.escape(ch) for ch in chars)  # a line can span several PPTX runs or hold a wide blank
            m = re.search(pattern, source) if chars else None
            if m:
                run['text'] = lead + re.sub(r'\s', ' ', m.group(0).replace('\n', ''))
                break
    for run in runs:
        if not run['font'].startswith('Freesentation'):
            # The viewer only has Freesentation; another font's width would stretch its glyphs.
            run['font'] = 'Freesentation 7 Bold' if run['bold'] else 'Freesentation 4 Regular'
        width = natural_width(run['text'], run['font'], run['size'])
        if width:
            run['w'] = round(width, 4)
    return runs


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('--chapter', required=True, choices=sorted(CHAPTERS))
    ap.add_argument('--source', required=True, type=Path)
    ap.add_argument('--work-dir', required=True, type=Path)
    ap.add_argument('--engine', choices=('soffice', 'uno', 'powerpoint'), default='soffice')
    args = ap.parse_args()
    source, work = args.source.resolve(), args.work_dir.resolve()
    work.mkdir(parents=True, exist_ok=True)
    sha = hashlib.sha256(source.read_bytes()).hexdigest()
    cfg = CHAPTERS[args.chapter]
    folder = ROOT / f'images/lectures/ai-education/{args.chapter}'
    if folder.exists():
        shutil.rmtree(folder)
    folder.mkdir(parents=True, exist_ok=True)

    with ZipFile(source) as z:
        parts = ordered_parts(z)
    full_src = work / 'full.pptx'
    if cfg.get('clean_sources'):
        cleaned_copy(source, full_src, set(parts))
    else:
        shutil.copy2(source, full_src)
    bg_src = work / 'background.pptx'
    transparent_copy(full_src, bg_src, set(parts))
    to_pdf = {'soffice': soffice_pdf, 'uno': uno_pdf, 'powerpoint': powerpoint_pdf}[args.engine]
    full_pdf, bg_pdf = fitz.open(to_pdf(full_src, work)), fitz.open(to_pdf(bg_src, work))
    assert len(full_pdf) == len(bg_pdf) == len(parts)
    width, height = full_pdf[0].rect.width, full_pdf[0].rect.height

    data = dict(number=cfg['number'], title=cfg['title'], course='AI교육의 이해',
                width=round(width, 3), height=round(height, 3), sourceVersion=cfg['version'], sourceSha256=sha, slides=[])
    with ZipFile(full_src) as z:
        for number, part in enumerate(parts, 1):
            xml = ET.fromstring(z.read(part))
            rel = rels(z, part)
            texts = [t.text for t in xml.iter(A + 't') if t.text and t.text.strip()]
            title = None
            for sp in xml.find('p:cSld/p:spTree', NS).findall('p:sp', NS):
                ph = sp.find('p:nvSpPr/p:nvPr/p:ph', NS)
                if ph is not None and ph.get('type') in ('title', 'ctrTitle'):
                    title = ''.join(t.text or '' for t in sp.iter(A + 't')).strip()
            title = cfg['titles'].get(number) or title or (texts[0] if texts else data['slides'][-1]['title'])
            links = [v for v in rel.values() if v.startswith(('http://', 'https://'))]
            links += re.findall(r'https?://[A-Za-z0-9._~:/?#\[\]@!$&()*+,;=%-]+', ' '.join(texts))
            pictures = []
            for pic in xml.find('p:cSld/p:spTree', NS).findall('p:pic', NS):
                target = web_picture(pic, rel)
                if not target:
                    continue
                raw = z.read(target)
                asset = folder / (hashlib.sha256(raw).hexdigest()[:16] + Path(target).suffix.lower())
                if not asset.exists():
                    asset.write_bytes(raw)
                assert asset.read_bytes() == raw
                off, ext = pic.find('p:spPr/a:xfrm/a:off', NS), pic.find('p:spPr/a:xfrm/a:ext', NS)
                crop = pic.find('p:blipFill/a:srcRect', NS)
                pictures.append(dict(src='/' + asset.relative_to(ROOT).as_posix(),
                                     x=int(off.get('x')) / EMU, y=int(off.get('y')) / EMU,
                                     w=int(ext.get('cx')) / EMU, h=int(ext.get('cy')) / EMU,
                                     crop={k: int(crop.get(k, '0')) / 100000 if crop is not None else 0 for k in 'ltrb'},
                                     source=target))
            pix = bg_pdf[number - 1].get_pixmap(matrix=fitz.Matrix(2000 / width, 2000 / width), alpha=False)
            bg = folder / f'{number:03}-background.webp'
            Image.open(io.BytesIO(pix.tobytes('png'))).save(bg, format='WEBP', lossless=True)
            charts, labels = chart_boxes(xml), text_boxes(xml)
            runs = [r for r in page_runs(full_pdf[number - 1]) if not drawn_by_chart(r, charts, labels)]
            data['slides'].append(dict(title=title, sourceSlide=number, sourcePart=part, text=texts,
                                       runs=restore_spacing(runs, texts), pictures=pictures,
                                       links=list(dict.fromkeys(links)), background='/' + bg.relative_to(ROOT).as_posix()))
            for after, lab, lab_title, intro in cfg['labs']:
                if after == number:
                    data['slides'].append(dict(kind='lab', lab=lab, labId=lab, sourceAfter=after, title=lab_title,
                                               text=[lab_title, intro], pictures=[], links=[]))
    assert hashlib.sha256(source.read_bytes()).hexdigest() == sha
    (ROOT / f'data/lectures/ai-education/{args.chapter}.json').write_text(
        json.dumps(data, ensure_ascii=False, separators=(',', ':')) + '\n', encoding='utf-8')
    print(json.dumps(dict(count=len(data['slides']), originals=len(parts), activities=len(cfg['labs']),
                          pictures=sum(len(s['pictures']) for s in data['slides']), sourceSha256=sha)))


if __name__ == '__main__':
    main()
