# AI교육의 이해 / 언플러그드AI교육 HTML 강의자료

Chapter 1과 Chapter 3의 사용자 지정 v3 PPTX를 실제 PowerPoint 재생 순서대로 변환했다. 원본 PPTX 및 이전 버전은 수정하지 않았다. 강의 날짜는 추가하지 않았다.

| 강의 | 슬라이드 | HTML 텍스트 구간 | 원본 이미지 개체 | 원본 SHA256 |
| --- | --- | --- | --- | --- |
| Chapter 1 | 37 | 261 | 30 | 1505afce7384ee519a786659a2bac118aba6282cb8fccd326bb9970894925ccb |
| Chapter 3 | 46 | 318 | 30 | d7c0fd23b2acf43155c9eb1651c9635e0a60ec1198dc0e9362271c4ac481bea1 |

## 변환 방식

일반 텍스트, 표와 개별 텍스트 상자는 HTML 텍스트로 표시한다. PowerPoint의 줄바꿈, 좌표, 색상과 글자 크기를 유지한다. 표는 셀 좌표를 반영했다. 원문 사진과 도표 이미지는 PPTX에서 직접 추출하며 이미지 바이트의 동일성을 확인했다. 배경, 그림 글머리표, 복잡한 그룹 도식은 PowerPoint에서 렌더한 무손실 WebP로 보존한다. 그룹 도식 내부의 글자는 해당 이미지에 포함되며 개별 HTML 텍스트는 아니다. 전체 원문 텍스트는 검색과 접근성을 위해 데이터에도 보존한다.

발표자 노트는 웹 데이터와 화면에서 제외한다. 교재와 외부 자료의 출처를 유지하며, 기존 강의자료를 지칭하는 출처 표기는 제외한다. 과거 자료의 사례를 현재 사실로 갱신하지 않았다.

기존 사이트의 글래스모피즘 도구 버튼, 방향키와 A/D 이동, F 전체 화면, 목차 검색, 페이지 이동, 확대, 인쇄 및 모바일 밀기 탐색 방식을 적용했다. 추가 웹폰트는 기존 Freesentation OFL 라이선스를 따른다.

## 검증

83장 전체 브라우저 렌더링, 원문 텍스트 대응, 이미지 로딩, 글자 화면 경계, 슬라이드 순서, 목차 검색, 키보드 이동, 전체 화면, 모바일 탐색 및 확대를 확인했다. PowerPoint 출력과 HTML 화면을 비교했다. 원본 파일의 해시와 직접 추출 이미지의 바이트 동일성을 재확인했다.

## 2026-09-15 v3 갱신

마스터 v1.12와 사용자가 전달한 v3를 기준으로 본문 문체, 예시 표기와 하단 원본 이미지를 갱신했다. 새로 추가된 이미지 개체는 40개이며 기존 20개를 포함해 총 60개다. 본문은 v3의 원문을 사용하며, 출처에서는 기존 강의자료 인용을 제외했다. 원본 PPTX와 마스터는 수정하지 않았다.

v2 게시 기록은 커밋 4489a58에 보존되어 있다. v2 원본 SHA256은 Chapter 1 e43b9b88b685355c1396e443f30d2d0b11966a48efe8e73d1526baaf68589b22, Chapter 3 1db1512705b0d6f64e1f114229d6e6b1b0dd87d8433307d5e411e4223cb81f20이다.

## 슬라이드 대응

