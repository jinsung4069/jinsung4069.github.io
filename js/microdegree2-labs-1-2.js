/* 과정2 1주차, 개강식 및 오리엔테이션: activity slides. Figures and wording follow the slides they come after. */
(()=>{
 'use strict';
 const L=window.ceLabs;if(!L)return;

 L.add('c2OutputsMatch','match',{hint:'8주 동안 만드는 결과물과 그 결과물을 내는 주차를 짝지어 봅니다.',leftTitle:'주차',rightTitle:'결과물',seed:3,pairs:[
  {left:'2주차',right:'교과융합 단원 구상안과 평가 루브릭'},{left:'3~7주차',right:'교과별 차시 설계'},
  {left:'7주차까지',right:'3~5차시 프로젝트 수업안'},{left:'8주차',right:'마이크로티칭, 합반 발표와 프로젝트 포트폴리오'}]});

 L.add('c2NewsQuiz','quiz',{hint:'AI 동향 새 소식에서 본 모델, 교실 도구, 국내 소식을 확인합니다.',closing:'날짜와 수치는 2026년 12월 4일까지 나온 공식 발표 기준이며 이후 바뀔 수 있습니다.',questions:[
  {q:'수업 자료에 AI 도구를 소개할 때 오래 쓸 수 있는 방법은 무엇일까요?',short:'수업 자료에 적을 내용',choices:['모델 이름 적기','기능과 이용 조건 적기','가장 최신 모델만 소개하기'],answer:1,why:'몇 주 사이에 앱의 기본 모델이 바뀌므로 모델 이름보다 기능과 이용 조건을 적습니다.'},
  {q:'Claude Fable 5.2와 같은 모델이지만 검증받은 기관에만 제공되는 모델은 무엇일까요?',short:'검증 기관에만 제공되는 모델',choices:['Claude Mythos 5.2','Gemini 4 Carbon','Gemini 4 Neon'],answer:0,why:'Fable 5.2와 Mythos 5.2는 같은 기반 모델이며 Mythos는 보안과 생명과학 분야의 검증 기관에만 제공됩니다.'},
  {q:'2026년 11월부터 Google Classroom 과제에 넣을 수 있게 된 AI 학습 기능은 무엇일까요?',short:'Classroom 과제의 AI 학습 기능',choices:['Guided Learning','Deep Research','Gemini Live'],answer:0,why:'교사가 과제에 Guided Learning을 넣으면 학생의 진행 상황과 대화 기록을 볼 수 있습니다. 학생과 보호자에게 미리 알리고 학교의 관리자 설정을 확인합니다.'},
  {q:'교육부가 11월 21일부터 12월 5일까지 기업 사옥에서 연 공동연수의 대상은 누구일까요?',short:'교사 역량 강화 공동연수 대상',choices:['AI·융합교육 교사연구회 교사와 시도교육청 담당자','AI 중점학교 학생과 보호자','교원양성대학 예비교사와 교수'],answer:0,why:'약 240명이 마이크로소프트, 구글, 아마존웹서비스의 사옥에서 AI 도구로 수업 자료를 만드는 실습형 연수입니다.'},
  {q:'2026년 11월 28일 성과공유회에서 운영 성과를 나눈 AI 중점학교는 몇 곳일까요?',short:'성과를 나눈 AI 중점학교 수',choices:['730교','1,141교','2,000교'],answer:1,why:'1,141교가 정보 수업 시간 확대, AI 기반 교과 융합교육 같은 운영 성과를 나누었고 우수사례 공모전 10교가 교육부 장관상을 받았습니다.'}]});

 L.add('c2FrameworkMatch','match',{hint:'국제 AI 역량 기준과 그 기준의 특징을 짝지어 봅니다.',leftTitle:'기준',rightTitle:'특징',seed:9,pairs:[
  {left:'UNESCO 교사 AI 역량',right:'영역 5개, AI 교수법과 전문성 개발 영역 포함'},{left:'UNESCO 학생 AI 역량',right:'영역 4개, AI 시스템 설계 영역 포함'},
  {left:'OECD와 EU AI 리터러시',right:'역량 19개, AI와 함께하기와 AI 관리하기 영역'},{left:'PISA 2029 MAIL',right:'15세 학생의 미디어와 AI 리터러시 평가'}]});

 const DOMAINS=[
  {id:'human',label:'인간 중심 사고방식',sub:'2주차 오전'},{id:'ethics',label:'AI 윤리',sub:'3주차'},
  {id:'basics',label:'AI 기초와 활용',sub:'3주차'},{id:'pedagogy',label:'AI 교수법',sub:'2주차 오후, 3~7주차'},
  {id:'growth',label:'전문성 개발',sub:'8주차'}];

 L.add('c2CompetencyCheck','checklist',{hint:'UNESCO 교사 AI 역량 표를 떠올리며 영역마다 지금 나의 수준을 표시합니다. 습득에 이르지 않았다고 느끼는 영역은 아직에 표시합니다.',head:['영역','확인할 모습'],scale:['창조','심화','습득','아직'],
  lowest:'[8주 동안 먼저 키울 영역 후보]',allGood:'모든 영역을 창조 수준으로 표시했습니다. 동료와 나눌 수업 사례를 떠올려 보세요.',items:[
  {label:'인간 중심 사고방식',question:'사람의 주체성과 책임을 지키며 AI의 제안을 판단한다'},{label:'AI 윤리',question:'윤리 원칙에 따라 AI를 안전하고 책임 있게 쓴다'},
  {label:'AI 기초와 활용',question:'AI의 원리를 알고 수업과 업무에 도구를 쓴다'},{label:'AI 교수법',question:'AI를 수업 설계와 교수법에 엮어 쓴다'},
  {label:'전문성 개발',question:'AI로 배우고 동료와 함께 수업을 개선한다'}]});

 L.add('c2GoalPick','pick',{hint:'8주 동안 가장 키우고 싶은 영역을 정합니다. 영역 아래에는 그 영역을 주로 다루는 주차가 있습니다.',options:DOMAINS,
  reasonLabel:'어느 주차에서 무엇을 해 볼지 한 문장으로 적어 봅니다.',after:'목표를 적었습니다. 이 탭을 닫으면 지워지므로 따로 메모해 두고 8주차 성찰에서 다시 확인합니다.'});
})();
