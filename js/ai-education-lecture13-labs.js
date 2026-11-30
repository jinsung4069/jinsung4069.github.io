/* Lecture 13: student activities inserted between the converted slides of 인공지능 융합수업.
   Answers stay hidden until the student chooses. Records stay in this tab and can be downloaded. */
(()=>{
 'use strict';
 const viewer=document.querySelector('.ce-viewer');if(!viewer)return;
 const KEY='ai-education-lecture13-v1',NAME='인공지능 융합수업, 학습 목표와 활동, 평가의 연계',PREV='ai-education-lecture12-v1';
 const esc=x=>String(x??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 let state={};try{state=JSON.parse(sessionStorage.getItem(KEY)||'{}')}catch{}
 const save=()=>{try{sessionStorage.setItem(KEY,JSON.stringify(state))}catch{document.querySelectorAll('[data-save-status]').forEach(e=>e.textContent='자동 저장을 사용할 수 없습니다. 기록 파일을 내려받으세요.')}};
 const field=(key,label,value='',hint='')=>`<label class="ch5-field">${label}<textarea data-field="${key}" rows="2" placeholder="${esc(hint)}">${esc(value)}</textarea></label>`;
 function download(){const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify({course:'AI교육의 이해 / 언플러그드AI교육',lecture:NAME,...state},null,2)],{type:'application/json'}));a.download='인공지능융합수업_활동기록.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000)}
 function shell(root,s,intro,html){root.innerHTML=`<div class="ch5-sheet l13"><h2>${esc(s.title)}</h2>${intro?`<p class="ch5-intro">${intro}</p>`:''}${html}<div class="ch5-footer"><p data-save-status>기록은 이 탭에 저장됩니다. 탭을 닫기 전에 내려받으세요.</p><button type="button" data-download>기록 내려받기</button></div></div>`;root.querySelector('[data-download]').onclick=download}
 function bind(root,d,after=()=>{}){root.querySelectorAll('[data-field]').forEach(e=>e.oninput=()=>{d[e.dataset.field]=e.value;save();after()})}

 /* ---------- 1. Ordering the design steps ---------- */
 const STEPS=[['env','학습 환경 분석','기기, 네트워크, 학생 특성이 쓸 수 있는 도구와 증거의 범위를 정합니다.'],['goal','성취기준과 학습 목표','도달할 결과를 관찰 가능한 행동으로 정합니다.'],['evidence','평가 증거와 채점 기준','목표에 도달했음을 보여 줄 학생의 기록을 활동보다 먼저 정합니다.'],['activity','교수학습 활동과 AI의 역할','정한 증거가 나오도록 활동과 AI 사용 단계를 고릅니다.'],['reflect','적용과 반성','모은 증거를 목표에 비추어 보고 설계를 고칩니다.']];
 const MIXED=['activity','reflect','goal','env','evidence'];
 function order(root,s){
  const d=state.order??={seq:[],checked:false,note:''},left=MIXED.filter(k=>!d.seq.includes(k)),full=d.seq.length===STEPS.length,name=k=>STEPS.find(x=>x[0]===k)[1];
  const right=d.seq.filter((k,i)=>STEPS[i][0]===k).length;
  shell(root,s,'카드를 설계할 순서대로 누릅니다. 놓은 카드를 누르면 다시 뺄 수 있습니다. 다섯 장을 모두 놓은 뒤 확인합니다.',`<div class="ch5-grid l13-split"><div class="ch5-panel"><h3>남은 카드</h3><div class="l13-pool">${left.length?left.map(k=>`<button type="button" data-add="${k}" ${d.checked?'disabled':''}>${name(k)}</button>`).join(''):'<p class="ch5-note">모든 카드를 놓았습니다.</p>'}</div></div><div class="ch5-panel"><h3>나의 설계 순서</h3><ol class="l13-seq">${STEPS.map((_,i)=>{const k=d.seq[i],ok=d.checked&&k===STEPS[i][0];return `<li class="${d.checked?(ok?'ok':'no'):''}">${k?`<button type="button" data-remove="${i}" ${d.checked?'disabled':''}>${name(k)}</button>`:'<span class="l13-empty">비어 있음</span>'}</li>`}).join('')}</ol></div></div><div class="ch5-inline"><button type="button" data-check ${full&&!d.checked?'':'disabled'}>순서 확인</button><button type="button" data-reset>다시 놓기</button></div><div class="ch5-result" role="status" ${d.checked?'':'hidden'}>${d.checked?`<strong>${right} / ${STEPS.length} 자리 일치</strong><ol>${STEPS.map(([,l,w])=>`<li><b>${l}</b>, ${w}</li>`).join('')}</ol><p>평가 증거를 활동보다 먼저 정하는 것이 백워드 설계의 순서입니다.</p>`:''}</div>${field('note','내가 평소에 설계하던 순서와 달랐던 곳',d.note)}`);
  root.querySelectorAll('[data-add]').forEach(b=>b.onclick=()=>{d.seq.push(b.dataset.add);save();order(root,s)});
  root.querySelectorAll('[data-remove]').forEach(b=>b.onclick=()=>{d.seq.splice(Number(b.dataset.remove),1);save();order(root,s)});
  root.querySelector('[data-check]').onclick=()=>{d.checked=true;save();order(root,s)};
  root.querySelector('[data-reset]').onclick=()=>{d.seq=[];d.checked=false;save();order(root,s)};
  bind(root,d);
 }

 /* ---------- 2. Activity 1: can this goal be assessed? ---------- */
 const GOALS=[
  ['생성형 AI를 활용하여 시를 쓴다.',false,'도구를 쓰는 활동을 적었을 뿐 무엇을 보고 평가할지 없습니다.','비유 표현을 넣어 시를 쓰고 그 표현을 고른 까닭을 설명할 수 있다.'],
  ['비유 표현을 찾아 그 효과를 설명할 수 있다.',true,'찾기와 설명이라는 행동이 드러나 평가 증거를 정할 수 있습니다.'],
  ['이미지 분류 모델을 만들어 본다.',false,'체험 활동입니다. 모델을 만든 뒤 무엇을 알게 되었는지가 빠졌습니다.','학습 사진의 구성과 예측 결과의 관계를 설명할 수 있다.'],
  ['학습 사진을 바꾸었을 때 달라진 예측을 비교하여 그 까닭을 설명할 수 있다.',true,'비교와 설명을 기록으로 모을 수 있습니다.'],
  ['인공지능의 중요성을 안다.',false,'안다는 관찰하기 어렵고 무엇을 아는지도 분명하지 않습니다.','생활 속 AI 사례에서 도움과 위험을 찾아 설명할 수 있다.'],
  ['기사 분석 결과에서 근거를 찾아 자연재해 대책을 제안할 수 있다.',true,'근거를 밝힌 대책표가 평가 증거가 됩니다.'],
  ['오토드로우로 속담 그림을 그린다.',false,'도구 사용이 목표가 되었습니다. 그림이 속담의 뜻을 담았는지가 빠졌습니다.','속담의 뜻이 드러나게 그림을 그리고 그 까닭을 설명할 수 있다.'],
  ['AI가 쓴 글에서 사실과 다른 부분을 찾아 근거와 함께 고칠 수 있다.',true,'고친 부분과 근거를 기록으로 확인할 수 있습니다.']];
 function goals(root,s){
  const d=state.goals??={answers:{},note:''},n=Object.keys(d.answers).length,right=GOALS.filter((g,i)=>d.answers[i]!==undefined&&d.answers[i]===g[1]).length;
  shell(root,s,'목표 문장마다 평가할 수 있는지 판단합니다. 고르고 나면 해설과 고쳐 쓴 예가 나타납니다.',`<div class="l13-list">${GOALS.map(([t,ok,why,fix],i)=>{const a=d.answers[i];return `<article class="ch5-panel"><p class="l13-card"><span>${i+1}</span>${t}</p><div class="l13-choices" role="group" aria-label="${i+1}번 판단">${[[true,'평가할 수 있음'],[false,'고쳐야 함']].map(([v,l])=>`<button type="button" data-goal="${i}:${v}" aria-pressed="${a===v}" ${a===undefined?'':'disabled'}>${l}</button>`).join('')}</div><div class="ch5-result" role="status" ${a===undefined?'hidden':''}>${a===undefined?'':`<strong>${a===ok?'맞았습니다.':'다시 볼 문장입니다.'} ${ok?'평가할 수 있는 목표':'고쳐야 할 목표'}</strong><p>${why}</p>${fix?`<p class="l13-fix">고쳐 쓰기, ${fix}</p>`:''}`}</div></article>`}).join('')}</div><div class="ch5-result" role="status">${n<GOALS.length?`<p>${GOALS.length}문장 가운데 ${n}문장을 판단했습니다.</p>`:`<strong>${right} / ${GOALS.length}</strong><p>평가할 수 있는 목표에는 학생의 행동과 그 행동이 남기는 기록이 함께 보입니다.</p>`}</div><div class="ch5-inline"><button type="button" data-reset>판단 지우기</button></div>${field('note','내 설계안의 학습 목표를 고쳐 쓴 문장',d.note)}`);
  root.querySelectorAll('[data-goal]').forEach(b=>b.onclick=()=>{const [i,v]=b.dataset.goal.split(':');d.answers[i]=v==='true';save();goals(root,s)});
  root.querySelector('[data-reset]').onclick=()=>{d.answers={};save();goals(root,s)};
  bind(root,d);
 }

 /* ---------- 3. Activity 2: goals and evidence ---------- */
 const PAIRS=[['A','속담의 뜻이 드러나게 그림을 그리고 까닭을 설명',2],['B','학습 사진을 바꾼 결과로 예측이 달라진 까닭 설명',3],['C','기사 분석 결과를 근거로 자연재해 대책 제안',4],['D','AI 답에서 오류를 찾아 고치기',5]];
 const EVID=[[1,'오토드로우를 사용한 횟수'],[2,'그림과 함께 쓴 속담 풀이'],[3,'조건별 예측 비교표와 원인 설명'],[4,'근거 기사를 밝힌 대책표'],[5,'고친 부분과 까닭을 적은 기록']];
 const PLANS=[
  [[['목표','속담의 뜻을 이해하고 상황에 맞게 쓴다.'],['활동','오토드로우로 속담 그림을 그리고 패들렛에 올린다.'],['평가','그림을 완성했는지 확인한다.']],'평가','그림을 완성했는지는 뜻을 이해했는지 보여 주지 않습니다. 뜻풀이와 예문을 평가합니다.'],
  [[['목표','AI 답에서 사실과 다른 부분을 찾아 고친다.'],['활동','AI로 글을 생성해 그대로 제출한다.'],['평가','고친 부분과 까닭을 적은 기록을 확인한다.']],'활동','활동에 고칠 기회가 없어 평가할 기록이 생기지 않습니다. 생성한 글을 검토하고 고치는 단계를 넣습니다.'],
  [[['목표','AI 도구를 사용한다.'],['활동','기사 분석 도구로 자연재해 기사를 비교한다.'],['평가','근거 기사를 밝힌 대책표를 평가한다.']],'목표','도구 사용은 목표가 아닙니다. 근거를 들어 대책을 제안한다처럼 학생이 도달할 결과로 고칩니다.']];
 function match(root,s){
  const d=state.match??={pairs:{},plans:{},note:''};
  const done=PAIRS.every(([k])=>d.pairs[k]!==undefined);
  shell(root,s,'목표마다 알맞은 평가 증거를 고릅니다. 이어서 목표, 활동, 평가 가운데 서로 맞지 않는 부분이 있는 계획을 찾아 고칩니다.',`<h3>1. 목표와 평가 증거</h3><div class="l13-list">${PAIRS.map(([k,t,ans])=>{const a=d.pairs[k];return `<article class="ch5-panel"><p class="l13-card"><span>${k}</span>${t}</p><div class="l13-choices l13-wide" role="group" aria-label="${k} 목표의 평가 증거">${EVID.map(([n,e])=>`<button type="button" data-pair="${k}:${n}" aria-pressed="${a===n}" ${a===undefined?'':'disabled'}>${n} ${e}</button>`).join('')}</div><div class="ch5-result" role="status" ${a===undefined?'hidden':''}>${a===undefined?'':`<strong>${a===ans?'맞았습니다.':`알맞은 증거는 ${ans}번입니다.`}</strong>${a===1?'<p>도구 사용 횟수는 어느 목표의 증거도 되지 않습니다.</p>':''}`}</div></article>`}).join('')}</div>${done?`<h3>2. 맞지 않는 부분 찾기</h3><div class="l13-list">${PLANS.map(([rows,ans,why],i)=>{const a=d.plans[i];return `<article class="ch5-panel"><dl class="l13-plan">${rows.map(([k,v])=>`<dt>${k}</dt><dd>${v}</dd>`).join('')}</dl><div class="l13-choices" role="group" aria-label="계획 ${i+1}의 맞지 않는 부분">${['목표','활동','평가'].map(v=>`<button type="button" data-plan="${i}:${v}" aria-pressed="${a===v}" ${a===undefined?'':'disabled'}>${v}</button>`).join('')}</div><div class="ch5-result" role="status" ${a===undefined?'hidden':''}>${a===undefined?'':`<strong>${a===ans?'맞았습니다.':`맞지 않는 부분은 ${ans}입니다.`}</strong><p>${why}</p>`}</div></article>`}).join('')}</div>`:'<p class="ch5-note">네 목표의 짝을 모두 고르면 맞지 않는 부분 찾기가 열립니다.</p>'}<div class="ch5-inline"><button type="button" data-reset>선택 지우기</button></div>${field('note','내 설계안에서 목표와 평가 증거의 짝',d.note,'예, 목표 지형의 특징 설명, 증거 비교표와 설명 글')}`);
  root.querySelectorAll('[data-pair]').forEach(b=>b.onclick=()=>{const [k,n]=b.dataset.pair.split(':');d.pairs[k]=Number(n);save();match(root,s)});
  root.querySelectorAll('[data-plan]').forEach(b=>b.onclick=()=>{const [i,v]=b.dataset.plan.split(':');d.plans[i]=v;save();match(root,s)});
  root.querySelector('[data-reset]').onclick=()=>{d.pairs={};d.plans={};save();match(root,s)};
  bind(root,d);
 }

 /* ---------- 4. Before, during and after AI use ---------- */
 const STAGES=[['before','AI 사용 전'],['during','AI 사용 중'],['after','AI 사용 후']];
 const FLOW=[
  ['자연재해별 대책을 먼저 예상해 적기','before','AI 결과를 보기 전에 학생의 생각을 남겨야 비교할 수 있습니다.'],
  ['예시 카드로 자연재해 종류를 분류해 보기','before','언플러그드 활동으로 분류 기준을 먼저 세웁니다.'],
  ['빅카인즈로 자연재해 기사 분석하기','during','정한 범위에서 AI 도구로 결과를 얻는 단계입니다.'],
  ['뤼튼에 대처 방법을 묻고 답 기록하기','during','질문과 답을 기록해 두어야 뒤에서 검증할 수 있습니다.'],
  ['예상과 분석 결과를 비교하기','after','달라진 곳과 그 까닭을 찾는 비교와 검증 단계입니다.'],
  ['근거 기사를 밝혀 대책표 고치기','after','고친 까닭을 자기 말로 쓰는 수정과 설명 단계입니다.'],
  ['우리 학교 안전 수칙에 적용하기','after','배운 내용을 새 상황에 적용합니다.']];
 function flow(root,s){
  const d=state.flow??={place:{},checked:false,note:''},all=FLOW.every((_,i)=>d.place[i]),right=FLOW.filter((f,i)=>d.place[i]===f[1]).length;
  shell(root,s,'자연재해 수업의 활동 카드를 AI 사용 전, 중, 후로 나눕니다. 모두 나눈 뒤 확인을 누르면 해설이 나타납니다. 확인한 뒤 자리를 바꾸면 다시 확인할 수 있습니다.',`<div class="l13-flow">${FLOW.map(([t,ans,why],i)=>{const a=d.place[i],show=d.checked&&a;return `<article class="ch5-panel ${show?(a===ans?'ok':'no'):''}"><p class="l13-card">${t}</p><div class="l13-choices" role="group" aria-label="${t}">${STAGES.map(([k,l])=>`<button type="button" data-place="${i}:${k}" aria-pressed="${a===k}">${l}</button>`).join('')}</div>${show?`<p class="l13-why">${a===ans?'알맞은 자리':`알맞은 자리는 ${STAGES.find(x=>x[0]===ans)[1]}`}, ${why}</p>`:''}</article>`}).join('')}</div><div class="ch5-inline"><button type="button" data-check ${all&&!d.checked?'':'disabled'}>확인</button><button type="button" data-reset>다시 나누기</button></div><div class="ch5-result" role="status">${d.checked?`<strong>${right} / ${FLOW.length}</strong><p>AI 사용 전과 후에 학생이 남긴 기록이 평가 증거가 됩니다.</p>`:`<p>${FLOW.length}장 가운데 ${Object.keys(d.place).length}장을 나누었습니다.</p>`}</div>${field('note','내 수업에서 AI를 쓰기 전에 학생이 먼저 적을 내용',d.note)}`);
  root.querySelectorAll('[data-place]').forEach(b=>b.onclick=()=>{const [i,k]=b.dataset.place.split(':');d.place[i]=k;d.checked=false;save();flow(root,s)});
  root.querySelector('[data-check]').onclick=()=>{d.checked=true;save();flow(root,s)};
  root.querySelector('[data-reset]').onclick=()=>{d.place={};d.checked=false;save();flow(root,s)};
  bind(root,d);
 }

 /* ---------- 5. Activity 3: lesson plan from the lecture 12 table ---------- */
 const TP=[['title','융합 주제'],['ck','CK'],['pk','PK'],['tk','TK'],['pck','PCK'],['tck','TCK'],['tpk','TPK'],['tpack','TPACK'],['xk','XK']];
 const PLAN=[['standard','성취기준','코드와 원문, 국가교육과정정보센터에서 확인','[6사01-04] 자연재해의 종류와 대책'],['goal','학습 목표','관찰 가능한 행동으로','기사 분석 결과를 근거로 자연재해별 대책을 정리할 수 있다.'],['evidence','평가 증거','목표 도달을 보여 줄 학생의 기록','근거 기사를 밝힌 대책표, 고친 까닭'],['method','평가 방법','채점 기준표, 관찰, 자기 평가 등','채점 기준표, 동료 평가'],['before','AI 사용 전 활동','학생이 먼저 적을 내용','자연재해별 대책 예상 기록'],['during','AI 사용 중 활동','정한 범위와 기록 방법','기사 분석, 질문과 답 기록'],['after','AI 사용 후 활동','비교, 수정, 적용','예상과 결과 비교, 대책표 고치기'],['role','AI의 역할','학생 사용 또는 교사 사용','학생 사용, 기사 분석 도구'],['condition','이용 조건과 개인정보','연령, 계정, 입력하지 않을 정보','학생 계정 없이 교사 화면으로 시연, 이름 입력 금지'],['alt','대체 활동','접속이 안 될 때','인쇄한 기사 묶음으로 분석']];
 const VAGUE=/이해한다|안다|활용한다|활용하여|만들어 본다|체험한다|사용한다/;
 function prevTable(){try{const p=JSON.parse(sessionStorage.getItem(PREV)||'{}');return p.table&&TP.some(([k])=>(p.table[k]||'').trim())?p.table:null}catch{return null}}
 function plan(root,s){
  const d=state.plan??={};
  if(!d.tpack&&!d.cleared){const p=prevTable();if(p){d.tpack=Object.fromEntries(TP.map(([k])=>[k,p[k]||'']));if(!d.title&&p.title)d.title=p.title;save()}}
  const src=d.tpack;
  shell(root,s,'12강의 AI-TPACK 표를 바탕으로 설계안을 씁니다. 같은 탭에서 12강 활동 2를 했다면 표가 자동으로 나타나고, 내려받은 12강 기록 파일도 불러올 수 있습니다.',`<div class="ch5-panel l13-outline"><h3>12강 AI-TPACK 표</h3>${src?`<dl>${TP.filter(([k])=>(src[k]||'').trim()).map(([k,l])=>`<dt>${l}</dt><dd>${esc(src[k])}</dd>`).join('')}</dl>`:'<p>불러온 표가 없습니다. 기록 파일을 불러오거나 아래 설계안을 바로 적습니다.</p>'}<div class="ch5-inline"><label class="l13-file">12강 기록 파일 불러오기<input type="file" accept="application/json,.json" data-file></label>${src?'<button type="button" data-clear>불러온 표 지우기</button>':''}</div><p class="ch5-note" role="status" data-file-status></p></div><label class="ch5-field">융합 주제<textarea data-field="title" rows="1" placeholder="예, 자연재해 기사 분석으로 안전 수칙 만들기">${esc(d.title)}</textarea></label><div class="ch5-table-wrap"><table class="l13-form"><thead><tr><th>항목</th><th>작성 안내</th><th>나의 설계안</th></tr></thead><tbody>${PLAN.map(([k,l,g,ex])=>`<tr><th>${l}</th><td>${g}</td><td><textarea data-field="${k}" rows="2" aria-label="${l}, 나의 설계안" placeholder="예, ${esc(ex)}">${esc(d[k])}</textarea></td></tr>`).join('')}</tbody></table></div><div class="ch5-result" role="status" data-hint></div>`);
  const hint=()=>{const tips=[];const g=(d.goal||'').trim(),e=(d.evidence||'').trim();if(g&&VAGUE.test(g))tips.push('학습 목표에 이해한다, 안다, 활용한다 같은 표현이 있습니다. 설명한다, 비교한다처럼 관찰할 수 있는 행동으로 고쳐 봅니다.');if(e&&/AI|도구/.test(e)&&!/기록|설명|표|글|비교/.test(e))tips.push('평가 증거가 도구 사용에 머물러 있습니다. 학생이 쓴 기록으로 바꿉니다.');if(g&&!e)tips.push('학습 목표에 맞는 평가 증거를 먼저 적습니다.');if((d.during||'').trim()&&!(d.before||'').trim())tips.push('AI 사용 전에 학생이 먼저 적을 내용을 정합니다.');const n=PLAN.filter(([k])=>(d[k]||'').trim()).length;root.querySelector('[data-hint]').innerHTML=`<strong>작성 ${n} / ${PLAN.length}</strong>${tips.length?`<ul>${tips.map(t=>`<li>${t}</li>`).join('')}</ul>`:'<p>목표, 증거, 활동이 연계되는지 다음 장의 루브릭으로 점검합니다.</p>'}`};
  const status=root.querySelector('[data-file-status]');
  root.querySelector('[data-file]').onchange=async e=>{const f=e.target.files[0];if(!f)return;try{const j=JSON.parse(await f.text()),t=j.table||j;if(!TP.some(([k])=>(t[k]||'').trim()))throw Error();d.tpack=Object.fromEntries(TP.map(([k])=>[k,t[k]||'']));if(!d.title&&t.title)d.title=t.title;delete d.cleared;save();plan(root,s)}catch{status.textContent='12강 활동 기록 파일이 아닙니다. 12강에서 내려받은 파일을 고릅니다.'}};
  const clear=root.querySelector('[data-clear]');if(clear)clear.onclick=()=>{delete d.tpack;d.cleared=true;save();plan(root,s)};
  bind(root,d,hint);hint();
 }

 /* ---------- 6. Judging with the rubric ---------- */
 const LEVELS=['우수','보통','보완 필요'];
 const SAMPLES=[
  ['목표의 명확성','학습 목표, AI를 활용하여 자연재해를 이해한다.','보완 필요','도구 사용과 이해가 섞여 무엇을 보고 평가할지 알 수 없습니다.'],
  ['평가 증거의 타당성','평가 증거, 학생이 AI 분석 결과와 비교해 고친 대책표와 고친 까닭','우수','목표 도달을 보여 주는 학생의 기록이고 수업 중에 모을 수 있습니다.'],
  ['이용 조건과 윤리','이용 조건, 학생 계정이 필요한지 수업 전에 확인할 예정','보통','확인 계획은 있지만 입력하지 않을 정보와 대체 활동이 없습니다.'],
  ['연계성','목표는 속담의 뜻 설명, 활동은 그림 도구로 그리기, 평가는 그림 완성 여부','보완 필요','평가가 목표와 맞지 않습니다. 뜻풀이와 예문을 증거로 바꿉니다.']];
 const CRIT=['목표의 명확성','평가 증거의 타당성','활동과 AI의 역할','연계성','이용 조건과 윤리','실행 가능성'];
 function rubric(root,s){
  const d=state.rubric??={samples:{},mine:{},fix:''},need=CRIT.filter(c=>d.mine[c]==='보완 필요'),rated=CRIT.filter(c=>d.mine[c]).length;
  shell(root,s,'예시 설계안의 문장을 기준에 비추어 판단합니다. 이어서 내 설계안을 같은 기준으로 점검합니다.',`<h3>1. 예시 문장 판단</h3><div class="l13-list">${SAMPLES.map(([c,t,ans,why],i)=>{const a=d.samples[i];return `<article class="ch5-panel"><p class="l13-tag">${c}</p><p class="l13-card">${t}</p><div class="l13-choices" role="group" aria-label="${c} 판단">${LEVELS.map(v=>`<button type="button" data-sample="${i}:${v}" aria-pressed="${a===v}" ${a===undefined?'':'disabled'}>${v}</button>`).join('')}</div><div class="ch5-result" role="status" ${a===undefined?'hidden':''}>${a===undefined?'':`<strong>${a===ans?'같은 판단입니다.':`예시 판단은 ${ans}입니다.`}</strong><p>${why}</p>`}</div></article>`}).join('')}</div><h3>2. 내 설계안 점검</h3><div class="ch5-table-wrap"><table class="l13-rubric"><thead><tr><th>기준</th><th>나의 판단</th></tr></thead><tbody>${CRIT.map(c=>`<tr><th>${c}</th><td><div class="l13-choices" role="group" aria-label="${c}">${LEVELS.map(v=>`<button type="button" data-mine="${c}:${v}" aria-pressed="${d.mine[c]===v}">${v}</button>`).join('')}</div></td></tr>`).join('')}</tbody></table></div><div class="ch5-result" role="status">${rated<CRIT.length?`<p>${CRIT.length}기준 가운데 ${rated}기준을 판단했습니다.</p>`:need.length?`<strong>보완 필요, ${need.join(', ')}</strong><p>고칠 방법을 한 줄씩 적습니다.</p>`:'<strong>보완 필요로 판단한 기준이 없습니다.</strong><p>동료에게 연계성 기준으로 의견을 받아 봅니다.</p>'}</div>${field('fix','보완 필요로 판단한 기준과 고칠 방법',d.fix)}<div class="ch5-inline"><button type="button" data-reset>판단 지우기</button></div>`);
  root.querySelectorAll('[data-sample]').forEach(b=>b.onclick=()=>{const [i,v]=b.dataset.sample.split(':');d.samples[i]=v;save();rubric(root,s)});
  root.querySelectorAll('[data-mine]').forEach(b=>b.onclick=()=>{const [c,v]=b.dataset.mine.split(':');d.mine[c]=v;save();rubric(root,s)});
  root.querySelector('[data-reset]').onclick=()=>{d.samples={};d.mine={};save();rubric(root,s)};
  bind(root,d);
 }

 const handlers={order,goals,match,flow,plan,rubric};
 window.aiEducationLabs={mount(root,s){(handlers[s.lab]||((r)=>{r.innerHTML='<div class="ch5-sheet"><p>이 활동을 불러오지 못했습니다.</p></div>'}))(root,s)}};
})();