| 강의 | 페이지 | 제목 | PPTX 내부 원본 |
| --- | --- | --- | --- |
| 1 | 1 | Chapter 1 인공지능 사회 | ppt/slides/slide1.xml |
| 1 | 2 | 학습 목표 | ppt/slides/slide2.xml |
| 1 | 3 | AI에 대한 첫 생각 | ppt/slides/slide3.xml |
| 1 | 4 | 01 사회 변화와 AI | ppt/slides/slide4.xml |
| 1 | 5 | 제4차산업혁명과 인공지능 | ppt/slides/slide5.xml |
| 1 | 6 | 데이터가 서비스로 이어지는 과정 | ppt/slides/slide6.xml |
| 1 | 7 | 자동화와 AI의 관계 | ppt/slides/slide7.xml |
| 1 | 8 | 연결과 지능화가 만드는 변화 | ppt/slides/slide8.xml |
| 1 | 9 | 공유 서비스와 접근의 변화 | ppt/slides/slide9.xml |
| 1 | 10 | 생산성 향상과 사람의 업무 | ppt/slides/slide10.xml |
| 1 | 11 | 미래의 음식점 | ppt/slides/slide11.xml |
| 1 | 12 | 직업을 과업으로 나누어 보기 | ppt/slides/slide12.xml |
| 1 | 13 | 직무의 대체와 보완 | ppt/slides/slide13.xml |
| 1 | 14 | 인공지능에 대한 기대, 2018년 자료 | ppt/slides/slide14.xml |
| 1 | 15 | 인공지능에 대한 우려, 2018년 자료 | ppt/slides/slide15.xml |
| 1 | 16 | 혜택과 위험의 조건 | ppt/slides/slide16.xml |
| 1 | 17 | 02 생활 속 인공지능 | ppt/slides/slide17.xml |
| 1 | 18 | 스포츠 판정을 지원하는 AI | ppt/slides/slide18.xml |
| 1 | 19 | 추천이 관심을 추정하는 방법 | ppt/slides/slide19.xml |
| 1 | 20 | 생성형 AI의 결과와 사실 | ppt/slides/slide20.xml |
| 1 | 21 | 생성 응답 검토 예시 | ppt/slides/slide21.xml |
| 1 | 22 | 교육에서의 맞춤 지원 | ppt/slides/slide22.xml |
| 1 | 23 | 03 개념과 발전 과정 | ppt/slides/slide23.xml |
| 1 | 24 | 인공지능의 개념 | ppt/slides/slide24.xml |
| 1 | 25 | 학습과 인식의 의미 | ppt/slides/slide25.xml |
| 1 | 26 | 초기 연구와 규칙 기반 접근 | ppt/slides/slide26.xml |
| 1 | 27 | 데이터 학습으로 넓어진 접근 | ppt/slides/slide27.xml |
| 1 | 28 | 발전의 조건과 기대의 한계 | ppt/slides/slide28.xml |
| 1 | 29 | 04 학교와 사람의 판단 | ppt/slides/slide29.xml |
| 1 | 30 | 학교에서 필요한 학습 | ppt/slides/slide30.xml |
| 1 | 31 | 교사의 판단과 학습 증거 | ppt/slides/slide31.xml |
| 1 | 32 | 인공지능 시대 대응 방안, 개인 | ppt/slides/slide32.xml |
| 1 | 33 | 인공지능 시대 대응 방안, 단체 | ppt/slides/slide33.xml |
| 1 | 34 | 선택 활동, 추천 서비스의 영향 | ppt/slides/slide34.xml |
| 1 | 35 | 활동 해설, 판단의 근거 | ppt/slides/slide35.xml |
| 1 | 36 | 형성평가 | ppt/slides/slide36.xml |
| 1 | 37 | 처음의 생각을 다시 살펴보기 | ppt/slides/slide37.xml |
| 3 | 1 | Chapter 3 인공지능 교육의 이해 | ppt/slides/slide1.xml |
| 3 | 2 | 학습 목표 | ppt/slides/slide2.xml |
| 3 | 3 | 같은 번역 도구를 쓰는 두 활동 | ppt/slides/slide3.xml |
| 3 | 4 | 01 AI 교육의 필요성 | ppt/slides/slide4.xml |
| 3 | 5 | AI 교육이 필요한 이유 | ppt/slides/slide5.xml |
| 3 | 6 | 교육을 지원하는 AI의 역할 | ppt/slides/slide6.xml |
| 3 | 7 | AI 활용 교육의 개요 | ppt/slides/slide39.xml |
| 3 | 8 | AI 활용 교육의 유형 | ppt/slides/slide40.xml |
| 3 | 9 | 교육 주체별 AI 활용 교육의 유형 | ppt/slides/slide41.xml |
| 3 | 10 | 02 AI 교육의 관점 | ppt/slides/slide7.xml |
| 3 | 11 | AI 교육의 세 가지 유형 | ppt/slides/slide8.xml |
| 3 | 12 | 내용으로서의 AI와 도구로서의 AI | ppt/slides/slide9.xml |
| 3 | 13 | AI에 관한 교육과 AI를 활용한 교육 | ppt/slides/slide10.xml |
| 3 | 14 | 두 관점과 세 유형의 관계 | ppt/slides/slide11.xml |
| 3 | 15 | 인공지능 교육과 관련된 다양한 용어 | ppt/slides/slide42.xml |
| 3 | 16 | AI에 관한 교육의 학습 증거 | ppt/slides/slide12.xml |
| 3 | 17 | AI를 활용한 교육의 학습 증거 | ppt/slides/slide13.xml |
| 3 | 18 | AI 교과 활용 교육 | ppt/slides/slide43.xml |
| 3 | 19 | 학습 목표 지원 모형 | ppt/slides/slide44.xml |
| 3 | 20 | 도구 이름보다 학습 목표 | ppt/slides/slide14.xml |
| 3 | 21 | 학습자의 사고가 남는 활동 | ppt/slides/slide15.xml |
| 3 | 22 | 가치교육을 활동에 연결하기 | ppt/slides/slide16.xml |
| 3 | 23 | 03 동향과 교육과정 | ppt/slides/slide17.xml |
| 3 | 24 | 국내외 동향을 읽는 기준 | ppt/slides/slide18.xml |
| 3 | 25 | 국가별 AI 교육 접근 | ppt/slides/slide19.xml |
| 3 | 26 | AI4K12의 다섯 가지 핵심 영역 | ppt/slides/slide20.xml |
| 3 | 27 | 2022 개정 교육과정의 연결 | ppt/slides/slide21.xml |
| 3 | 28 | 실과에서 AI 교육으로 연결하기 | ppt/slides/slide22.xml |
| 3 | 29 | 정보 교과의 역량과 AI 소양 | ppt/slides/slide23.xml |
| 3 | 30 | 목표, 활동과 평가의 연결 | ppt/slides/slide24.xml |
| 3 | 31 | 과정과 성장을 확인하는 평가 | ppt/slides/slide25.xml |
| 3 | 32 | 04 사례 분석과 재설계 | ppt/slides/slide26.xml |
| 3 | 33 | 음악 교과 AI 융합 교육 예시 | ppt/slides/slide45.xml |
| 3 | 34 | 수학 교과 AI 융합 교육 예시 | ppt/slides/slide46.xml |
| 3 | 35 | 선택 활동, 사례 판단 기준 | ppt/slides/slide27.xml |
| 3 | 36 | 사례 A, 분류 오류의 원인 | ppt/slides/slide28.xml |
| 3 | 37 | 사례 B, 글의 주장과 근거 | ppt/slides/slide29.xml |
| 3 | 38 | 사례 C, 번역과 언어의 맥락 | ppt/slides/slide30.xml |
| 3 | 39 | 사례 D, 생성 결과 제출 | ppt/slides/slide31.xml |
| 3 | 40 | 사례 해설과 판단 근거 | ppt/slides/slide32.xml |
| 3 | 41 | 같은 사례를 다른 관점으로 바꾸기 | ppt/slides/slide33.xml |
| 3 | 42 | 05 AI 교육 역량과 성찰 | ppt/slides/slide34.xml |
| 3 | 43 | AI 교육에서 필요한 역량 | ppt/slides/slide35.xml |
| 3 | 44 | 역량을 보여주는 수행 | ppt/slides/slide36.xml |
| 3 | 45 | 형성평가 | ppt/slides/slide37.xml |
| 3 | 46 | 과제와 정리 | ppt/slides/slide38.xml |

