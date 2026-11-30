/* Lecture 12: student activities inserted between the converted slides of 인공지능과 TPACK.
   Answers stay hidden until the student chooses. Records stay in this tab and can be downloaded. */
(()=>{
 'use strict';
 const viewer=document.querySelector('.ce-viewer');if(!viewer)return;
 const KEY='ai-education-lecture12-v1',NAME='인공지능과 TPACK, TPACK 관점의 사례 분석',PREV='ai-education-lecture11-v1';
 const esc=x=>String(x??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 let state={};try{state=JSON.parse(sessionStorage.getItem(KEY)||'{}')}catch{}
 const save=()=>{try{sessionStorage.setItem(KEY,JSON.stringify(state))}catch{document.querySelectorAll('[data-save-status]').forEach(e=>e.textContent='자동 저장을 사용할 수 없습니다. 기록 파일을 내려받으세요.')}};
 const field=(key,label,value='',hint='')=>`<label class="ch5-field">${label}<textarea data-field="${key}" rows="2" placeholder="${esc(hint)}">${esc(value)}</textarea></label>`;
 function download(){const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify({course:'AI교육의 이해 / 언플러그드AI교육',lecture:NAME,...state},null,2)],{type:'application/json'}));a.download='인공지능과TPACK_활동기록.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000)}
 function shell(root,s,intro,html){root.innerHTML=`<div class="ch5-sheet l12"><h2>${esc(s.title)}</h2>${intro?`<p class="ch5-intro">${intro}</p>`:''}${html}<div class="ch5-footer"><p data-save-status>기록은 이 탭에 저장됩니다. 탭을 닫기 전에 내려받으세요.</p><button type="button" data-download>기록 내려받기</button></div></div>`;root.querySelector('[data-download]').onclick=download}
 function bind(root,d,after=()=>{}){root.querySelectorAll('[data-field]').forEach(e=>e.oninput=()=>{d[e.dataset.field]=e.value;save();after()})}
 const AREAS=[['CK','내용 지식'],['PK','교수 지식'],['TK','테크놀로지 지식'],['PCK','내용과 교수의 결합'],['TCK','테크놀로지와 내용의 결합'],['TPK','테크놀로지와 교수의 결합'],['TPACK','세 지식의 결합'],['XK','맥락 지식']];
 const areaName=k=>(AREAS.find(a=>a[0]===k)||[k,k])[1];

 /* TPACK diagram. The marked area shows where the answer belongs. */
 const SPOT={TK:[210,92],PK:[118,268],CK:[302,268],TPK:[150,184],TCK:[270,184],PCK:[210,286],TPACK:[210,214],XK:[210,362]};
 function venn(mark,wrong){
  const label=k=>{const [x,y]=SPOT[k],on=k===mark,bad=k===wrong;return `<g class="l12-spot${on?' on':''}${bad?' bad':''}"><circle cx="${x}" cy="${y}" r="${on||bad?27:0}"/><text x="${x}" y="${y+6}">${k}</text></g>`};
  return `<svg class="l12-venn" viewBox="0 0 420 390" role="img" aria-label="TPACK 그림${mark?`, ${mark} 영역 표시`:''}"><ellipse cx="210" cy="206" rx="200" ry="176" class="xk"/><circle cx="210" cy="140" r="98" class="tk"/><circle cx="150" cy="244" r="98" class="pk"/><circle cx="270" cy="244" r="98" class="ck"/>${Object.keys(SPOT).map(label).join('')}</svg>`;
 }

 /* ---------- 1. Activity 1: place notes on the TPACK diagram ---------- */
 const MEMOS=[
  ['산지와 평야를 구분하는 기준 정리','CK','가르칠 지형 개념 자체를 정리하는 일이라 내용 지식입니다.'],
  ['학생이 흔히 헷갈리는 평야와 분지를 비교 사진으로 설명','PCK','학생의 오개념을 알고 그에 맞는 설명 방법을 고르는 지식이라 PCK입니다.'],
  ['배경이 같은 사진만 모으면 모델이 배경으로 판단할 수 있음','TCK','도구가 다루는 자료에 따라 지형 분류라는 내용이 달라지는 문제라 TCK입니다.'],
  ['모둠당 태블릿 한 대, 촬영과 기록 역할을 돌아가며 맡기','TPK','기기가 수업 운영과 참여 방식을 바꾸는 장면이라 TPK입니다.'],
  ['도구의 학습 버튼과 예측 화면이 작동하는 방식','TK','도구의 기능과 작동을 아는 지식이라 테크놀로지 지식입니다.'],
  ['학생 계정 없이 쓸 수 있는지와 학교 무선 인터넷 확인','XK','학교의 조건과 제약을 아는 지식이라 맥락 지식입니다.'],
  ['모둠 탐구를 운영하고 관찰 평가 기준 정하기','PK','교과와 상관없이 수업을 운영하고 평가하는 방법이라 교수 지식입니다.'],
  ['잘못 분류된 사진을 모둠이 비교하며 지형의 특징을 설명하게 하기','TPACK','지형 내용, 모둠 비교라는 방법, 분류 도구의 오류를 한 장면에서 엮었기 때문에 TPACK입니다.']];
 function memo(root,s){
  const d=state.memo??={answers:{},note:''},i=MEMOS.findIndex((_,k)=>d.answers[k]===undefined),cur=d.last!==undefined?d.last:i,done=i<0&&d.last===undefined;
  let html;
  if(done){
   const right=MEMOS.filter((m,k)=>d.answers[k]===m[1]).length;
   html=`<div class="ch5-result" role="status"><strong>결과 ${right} / ${MEMOS.length}</strong><p>다르게 고른 메모는 해설을 다시 읽고 영역의 뜻을 확인합니다.</p></div><div><div class="ch5-table-wrap"><table><thead><tr><th>메모</th><th>나의 판단</th><th>영역</th><th>결과</th></tr></thead><tbody>${MEMOS.map((m,k)=>`<tr><td>${esc(m[0])}</td><td>${d.answers[k]}</td><td>${m[1]}</td><td>${d.answers[k]===m[1]?'맞음':'다름'}</td></tr>`).join('')}</tbody></table></div><div class="ch5-inline"><button type="button" data-again>처음부터 다시</button></div></div>${field('note','판단이 어려웠던 메모와 그 까닭',d.note,'예, 3번은 TK와 TCK 사이에서 고민했다.')}`;
  }else{
   const m=MEMOS[cur],a=d.answers[cur];
   html=`<div class="ch5-grid l12-split"><div class="ch5-panel">${venn(a!==undefined?m[1]:undefined,a!==undefined&&a!==m[1]?a:undefined)}</div><div class="ch5-panel"><h3>메모 ${cur+1} / ${MEMOS.length}</h3><p class="l12-card">${esc(m[0])}</p><div class="l12-chips" role="group" aria-label="TPACK 영역">${AREAS.map(([k,n])=>`<button type="button" data-pick="${k}" aria-pressed="${a===k}" aria-label="${k}, ${n}" ${a===undefined?'':'disabled'}>${k}</button>`).join('')}</div><div class="ch5-result" role="status" ${a===undefined?'hidden':''}>${a===undefined?'':`<strong>${a===m[1]?'맞았습니다.':`${m[1]} 영역입니다.`}</strong><p>${esc(m[2])}</p>`}</div><div class="ch5-inline"><button type="button" data-next ${a===undefined?'disabled':''}>${Object.keys(d.answers).length===MEMOS.length?'결과 보기':'다음 메모'}</button></div></div></div><p class="ch5-note">영역을 고르면 그림에 정답 영역이 나타납니다. ${AREAS.map(([k,n])=>`${k} ${n}`).join(', ')}</p>`;
  }
  shell(root,s,'지형 분류기 수업을 설계하며 적은 메모를 하나씩 읽고 TPACK 그림의 영역을 고릅니다.',html);
  root.querySelectorAll('[data-pick]').forEach(b=>b.onclick=()=>{d.answers[cur]=b.dataset.pick;d.last=cur;save();memo(root,s)});
  const next=root.querySelector('[data-next]');if(next)next.onclick=()=>{delete d.last;save();memo(root,s)};
  const again=root.querySelector('[data-again]');if(again)again.onclick=()=>{d.answers={};delete d.last;save();memo(root,s)};
  bind(root,d);
 }

 /* ---------- 2. Same goal, different technology ---------- */
 const GOAL='학생이 예시를 보고 AI가 판단하는 방식을 설명할 수 있다.';
 const ROLES=['학생이 판단 기준을 직접 세워 보며 원리를 몸으로 이해','학습 자료를 바꾸며 결과가 달라지는 모습을 확인','여러 사례의 설명과 예시를 빠르게 얻어 비교'];
 const TOOLS=[
  ['언플러그드 예시 카드',0,[['TCK','카드 수가 적어 데이터의 양과 편향은 드러나기 어렵습니다.'],['TPK','기기 없이 모두가 역할을 맡아 참여합니다.'],['XK','기기와 계정 조건의 영향을 거의 받지 않습니다.']]],
  ['이미지 분류 도구',1,[['TCK','학습 사진을 바꾸면 분류 결과가 달라지는 모습이 그대로 보입니다.'],['TPK','모둠별로 사진을 모으고 결과를 비교하는 활동이 됩니다.'],['XK','기기 대수, 카메라, 계정과 저장 방식을 먼저 확인합니다.']]],
  ['생성형 AI 대화 도구',2,[['TCK','설명이 그럴듯해도 틀릴 수 있어 학생이 확인하는 과정이 필요합니다.'],['TPK','같은 질문의 답을 비교하고 근거를 찾는 활동으로 운영합니다.'],['XK','이용 연령, 계정, 개인정보 입력 제한을 수업 전에 확인합니다.']]]];
 function tools(root,s){
  const d=state.tools??={answers:{},note:''};
  shell(root,s,`수업 목표는 같습니다. <b>${GOAL}</b> 테크놀로지마다 목표에 가장 크게 기여하는 점을 먼저 고르면 TCK, TPK, XK의 차이가 나타납니다.`,`<div class="l12-tools">${TOOLS.map(([name,ans,notes],i)=>{const a=d.answers[i];return `<section class="ch5-panel"><h3>${name}</h3><div class="l12-options" role="group" aria-label="${name}이 기여하는 점">${ROLES.map((r,j)=>`<button type="button" data-tool="${i}:${j}" aria-pressed="${a===j}" ${a===undefined?'':'disabled'}>${r}</button>`).join('')}</div><div class="ch5-result" role="status" ${a===undefined?'hidden':''}>${a===undefined?'':`<strong>${a===ans?'맞았습니다.':'다른 테크놀로지에 더 맞는 설명입니다.'}</strong><dl class="l12-notes">${notes.map(([k,v])=>`<dt>${k}</dt><dd>${v}</dd>`).join('')}</dl>`}</div></section>`}).join('')}</div><div class="ch5-inline"><button type="button" data-reset>선택 지우기</button></div>${field('note','내 수업 목표에 맞는 테크놀로지와 고른 까닭',d.note,'예, 먼저 예시 카드로 원리를 세우고 분류 도구로 확인한다.')}`);
  root.querySelectorAll('[data-tool]').forEach(b=>b.onclick=()=>{const [i,j]=b.dataset.tool.split(':').map(Number);d.answers[i]=j;save();tools(root,s)});
  root.querySelector('[data-reset]').onclick=()=>{d.answers={};save();tools(root,s)};
  bind(root,d);
 }

 /* ---------- 3. Finding TPACK in the cases ---------- */
 const CASES=[
  ['사례 1, 분리배출 안내 장치','장치가 학습하지 않은 물건이나 내용물이 남은 용기를 잘못 안내한다.','TCK','보완할 곳','도구가 다루는 자료의 범위 때문에 분리배출이라는 내용이 틀리게 전달됩니다. 오판 장면을 비교하는 활동으로 바꿀 수 있습니다.'],
  ['사례 1, 분리배출 안내 장치','모둠별로 장치를 만들며 역할을 나누어 맡는다.','TPK','잘 맞물린 곳','장치 제작이 모둠 협력이라는 수업 방식을 만듭니다. 다만 조립 시간이 개념 토의 시간을 줄이지 않게 조절합니다.'],
  ['사례 1, 분리배출 안내 장치','모둠 수만큼 기기와 예산을 마련하기 어렵다.','XK','보완할 곳','학교의 기기와 예산이라는 조건이 실행을 좌우합니다. 기기를 나누어 쓰는 순서나 대체 활동을 미리 정합니다.'],
  ['사례 2, 규칙 카드와 예시 카드','같은 물건을 두 번 분류하며 규칙 기반 판단과 예시에서 배우는 판단의 차이를 본다.','TCK','잘 맞물린 곳','카드라는 테크놀로지가 AI의 두 판단 방식을 그대로 드러냅니다.'],
  ['사례 3, 속담 사전','추천 그림을 고르기만 하면 속담의 뜻을 이해했는지 드러나지 않는다.','TCK','보완할 곳','도구가 표현을 대신해 주면서 내용 이해가 가려집니다. 그림 옆에 뜻풀이와 예문을 쓰게 합니다.'],
  ['사례 3, 속담 사전','친구의 그림을 보고 속담을 맞히며 서로의 이해를 확인한다.','TPK','잘 맞물린 곳','공유 도구가 서로 묻고 확인하는 수업 방식을 만듭니다.'],
  ['사례 3, 속담 사전','패들렛 계정과 게시물 공개 범위를 확인해야 한다.','XK','보완할 곳','학생 계정과 공개 범위는 학교의 규정과 연령 조건에 달려 있습니다.']];
 function cases(root,s){
  const d=state.cases??={answers:{},note:''},n=Object.keys(d.answers).length,right=CASES.filter((c,i)=>d.answers[i]===c[2]).length;
  shell(root,s,'사례에서 가져온 문장을 읽고 주로 어느 지식과 관련되는지 고릅니다. 고르고 나면 잘 맞물린 곳인지 보완할 곳인지와 해설이 나타납니다.',`<div class="l12-cases">${CASES.map(([c,t,ans,kind,why],i)=>{const a=d.answers[i];return `<article class="ch5-panel"><p class="l12-tag">${c}</p><p class="l12-card">${t}</p><div class="l12-chips" role="group" aria-label="관련 지식">${['TCK','TPK','XK'].map(k=>`<button type="button" data-case="${i}:${k}" aria-pressed="${a===k}" ${a===undefined?'':'disabled'}>${k}</button>`).join('')}</div><div class="ch5-result" role="status" ${a===undefined?'hidden':''}>${a===undefined?'':`<strong>${ans}, ${kind}</strong>${a===ans?'':'<p>고른 영역과 다릅니다.</p>'}<p>${why}</p>`}</div></article>`}).join('')}</div><div class="ch5-result" role="status">${n<CASES.length?`<p>${CASES.length}문장 가운데 ${n}문장을 판단했습니다.</p>`:`<strong>${right} / ${CASES.length}</strong><p>보완할 곳이 많은 지식이 내 설계에서도 놓치기 쉬운 곳입니다.</p>`}</div><div class="ch5-inline"><button type="button" data-reset>판단 지우기</button></div>${field('note','세 사례 가운데 가장 고치고 싶은 곳과 고칠 방법',d.note)}`);
  root.querySelectorAll('[data-case]').forEach(b=>b.onclick=()=>{const [i,k]=b.dataset.case.split(':');d.answers[i]=k;save();cases(root,s)});
  root.querySelector('[data-reset]').onclick=()=>{d.answers={};save();cases(root,s)};
  bind(root,d);
 }

 /* ---------- 4. Activity 2: AI-TPACK table from the lecture 11 outline ---------- */
 const ROWS=[['ck','CK','성취기준이 요구하는 교과 내용','산지, 평야, 하천의 특징과 분포'],['pk','PK','수업 모형과 학습 방법','모둠 탐구, 관찰 평가'],['tk','TK','쓸 AI 도구와 기기의 기능, 한계','이미지 분류 도구의 학습과 예측, 오분류'],['pck','PCK','교과 내용을 가르치는 방법','지형 사진을 비교해 특징을 스스로 찾게 함'],['tck','TCK','AI 도구로 교과 내용을 다루는 방식','학습 사진을 바꾸면 분류 결과가 달라지는 장면 보여 주기'],['tpk','TPK','AI 도구로 활동을 운영하는 방식','모둠별 사진 수집과 결과 공유, 기기 사용 규칙'],['tpack','TPACK','위 요소를 엮은 수업을 한 문장으로','오분류 사진을 비교하며 지형의 특징을 설명하는 모둠 탐구'],['xk','XK','학교의 조건','학생 계정 없이 쓰는 도구, 모둠당 태블릿 한 대']];
 const OUT=[['title','융합 주제'],['problem','생활문제'],['standards','교과와 성취기준'],['model','데이터와 AI 모델'],['device','센서와 장치'],['activity','학생 활동'],['assessment','평가']];
 function prevTopic(){try{const p=JSON.parse(sessionStorage.getItem(PREV)||'{}');return p.topic&&OUT.some(([k])=>(p.topic[k]||'').trim())?p.topic:null}catch{return null}}
 function table(root,s){
  const d=state.table??={weak:{}};
  if(!d.outline&&!d.cleared){const p=prevTopic();if(p){d.outline=Object.fromEntries(OUT.map(([k])=>[k,p[k]||'']));save()}}
  const src=d.outline;
  const filled=ROWS.filter(([k])=>(d[k]||'').trim()).length;
  shell(root,s,'11강 활동 2의 수업 개요를 불러와 AI-TPACK 표를 채웁니다. 같은 탭에서 11강 활동을 했다면 자동으로 나타나고, 내려받은 11강 기록 파일도 불러올 수 있습니다.',`<div class="ch5-panel l12-outline"><h3>11강 수업 개요</h3>${src?`<dl>${OUT.filter(([k])=>(src[k]||'').trim()).map(([k,l])=>`<dt>${l}</dt><dd>${esc(src[k])}</dd>`).join('')}</dl>`:'<p>불러온 개요가 없습니다. 기록 파일을 불러오거나 아래 표에 바로 적습니다.</p>'}<div class="ch5-inline"><label class="l12-file">11강 기록 파일 불러오기<input type="file" accept="application/json,.json" data-file></label>${d.outline?'<button type="button" data-clear>불러온 개요 지우기</button>':''}</div><p class="ch5-note" role="status" data-file-status></p></div><label class="ch5-field">융합 주제<textarea data-field="title" rows="1" placeholder="${esc(src?.title||'예, 우리 지역의 지형 분류하기')}">${esc(d.title)}</textarea></label><div class="ch5-table-wrap"><table class="l12-form"><thead><tr><th>요소</th><th>적을 내용</th><th>나의 수업</th></tr></thead><tbody>${ROWS.map(([k,l,g,ex])=>`<tr><th>${l}</th><td>${g}</td><td><textarea data-field="${k}" rows="2" aria-label="${l}, 나의 수업" placeholder="예, ${esc(ex)}">${esc(d[k])}</textarea></td></tr>`).join('')}</tbody></table></div><p class="ch5-note" role="status" data-count>작성 ${filled} / ${ROWS.length}</p><h3>보완할 지식</h3><div class="l12-chips" role="group" aria-label="보완할 지식">${AREAS.map(([k,n])=>`<button type="button" data-weak="${k}" aria-pressed="${!!d.weak[k]}" aria-label="${k}, ${n}">${k}</button>`).join('')}</div>${field('weakNote','보완할 지식을 고른 까닭과 보완 방법',d.weakNote)}`);
  const status=root.querySelector('[data-file-status]');
  root.querySelector('[data-file]').onchange=async e=>{const f=e.target.files[0];if(!f)return;try{const j=JSON.parse(await f.text()),t=j.topic||j;if(!OUT.some(([k])=>(t[k]||'').trim()))throw Error();d.outline=Object.fromEntries(OUT.map(([k])=>[k,t[k]||'']));delete d.cleared;save();table(root,s)}catch{status.textContent='11강 활동 기록 파일이 아닙니다. 11강에서 내려받은 파일을 고릅니다.'}};
  const clear=root.querySelector('[data-clear]');if(clear)clear.onclick=()=>{delete d.outline;d.cleared=true;save();table(root,s)};
  root.querySelectorAll('[data-weak]').forEach(b=>b.onclick=()=>{const k=b.dataset.weak;d.weak[k]=!d.weak[k];b.setAttribute('aria-pressed',String(d.weak[k]));save()});
  bind(root,d,()=>{root.querySelector('[data-count]').textContent=`작성 ${ROWS.filter(([k])=>(d[k]||'').trim()).length} / ${ROWS.length}`});
 }

 /* ---------- 5. Activity 3: TPACK self check ---------- */
 const CHECK=[['TK','새로운 테크놀로지를 꾸준히 익힐 수 있다.'],['CK','가르칠 교과의 개념과 흔한 오개념을 설명할 수 있다.'],['PK','학생의 학습을 여러 방법으로 평가할 수 있다.'],['PCK','가르칠 내용에 맞는 설명과 활동을 고를 수 있다.'],['TCK','교과 내용을 이해하는 데 쓸 수 있는 테크놀로지를 알고 있다.'],['TPK','교실에서 테크놀로지를 어떻게 쓸지 비판적으로 따져 볼 수 있다.'],['TPACK','내용, 테크놀로지, 교수 방법을 알맞게 엮어 수업할 수 있다.'],['XK','학교의 기기, 계정, 규정을 확인하고 수업을 조정할 수 있다.']];
 function selfcheck(root,s){
  const d=state.selfcheck??={scores:{}},n=CHECK.filter(([k])=>d.scores[k]).length;
  let summary='<p>문항마다 1부터 5까지 고릅니다. 1은 전혀 그렇지 않다, 5는 아주 그렇다입니다.</p>';
  if(n===CHECK.length){const min=Math.min(...CHECK.map(([k])=>d.scores[k])),low=CHECK.filter(([k])=>d.scores[k]===min).map(([k])=>k);summary=`<strong>가장 낮게 표시한 영역, ${low.join(', ')}</strong><p>자기 보고는 자신감에 가까운 값입니다. 점수보다 그렇게 표시한 까닭과 보완 방법을 적습니다.</p>`}
  shell(root,s,'문항을 읽고 지금의 나에게 해당하는 정도를 고릅니다. 결과는 이 탭에만 저장되며 제출하거나 비교하지 않습니다.',`<div class="ch5-table-wrap"><table class="l12-scale"><thead><tr><th>영역</th><th>문항</th><th>나의 정도</th></tr></thead><tbody>${CHECK.map(([k,q])=>`<tr><th>${k}</th><td>${q}</td><td><div class="l12-likert" role="group" aria-label="${k} 문항">${[1,2,3,4,5].map(v=>`<button type="button" data-score="${k}:${v}" aria-pressed="${d.scores[k]===v}" aria-label="${k} ${v}점">${v}</button>`).join('')}</div></td></tr>`).join('')}</tbody></table></div><div class="ch5-result" role="status">${summary}</div>${field('reason','가장 낮게 표시한 까닭',d.reason)}${field('plan','다음 시간 설계안에서 보완할 방법, 수업 장면으로',d.plan,'예, 도구가 내용을 단순하게 만드는 지점을 오분류 사진 비교로 확인한다.')}`);
  root.querySelectorAll('[data-score]').forEach(b=>b.onclick=()=>{const [k,v]=b.dataset.score.split(':');d.scores[k]=Number(v);save();selfcheck(root,s)});
  bind(root,d);
 }

 const handlers={memo,tools,cases,table,selfcheck};
 window.aiEducationLabs={mount(root,s){(handlers[s.lab]||((r)=>{r.innerHTML='<div class="ch5-sheet"><p>이 활동을 불러오지 못했습니다.</p></div>'}))(root,s)}};
})();
