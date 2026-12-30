/* Chapter 3: student activities placed between the converted slides of 인공지능 교육의 이해.
   Sample judgements stay hidden until the student chooses or writes. Records stay in this tab and can be downloaded as text. */
(()=>{
 'use strict';
 const viewer=document.querySelector('.ce-viewer');if(!viewer)return;
 const KEY='ai-education-chapter3-v1';
 const esc=x=>String(x??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 let state={};try{state=JSON.parse(sessionStorage.getItem(KEY)||'{}')||{}}catch{}
 const save=()=>{try{sessionStorage.setItem(KEY,JSON.stringify(state))}catch{document.querySelectorAll('[data-save-status]').forEach(e=>e.textContent='자동 저장을 사용할 수 없습니다. 기록 파일을 내려받으세요.')}};
 const text=v=>String(v??'').trim();
 const btn=(act,label,{pressed,disabled=false}={})=>`<button type="button" data-act="${esc(act)}"${pressed===undefined?'':` aria-pressed="${pressed}"`}${disabled?' disabled':''}>${label}</button>`;
 const area=(field,label,value,hint='',rows=2)=>`<label class="ch5-field">${label}<textarea data-field="${esc(field)}" rows="${rows}" placeholder="${esc(hint)}">${esc(value)}</textarea></label>`;
 const facts=rows=>`<dl class="c3-facts">${rows.map(([k,v])=>`<div><dt>${k}</dt><dd>${v}</dd></div>`).join('')}</dl>`;
 const choices=(label,name,options,picked,disabled)=>`<div class="c3-ask"><span aria-hidden="true">${label}</span><div class="c2-choices" role="group" aria-label="${name}, ${label}">${options.map(([act,n],i)=>btn(act,n,{pressed:picked===i,disabled})).join('')}</div></div>`;

 /* Draws one activity and keeps the keyboard position: the pressed button if it is still usable, otherwise the given result. */
 function draw(root,s,intro,html,focus){
  const el=root.contains(document.activeElement)?document.activeElement:null,hold=el?.dataset.act?`[data-act="${el.dataset.act}"]`:el?.dataset.field?`[data-field="${el.dataset.field}"]`:'';
  root.innerHTML=`<div class="ch5-sheet c2 c3"><h2>${esc(s.title)}</h2><p class="ch5-intro">${intro}</p>${html}<div class="ch5-footer"><p data-save-status>기록은 이 탭에 저장됩니다. 탭을 닫기 전에 내려받으세요.</p><button type="button" data-download>기록 내려받기</button></div></div>`;
  root.querySelector('[data-download]').onclick=download;
  if(!hold)return;
  const again=root.querySelector(hold);
  if(again&&!again.disabled)again.focus({preventScroll:true});else root.querySelector(focus||'.ch5-result')?.focus({preventScroll:true});
 }
 /* One listener per activity. Buttons carry data-act="name:value", writing fields carry data-field. */
 function wire(root,d,acts,typed){
  root.onclick=e=>{const b=e.target.closest('[data-act]');if(!b||b.disabled)return;const [name,...args]=b.dataset.act.split(':');acts[name]?.(...args)};
  root.oninput=e=>{const f=e.target.dataset.field;if(f===undefined)return;d[f]=e.target.value;save();typed?.(f)};
 }

 /* ---------- 1. One tool, different goals ---------- */
 const VIEWS=['AI에 관한 교육','AI를 활용한 교육'],TYPES=['이해교육','활용교육','가치교육'];
 const LESSONS=[
  ['실과 5학년','번역이 틀리는 이유 설명','존댓말 문장과 반말 문장을 입력해 번역 비교','틀린 번역을 모은 표와 틀린 이유를 쓴 글',0,0,'번역기가 틀리는 이유를 배우므로 AI에 관한 교육입니다. AI의 원리와 한계를 이해하는 데 중점을 두어 이해교육에 해당합니다.'],
  ['영어 6학년','상황에 맞는 표현으로 초대하는 글 쓰기','직접 쓴 글과 AI 번역을 비교해 표현 수정','고친 글과 표현을 고친 이유',1,1,'배우는 내용은 영어 표현이고 번역기는 글을 고칠 때 참고하는 도구이므로 AI를 활용한 교육입니다. AI의 도움으로 글을 완성하는 데 중점을 두어 활용교육에 해당합니다.'],
  ['도덕 6학년','번역 오류가 사람에게 주는 영향 이해','번역기 때문에 오해가 생긴 사례를 읽고 토론','번역기를 쓸 때 지킬 약속과 그 이유',0,2,'AI의 오류가 사람에게 주는 영향을 배우므로 AI에 관한 교육입니다. 원리보다 영향과 책임에 중점을 두어 가치교육에 해당합니다.'],
  ['사회 6학년','다른 나라의 환경 정책을 조사하고 AI를 쓴 부분과 출처 표기','외국어 자료를 번역기로 읽고 보고서 작성','번역한 부분과 출처를 표기한 보고서',1,2,'번역기로 사회 자료를 읽으므로 AI를 활용한 교육입니다. AI를 쓴 부분과 출처를 밝히는 책임도 목표에 넣었으므로 가치교육에 해당합니다. 출처 표기가 목표에 없다면 활용교육에 가깝습니다.']];
 function perspectives(root,s){
  const d=state.perspectives??={pick:{},done:{}};
  function show(focus){
   const n=Object.keys(d.done).length;
   draw(root,s,'수업 4개에서 모두 번역기를 씁니다. 목표와 증거를 읽고 관점과 유형을 고른 뒤 예시 판단과 비교합니다. 예시와 다르게 골랐다면 어떤 말을 보고 판단했는지 설명해 봅니다.',
    `<div class="c2-cards">${LESSONS.map(([name,goal,act,proof,view,type,why],i)=>{
     const p=d.pick[i]||{},done=!!d.done[i],same=p.view===view&&p.type===type;
     return `<section class="ch5-panel" aria-labelledby="c3-l${i}"><h3 id="c3-l${i}">${name}</h3>${facts([['목표',goal],['활동',act],['증거',proof]])}
      ${choices('관점',name,VIEWS.map((v,j)=>[`view:${i}:${j}`,v]),p.view,done)}${choices('유형',name,TYPES.map((v,j)=>[`type:${i}:${j}`,v]),p.type,done)}
      ${done?`<div class="ch5-result" role="status" tabindex="-1" data-result="${i}"><strong>${same?'예시 판단과 같습니다.':`예시 판단은 ${VIEWS[view]}, ${TYPES[type]}입니다.`}</strong><p>${why}</p></div>`:`<div class="ch5-inline">${btn(`check:${i}`,'예시 판단과 비교',{disabled:p.view===undefined||p.type===undefined})}</div>`}</section>`}).join('')}</div>
    <p class="c3-count" role="status">수업 ${LESSONS.length}개 가운데 ${n}개를 판단했습니다.</p>
    ${area('why','같은 번역기를 쓰는데도 관점이 달라지는 이유',d.why,'목표와 증거에 있는 말을 넣어 설명합니다.')}
    <div class="ch5-inline">${btn('reset','다시 하기')}</div>`,focus);
  }
  const pick=(key,i,j)=>{(d.pick[i]??={})[key]=Number(j);save();show()};
  wire(root,d,{
   view:(i,j)=>pick('view',i,j),type:(i,j)=>pick('type',i,j),
   check(i){d.done[i]=true;save();show(`[data-result="${i}"]`)},
   reset(){d.pick={};d.done={};save();show()}
  });
  show();
 }

 /* ---------- 2. The part of a plan that does not fit its goal ---------- */
 const PLANS=[
  {name:'과학 5~6학년, 퇴적암 분류',goal:'퇴적암을 알갱이의 크기에 따라 분류한다.',
   parts:[['학생 활동','돋보기로 관찰해 분류한 뒤 AI의 결과와 비교한다.'],['확인할 증거','AI가 암석을 분류한 화면의 캡처'],['평가 기준','알갱이의 크기를 근거로 분류했는지 확인한다.']],
   odd:1,why:'화면 캡처로는 학생이 무엇을 관찰하고 어떻게 분류했는지 알 수 없습니다.',
   fixes:[['AI가 바르게 분류한 암석의 수','AI의 성능을 보여 주는 숫자입니다. 학생이 분류한 방법은 알 수 없습니다.'],['알갱이의 크기와 분류한 이유를 쓴 관찰 기록','관찰한 사실과 분류한 이유가 있어 목표에 도달했는지 판단할 수 있습니다.'],['암석의 이름을 외워 쓴 답안','이름을 외워도 알갱이의 크기에 따라 분류할 수 있는지는 알 수 없습니다.']],fix:1},
  {name:'국어 6학년, 주장하는 글 쓰기',goal:'적절한 근거를 들어 주장하는 글을 쓴다.',
   parts:[['학생 활동','초안을 쓴 뒤 AI의 의견을 검토해 근거를 보완한다.'],['확인할 증거','초안과 수정본, 근거를 고친 이유'],['평가 기준','글의 길이가 알맞고 맞춤법이 정확한지 확인한다.']],
   odd:2,why:'길이와 맞춤법만 보면 근거가 적절한지 판단할 수 없습니다.',
   fixes:[['근거가 주장을 뒷받침하고 출처를 밝혔는지 확인한다.','목표에 있는 적절한 근거를 바로 평가합니다.'],['AI의 의견을 몇 개 반영했는지 확인한다.','AI의 의견이 틀릴 수도 있습니다. 반영한 개수로는 근거가 적절한지 알 수 없습니다.'],['수정본을 제시간에 냈는지 확인한다.','제출한 시각은 글의 근거와 관계가 없습니다.']],fix:0},
  {name:'실과 5학년, 분류 모델 체험',goal:'분류 모델이 만들어지는 과정을 설명한다.',
   parts:[['학생 활동','얼굴 인식 앱으로 사진을 찍고 꾸민다.'],['확인할 증거','데이터 수집, 학습, 시험의 순서로 쓴 설명'],['평가 기준','단계마다 사람이 한 일을 설명하는지 확인한다.']],
   odd:0,why:'완성된 앱을 사용하는 활동에서는 모델이 만들어지는 과정을 볼 수 없습니다.',
   fixes:[['얼굴 인식 앱의 기능을 모두 써 본다.','기능을 익혀도 모델이 만들어지는 과정은 알 수 없습니다.'],['AI가 만든 그림을 보고 마음에 드는 그림을 고른다.','결과를 감상하는 활동이라 만들어지는 과정이 나타나지 않습니다.'],['사진을 모아 분류 모델을 학습시키고 새 사진으로 시험한다.','데이터 수집부터 시험까지 직접 하므로 과정을 설명할 수 있습니다.']],fix:2}];
 function alignment(root,s){
  const d=state.alignment??={part:{},fix:{}};
  const found=i=>d.part[i]===PLANS[i].odd,fixed=i=>found(i)&&d.fix[i]===PLANS[i].fix;
  function show(focus){
   const n=PLANS.filter((_,i)=>fixed(i)).length;
   draw(root,s,'계획마다 학습 목표와 맞지 않는 부분이 있습니다. 그 부분을 고르고 알맞은 내용으로 바꿉니다.',
    `<ol class="c3-plans">${PLANS.map((p,i)=>{
     const at=d.part[i],ok=found(i),end=fixed(i),chosen=p.fixes[d.fix[i]];
     return `<li class="ch5-panel"><h3><span class="c2-no">${i+1}</span>${p.name}</h3><p class="c3-goal"><b>학습 목표</b>${p.goal}</p>
      <div class="c3-parts" role="group" aria-label="${p.name}, 목표와 맞지 않는 부분 고르기">${p.parts.map(([k,v],j)=>{const odd=ok&&j===p.odd;return `<button type="button" data-act="part:${i}:${j}" aria-pressed="${at===j}"${ok?' disabled':''}${odd?` data-odd="${end?'fixed':'found'}"`:''}><b>${k}</b><span>${odd&&end?chosen[0]:v}</span></button>`}).join('')}</div>
      ${at===undefined?'':ok?`<div class="ch5-result ${end?'':'no'}" role="status" tabindex="-1" data-result="${i}"><strong>${end?'목표에 맞게 고쳤습니다.':p.why}</strong>${chosen?`<p>${chosen[1]}</p>`:''}</div>`:`<div class="ch5-result no" role="status" tabindex="-1" data-result="${i}"><strong>이 부분은 목표와 맞습니다.</strong><p>목표에 있는 말과 비교해 다시 고릅니다.</p></div>`}
      ${ok&&!end?`<p class="c3-next">바꿀 내용을 고릅니다.</p><div class="c3-fixes" role="group" aria-label="${p.name}, 바꿀 내용 고르기">${p.fixes.map(([v],j)=>btn(`fix:${i}:${j}`,v,{pressed:d.fix[i]===j})).join('')}</div>`:''}</li>`}).join('')}</ol>
    <p class="c3-count" role="status">계획 ${PLANS.length}개 가운데 ${n}개를 고쳤습니다.</p>
    ${area('mine','내 수업에서 목표와 맞지 않았던 활동이나 평가, 고칠 방법',d.mine)}
    <div class="ch5-inline">${btn('reset','다시 하기')}</div>`,focus);
  }
  wire(root,d,{
   part(i,j){d.part[i]=Number(j);save();show(`[data-result="${i}"]`)},
   fix(i,j){d.fix[i]=Number(j);save();show(`[data-result="${i}"]`)},
   reset(){d.part={};d.fix={};save();show()}
  });
  show();
 }

 /* ---------- 3. Cases A to D ---------- */
 const ANSWERS=[...VIEWS,'결합된 수업','판단 보류'];
 const CASES=[
  ['A','분류 오류의 원인',[['교과','5학년 실과 [6실05-05]'],['목표','재활용품 사진의 구성과 모델 오류의 관계 설명'],['제출물','예상 기록, 데이터에 근거한 오류 설명']],0,'사진의 구성과 오류의 관계를 설명하는지 평가합니다. 재활용품을 바르게 구분하는 실력은 평가하지 않습니다.'],
  ['B','글의 주장과 근거',[['교과','6학년 국어 [6국03-02]'],['목표','적절한 근거를 들어 주장하는 글 쓰기'],['제출물','초안, 수정본, 선택한 이유']],1,'주장과 근거가 연결된 글을 쓰는지 평가합니다. AI의 의견은 글을 고칠 때 참고하는 자료입니다.'],
  ['C','번역과 언어의 맥락',[['교과','6학년 영어, 실과 [6영01-04] [6실05-05]'],['목표','글의 세부 정보 파악, AI 번역의 한계 설명'],['제출물','원문에서 찾은 근거, 번역이 달라진 이유']],2,'영어 글의 이해와 AI 번역의 한계를 각각 목표로 정하고 제출물도 따로 받습니다.'],
  ['D','생성 결과 제출',[['지시문','환경 문제를 조사해 AI로 보고서를 만들어 제출하세요.'],['목표','제시되지 않음'],['제출물','AI로 만든 보고서']],3,'학습 목표와 검토 기준, 학생이 설명할 내용이 없어 무엇을 배우고 평가하는지 알 수 없습니다.']];
 function cases(root,s){
  const d=state.cases??={pick:{},open:{},sample:false};
  const ready=k=>d.pick[k]!==undefined&&!!text(d[`why${k}`]);
  function show(focus){
   draw(root,s,'앞에서 본 사례의 관점을 고르고 판단한 이유를 적습니다. 정보가 부족하면 판단 보류를 고르고 더 필요한 정보를 적습니다.',
    `<div class="c2-cards">${CASES.map(([k,name,rows,ans,why])=>{
     const p=d.pick[k],open=!!d.open[k];
     return `<section class="ch5-panel" aria-labelledby="c3-${k}"><h3 id="c3-${k}">사례 ${k}, ${name}</h3>${facts(rows)}${choices('관점',`사례 ${k}`,ANSWERS.map((v,j)=>[`pick:${k}:${j}`,v]),p,open)}
      ${area(`why${k}`,'판단한 이유나 더 필요한 정보',d[`why${k}`])}
      ${open?`<div class="ch5-result" role="status" tabindex="-1" data-result="${k}"><strong>${p===ans?'해설과 같은 판단입니다.':`해설에서는 ${ANSWERS[ans]}${ans===3?'로':'으로'} 보았습니다.`}</strong><p>${why}</p></div>`:`<div class="ch5-inline">${btn(`open:${k}`,'해설 보기',{disabled:!ready(k)})}</div>`}</section>`}).join('')}</div>
    <h3>사례 D의 지시문 고치기</h3><p>학습 목표와 확인할 증거가 드러나도록 지시문을 다시 씁니다.</p>
    ${area('fix','고친 지시문',d.fix,'',3)}
    ${d.sample?`<div class="ch5-result" role="status" tabindex="-1" data-result="sample"><strong>고친 지시문의 예</strong><p>우리 지역의 환경 문제를 조사해 해결 방법을 제안하는 글을 쓰세요. AI에 물은 내용과 답을 함께 내고 구청 자료와 비교해 고친 부분을 표시하세요. 그 해결 방법을 고른 이유는 AI 없이 직접 쓰세요.</p></div>`:`<div class="ch5-inline">${btn('sample','예시 보기',{disabled:!text(d.fix)})}</div>`}
    <div class="ch5-inline">${btn('reset','판단 다시 하기')}</div>`,focus);
  }
  wire(root,d,{
   pick(k,j){d.pick[k]=Number(j);save();show()},
   open(k){d.open[k]=true;save();show(`[data-result="${k}"]`)},
   sample(){d.sample=true;save();show('[data-result="sample"]')},
   reset(){d.pick={};d.open={};save();show()}
  },f=>{const b=f==='fix'?root.querySelector('[data-act="sample"]'):root.querySelector(`[data-act="open:${f.slice(3)}"]`);if(b)b.disabled=f==='fix'?!text(d.fix):!ready(f.slice(3))});
  show();
 }

 /* ---------- 4. A lesson idea ---------- */
 const PARTS=[['grade','교과와 학년','예, 과학 6학년'],['standard','성취기준','담당 교과의 성취기준 코드와 내용'],['goal','학습 목표','수업을 마친 학생이 할 수 있는 일'],['proof','확인할 증거','목표에 도달했는지 보여 주는 제출물'],['act','학생 활동','증거를 준비하는 데 필요한 활동'],['role','AI의 역할','AI가 맡을 일과 학생이 직접 할 일']];
 const EXAMPLES=[
  ['재활용품 분류 모델',['실과, 5학년','[6실05-05]','학습 사진에 따라 결과가 달라지는 이유 설명','예상과 결과, 원인을 쓴 기록','조건이 다른 사진의 결과를 예상하고 비교','사진 분류, 이유 설명은 학생이 담당']],
  ['주장하는 글 고치기',['국어, 6학년','[6국03-02]','적절한 근거를 들어 주장하는 글 쓰기','초안과 수정본, 고친 이유','초안을 먼저 쓰고 AI의 의견을 검토해 수정','근거를 보완할 부분 제안, 채택 여부는 학생이 결정']],
  ['퇴적암 분류',['과학, 5~6학년','[6과01-02]','퇴적암을 알갱이의 크기에 따라 분류','알갱이의 크기와 분류한 이유를 쓴 관찰 기록','돋보기로 관찰해 분류한 뒤 AI의 결과와 비교','암석 사진 분류, 결과가 다르면 학생이 다시 관찰']]];
 const CHECKS=['목표를 읽으면 어느 관점의 수업인지 알 수 있음','목표가 성취기준과 연결됨','AI를 쓰기 전에 학생이 먼저 생각하는 단계가 있음','증거를 보면 목표에 도달했는지 판단할 수 있음','개인정보, 이용 연령, 기기 조건을 확인함'];
 function idea(root,s){
  const d=state.idea??={ex:0,ok:{}};
  const tip=()=>{
   const n=PARTS.filter(([k])=>text(d[k])).length,say=[];
   if(/체험|사용법|써\s?보/.test(text(d.goal)))say.push('도구를 써 보는 일은 활동에 적고 목표에는 학생이 배울 내용을 적습니다.');
   if(text(d.act)&&!text(d.proof))say.push('활동을 정하기 전에 확인할 증거를 먼저 적습니다.');
   if(/캡처|화면/.test(text(d.proof))&&!/이유|설명|기록|과정/.test(text(d.proof)))say.push('화면만 받으면 학생이 이해했는지 알기 어렵습니다. 학생이 쓴 설명이나 이유도 함께 받습니다.');
   if(text(d.role)&&!/학생/.test(text(d.role)))say.push('학생이 직접 할 일도 함께 적습니다.');
   return `<strong>작성한 항목 ${n} / ${PARTS.length}</strong>${say.map(t=>`<p>${t}</p>`).join('')}`;
  };
  function show(){
   const [name,cells]=EXAMPLES[d.ex]||EXAMPLES[0];
   draw(root,s,'담당 교과와 학년을 정하고 위에서부터 차례로 적습니다. 학습 목표를 적은 다음 확인할 증거를 정하고 활동은 그 뒤에 적습니다.',
    `<div class="c2-choices" role="group" aria-label="예시 선택">${EXAMPLES.map(([n],i)=>btn(`ex:${i}`,n,{pressed:d.ex===i})).join('')}</div>
    <table class="c2-form"><thead><tr><th>항목</th><th>예시, ${name}</th><th>나의 수업</th></tr></thead><tbody>${PARTS.map(([k,l,h],i)=>`<tr><th>${l}</th><td>${cells[i]}</td><td><textarea data-field="${k}" rows="2" aria-label="${l}" placeholder="${h}">${esc(d[k])}</textarea></td></tr>`).join('')}</tbody></table>
    ${choices('관점','나의 수업',ANSWERS.slice(0,3).map((v,j)=>[`view:${j}`,v]),d.view,false)}
    <div class="ch5-result" role="status" data-advice>${tip()}</div>
    <fieldset class="c2-keys"><legend>작성한 뒤 점검할 내용</legend>${CHECKS.map((c,i)=>`<label class="ch5-check"><input type="checkbox" data-ok="${i}" ${d.ok[i]?'checked':''}>${c}</label>`).join('')}</fieldset>
    ${area('peer','다른 사람이 읽고 말해 준 관점과 고칠 부분',d.peer)}`);
   root.querySelectorAll('[data-ok]').forEach(e=>e.onchange=()=>{d.ok[e.dataset.ok]=e.checked;save()});
  }
  wire(root,d,{ex(i){d.ex=Number(i);save();show()},view(j){d.view=d.view===Number(j)?undefined:Number(j);save();show()}},()=>{root.querySelector('[data-advice]').innerHTML=tip()});
  show();
 }

 /* ---------- 5. The seven teacher competencies ---------- */
 const STEPS=[['이해','원칙과 방법 파악'],['활용','수업과 평가에 적용'],['성찰(개선)','결과를 돌아보고 수정']];
 const SKILLS=[['AI·디지털 기반 교육 이해','AI에 관한 교육과 AI를 활용한 교육을 구분해 설명'],['윤리적 실천','학생이 쓸 도구의 이용 연령과 개인정보 처리 확인'],['수업 및 학습자 분석','학습 기록에서 학생이 어려워하는 부분 확인'],['교수·학습 및 평가 설계','목표에 맞는 증거를 정한 뒤 AI의 역할 결정'],['교수·학습 실행','학생이 AI의 답을 검토하도록 질문'],['평가 실행','초안과 수정 이유를 받아 학생의 판단 확인'],['AI·디지털 기반 교사 전문성 개발','동료와 AI 수업 사례를 공유하고 의견 교환']];
 function selfcheck(root,s){
  const d=state.selfcheck??={step:{}};
  function show(focus){
   const n=STEPS.map((_,j)=>SKILLS.filter((_,i)=>d.step[i]===j).length),all=n.reduce((a,b)=>a+b,0);
   draw(root,s,'역량마다 지금의 단계를 고릅니다. 활용이나 성찰 단계를 골랐다면 근거가 되는 수업 경험을 적고 이해 단계라면 다음 학기에 시도할 일을 적습니다.',
    `<dl class="c2-terms c3-steps">${STEPS.map(([k,v])=>`<div><dt>${k}</dt><dd>${v}</dd></div>`).join('')}</dl>
    <ol class="c2-list c3-skills">${SKILLS.map(([name,eg],i)=>{const p=d.step[i];return `<li class="ch5-panel"><h3><span class="c2-no">${i+1}</span>${name}</h3><p>예, ${eg}</p>${choices('단계',name,STEPS.map(([k],j)=>[`step:${i}:${j}`,k]),p,false)}${p===undefined?'':p?area(`did${i}`,'근거가 되는 수업 경험',d[`did${i}`],'어느 수업에서 무엇을 판단하고 바꾸었는지 적습니다.'):area(`plan${i}`,'다음 학기에 시도할 일',d[`plan${i}`],'교과와 단원, 시도할 내용을 적습니다.')}</li>`}).join('')}</ol>
    <div class="ch5-result" role="status">${all?`<strong>${STEPS.map(([k],j)=>`${k} ${n[j]}개`).join(', ')}</strong>`:'<strong>아직 고른 단계가 없습니다.</strong>'}${all===SKILLS.length?'<p>먼저 배울 역량을 정하고 연수 참여나 동료 협의처럼 실제로 할 수 있는 방법을 적습니다.</p>':''}</div>
    ${area('next','먼저 배울 역량과 방법',d.next)}`,focus);
  }
  wire(root,d,{step(i,j){d.step[i]=d.step[i]===Number(j)?undefined:Number(j);save();show()}});
  show();
 }

 /* ---------- 6. Formative questions ---------- */
 const QUIZ=[
  ['AI 도구를 쓰지 않는 활동도 AI에 관한 교육이 되는 이유','AI의 원리나 한계, 영향이 학습 목표라면 종이와 카드로 배워도 AI에 관한 교육입니다. 동물을 구분하는 의사결정트리를 종이에 그리며 컴퓨터가 판단하는 방법을 배우는 활동이 그 예입니다.',['AI의 원리나 한계, 영향이 학습 목표임','도구를 쓰지 않는 활동의 예'],[10,27]],
  ['가치교육을 두 관점의 수업에서 모두 다룰 수 있는 이유','AI를 배울 때도, AI로 교과를 배울 때도 사람에게 주는 영향과 책임을 생각해야 합니다. 모델을 만들 때는 데이터에서 빠진 사람이 있는지 확인하고 보고서를 쓸 때는 AI를 쓴 부분과 출처를 밝힙니다.',['두 관점의 수업에 모두 영향과 책임의 문제가 있음','관점별 활동의 예'],[13,24]],
  ['같은 번역기를 쓴 두 수업의 관점을 구분하는 기준','학습 목표와 확인할 증거로 구분합니다. 번역이 틀리는 이유를 설명하는 수업은 AI에 관한 교육이고 영어 글의 내용을 파악하는 수업은 AI를 활용한 교육입니다.',['학습 목표와 증거로 구분함','두 수업의 차이'],[3,10]],
  ['AI가 만든 결과물만으로 학습 성취를 판단하기 어려운 이유','결과물에서는 AI가 한 일과 학생이 한 일을 구분하기 어렵습니다. 초안과 수정한 이유를 함께 받아 학생이 무엇을 이해하고 판단했는지 확인합니다.',['AI가 한 일과 학생이 한 일을 구분하기 어려움','과정을 확인할 자료'],[21,38]],
  ['[6실05-05] 수업에서 확인할 학습 증거의 예','분리배출 사진으로 모델을 만든 수업이라면 모델을 만든 과정을 순서대로 쓴 설명을 확인합니다. 분류가 틀리면 어떤 불편이 생기는지 쓴 글도 받습니다. 완성한 모델의 화면만으로는 부족합니다.',['모델이 만들어지는 과정의 설명','사회에 미치는 영향의 설명'],[31,36]]];
 function quiz(root,s){
  const d=state.quiz??={open:{},has:{}};
  /* Counts only the questions whose sample answer is open. */
  const total=()=>{
   const need=QUIZ.reduce((n,q,i)=>n+(d.open[i]?q[2].length:0),0),has=Object.values(d.has).filter(Boolean).length;
   return `<strong>작성한 문항 ${QUIZ.filter((_,i)=>text(d[`q${i}`])).length} / ${QUIZ.length}</strong>${!need?'':has<need?`<p>예시 답안과 비교한 문항에서 필요한 내용 ${need}개 가운데 ${has}개를 표시했습니다. 표시하지 않은 내용은 관련 쪽에서 다시 확인합니다.</p>`:`<p>예시 답안과 비교한 문항에 필요한 내용이 모두 들어 있습니다.</p>`}`;
  };
  const tally=()=>{root.querySelector('[data-total]').innerHTML=total()};
  function show(focus){
   draw(root,s,'답을 먼저 쓴 뒤 예시 답안과 비교합니다. 표현이 달라도 필요한 내용이 들어 있으면 됩니다.',
    `<ol class="c2-quiz">${QUIZ.map(([q,a,keys,pages],i)=>`<li class="ch5-panel"><h3 id="c3-q${i}"><span class="c2-no">${i+1}</span>${q}</h3><textarea data-field="q${i}" rows="3" aria-labelledby="c3-q${i}" placeholder="답을 두세 문장으로 씁니다.">${esc(d[`q${i}`])}</textarea>${d.open[i]?`<div class="ch5-result" role="status" tabindex="-1" data-result="${i}"><strong>예시 답안</strong><p>${a}</p></div><fieldset class="c2-keys"><legend>내 답에 들어간 내용</legend>${keys.map((k,j)=>`<label class="ch5-check"><input type="checkbox" data-key="${i}-${j}" ${d.has[`${i}-${j}`]?'checked':''}>${k}</label>`).join('')}</fieldset><p class="c2-pages">관련 쪽 ${pages.map(p=>`<a href="#slide-${p}">${p}쪽</a>`).join(' ')}</p>`:`<div class="ch5-inline">${btn(`open:${i}`,'예시 답안 보기',{disabled:!text(d[`q${i}`])})}</div>`}</li>`).join('')}</ol>
    <div class="ch5-result" role="status" data-total>${total()}</div>`,focus);
   root.querySelectorAll('[data-key]').forEach(e=>e.onchange=()=>{d.has[e.dataset.key]=e.checked;save();tally()});
  }
  wire(root,d,{open(i){d.open[i]=true;save();show(`[data-result="${i}"]`)}},f=>{const b=root.querySelector(`[data-act="open:${f.slice(1)}"]`);if(b)b.disabled=!text(d[f]);tally()});
  show();
 }

 /* ---------- Records as a text file that opens in any editor ---------- */
 function report(){
  const out=['AI교육의 이해','Chapter 3 인공지능 교육의 이해, 활동 기록'],add=(title,rows)=>{const r=rows.filter(Boolean);if(r.length)out.push('',title,...r)},row=(l,v)=>text(v)?`- ${l}: ${text(v)}`:'';
  const p=state.perspectives,a=state.alignment,c=state.cases,i=state.idea,k=state.selfcheck,q=state.quiz;
  if(p)add('같은 AI 도구, 다른 학습 목표',[...LESSONS.map(([name,,,,v,t],n)=>{const x=p.pick[n]||{};return x.view===undefined&&x.type===undefined?'':`- ${name}: ${VIEWS[x.view]||'-'}, ${TYPES[x.type]||'-'}${p.done[n]&&(x.view!==v||x.type!==t)?` (예시 판단 ${VIEWS[v]}, ${TYPES[t]})`:''}`}),row('관점이 달라지는 이유',p.why)]);
  if(a)add('목표와 활동, 평가 증거 연결하기',[...PLANS.map((x,n)=>a.part[n]===x.odd&&a.fix[n]===x.fix?`- ${x.name}: ${x.parts[x.odd][0]} 수정, ${x.fixes[x.fix][0]}`:''),row('내 수업에서 고칠 부분',a.mine)]);
  if(c)add('수업 사례의 관점 판단하기',[...CASES.map(([n,name])=>c.pick[n]===undefined&&!text(c[`why${n}`])?'':`- 사례 ${n}, ${name}: ${ANSWERS[c.pick[n]]||'-'}${text(c[`why${n}`])?`, ${text(c[`why${n}`])}`:''}`),row('고친 지시문',c.fix)]);
  if(i)add('나의 수업 아이디어 작성하기',[...PARTS.map(([f,l])=>row(l,i[f])),row('관점',ANSWERS[i.view]),row('점검한 내용',CHECKS.filter((_,n)=>i.ok[n]).join(', ')),row('다른 사람의 의견',i.peer)]);
  if(k)add('나의 AI 역량 점검하기',[...SKILLS.map(([name],n)=>{const x=k.step[n];if(x===undefined)return '';const t=text(k[`${x?'did':'plan'}${n}`]);return `- ${name}: ${STEPS[x][0]} 단계${t?`, ${x?'수업 경험':'시도할 일'} ${t}`:''}`}),row('먼저 배울 역량과 방법',k.next)]);
  if(q)add('형성평가 답안 작성하기',QUIZ.map(([ask],n)=>text(q[`q${n}`])?`${n+1}. ${ask}\n   ${text(q[`q${n}`])}`:''));
  return out.length>2?out:[...out,'','작성한 기록이 없습니다.'];
 }
 function download(){
  const a=document.createElement('a');a.href=URL.createObjectURL(new Blob(['\ufeff'+report().join('\r\n').replace(/\r?\n/g,'\r\n')],{type:'text/plain;charset=utf-8'}));
  a.download='인공지능교육의이해_활동기록.txt';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000);
 }

 const handlers={perspectives,alignment,cases,idea,selfcheck,quiz};
 window.aiEducationLabs={mount(root,s){root.onclick=root.oninput=null;(handlers[s.lab]||(r=>{r.innerHTML='<div class="ch5-sheet"><p>이 활동을 불러오지 못했습니다.</p></div>'}))(root,s)}};
})();