## 학생 체험 페이지

기존 83장 본문, 그림과 순서를 유지하고 별도 HTML 활동 7장을 삽입했다. Chapter 1은 원본 7, 13, 19, 21쪽 뒤에 4장, Chapter 3은 원본 14, 30, 39쪽 뒤에 3장을 넣었다. 웹에서는 각각 41장과 49장이다. 활동은 학습용 예시이며 원본 PPTX의 일부가 아니다. 추천 점수는 명시된 단순 가중합을 사용하는 체험용 수치다. 선택형 활동은 응답 후 판단 근거를 표시한다. 웹의 발표자 노트 데이터와 참고 버튼은 삭제했으며 원본 PPTX는 수정하지 않았다.

2026-09-15 출처 정리: 기존 강의 제목과 연결된 2024년 사례 표기를 삭제했다. 교재와 함께 적힌 출처는 교재명만 남겼다. 조사 연도를 설명하는 본문, 그림에 포함된 외부 출처와 원본 PPTX는 수정하지 않았다.

## 2026-10-12 Chapter 6, Chapter 7 Ⅰ과 Ⅱ 추가

7주차와 8주차 강의교안 v1을 `scripts/sync_ai_education_linux.py`로 변환했다. LibreOffice와 PyMuPDF로 글자 위치와 배경을 만들고, 그림은 PPTX에서 바이트 그대로 추출했다. 원본 PPTX는 수정하지 않았다.

