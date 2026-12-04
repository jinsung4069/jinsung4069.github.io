/* 과정2 2주차, AI융합교육의 이해: activity slides. Wording follows the slides they come after. */
(()=>{
 'use strict';
 const L=window.ceLabs;if(!L)return;

 L.add('c2AcceptPick','pick',{hint:'최근 업무에서 AI의 제안을 받았던 장면을 떠올리고 그때 어떤 방식으로 받아들였는지 선택해 봅니다.',columns:3,options:[
  {id:'as-is',label:'그대로 받아들이기',sub:'제안을 최종 결과물로 사용'},
  {id:'revise',label:'제안을 고쳐 쓰기',sub:'제안을 바탕으로 손봐 완성'},
  {id:'decide',label:'참고하고 직접 결정하기',sub:'최종 판단은 스스로'}],
  reasonLabel:'어떤 업무였는지와 그렇게 한 까닭을 한 문장으로 적어 봅니다.',
  after:'선택을 기록했습니다. 같은 교사도 업무에 따라 다른 방식을 쓰므로 어느 쪽이 늘 옳다고 말하기는 어렵습니다.'});

 L.add('c2JudgeSort','sort',{hint:'교사의 일상 업무를 AI에게 맡길 일과 교사가 판단할 일로 나누어 봅니다. 확인하면 카드마다 함께 생각할 이유가 나옵니다.',soft:true,bins:[
  {id:'ai',label:'AI에게 맡길 일',sub:'여러 안과 초안 받기'},{id:'teacher',label:'교사가 판단할 일',sub:'최종 판단과 책임'}],cards:[
  {id:'j1',label:'단원 활동 아이디어 받기',sub:'수업 준비',answer:'ai',why:'여러 안을 받아 비교하는 일은 맡길 수 있습니다. 어느 안을 쓸지는 교사가 판단합니다.'},
  {id:'j2',label:'우리 반에 맞는 활동 정하기',sub:'수업 준비',answer:'teacher',why:'학생의 수준과 교실 상황을 아는 교사가 정합니다.'},
  {id:'j3',label:'안내문 문장 다듬기',sub:'안내문 작성',answer:'ai',why:'표현을 다듬은 초안은 맡길 수 있습니다. 보내기 전에 교사가 다시 읽습니다.'},
  {id:'j4',label:'학부모께 보낼 내용 확정하기',sub:'안내문 작성',answer:'teacher',why:'무엇을 보낼지와 그 책임은 교사에게 있습니다.'},
  {id:'j5',label:'평가 기준 예시 받아 보기',sub:'평가 설계',answer:'ai',why:'예시를 받아 참고하는 일은 맡길 수 있습니다.'},
  {id:'j6',label:'활동에 적용할 평가 기준 정하기',sub:'평가 설계',answer:'teacher',why:'평가 기준은 수업 목표와 학생에게 미칠 영향을 아는 교사가 정합니다.'},
  {id:'j7',label:'학생 상담 내용을 넣어 대응 문장 만들기',sub:'학급 운영',answer:'teacher',why:'학생 이름과 상담 내용은 AI에 입력하지 않습니다. 상황에 맞는 반응은 교사가 정합니다.'}]});

 L.add('c2TypeSort','sort',{hint:'뜻과 수업의 예를 AI 내용교육, 활용교육, 융합교육으로 나누어 봅니다.',bins:[
  {id:'content',label:'AI 내용교육',sub:'AI를 배움'},{id:'use',label:'AI 활용교육',sub:'AI로 배움'},{id:'fusion',label:'AI융합교육',sub:'AI로 교과 문제 해결'}],cards:[
  {id:'t1',label:'AI의 개념과 원리, 기술, 영향 이해',sub:'뜻',answer:'content',why:'AI 자체를 배우고 관련 기능과 태도를 기르는 교육입니다.'},
  {id:'t2',label:'언플러그드 활동으로 지도학습과 비지도학습 배우기',sub:'수업의 예',answer:'content',why:'컴퓨터 없이 AI의 학습 방식을 배우는 AI 내용교육의 예입니다.'},
  {id:'t3',label:'AI를 교육의 도구와 매체로 사용',sub:'뜻',answer:'use',why:'AI를 수업의 도구로 쓰는 교육입니다.'},
  {id:'t4',label:'미술 수업에서 AI 그리기 도구로 그림 그리기',sub:'수업의 예',answer:'use',why:'그리기 도구로 AI를 쓰는 AI 활용교육의 예입니다.'},
  {id:'t5',label:'AI의 원리와 도구로 교과 문제를 새로운 관점에서 해결',sub:'뜻',answer:'fusion',why:'AI의 원리, 기술, 도구를 바탕으로 교과의 내용과 문제를 해결하는 교육입니다.'},
  {id:'t6',label:'과학 수업에서 의사결정 트리로 동물 분류',sub:'수업의 예',answer:'fusion',why:'의사결정 트리의 원리로 과학의 분류 문제를 다루는 AI융합교육의 예입니다.'}]});

 L.add('c2FusionSort','sort',{hint:'수업 장면을 내용적 융합과 방법적 융합으로 나누어 봅니다. 같은 도구라도 수업 목표에 따라 융합 방식이 달라집니다.',bins:[
  {id:'content',label:'내용적 융합',sub:'교과 문제 해결에 AI의 원리와 기술 사용'},{id:'method',label:'방법적 융합',sub:'교과 내용 학습에 AI 도구 사용'}],cards:[
  {id:'f1',label:'지리 정보 분석에 AI 분류 기법 사용',answer:'content',why:'교과의 문제를 AI의 기법으로 해결하는 내용적 융합입니다.'},
  {id:'f2',label:'과학 수업에서 AI 플랫폼으로 식물 분류 학습',answer:'method',why:'AI 플랫폼을 교과 내용을 배우는 방법으로 쓰는 방법적 융합입니다.'},
  {id:'f3',label:'이미지 분류 도구로 식물 사진을 분류하며 식물의 특징 배우기',answer:'method',why:'목표가 식물의 특징이므로 도구는 배우는 방법입니다.'},
  {id:'f4',label:'분류 결과가 달라지는 이유를 탐구하며 AI의 원리까지 이해',answer:'content',why:'학습 자료와 연결해 AI의 원리까지 다루므로 내용적 융합입니다.'},
  {id:'f5',label:'학생이 교과 내용과 AI의 원리를 함께 배움',answer:'content',why:'내용적 융합에서 학생이 배우는 내용입니다.'},
  {id:'f6',label:'다루는 AI 원리가 학생 수준에 맞는지 교사가 확인',answer:'content',why:'AI의 원리를 가르치는 내용적 융합에서 교사가 확인할 내용입니다.'},
  {id:'f7',label:'교과 목표에 그 도구가 필요한지 교사가 확인',answer:'method',why:'도구로 교과 내용을 배우는 방법적 융합에서 교사가 확인할 내용입니다.'}]});

 L.add('c2ActivityMatch','match',{hint:'AI융합 수업의 학습활동과 수업 장면을 짝지어 봅니다.',leftTitle:'학습활동',rightTitle:'수업 장면',seed:4,pairs:[
  {left:'AI 이해',right:'언플러그드 활동으로 지도학습과 비지도학습 배우기'},
  {left:'AI 체험',right:'AI 그리기 도구로 그림 그리기'},
  {left:'AI 활용',right:'Teachable Machine으로 마스크 착용 판별 프로그램 만들기'},
  {left:'AI 개발',right:'쓰레기 분류 시스템 만들기'},
  {left:'AI 판단',right:'딥페이크 앱 사용의 문제점 토의'}]});

 L.add('c2RoleMatch','match',{hint:'생성형 AI가 수업에서 맡는 역할과 교사가 살필 위험을 짝지어 봅니다.',leftTitle:'역할',rightTitle:'교사가 살필 위험',seed:9,pairs:[
  {left:'멘토',right:'오류가 섞인 피드백을 학생이 검토 없이 수용'},
  {left:'튜터',right:'주제마다 들쭉날쭉한 지식, 그럴듯한 오답'},
  {left:'코치',right:'학생에게 맞지 않는 조언 방식, 틀린 조언'},
  {left:'팀원',right:'오류, 모둠원과 어긋나는 의견'},
  {left:'학생',right:'틀린 내용 고집, 가르치며 배우는 효과 감소'},
  {left:'시뮬레이터',right:'실제와 맞지 않는 상황'},
  {left:'도구',right:'작업과 함께 생각까지 AI에 맡김'}]});

 L.add('c2BeforeCheck','checklist',{hint:'AI를 넣으려는 내 교과 차시를 떠올리며 항목마다 답해 봅니다. 다음 장의 차시 분석에서 그대로 씁니다.',head:['확인할 내용','내 차시의 상태'],scale:['그렇다','부분적','아니다, 모름'],
  lowest:'[먼저 확인할 내용]',allGood:'모든 항목을 확인했습니다. 다음 장의 차시 분석에서 근거로 씁니다.',items:[
  {label:'교과 목표',question:'차시의 목표가 분명하다'},
  {label:'AI의 필요성',question:'그 목표에 AI가 필요하다'},
  {label:'학생의 판단',question:'학생이 직접 생각하고 판단하는 부분이 있다'},
  {label:'결과 검토',question:'AI 결과를 검토할 사람이 정해져 있다'},
  {label:'계정과 개인정보',question:'계정과 개인정보 문제를 점검했다'},
  {label:'받아들이는 방식',question:'결과를 그대로 쓸지, 고쳐 쓸지, 참고만 할지 정했다'}]});

 L.add('c2CodingSort','sort',{hint:'카드를 전통적인 코딩과 바이브 코딩으로 나누어 봅니다.',columns:2,bins:[
  {id:'classic',label:'전통적인 코딩'},{id:'vibe',label:'바이브 코딩'}],cards:[
  {id:'c1',label:'코드를 직접 작성',sub:'입력',answer:'classic',why:'사람이 프로그래밍 언어로 코드를 씁니다.'},
  {id:'c2',label:'자연어로 요청',sub:'입력',answer:'vibe',why:'만들고 싶은 것을 우리말로 설명합니다.'},
  {id:'c3',label:'구현과 세부 사항을 사람이 작성',sub:'역할',answer:'classic',why:'세부 구현까지 사람이 맡습니다.'},
  {id:'c4',label:'필요한 것을 설명하고 결과 검토',sub:'역할',answer:'vibe',why:'사람은 설명하고 결과를 검토하며 코드는 AI가 만듭니다.'},
  {id:'c5',label:'문법과 프로그래밍 언어 숙련',sub:'필요한 능력',answer:'classic',why:'코드를 직접 쓰려면 문법을 익혀야 합니다.'},
  {id:'c6',label:'만들려는 것을 구체적으로 이해하는 힘',sub:'필요한 능력',answer:'vibe',why:'무엇을 만들지 구체적으로 아는 사람이 정확한 요청을 씁니다.'},
  {id:'c7',label:'코드를 고치며 반복',sub:'수정',answer:'classic',why:'오류가 나면 코드를 직접 고칩니다.'},
  {id:'c8',label:'요청을 다듬으며 반복',sub:'수정',answer:'vibe',why:'결과를 보고 요청 문장을 고쳐 다시 요청합니다.'}]});

 L.add('c2VibeLimitSort','sort',{hint:'바이브 코딩으로 할 수 있는 일과 아직 어려운 일을 나누어 봅니다.',columns:2,bins:[
  {id:'can',label:'할 수 있는 일'},{id:'hard',label:'어려운 일'}],cards:[
  {id:'v1',label:'아이디어를 빠르게 작동하는 형태로 만들기',answer:'can',why:'요청만으로 생각을 작동하는 화면으로 옮길 수 있습니다.'},
  {id:'v2',label:'작은 시제품을 짧은 시간에 만들기',answer:'can',why:'수업에 쓸 작은 도구는 짧은 시간에도 만들 수 있습니다.'},
  {id:'v3',label:'전공자가 아니어도 개발 과정 경험하기',answer:'can',why:'코드를 몰라도 기획, 요청, 확인, 수정을 직접 거칩니다.'},
  {id:'v4',label:'결과를 보며 조금씩 고쳐 나가기',answer:'can',why:'결과를 보고 요청을 다듬는 방식이 바이브 코딩의 기본입니다.'},
  {id:'v5',label:'안정성과 확장성을 갖춘 운영 수준의 결과물',answer:'hard',why:'많은 사람이 오래 쓰는 서비스는 설계와 점검이 더 필요합니다.'},
  {id:'v6',label:'여러 기능이 얽힌 복잡한 구조 설계',answer:'hard',why:'기능이 얽힐수록 요청만으로 구조를 바로잡기 어렵습니다.'},
  {id:'v7',label:'보안이 검증된 결과물',answer:'hard',why:'보안은 따로 검증해야 하는 영역입니다.'},
  {id:'v8',label:'코드를 이해하며 오래 유지하고 확장하는 일',answer:'hard',why:'만든 사람이 코드를 이해하지 못하면 오래 고쳐 쓰기 어렵습니다.'}]});

 L.add('c2PrincipleMatch','match',{hint:'요청할 때 지킬 원칙과 요청에 덧붙일 문장을 짝지어 봅니다. 3주차 실습에서 그대로 씁니다.',leftTitle:'원칙',rightTitle:'요청에 덧붙일 문장',seed:6,pairs:[
  {left:'추측 숨기지 않기',right:'이 요청에서 네가 임의로 정한 부분이 있으면 먼저 알려 줘.'},
  {left:'덧붙이지 않기',right:'요청한 것만 만들고 더 필요해 보이는 것은 만들지 말고 알려만 줘.'},
  {left:'필요한 부분만 고치기',right:'다른 부분은 그대로 두고 이 부분만 고쳐 줘.'},
  {left:'성공 기준 정하기',right:'이 결과가 잘 만들어졌는지 확인할 방법을 함께 알려 줘.'}]});
})();
