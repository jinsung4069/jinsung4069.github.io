/* 과정2 3주차, 생성형 AI 도구 실습: activity slides. Wording follows the slides they come after. */
(()=>{
 'use strict';
 const L=window.ceLabs;if(!L)return;
 const esc=L.esc;

 L.add('c3StepOrder','order',{hint:'단원 확인 퀴즈를 만드는 열 단계를 개발 순서대로 놓아 봅니다. 확인하면 단계 번호가 나타납니다.',columns:5,seed:13,from:'기획',to:'배포',items:[
  {key:'1단계',label:'문제 정의',sub:'누가 어떤 문제를 겪는지'},{key:'2단계',label:'목적과 핵심 기능',sub:'만들 기능 줄이기'},
  {key:'3단계',label:'작동 과정',sub:'입력, 처리, 출력'},{key:'4단계',label:'화면 흐름',sub:'시작, 문항, 결과'},
  {key:'5단계',label:'데이터베이스',sub:'data 시트의 열'},{key:'6단계',label:'디자인 기준',sub:'색, 글자, 버튼'},
  {key:'7단계',label:'백엔드',sub:'Code.gs'},{key:'8단계',label:'프론트엔드',sub:'Index.html'},
  {key:'9단계',label:'시트 연결 확인',sub:'응답이 쌓이는지'},{key:'10단계',label:'배포와 검증',sub:'주소로 공유'}]});

 L.add('c3FeatureSort','sort',{hint:'단원 확인 퀴즈에 넣을 기능을 핵심 기능, 보조 기능, 넣지 않는 기능으로 나누어 봅니다.',bins:[
  {id:'core',label:'핵심 기능',sub:'없으면 안 되는 기능'},{id:'extra',label:'보조 기능',sub:'있으면 좋은 기능'},{id:'none',label:'넣지 않는 기능',sub:'처음부터 빼는 기능'}],cards:[
  {id:'p1',label:'문항에 응답하기',answer:'core',why:'퀴즈의 목적을 이루는 데 꼭 필요한 기능입니다.'},
  {id:'p2',label:'채점 결과 보여 주기',answer:'core',why:'학생이 스스로 확인하려면 결과가 보여야 합니다.'},
  {id:'p3',label:'응답을 시트에 저장하기',answer:'extra',why:'교사가 학급 전체의 이해 정도를 볼 때 씁니다.'},
  {id:'p4',label:'처음부터 다시 하기',answer:'extra',why:'있으면 좋지만 없어도 퀴즈는 작동합니다.'},
  {id:'p5',label:'로그인',answer:'none',why:'계정 관리가 늘고 개인정보가 생기므로 처음부터 넣지 않습니다.'},
  {id:'p6',label:'채팅',answer:'none',why:'단원 확인이라는 목적과 거리가 멀어 넣지 않습니다.'},
  {id:'p7',label:'결제',answer:'none',why:'수업용 퀴즈에는 필요하지 않습니다.'},
  {id:'p8',label:'이름과 전화번호 수집',answer:'none',why:'학급 전체의 경향을 보는 퀴즈이므로 개인정보를 받지 않습니다.'}]});

 L.add('c3IpoSort','sort',{hint:'퀴즈가 하는 일을 입력, 처리, 출력으로 나누어 봅니다.',bins:[
  {id:'in',label:'입력',sub:'학생이 넣는 것'},{id:'proc',label:'처리',sub:'프로그램이 하는 일'},{id:'out',label:'출력',sub:'보여 주고 남기는 것'}],cards:[
  {id:'i1',label:'6문항에서 보기를 하나씩 선택',answer:'in',why:'학생이 퀴즈에 넣는 정보입니다.'},
  {id:'i2',label:'다음 버튼 누르기',answer:'in',why:'학생의 조작도 입력입니다.'},
  {id:'i3',label:'선택한 보기를 정답과 비교',answer:'proc',why:'입력을 받아 프로그램이 판단하는 일입니다.'},
  {id:'i4',label:'맞은 문항 수 세기',answer:'proc',why:'비교한 결과로 계산하는 일입니다.'},
  {id:'i5',label:'맞은 문항 수와 해설 보여 주기',answer:'out',why:'처리한 결과를 학생에게 보여 줍니다.'},
  {id:'i6',label:'응답을 data 시트에 기록',answer:'out',why:'처리한 결과를 저장소에 남기는 일도 출력입니다.'}]});

 L.add('c3ColumnSort','sort',{hint:'data 시트에 저장할 정보와 저장하지 않을 정보를 나누어 봅니다.',columns:2,bins:[
  {id:'keep',label:'저장하는 정보'},{id:'drop',label:'저장하지 않는 정보'}],cards:[
  {id:'d1',label:'응답한 시각',sub:'날짜와 시간',answer:'keep',why:'응답 시각으로 수업마다 결과를 나누어 봅니다.'},
  {id:'d2',label:'문항 1~6의 응답',sub:'A~D',answer:'keep',why:'어느 문항을 많이 틀렸는지 보려면 응답이 필요합니다.'},
  {id:'d3',label:'맞은 문항 수',sub:'숫자',answer:'keep',why:'학급 전체의 이해 정도를 빠르게 봅니다.'},
  {id:'d4',label:'학생 이름',answer:'drop',why:'학급 전체의 경향을 보는 퀴즈이므로 이름 없이도 충분합니다.'},
  {id:'d5',label:'전화번호',answer:'drop',why:'퀴즈에 필요하지 않은 개인정보는 처음부터 받지 않습니다.'}]});

 L.add('c3DeployQuiz','quiz',{hint:'오류가 났을 때와 배포한 뒤에 할 일을 확인합니다.',closing:'메뉴 이름과 화면은 서비스가 바뀌면 달라질 수 있습니다.',questions:[
  {q:'빨간 오류 메시지가 나오면 먼저 할 일은?',short:'오류 메시지가 나올 때',choices:['메시지를 해석해 코드를 직접 고친다','메시지를 그대로 복사해 Gemini에 붙여 넣는다','처음부터 다시 만든다'],answer:1,why:'메시지를 이해하지 못해도 그대로 붙여 넣고 고쳐 달라고 요청합니다. 대부분 이렇게 해결됩니다.'},
  {q:'수정을 요청할 때 함께 적을 문장은?',short:'수정 요청에 덧붙일 문장',choices:['다른 부분은 그대로 두고 이 부분만 고쳐 줘.','전체 코드를 새로 짜 줘.','더 좋아 보이는 기능도 넣어 줘.'],answer:0,why:'잘 되던 부분이 바뀌지 않게 하는 문장입니다.'},
  {q:'웹 앱을 배포할 때 실행 계정은 누구로 할까요?',short:'웹 앱의 실행 계정',choices:['교사 본인','학생 계정','접속하는 모든 사람'],answer:0,why:'실행 계정은 교사 본인으로 하고 접속 범위는 우리 반 계정 상황에 맞게 정합니다.'},
  {q:'코드를 고친 뒤 같은 주소에 반영하려면?',short:'수정한 코드의 반영',choices:['새 배포를 만들어 새 주소를 받는다','배포 관리에서 수정을 누르고 새 버전으로 올린다','저장만 하면 바로 반영된다'],answer:1,why:'배포 관리에서 새 버전으로 올려야 같은 주소에 반영됩니다.'},
  {q:'학생 응답이 쌓이는지는 어디에서 확인할까요?',short:'응답이 쌓이는 곳',choices:['Apps Script 편집기','스프레드시트의 data 시트','Gemini 대화창'],answer:1,why:'응답은 data 시트에 한 줄씩 쌓입니다. 다른 기기에서 응답한 뒤에도 쌓이는지 확인합니다.'}]});

 L.add('c3ToolSort','sort',{hint:'공유 방법, 유의할 점, 어울리는 경우를 도구별로 나누어 봅니다.',bins:[
  {id:'canva',label:'Canva AI'},{id:'studio',label:'Google AI Studio'},{id:'canvas',label:'Gemini Canvas'}],cards:[
  {id:'o1',label:'게시하기로 주소와 비밀번호 설정',sub:'공유',answer:'canva',why:'Canva AI는 게시하기에서 주소와 비밀번호를 정합니다.'},
  {id:'o2',label:'배포, 파일로 내려받기',sub:'공유',answer:'studio',why:'Google AI Studio는 배포하거나 파일로 내려받습니다.'},
  {id:'o3',label:'공유 및 내보내기에서 링크 복사',sub:'공유',answer:'canvas',why:'Gemini Canvas는 공유 및 내보내기에서 링크를 복사합니다.'},
  {id:'o4',label:'공개 범위 설정 확인',sub:'유의할 점',answer:'canva',why:'게시한 결과물을 누가 볼 수 있는지 확인합니다.'},
  {id:'o5',label:'공유 결과물의 호출이 내 사용량에 포함',sub:'유의할 점',answer:'studio',why:'공유한 결과물을 쓰는 만큼 만든 사람의 사용량이 늘어 비용이 생길 수 있습니다.'},
  {id:'o6',label:'링크를 받은 사람이 내용 수정 가능',sub:'유의할 점',answer:'canvas',why:'링크를 나누기 전에 수정 가능 여부를 생각합니다.'},
  {id:'o7',label:'교실 배포까지 간단히 마치고 싶을 때',sub:'어울리는 경우',answer:'canva',why:'교육용 계정과 게시 기능으로 교실 배포가 간단합니다.'},
  {id:'o8',label:'기능을 넓혀 보고 싶을 때',sub:'어울리는 경우',answer:'studio',why:'화면과 서버가 함께 있는 웹 앱을 만듭니다.'},
  {id:'o9',label:'오류 대응까지 경험하고 싶을 때',sub:'어울리는 경우',answer:'canvas',why:'콘솔 표시로 오류를 보고 다시 요청하는 과정을 경험합니다.'}]});

 // The quick-practice request of the slide, filled with the learner's own unit. Nothing typed here leaves the browser.
 L.style(`.md-lab .c3-form{display:grid;grid-template-columns:4.6em minmax(0,1fr);align-items:center;gap:.45em .6em;font-size:.86em}
.md-lab .c3-form label{color:#2c478f;font-weight:800}.md-lab .c3-form select{width:100%;min-width:0}
.md-lab .c3-area{flex:1;min-height:0;width:100%;padding:.5em .7em;border:1px solid #9fb0dc;border-radius:.5em;background:#fff;color:#1c2c4c;font:inherit;font-size:.82em;line-height:1.45;resize:none}
.md-lab .c3-out{flex:1;min-height:0;overflow:auto;margin:0;padding:.6em .8em;border:1px solid #b9c6e6;border-radius:.5em;background:#fff;font-size:.76em;line-height:1.5;white-space:pre-wrap}
.md-lab .c3-out mark{padding:0 .15em;border-radius:.2em;background:#fff1c7;color:inherit}`);
 const GRADES={'초등학교':6,'중학교':3,'고등학교':3};
 const prompt=(st,html)=>{
  const fill=(value,blank)=>{const v=value.trim();return html?(v?`<mark>${esc(v)}</mark>`:blank):(v||blank)};
  const lines=[`아래 조건을 만족하는 ${html?`<mark>${esc(st.level)}</mark>`:st.level} ${fill(st.grade,'____')}학년 ${fill(st.unit,'______')} 단원 확인 퀴즈를 만들어 줘.`,
   '- 이 퀴즈의 목적은 학생이 단원에서 배운 내용을 스스로 확인하는 것이며 성적을 매기는 용도는 아니야.',
   '- 퀴즈는 별도의 설치 없이 웹 브라우저에서 바로 열어 사용할 수 있으면 좋겠어.',
   '- 문항은 이 요청 끝에 붙인 학습 내용 안에서만 내고 문항마다 정답과 해설을 함께 만들어 줘.',
   '- 문항 수는 6개, 각 문항은 4지 선다로 하고 보기를 선택하면 정답 여부와 해설을 보여 줘.',
   '- 마지막 화면에는 맞은 문항 수와 틀린 문항의 해설을 다시 보여 줘.',
   '- 이 요청에서 네가 임의로 정한 부분이 있으면 먼저 알려 줘.','',
   '[학습 내용]',fill(st.content,'(교과서의 학습 내용을 여기에 붙여 넣기)')];
  return lines.map(line=>html&&!line.includes('<mark>')?esc(line):line).join('\n');
 };
 async function copyText(text){
  try{await navigator.clipboard.writeText(text);return true}catch{}
  const area=document.createElement('textarea');area.value=text;area.setAttribute('readonly','');area.style.cssText='position:fixed;left:-99em';document.body.append(area);area.select();
  let ok=false;try{ok=document.execCommand('copy')}catch{}area.remove();return ok;
 }
 L.add('c3PromptBuild','custom',{
  hint:'학교급, 학년, 단원을 고르고 학습 내용을 붙여 넣습니다. 오른쪽의 빠른 실습 프롬프트는 어느 도구에서나 같이 씁니다.',
  body:`<div class="md-split" style="--split:1fr 1.25fr"><div class="md-panel"><h3>내 단원</h3><div class="c3-form">
    <label for="c3-pb-level">학교급</label><select id="c3-pb-level" data-f="level">${Object.keys(GRADES).map(v=>`<option>${v}</option>`).join('')}</select>
    <label for="c3-pb-grade">학년</label><select id="c3-pb-grade" data-f="grade"></select>
    <label for="c3-pb-unit">단원</label><input class="md-text" id="c3-pb-unit" data-f="unit" type="text" maxlength="40" autocomplete="off" placeholder="단원 이름">
   </div><label for="c3-pb-content" style="font-size:.86em;color:#2c478f;font-weight:800">학습 내용</label><textarea class="c3-area" id="c3-pb-content" data-f="content" placeholder="교과서의 학습 내용을 붙여 넣습니다. 학생 이름 같은 개인정보는 넣지 않습니다."></textarea></div>
   <div class="md-panel"><h3>빠른 실습 프롬프트</h3><p class="c3-out" id="c3-pb-out"></p></div></div>`,
  state:()=>L.memory.get('c3PromptBuild')||{level:'초등학교',grade:'',unit:'',content:''},
  render(ui,st,reset){
   ui.action('프롬프트 복사',async()=>ui.say(await copyText(prompt(st,false))?'프롬프트를 복사했습니다. Canva AI, Google AI Studio, Gemini Canvas의 입력 칸에 붙여 넣으세요.':'복사하지 못했습니다. 오른쪽 글을 끌어서 선택해 복사해 주세요.','good'),true);
   ui.action('처음 값으로',()=>{L.memory.set('c3PromptBuild',null);reset()});
   const grade=ui.q('#c3-pb-grade');
   function grades(){const n=GRADES[st.level]||6;if(Number(st.grade)>n)st.grade='';grade.innerHTML=`<option value="">고르기</option>${Array.from({length:n},(_,i)=>`<option>${i+1}</option>`).join('')}`;grade.value=st.grade}
   function draw(){
    ui.q('#c3-pb-out').innerHTML=prompt(st,true);L.memory.set('c3PromptBuild',st);
    const left=[['grade','학년'],['unit','단원'],['content','학습 내용']].filter(([k])=>!st[k].trim()).map(([,name])=>name);
    ui.say(left.length?`비어 있는 칸: ${left.join(', ')}`:'프롬프트가 완성되었습니다. 결과를 받은 뒤 AI가 임의로 정한 부분부터 확인합니다.',left.length?'':'good');
   }
   grades();
   ui.all('[data-f]').forEach(el=>{el.value=st[el.dataset.f];el.oninput=()=>{st[el.dataset.f]=el.value;if(el.dataset.f==='level')grades();draw()}});
   draw();
  }});

 L.add('c3ResultSort','sort',{hint:'기준을 그저 작동하는 결과와 교육적으로 써도 되는 결과로 나누어 봅니다.',columns:2,bins:[
  {id:'works',label:'그저 작동하는 결과'},{id:'teach',label:'교육적으로 써도 되는 결과'}],cards:[
  {id:'r1',label:'AI가 생성',answer:'works',why:'AI가 만들었다는 사실만으로는 수업에 써도 되는지 알 수 없습니다.'},
  {id:'r2',label:'형식을 갖춤',answer:'works',why:'문항과 보기의 형식이 맞아도 내용이 맞는지는 따로 확인합니다.'},
  {id:'r3',label:'화면에 잘 표시',answer:'works',why:'화면이 잘 보이는 것은 작동한다는 뜻입니다.'},
  {id:'r4',label:'학생에게 주는 영향을 살핌',answer:'teach',why:'학생이 이 결과로 무엇을 배우고 어떻게 느낄지 봅니다.'},
  {id:'r5',label:'오해나 편견을 강화하지 않음',answer:'teach',why:'정답과 해설, 예문이 오해를 낳지 않는지 확인합니다.'},
  {id:'r6',label:'교사가 자신의 말로 설명 가능',answer:'teach',why:'교사가 설명할 수 있어야 수업에서 책임지고 씁니다.'}]});

 L.add('c3ReviewCheck','checklist',{hint:'오늘 만든 퀴즈를 떠올리며 항목마다 답해 봅니다. 교과별 수업 설계에서도 같은 기준으로 확인합니다.',head:['검토할 내용','내 퀴즈의 상태'],scale:['그렇다','부분적','아니다, 모름'],
  lowest:'[수업 전에 먼저 고칠 부분]',allGood:'모든 항목을 확인했습니다. 다음 주부터 이어지는 수업 설계에서도 같은 기준으로 확인합니다.',items:[
  {label:'보여 줘도 되는 결과',question:'학생에게 그대로 보여 줘도 괜찮다'},
  {label:'오해 없는 표현',question:'정답과 해설을 교과서와 대조했다'},
  {label:'생각을 여는 구성',question:'학생의 생각을 막지 않는다'},
  {label:'되풀이의 영향',question:'이 방식을 되풀이할 때 학생에게 미칠 영향을 살폈다'},
  {label:'조건 반영',question:'요청한 조건이 결과에 반영되었다'},
  {label:'AI가 정한 부분',question:'AI가 임의로 정한 부분을 확인했다'}]});
})();