| 강의 | 원본 슬라이드 | 활동 | 웹 슬라이드 | HTML 텍스트 구간 | 원본 이미지 개체 | 원본 SHA256 |
| --- | --- | --- | --- | --- | --- | --- |
| Chapter 6 인공지능과 데이터과학 | 44 | 4 | 48 | 563 | 19 | 6f1242d2acaaa9718a849ce7e8be7ad01b4dea873734b8fe4a99164ad420f788 |
| Chapter 7 인공지능 프로그래밍 Ⅰ | 40 | 4 | 44 | 468 | 12 | fdfbbe9b57f8787bd67d95411790b325fd30cbc387e61b7916e28efa253fc500 |
| Chapter 7 인공지능 프로그래밍 Ⅱ | 31 | 4 | 35 | 360 | 4 | c64ffd673562b6ed2844321a3f9d186cccec84a4f235574691af7380f8b7bd83 |

학생 활동은 `js/ai-education-chapter67-labs.js`에 있고 Chapter 5의 활동 화면 서식을 함께 쓴다.

- Chapter 6은 원본 18, 19, 35, 41쪽 뒤에 정제 결정 연습, 그래프 고르기, Colab 실습 기록, 품질과 편향 점검을 넣었다. 정제 문항의 수치는 실습 파일에서 확인한 값이다.
- Chapter 7 Ⅰ은 원본 19, 23, 30, 38쪽 뒤에 문제 정의서, k 최근접 이웃 탐색, Colab 실습 기록, 결과 해석 확인을 넣었다. 탐색 화면의 점 256개는 노트북과 같은 조건(평가 비율 0.25, 층화, random_state 2026)으로 나눈 학습 자료다. 39 mm와 190 mm, 46 mm와 205 mm, 50 mm와 196 mm 지점의 k=10 결과는 scikit-learn의 예측 확률과 같다.
- Chapter 7 Ⅱ는 원본 9, 17, 19, 29쪽 뒤에 프로젝트 계획서, 테스트 계획표, 오류 종류 판별, 제출 전 점검을 넣었다.
- Colab 실습 기록은 예상과 이유를 적어야 노트북 링크가 열리고, 입력한 결과를 빈칸 기본값으로 실행한 결과와 비교한다.

실습 노트북과 자료는 `data/lectures/`의 `ai-education-ch6-data-lab.ipynb`, `ai-education-ch7-1-model-lab.ipynb`, `ai-education-ch7-2-project.ipynb`, `ai-education-penguins.csv`, `ai-education-ch6-penguins-practice.csv`다. 펭귄 자료는 Horst, Hill, Gorman(2020)의 palmerpenguins(CC0)이며 원 연구는 Gorman, Williams, Fraser(2014)다. 정제 실습 파일의 표기 차이, 중복, 단위 오류는 실습을 위해 넣은 것이다. 정답본 노트북은 저장소에 올리지 않았다.

검증: 세 강의의 전체 슬라이드를 데스크톱과 모바일 폭에서 브라우저로 열어 그림 로딩, 활동 화면의 가로 넘침, 스크립트 오류를 확인했다. Colab 기록 비교, 이웃 탐색 클릭과 k 변경, 체크 항목 저장과 기록 내려받기를 직접 실행했다. `scripts/check_site.py` 오류 없음.

## 2026-10-13 Chapter 6 v2, AI 교육 동향 절 추가

Chapter 6 교안 v2(65장, SHA256 763fd92aa6e7d7baae7a518a6ede727988b75000f7d60f13780f23e270148425)로 다시 변환했다. 표지와 학습 목표 뒤에 01 AI 교육 동향 절 21장을 넣고 기존 절 번호를 02~05로 바꾸었다. 동향 내용은 2026년 10월 10일 마이크로디그리 과정 1 개강식 교안의 AI 기술 동향, 교육 정책 동향과 2026년 10월 13일까지의 AI교육 동향 모니터링 기록을 바탕으로 했다. 웹은 69쪽이며 활동 위치는 원본 39, 40, 56, 62쪽 뒤로 옮겼다. 활동 내용은 바꾸지 않았다.

## 2026-10-13 Chapter 1과 Chapter 3 그림 확대

Chapter 1과 Chapter 3의 원본 그림도 누르거나 Enter로 열어 크게 볼 수 있다. 두 쪽에 `js/lecture-image-zoom.js`와 `css/lecture-image-zoom.css`를 넣었고 자료와 뷰어는 바꾸지 않았다. Chapter 4 이후의 확대 화면은 그대로다.

## 2026-10-20 9강 언플러그드 활동의 이해 및 실제 추가

9강 강의교안 v1(48장, SHA256 71c3ed1ca4d4680fa942ad632be1aedafde9828ad59ba36039e6882508be069a)을 `scripts/sync_ai_education_linux.py --chapter lecture9 --engine powerpoint`로 변환했다. 교안은 2주차 언플러그드교육의 이해, 전문가 시스템, 의사결정트리, 딥러닝의 언플러그드 활동 교안 네 개를 이어 구성했고 원본 PPTX는 수정하지 않았다. 웹은 원본 15, 27, 36, 44쪽 뒤에 웹 활동 4장을 넣은 52쪽이며 주소는 `/lectures/ai-education/lecture9/`, 자료는 `lecture9.json`이다. 강의계획서의 장 번호와 겹치지 않도록 `chapter9`가 아닌 `lecture9`를 썼다.

- 변환 스크립트에 Windows PowerPoint로 PDF를 만드는 `--engine powerpoint`를 더했다. PowerPoint PDF는 공백 문자를 간격으로만 남기므로, 글자 사이와 PPTX run 경계에 원문의 공백이 있으면 되살리도록 `restore_spacing`을 고쳤다. 변환 뒤 모든 텍스트 구간이 원문 PPTX 텍스트와 일치함을 확인했다.
- 온라인 수업용 1인 활동은 `/unplugged-lab/`에 있다. 모눈종이 프로그래밍(순차, 반복, 함수 5단계), 규칙표 악어 체스(완성된 규칙표, 빈칸이 있는 규칙표, 스스로 배우는 악어), 무는 원숭이를 찾아라(훈련 카드 12장, 테스트 카드 8장, 예상 후 테스트, ID3 트리 비교), 뉴런 퍼즐(AND, OR, NAND, XOR, 은닉층, 퍼셉트론 학습)이다. 뷰어의 활동 쪽은 `js/ai-education-lecture9-labs.js`가 각 활동을 `?embed=1`로 불러온다.
- 악어 규칙표는 전체 게임 탐색으로 다시 계산했다. 악어가 규칙표대로 두면 만나는 판은 14가지이고 좌우 대칭을 합치면 10가지로 AI Unplugged의 Back to the Roots와 같다. 원숭이와 악어가 어떤 수를 두든 악어 차례에 나올 수 있는 판은 3 × 3에서 37가지, 4 × 4에서 5,565가지, 5 × 5에서 955,784가지다. 4 × 4부터는 먼저 두는 쪽이 이길 수 있다.
- 원숭이 카드는 같은 특징(이빨, 미소, 혀, 눈 모양, 털 색)으로 새로 그린 예시 자료다. 규칙은 이빨이 보이고 미소 짓지 않거나 눈이 X 모양이면 문다이며, 훈련 카드에서는 털 색이 10/12장과 맞도록 만들어 털 색 트리가 테스트 카드에서 3/8장만 맞힌다. ID3도 털 색을 먼저 골라 테스트 4/8장을 맞힌다.
- 활동 출처는 Lindner, Seegerer, Romeike(2019), Unplugged Activities in the Context of AI와 AI Unplugged 소책자(CC BY-NC 3.0)다.

검증: PowerPoint 렌더링으로 48장 시각 검사, pptx validate 통과, 금지 기호 검사 통과. 뷰어 52쪽을 데스크톱 1400px와 모바일 390px에서 열어 가로 넘침과 스크립트 오류가 없음을 확인했다. 네 활동을 375px 어두운 화면에서 확인했고, 모눈종이 2단계(4장)와 5단계(18장) 풀이, 악어 체스 세 모드의 자동 대국(규칙표 악어 16전 16승), 원숭이 트리 테스트, 뉴런 은닉층 XOR 풀이를 직접 실행했다. `scripts/check_site.py` 오류 없음.

## 2026-11-10 10강 전문가 시스템의 이해와 언플러그드 활동 추가

언플러그드교육 11주차 교안(88장, SHA256 6f855b5a52b277df57f15df445c479b4900460cd69872781d4f4b545930bdd0b)을 `scripts/sync_ai_education_linux.py --chapter lecture10 --engine powerpoint`로 변환했다. 원본 PPTX는 수정하지 않았다. 웹은 원본 38쪽 뒤에 규칙표 악어 체스 활동 1장을 넣은 89쪽이며 주소는 `/lectures/ai-education/lecture10/`, 자료는 `lecture10.json`이다.

- 브라우저가 표시하지 못하는 EMF 그림은 따로 추출하지 않고 PowerPoint가 렌더한 배경에 남긴다. 그림을 뺀 배경용 사본에서는 슬라이드의 `p:timing`도 지운다. 33쪽 온라인 동영상처럼 애니메이션이 지운 그림을 가리키면 PowerPoint가 파일을 열지 못한다.
- 제목 개체가 없는 콤비 규칙 슬라이드의 목차 제목은 `LECTURE10_TITLES`에 적었다. 목차와 검색에만 쓰이고 화면의 글자는 원본 그대로다.
- `restore_spacing`은 PowerPoint가 그려 넣는 자동 번호("1. ")와 탭, 연속 공백이 있는 줄도 원문과 맞춘다.
- 33쪽 유튜브 영상은 표지 그림과 관련 링크로 연결된다.

같은 날 `/alligator-chess/`(Next.js 내보내기)와 `apps/alligator-chess/` 소스를 지웠다. 같은 게임인 `/unplugged-lab/alligator/`만 남기고 옛 주소는 404 화면에서 그곳으로 넘긴다. 스스로 배우는 악어는 Stefan Seegerer의 Schlag das Krokodil처럼 악어 차례에 나올 수 있는 판 37가지를 모두 보여 주고, 수마다 색 화살표와 색 사탕을 둔다. 지면 마지막에 뽑은 사탕을 하나 빼고(그 판이 비면 앞의 판에서도 하나), 이기면 하나 더하며(색마다 3개까지), 사탕이 없는 판에서는 포기한다.

검증: 뷰어 89쪽 가운데 14쪽을 1400px에서 열어 그림 로딩과 글자 위치를 확인했다. 악어 학습 화면에서 25판을 자동으로 두어 사탕 증감과 승률 표시, 다음 판만 보기, 390px 어두운 화면의 가로 넘침 없음을 확인했다. `scripts/check_site.py` 오류 없음.

## 2026-11-10 글자 장평 수정

10강 35쪽 제목이 가로로 134% 늘어나 보였다. 원본 제목 글꼴이 맑은 고딕인데 뷰어는 Freesentation만 쓰면서 맑은 고딕의 폭에 맞추어 늘렸기 때문이다. 변환 스크립트는 Freesentation이 아닌 글꼴의 구간을 Freesentation 7 Bold(굵게) 또는 4 Regular로 바꾸고 그 글꼴의 실제 폭을 적는다. 10강의 제목 54곳이 해당한다.

뷰어는 처음 한 번만 글자 폭을 맞추었는데, 한글 글꼴 조각은 그 뒤에 내려받아질 수 있어 대체 글꼴로 잰 비율이 남는 쪽이 있었다(10강 50쪽 본문 76%). 글꼴 로딩이 끝날 때마다 다시 맞추도록 `document.fonts`의 `loadingdone`에 `fitText`를 걸었다. 10강 89쪽의 글자 구간 451개가 모두 장평 96~104% 안에 있음을 브라우저에서 측정했다.

## 2026-11-10 11강 피지컬 AI 교육 사례와 인공지능 융합 교육 추가

교재 Chapter 9와 Chapter 10 교안 v1(48장, SHA256 93ab2400a7dabcc2371473ca5258ad739baab3085a09cfe3e046ddb096bdd2de)을 `scripts/sync_ai_education_linux.py --chapter lecture11 --engine powerpoint`로 변환했다. 원본 PPTX는 수정하지 않았다. 웹은 활동 7장을 넣은 55쪽이며 주소는 `/lectures/ai-education/lecture11/`, 자료는 `lecture11.json`이다.

- 원본 19쪽의 막대그래프는 PowerPoint가 렌더한 배경에 남긴다. 그래프의 글자는 슬라이드 XML에 없어 투명하게 만들 수 없으므로, 변환 스크립트의 `chart_boxes`가 그래프 영역 안의 글자 구간을 HTML에서 뺀다.
- 원본 20쪽과 22쪽의 유튜브 영상은 표지 그림과 관련 링크로 연결된다.
- 활동은 `js/ai-education-lecture11-labs.js`와 `css/ai-education-lecture11.css`에 있고 Chapter 5의 활동 화면 서식을 함께 쓴다. 모두 수업용으로 단순하게 만든 예시이며 브라우저에서 AI 모델을 실행하지 않는다.

| 원본 쪽 뒤 | 활동 | 내용 |
| --- | --- | --- |
| 7 | 규칙으로 움직이는 장치 | 밝기와 기준값을 바꾸거나 하루를 흘려 보내며 빛 감지 값 < 기준값 규칙과 LED를 본다. 센서를 손으로 가리면 낮에도 LED가 켜진다. |
| 13 | 감지, 판단, 행동 따라가기 | 9 × 6칸 방에서 로봇이 앞의 빈칸을 재고, 기준보다 가까우면 오른쪽으로 돌고, 아니면 한 칸 간다. 한 단계씩 또는 자동으로 실행하고 칸을 눌러 장애물을 바꾼다. |
| 23 | 말을 행동으로 잇는 로봇 | 지시 네 가지 가운데 하나를 고르면 물건 찾기, 지시에서 옮길 물건과 놓을 곳 찾기, 팔의 이동 값 출력이 차례로 나타난다. 물건을 섞어 같은 지시의 움직임을 비교한다. |
| 28 | 스마트 휠체어 따라가기 | 경사를 -25도에서 25도까지 바꾸거나 경사로를 주행한다. 경사를 다섯 가지(-20, -10, 0, 10, 20도)로 나누어 학습한 모델을 가정했고, 의자는 판단한 경사만큼 반대로 움직인다. 교재의 구현을 그대로 옮긴 것이 아니다. |
| 32 | 규칙 카드와 예시 카드 | 색과 모양만 듣고 물건 8개를 규칙 카드와 예시 카드로 한 번씩 분류한다. 규칙 카드는 4개를 맞히고 4개는 분류하지 못한다. 색과 모양이 같은 예시를 찾는 방법은 6개를 맞히고 빨간 블록은 판단이 갈리며 노란 공은 과일로 오판한다. |
| 33 | 센서와 AI, 장치 연결 설계 | 활동 1의 표를 작성하면 감지, 판단, 행동 흐름 그림에 나타난다. 설계 점검 4항목. |
| 47 | 융합 주제 선정과 수업 개요 | 점검 질문 5개에 예, 아니오로 답하고 활동 2의 수업 개요 표를 작성한다. |

검증: 뷰어 55쪽을 1400px와 390px에서 모두 열어 그림 로딩, 글자 장평(96~104%), 활동 화면의 가로 넘침, 스크립트 오류가 없음을 확인했다. 일곱 활동을 Playwright로 직접 실행했다(가림 버튼과 하루 흐름의 LED 변화, 로봇의 단계 실행과 자동 실행, 지시 네 가지의 물건 이동, 경사 14도에서 의자 4도 기울어짐, 카드 두 단계와 비교표, 설계와 주제 기록의 저장과 내려받기). `scripts/check_site.py` 오류 없음.

## 2026-11-30 12강 인공지능과 TPACK, 13강 인공지능 융합수업 추가

교재 Chapter 11 교안 v1(45장, SHA256 5fc33419d57fd6804d2639a08f95f768c5bdbcaae466be6e04de6db8be4b1a9f)과 Chapter 12 교안 v1(49장, SHA256 0b9190364702915df0d71d5a4af9fd6b99c2e0fa0f9e57272170ef0a3231e51f)을 `scripts/sync_ai_education_linux.py --chapter lecture12 --engine powerpoint`, `--chapter lecture13 --engine powerpoint`로 변환했다. 원본 PPTX는 수정하지 않았다. 12강은 활동 5장을 넣은 50쪽, 13강은 활동 6장을 넣은 55쪽이며 주소는 `/lectures/ai-education/lecture12/`, `/lectures/ai-education/lecture13/`, 자료는 `lecture12.json`, `lecture13.json`이다. 11강 쪽의 다른 강의 목록에 12강을 더했다.

- 12강 원본 12쪽과 13강 원본 27쪽의 유튜브 영상은 표지 그림과 관련 링크로 연결된다.
- 활동은 `js/ai-education-lecture12-labs.js`, `js/ai-education-lecture13-labs.js`와 각 CSS 파일에 있고 Chapter 5의 활동 화면 서식을 함께 쓴다. 답과 해설은 학생이 고른 뒤에 나타난다. 기록은 탭의 세션 저장소에 두고 내려받을 수 있으며, 저장소를 쓸 수 없으면 화면은 그대로 동작하고 내려받기를 안내한다.
- 12강 AI-TPACK 표는 같은 탭의 11강 활동 2 기록(`ai-education-lecture11-v1`의 `topic`)을 자동으로 불러오고, 11강에서 내려받은 기록 파일도 읽는다. 13강 설계안은 같은 방식으로 12강 표(`ai-education-lecture12-v1`의 `table`)를 불러온다.
- 700px 이하 화면에서는 작성 표와 점검 표를 한 열로 쌓는다.

| 12강 원본 쪽 뒤 | 활동 | 내용 |
| --- | --- | --- |
| 14 | TPACK 그림에 메모 놓기 | 지형 분류기 수업 메모 8개를 하나씩 읽고 CK, PK, TK, PCK, TCK, TPK, TPACK, XK 가운데 고른다. 고르면 TPACK 그림에 정답 영역과 해설이 나타나고, 끝나면 결과표가 나온다. |
| 37 | 같은 목표, 다른 테크놀로지 | 같은 목표에서 언플러그드 예시 카드, 이미지 분류 도구, 생성형 AI 대화 도구가 기여하는 점을 고르면 TCK, TPK, XK 해설이 나타난다. |
| 39 | 사례 속 TPACK 찾기 | 세 사례에서 가져온 문장 7개마다 TCK, TPK, XK 가운데 고르면 잘된 점인지 보완할 점인지와 해설이 나타난다. |
| 42 | AI-TPACK 표 작성 | 11강 수업 개요를 불러오고 8요소를 작성하며 보완할 지식을 고른다. |
| 43 | TPACK 자기 점검 | 8문항에 1부터 5까지 표시하면 가장 낮은 영역을 보여 주고 까닭과 보완 방법을 적게 한다. 결과는 비교나 평가에 쓰지 않는다. |

| 13강 원본 쪽 뒤 | 활동 | 내용 |
| --- | --- | --- |
| 10 | 설계 순서 놓기 | 설계 단계 카드 5장을 순서대로 놓고 확인하면 자리마다 일치 여부와 단계 설명이 나타난다. |
| 19 | 평가할 수 있는 목표일까 | 목표 문장 8개를 판단하면 해설과 고쳐 쓴 예가 나타난다. |
| 24 | 목표와 평가 증거 짝짓기 | 목표 4개의 평가 증거를 고른 뒤 계획 3개에서 목표, 활동, 평가 가운데 서로 맞지 않는 부분을 찾는다. |
| 32 | AI 사용 전, 중, 후 배치 | 자연재해 수업의 활동 카드 7장을 나누고 확인한다. 확인한 뒤 자리를 바꾸면 다시 확인해야 결과가 나온다. |
| 45 | 융합수업 설계안 작성 | 12강 표를 불러와 10항목을 작성한다. 목표에 이해한다, 활용한다 같은 표현이 있거나 평가 증거가 도구 사용에 머물면 안내가 나타난다. |
| 46 | 루브릭으로 판단해 보기 | 예시 문장 4개를 우수, 보통, 보완 필요로 판단한 뒤 내 설계안을 6기준으로 점검한다. |

검증: 두 뷰어의 모든 쪽을 1440px와 390px에서 열어(`tests/lecture-ui.browser.cjs`) 도구 막대 겹침과 가로 넘침이 없음을 확인했다. 변환 쪽의 그림 로딩과 글자 장평(12강 97.3~102.9%, 13강 98.6~103.8%)을 확인했고, 활동 11개를 Playwright로 직접 실행했다(메모 판단과 결과표, 테크놀로지 비교, 사례 판단, 11강 기록 불러오기와 표 내려받기, 자기 점검의 최저 영역, 설계 순서 확인, 목표 판단, 증거 짝짓기와 맞지 않는 부분 찾기, 전, 중, 후 배치의 재확인, 12강 표 불러오기와 목표 안내, 루브릭 판단). 어두운 화면의 뷰어 표시와 날짜 게이트(`tests/lecture-gate.browser.cjs`)도 확인했다. `scripts/check_site.py` 오류 없음.

## 2026-12-01 12강, 13강 교안 v2 문구 수정

어긋남, 맞물림, 엮다, 출발점, 지점, 들이다, 장면 같은 비유어와 조건 뒤에 효과를 붙인 문장을 고친 교재 Chapter 11 교안 v2(45장, SHA256 641799e1c742cbe9ee6f7119267cae99a0360bb8fd010dd4a69d40c5930f7c35)와 Chapter 12 교안 v2(49장, SHA256 dcb8b69f6daa4e568567b8fc0afcc457493510d85573661533a73901bbd795e0)를 같은 명령(`--engine powerpoint`)으로 다시 변환했다. 쪽 수, 활동 위치, 그림은 그대로다.

- 웹 활동 문구도 같은 기준으로 고쳤다. 12강 사례 판단의 결과 표시는 잘된 점과 보완할 점, 13강 증거 짝짓기의 두 번째 단계는 맞지 않는 부분 찾기로 바꾸었다.
- 13강 첫 절 제목을 AI 활용 융합수업 설계 절차로 바꾸고 활동 소개 문구를 고쳤다.

검증: 두 뷰어의 글자 장평(12강 97.3~102.9%, 13강 98.6~103.8%)을 다시 확인하고 활동 11개를 Playwright로 다시 실행했다. `scripts/check_site.py` 오류 없음, 단위 시험 통과.
