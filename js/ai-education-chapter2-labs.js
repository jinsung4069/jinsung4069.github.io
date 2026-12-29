/* Chapter 2: student activities placed between the converted slides of 인공지능 이해.
   Example answers stay hidden until the student chooses or writes. Records stay in this tab and can be downloaded as text. */
(()=>{
 'use strict';
 const viewer=document.querySelector('.ce-viewer');if(!viewer)return;
 const KEY='ai-education-chapter2-v1';
 const esc=x=>String(x??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 let state={};try{state=JSON.parse(sessionStorage.getItem(KEY)||'{}')||{}}catch{}
 const save=()=>{try{sessionStorage.setItem(KEY,JSON.stringify(state))}catch{document.querySelectorAll('[data-save-status]').forEach(e=>e.textContent='자동 저장을 사용할 수 없습니다. 기록 파일을 내려받으세요.')}};
 const text=v=>String(v??'').trim();
 const btn=(act,label,{pressed,disabled=false,main=false}={})=>`<button type="button" data-act="${esc(act)}"${pressed===undefined?'':` aria-pressed="${pressed}"`}${disabled?' disabled':''}${main?' class="c2-main"':''}>${label}</button>`;
 const area=(field,label,value,hint='',rows=2)=>`<label class="ch5-field">${label}<textarea data-field="${esc(field)}" rows="${rows}" placeholder="${esc(hint)}">${esc(value)}</textarea></label>`;
 const line=(field,label,value,hint='')=>`<label class="ch5-field">${label}<input type="text" data-field="${esc(field)}" value="${esc(value)}" placeholder="${esc(hint)}" autocomplete="off"></label>`;

 /* Draws one activity and keeps the keyboard position: the pressed button if it is still usable, otherwise the given result. */
 function draw(root,s,intro,html,focus){
  const el=root.contains(document.activeElement)?document.activeElement:null,hold=el?.dataset.act?`[data-act="${el.dataset.act}"]`:el?.dataset.field?`[data-field="${el.dataset.field}"]`:'';
  root.innerHTML=`<div class="ch5-sheet c2"><h2>${esc(s.title)}</h2><p class="ch5-intro">${intro}</p>${html}<div class="ch5-footer"><p data-save-status>기록은 이 탭에 저장됩니다. 탭을 닫기 전에 내려받으세요.</p><button type="button" data-download>기록 내려받기</button></div></div>`;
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

 /* ---------- 1. Functions used in everyday services ---------- */
 const FUNCS=[['인식','사진이나 소리를 분석해 무엇인지 파악'],['표현과 추론','지식을 규칙이나 관계로 나타내고 결론 도출'],['학습','데이터에서 규칙을 찾아 성능 향상'],['상호작용','사람의 말과 행동에 맞게 반응']];
 const SERVICES=[
  ['video','영상 추천','시청 기록','볼 만한 영상',['학습'],'시청 기록에서 좋아할 만한 영상을 예측하는 규칙을 학습합니다. 추천 목록은 시청 기록에 따라 계속 바뀝니다.'],
  ['chat','챗봇','질문','글로 된 답',['학습','상호작용'],'많은 글로 학습한 모델이 답을 만들고 이어지는 질문에 맞추어 대화합니다.'],
  ['robot','로봇 청소기','센서와 카메라 값','이동할 방향',['인식','표현과 추론'],'센서와 카메라로 벽과 가구를 파악하고 방의 지도를 만들어 이동할 방향을 정합니다.']];
 function functions(root,s){
  const d=state.functions??={pick:{},done:{},door:'',open:false};
  const again=focus=>{save();show(focus)};
  function show(focus){
   draw(root,s,'서비스마다 입력과 결과를 적고 주로 쓰인 기능을 모두 고릅니다. 같은 서비스도 제품마다 만드는 방법이 다르므로 예시 답과 다르면 고른 이유를 설명해 봅니다.',
    `<dl class="c2-terms">${FUNCS.map(([n,w])=>`<div><dt>${n}</dt><dd>${w}</dd></div>`).join('')}</dl>
    <p>카메라 번역이라면 입력은 간판 사진, 결과는 번역한 글자이고 인식 기능이 주로 쓰입니다.</p>
    <div class="c2-cards">${SERVICES.map(([k,name,input,output,ans,why])=>{
     const pick=d.pick[k]||[],done=!!d.done[k],same=pick.length===ans.length&&ans.every(a=>pick.includes(a));
     return `<section class="ch5-panel" aria-labelledby="c2-${k}"><h3 id="c2-${k}">${name}</h3><div class="c2-pair">${line(`${k}-in`,'입력',d[`${k}-in`],'서비스가 받는 정보')}${line(`${k}-out`,'결과',d[`${k}-out`],'서비스가 내놓는 결과')}</div>
      <div class="c2-choices" role="group" aria-label="${name}에 주로 쓰인 기능">${FUNCS.map(([n])=>btn(`pick:${k}:${n}`,n,{pressed:pick.includes(n),disabled:done})).join('')}</div>
      ${done?`<div class="ch5-result" role="status" tabindex="-1" data-result="${k}"><strong>${same?'예시 답과 같은 기능을 골랐습니다.':`예시 답은 ${ans.join(', ')}입니다.`}</strong><p>입력은 ${input}, 결과는 ${output}입니다. ${why}</p></div>`:`<div class="ch5-inline">${btn(`check:${k}`,'예시 답과 비교',{disabled:!pick.length})}</div>`}</section>`}).join('')}
     <section class="ch5-panel" aria-labelledby="c2-door"><h3 id="c2-door">자동문</h3><p>자동문은 인공지능에 속합니까?</p><div class="c2-choices" role="group" aria-label="자동문 판단">${['속함','속하지 않음'].map(v=>btn(`door:${v}`,v,{pressed:d.door===v,disabled:d.open})).join('')}</div>${area('doorWhy','판단한 이유',d.doorWhy)}
      ${d.open?`<div class="ch5-result" role="status" tabindex="-1" data-result="door"><strong>일반 자동문은 인공지능에 속하지 않습니다.</strong><p>센서가 신호를 감지하면 문을 여는 장치이고 대상을 구분하거나 학습하지 않습니다. 카메라 영상에서 사람과 물건을 구분하는 자동문은 인공지능에 속합니다.</p></div>`:`<div class="ch5-inline">${btn('open','해설 보기',{disabled:!d.door})}</div>`}</section></div>
    <div class="ch5-inline">${btn('reset','다시 하기')}</div>`,focus);
  }
  wire(root,d,{
   pick(k,n){const p=d.pick[k]??=[];d.pick[k]=p.includes(n)?p.filter(x=>x!==n):FUNCS.map(f=>f[0]).filter(x=>x===n||p.includes(x));again()},
   check(k){d.done[k]=true;again(`[data-result="${k}"]`)},
   door(v){d.door=v;again()},
   open(){d.open=true;again('[data-result="door"]')},
   reset(){state.functions={pick:{},done:{},door:'',open:false};save();functions(root,s)}
  });
  show();
 }

 /* ---------- 2. One artificial neuron ---------- */
 const INPUTS=[['날씨가 맑음','날씨'],['친구가 참여함','친구'],['장소가 가까움','장소']];
 const PAST=[[1,1,0,1],[1,0,1,0],[0,1,1,1],[0,1,0,0],[1,1,1,1],[1,0,0,0]]; // conditions, then whether the class went
 const START={x:[1,1,0],w:[5,3,4],t:7,steps:0,note:''}; // weights and threshold are kept in tenths, so sums are exact
 const tenth=n=>(n/10).toFixed(1);
 const sumOf=(w,x)=>w.reduce((a,v,i)=>a+v*x[i],0);
 function neuron(root,s){
  const d=state.neuron??={...structuredClone(START)};
  const fires=x=>sumOf(d.w,x)>d.t?1:0,wrong=()=>PAST.findIndex(r=>fires(r)!==r[3]);
  function adjust(){
   const i=wrong();if(i<0)return false;const r=PAST[i],up=r[3]===1,names=INPUTS.filter((_,j)=>r[j]).map(n=>n[1]);
   d.w=d.w.map((v,j)=>r[j]?Math.max(0,Math.min(10,v+(up?1:-1))):v);d.steps++;
   d.note=`${i+1}번 기록의 정답은 ${r[3]}인데 출력이 ${1-r[3]}이었습니다. 입력이 1인 ${names.join(', ')}의 가중치를 0.1씩 ${up?'높였습니다':'낮추었습니다'}.`;return true;
  }
  const picture=()=>{
   const y=[44,130,216],sum=sumOf(d.w,d.x),on=sum>d.t;
   return `<svg class="c2-neuron" viewBox="0 0 480 260" role="img" aria-label="인공 뉴런 그림. 입력 ${d.x.join(', ')}, 가중치 ${d.w.map(tenth).join(', ')}, 합 ${tenth(sum)}, 출력 ${on?1:0}">
    ${y.map((v,i)=>`<line x1="158" y1="${v}" x2="290" y2="130" stroke="${d.x[i]?'#3e5dae':'#a9b2c1'}" stroke-width="${1.5+d.w[i]}" stroke-linecap="round"/>`).join('')}
    ${y.map((v,i)=>{const cx=214,cy=v+(130-v)*.42;return `<rect x="${cx-29}" y="${cy-15.5}" width="58" height="31" rx="8" fill="#fff" stroke="#3e5dae" stroke-width="1.5"/><text x="${cx}" y="${cy+6.5}" text-anchor="middle" font-size="20">×${tenth(d.w[i])}</text>`}).join('')}
    ${y.map((v,i)=>`<text x="112" y="${v+6.5}" text-anchor="end" font-size="20">${INPUTS[i][0]}</text><circle cx="138" cy="${v}" r="20" fill="${d.x[i]?'#3e5dae':'#6d7889'}"/><text x="138" y="${v+7}" text-anchor="middle" font-size="20" fill="#fff">${d.x[i]}</text>`).join('')}
    <circle cx="304" cy="130" r="42" fill="#3e5dae"/><text x="304" y="122" text-anchor="middle" font-size="19" fill="#fff">합</text><text x="304" y="147" text-anchor="middle" font-size="24" fill="#fff">${tenth(sum)}</text>
    <path d="M352 130h16" stroke="#e07b10" stroke-width="5"/><path d="M366 120l14 10-14 10z" fill="#e07b10"/>
    <rect x="384" y="88" width="94" height="84" rx="12" fill="${on?'#fdeedd':'#eef0f4'}" stroke="${on?'#e07b10':'#6d7889'}" stroke-width="2"/><text x="431" y="124" text-anchor="middle" font-size="21" fill="${on?'#a24b00':'#3f4a5a'}">출력 ${on?1:0}</text><text x="431" y="152" text-anchor="middle" font-size="19">${on?'소풍 가기':'가지 않기'}</text></svg>`;
  };
  const verdict=()=>{const sum=sumOf(d.w,d.x),on=sum>d.t;return `<strong>${d.w.map((w,i)=>`${d.x[i]}×${tenth(w)}`).join(' + ')} = ${tenth(sum)}</strong><p>${on?`합이 임계값 ${tenth(d.t)}보다 커서 출력은 1입니다. 소풍을 갑니다.`:`합이 임계값 ${tenth(d.t)}보다 크지 않아 출력은 0입니다. 소풍을 가지 않습니다.`}</p>`};
  const records=()=>`<table class="c2-records"><thead><tr><th>기록</th>${INPUTS.map(n=>`<th>${n[1]}</th>`).join('')}<th>정답</th><th>합</th><th>출력</th><th>비교</th></tr></thead><tbody>${PAST.map((r,i)=>{const o=fires(r),ok=o===r[3];return `<tr class="${ok?'':'no'}"><th>${i+1}</th>${r.slice(0,3).map(v=>`<td>${v}</td>`).join('')}<td>${r[3]}</td><td>${tenth(sumOf(d.w,r))}</td><td>${o}</td><td>${ok?'맞음':'틀림'}</td></tr>`}).join('')}</tbody></table>`;
  const lesson=()=>{const right=PAST.filter(r=>fires(r)===r[3]).length;return `<strong>맞힌 기록 ${right} / ${PAST.length}${d.steps?`, 조정 ${d.steps}회`:''}</strong>${d.note?`<p>${d.note}</p>`:''}${right===PAST.length?'<p>모든 기록을 맞혔습니다. 가중치가 가장 큰 조건은 친구입니다. 지난 기록에서는 친구의 참여가 소풍 결정에 가장 큰 영향을 주었습니다.</p>':''}`};
  /* Sliders update the parts around them, so dragging is never interrupted. */
  function refresh(){
   save();const set=(q,v)=>{root.querySelector(q).innerHTML=v};
   set('[data-picture]',picture());set('[data-verdict]',verdict());set('[data-lesson]',lesson());
   const t=root.querySelector('[data-records]');t.innerHTML=records();
   d.w.forEach((v,i)=>{root.querySelector(`[data-weight="${i}"]`).value=v/10;root.querySelector(`[data-weight-out="${i}"]`).textContent=tenth(v)});
   root.querySelector('[data-limit]').value=d.t/10;root.querySelector('[data-limit-out]').textContent=tenth(d.t);
   d.x.forEach((v,i)=>{const b=root.querySelector(`[data-act="flip:${i}"]`);b.setAttribute('aria-pressed',String(!!v));b.textContent=v?'맞음 (1)':'맞지 않음 (0)'});
   const end=wrong()<0,used=document.activeElement;for(const a of ['adjust','finish'])root.querySelector(`[data-act="${a}"]`).disabled=end;
   if(used.disabled)root.querySelector('[data-lesson]').focus({preventScroll:true}); // the pressed button has nothing left to do
  }
  draw(root,s,'조건에 맞으면 1, 맞지 않으면 0을 입력합니다. 가중치와 임계값을 움직이며 출력이 언제 바뀌는지 확인합니다.',
   `<div class="ch5-grid c2-lean"><div class="ch5-panel" data-picture></div><div class="ch5-panel c2-controls">${INPUTS.map(([n],i)=>`<div class="c2-input"><span>${n}</span>${btn(`flip:${i}`,'',{pressed:false})}<label>가중치 <output data-weight-out="${i}"></output><input type="range" min="0" max="1" step="0.1" data-weight="${i}" aria-label="${n}의 가중치"></label></div>`).join('')}<div class="c2-input c2-limit"><label>임계값 <output data-limit-out></output><input type="range" min="0.2" max="1.2" step="0.1" data-limit aria-label="임계값"></label></div></div></div>
   <div class="ch5-result" role="status" data-verdict></div>
   <h3>지난 기록으로 가중치 학습하기</h3><p>소풍을 간 날은 정답이 1, 가지 않은 날은 0입니다. 출력이 정답과 다른 기록을 위에서부터 골라 가중치를 조정합니다. 임계값은 그대로 둡니다.</p>
   <div data-records></div><div class="ch5-inline">${btn('adjust','틀린 기록으로 가중치 조정',{main:true})}${btn('finish','모두 맞힐 때까지 조정')}${btn('reset','처음 값으로')}</div>
   <div class="ch5-result" role="status" tabindex="-1" data-lesson></div>${area('why','처음 값과 비교해 달라진 가중치와 그 이유',d.why,'어느 조건의 가중치가 왜 커지거나 작아졌는지 적습니다.')}`);
  wire(root,d,{
   flip(i){d.x[i]=1-d.x[i];refresh()},
   adjust(){adjust();refresh()},
   finish(){let n=0;while(n<100&&adjust())n++;refresh()},
   reset(){const why=d.why;Object.assign(d,structuredClone(START),{why});refresh()}
  });
  root.querySelectorAll('[data-weight]').forEach(e=>e.oninput=()=>{d.w[e.dataset.weight]=Math.round(e.value*10);d.steps=0;d.note='';refresh()});
  root.querySelector('[data-limit]').oninput=e=>{d.t=Math.round(e.target.value*10);d.steps=0;d.note='';refresh()};
  refresh();
 }

 /* ---------- 3. Cases inside the nested relation ---------- */
 const KINDS={A:'머신러닝이 아닌 인공지능',B:'딥러닝이 아닌 머신러닝',C:'딥러닝'};
 const CASES=[
  ['의사결정트리로 만든 스팸 메일 분류기','B','스팸 여부가 표시된 메일로 학습하지만 신경망은 쓰지 않습니다.'],
  ['의사의 지식을 규칙으로 옮긴 진단 프로그램','A','사람이 작성한 규칙으로 결론을 냅니다. 데이터로 학습하지 않습니다.'],
  ['여러 층의 신경망으로 만든 얼굴 인식','C','많은 얼굴 사진으로 여러 층의 신경망을 학습시킵니다.'],
  ['지난 판매량으로 내일 판매량을 예측하는 선형 회귀 모델','B','지난 판매량 데이터로 식의 계수를 학습합니다. 신경망은 쓰지 않습니다.'],
  ['가능한 수를 모두 계산하는 틱택토 프로그램','A','정해진 방법으로 모든 수를 계산합니다. 경기 기록으로 학습하지 않습니다.'],
  ['질문에 글로 답하는 챗봇','C','많은 글로 학습한 신경망이 다음 낱말을 예측해 답을 만듭니다. 정해진 문구만 보여 주는 상담 챗봇이라면 A에 속합니다.'],
  ['구매 기록이 비슷한 고객을 구분하는 군집 분석','B','정답 없이 구매 기록만으로 집단을 구성합니다. 비지도학습도 머신러닝에 속합니다.'],
  ['글을 입력하면 그림을 만드는 서비스','C','글과 그림을 함께 학습한 신경망이 새 그림을 만듭니다.']];
 function relation(root,s){
  const d=state.relation??={ans:{}};
  const placed=i=>{const a=d.ans[i]||{};return a.learn===false?'A':a.learn&&a.deep===false?'B':a.learn&&a.deep?'C':''};
  function show(focus){
   const done=CASES.map((_,i)=>placed(i)),n=done.filter(Boolean).length,right=CASES.filter((c,i)=>done[i]===c[1]).length;
   const chips=k=>`<ul class="c2-chips">${CASES.map((c,i)=>done[i]&&c[1]===k?`<li class="${done[i]===k?'':'no'}">${i+1}</li>`:'').join('')}</ul>`;
   draw(root,s,'사례마다 질문에 차례로 답합니다. 답을 마치면 포함 관계 그림에 사례 번호가 나타나고 틀린 사례는 주황색으로 표시됩니다.',
    `<div class="c2-split"><div class="c2-nest" role="group" aria-label="포함 관계 그림"><div class="c2-a"><p><b>인공지능</b> A, ${KINDS.A}</p>${chips('A')}<div class="c2-b"><p><b>머신러닝</b> B, ${KINDS.B}</p>${chips('B')}<div class="c2-c"><p><b>딥러닝</b> C, 여러 층의 신경망으로 학습</p>${chips('C')}</div></div></div><p class="c2-count" role="status">${n<CASES.length?`${CASES.length}개 사례 가운데 ${n}개를 구분했습니다.`:`${CASES.length}개 사례 가운데 ${right}개를 바르게 구분했습니다.`}</p></div>
    <ol class="c2-list">${CASES.map(([t,k,why],i)=>{const a=d.ans[i]||{},p=done[i];return `<li class="ch5-panel"><h3><span class="c2-no">${i+1}</span>${t}</h3><div class="c2-ask" role="group" aria-label="${i+1}번, 데이터로 학습하는지 판단"><span>데이터로 학습합니까?</span>${btn(`learn:${i}:1`,'예',{pressed:a.learn===true,disabled:!!p})}${btn(`learn:${i}:0`,'아니요',{pressed:a.learn===false,disabled:!!p})}</div>${a.learn?`<div class="c2-ask" role="group" aria-label="${i+1}번, 여러 층의 신경망을 쓰는지 판단"><span>여러 층의 신경망을 씁니까?</span>${btn(`deep:${i}:1`,'예',{pressed:a.deep===true,disabled:!!p})}${btn(`deep:${i}:0`,'아니요',{pressed:a.deep===false,disabled:!!p})}</div>`:''}${p?`<div class="ch5-result ${p===k?'':'no'}" role="status" tabindex="-1" data-result="${i}"><strong>${p===k?'맞았습니다.':'다시 볼 사례입니다.'} ${k}, ${KINDS[k]}</strong><p>${why}</p></div>`:''}</li>`}).join('')}</ol></div>
    ${area('compare','스팸 메일 분류기를 규칙 기반 방식으로 만들 때와 딥러닝으로 만들 때 사람이 할 일이 어떻게 다른지 적습니다.',d.compare)}<div class="ch5-inline">${btn('reset','다시 하기')}</div>`,focus);
  }
  wire(root,d,{
   learn(i,v){d.ans[i]={learn:v==='1'};save();show(v==='1'?`[data-act="deep:${i}:1"]`:`[data-result="${i}"]`);if(v==='1')root.querySelector(`[data-act="deep:${i}:1"]`).focus({preventScroll:true})},
   deep(i,v){d.ans[i].deep=v==='1';save();show(`[data-result="${i}"]`)},
   reset(){d.ans={};save();show()}
  });
  show();
 }

 /* ---------- 4. The threshold of a product check ---------- */
 const GOOD=[3,5,6,8,9,11,12,14,15,17,18,20,22,23,24,26,28,29,31,33,36,38,41,43,46,51,54,61,66,73],BAD=[27,37,44,52,58,67,76,83,89,95];
 const PRODUCTS=[['car','자동차 부품','불량을 놓치면 사고가 날 수 있습니다.'],['box','포장 상자','불량을 놓쳐도 피해가 작고 재검사할 사람이 부족합니다.']];
 const count=t=>({found:BAD.filter(v=>v>t).length,missed:BAD.filter(v=>v<=t).length,recheck:GOOD.filter(v=>v>t).length,pass:GOOD.filter(v=>v<=t).length});
 /* Dots of one lane are stacked upward so that none overlap. */
 function stack(values,gap){const put=[];return values.map(v=>{const x=30+v*4.2;let row=0;while(put.some(p=>p.row===row&&Math.abs(p.x-x)<gap))row++;put.push({x,row});return {v,x,row}})}
 const DOTS={good:stack(GOOD,17),bad:stack(BAD,19)};
 function threshold(root,s){
  const d=state.threshold??={t:50,saved:{}};
  const plot=()=>{const x=30+d.t*4.2,c=count(d.t);return `<svg class="c2-plot" viewBox="0 0 480 258" role="img" aria-label="제품 40개의 불량 가능성 그래프. 기준값 ${d.t}%, 놓친 불량 ${c.missed}개, 재검사할 정상 제품 ${c.recheck}개">
    <rect x="${x}" y="30" width="${466-x}" height="190" fill="#fdeedd"/><rect x="14" y="30" width="${x-14}" height="190" fill="#eef3fb"/>
    <text x="14" y="20" font-size="20" fill="#2f4f92">정상으로 판정</text><text x="466" y="20" text-anchor="end" font-size="20" fill="#a24b00">불량으로 판정</text>
    <text x="22" y="55" font-size="19">불량 제품 ${BAD.length}개</text>${DOTS.bad.map(p=>{const y=84-p.row*20;return `<path d="M${p.x} ${y-9}l9 16h-18z" fill="#f28c28" stroke="${p.v>d.t?'#8a4a00':'#b3261e'}" stroke-width="${p.v>d.t?1.2:3.4}"/>`}).join('')}
    <text x="22" y="124" font-size="19">정상 제품 ${GOOD.length}개</text>${DOTS.good.map(p=>`<circle cx="${p.x}" cy="${206-p.row*17}" r="7.5" fill="${p.v>d.t?'#fff':'#3e5dae'}" stroke="${p.v>d.t?'#b3261e':'#2b4588'}" stroke-width="${p.v>d.t?3.4:1.2}"/>`).join('')}
    <line x1="${x}" y1="28" x2="${x}" y2="222" stroke="#18345b" stroke-width="3" stroke-dasharray="7 5"/><line x1="14" y1="220" x2="466" y2="220" stroke="#7b8798" stroke-width="1.5"/>
    ${[0,25,50,75,100].map(v=>`<text x="${30+v*4.2}" y="244" text-anchor="middle" font-size="19">${v}%</text>`).join('')}</svg>`};
  const metrics=()=>{const c=count(d.t);return `<div><span>찾은 불량</span><strong>${c.found}개</strong></div><div class="no"><span>놓친 불량</span><strong>${c.missed}개</strong></div><div class="no"><span>재검사할 정상 제품</span><strong>${c.recheck}개</strong></div><div><span>통과한 정상 제품</span><strong>${c.pass}개</strong></div>`};
  const saved=()=>{
   const have=PRODUCTS.filter(([k])=>d.saved[k]);if(!have.length)return '<p>기준값을 움직여 제품마다 알맞은 값을 저장합니다.</p>';
   const {car,box}=d.saved;let say='다른 제품의 기준값도 정합니다.';
   if(car&&box){
    const miss=Math.abs(count(car).missed-count(box).missed),more=Math.abs(count(car).recheck-count(box).recheck),low=car<box?'자동차 부품':'포장 상자';
    say=car===box?'두 제품의 기준값이 같습니다. 불량을 놓쳤을 때의 피해와 재검사에 드는 일손을 비교해 다시 정해 봅니다.'
     :!miss?`놓친 불량의 수는 같고 기준값이 낮은 ${low}에서 재검사할 정상 제품이 ${more}개 더 나옵니다.`
     :!more?`기준값이 낮은 ${low}에서 놓친 불량이 ${miss}개 적습니다. 재검사할 정상 제품의 수는 같습니다.`
     :`기준값이 낮은 ${low}에서 놓친 불량이 ${miss}개 적고 재검사할 정상 제품은 ${more}개 많습니다.`;
    if(car>box)say+=' 자동차 부품은 불량을 놓치면 사고로 이어질 수 있으므로 기준값을 다시 검토합니다.';
   }
   return `<table class="c2-compare"><thead><tr><th>제품</th><th>기준값</th><th>놓친 불량</th><th>재검사할 정상 제품</th></tr></thead><tbody>${have.map(([k,n])=>{const c=count(d.saved[k]);return `<tr><th>${n}</th><td>${d.saved[k]}%</td><td>${c.missed}개</td><td>${c.recheck}개</td></tr>`}).join('')}</tbody></table><p>${say}</p>`;
  };
  function refresh(){save();root.querySelector('[data-plot]').innerHTML=plot();root.querySelector('[data-metrics]').innerHTML=metrics();root.querySelector('[data-t-out]').textContent=`${d.t}%`;root.querySelector('[data-saved]').innerHTML=saved()}
  draw(root,s,`제품 ${GOOD.length+BAD.length}개의 사진으로 계산한 불량 가능성입니다. 불량 가능성이 기준값보다 크면 불량으로 판정합니다. 숫자는 활동을 위한 예시입니다.`,
   `<div class="ch5-grid c2-lean"><div class="ch5-panel" data-plot></div><div class="ch5-panel"><label class="ch5-range">기준값 <output data-t-out></output><input type="range" min="5" max="95" step="5" value="${d.t}" data-t aria-label="불량 판정 기준값"></label><div class="ch5-metrics c2-metrics" role="status" data-metrics></div><p class="ch5-note">빨간 테두리는 잘못 판정한 제품입니다.</p></div></div>
   <h3>제품에 맞는 기준값 정하기</h3><div class="ch5-grid">${PRODUCTS.map(([k,n,w])=>`<div class="ch5-panel"><h3>${n}</h3><p>${w}</p>${btn(`keep:${k}`,'지금 기준값으로 저장')}</div>`).join('')}</div>
   <div class="ch5-result" role="status" data-saved></div>${area('why','제품마다 기준값을 그렇게 정한 이유',d.why)}`);
  wire(root,d,{keep(k){d.saved[k]=d.t;refresh()}});
  root.querySelector('[data-t]').oninput=e=>{d.t=Number(e.target.value);refresh()};
  refresh();
 }

 /* ---------- 5. Case analysis sheet ---------- */
 const PARTS=[['goal','활용 목적','무엇에 활용하는지'],['input','입력','어떤 자료를 받는지'],['output','결과','무엇을 계산하거나 만드는지'],['human','사람의 역할','결과를 누가 확인하고 결정하는지'],['limit','예상되는 한계','어떤 상황에서 틀릴 수 있는지'],['check','확인 방법','한계를 어떻게 확인할지']];
 const EXAMPLES=[
  ['식물 이름 찾기 앱',['모르는 식물의 이름 확인','잎이나 꽃 사진','식물 이름과 일치 확률','식물도감과 비교해 확인','학습하지 않은 식물, 흐린 사진','여러 각도의 사진으로 다시 검색']],
  ['유방암 검진',['유방암 조기 발견','유방 X선 영상','암 위험도','의사의 판독과 진단','학습 때와 다른 장비로 찍은 영상, 다른 나라의 환자','실제로 검진할 병원의 영상으로 다시 평가']],
  ['강수 예측',['몇 시간 안에 내릴 비에 대비','레이더 관측 자료','시간별 강수 분포','예보관의 예보와 특보 결정','학습 데이터에 드문 집중호우','물리 모델의 예측, 실제 관측값과 비교']],
  ['단백질 구조 예측',['단백질이 접힌 모양 파악','아미노산 서열','입체 구조','실험으로 실제 구조 확인','예측을 믿기 어려운 부분','부분마다 제시된 신뢰도 점수 확인']],
  ['제품 검사',['불량 제품 파악','제품 사진','정상 또는 불량','불량 의심 제품의 재검사','조명이나 촬영 각도가 바뀐 사진','바뀐 환경에서 찍은 사진으로 다시 평가']],
  ['수학 학습 지원',['학생이 어려워하는 개념 파악','문제 풀이 기록','맞춤형 콘텐츠','학습 지도','문제를 잘못 읽어 틀린 학생에게도 같은 콘텐츠 추천','풀이 과정 확인, 학생과 대화']]];
 const STAGES=[['데이터 수집','학습 데이터에 빠진 대상이나 치우친 부분이 있는지 확인합니다.'],['학습','학습에 쓰지 않은 데이터로 평가한 결과를 확인합니다.'],['활용 환경','실제로 사용할 환경의 데이터로 다시 평가합니다.'],['결과','출처의 원문이나 실제 값과 대조합니다.'],['사람','AI 없이도 스스로 할 수 있는지 확인합니다.']];
 function caseStudy(root,s){
  const d=state.case??={ex:0,stage:''};
  const tip=()=>{
   const n=PARTS.filter(([k])=>text(d[k])).length,say=[];
   if(n&&!text(d.human))say.push('결과를 누가 확인하고 결정하는지 적습니다.');
   if(text(d.limit)&&!d.stage)say.push('한계가 나타나는 단계를 고르고 확인 방법의 예를 참고합니다.');
   if(d.stage&&!text(d.check))say.push('고른 단계에 맞는 확인 방법을 적습니다.');
   return `<strong>작성한 항목 ${n} / ${PARTS.length}</strong>${say.map(t=>`<p>${t}</p>`).join('')}`;
  };
  function show(){
   const [name,cells]=EXAMPLES[d.ex]||EXAMPLES[0],hint=STAGES.find(x=>x[0]===d.stage)?.[1];
   draw(root,s,'관심 있는 서비스나 연구를 골라 빈칸을 채웁니다. 예시를 바꾸어 다른 분야의 사례와도 비교합니다.',
    `<div class="c2-choices" role="group" aria-label="예시 선택">${EXAMPLES.map(([n],i)=>btn(`ex:${i}`,n,{pressed:d.ex===i})).join('')}</div>
    ${line('name','분석할 사례의 이름',d.name,'예, 외국어 발음 연습 앱')}
    <table class="c2-form"><thead><tr><th>항목</th><th>예시, ${name}</th><th>분석할 사례</th></tr></thead><tbody>${PARTS.map(([k,l,h],i)=>`<tr><th>${l}</th><td>${cells[i]}</td><td>${k==='check'&&hint?`<p class="c2-hint">${hint}</p>`:''}<textarea data-field="${k}" rows="2" aria-label="${l}" placeholder="${h}">${esc(d[k])}</textarea>${k==='limit'?`<p class="c2-hint" id="c2-stage">한계가 나타나는 단계</p><div class="c2-choices c2-stage" role="group" aria-labelledby="c2-stage">${STAGES.map(([n])=>btn(`stage:${n}`,n,{pressed:d.stage===n})).join('')}</div>`:''}</td></tr>`).join('')}</tbody></table>
    <div class="ch5-result" role="status" data-tip>${tip()}</div>`);
  }
  wire(root,d,{ex(i){d.ex=Number(i);save();show()},stage(n){d.stage=d.stage===n?'':n;save();show()}},()=>{root.querySelector('[data-tip]').innerHTML=tip()});
  show();
 }

 /* ---------- 6. Formative questions ---------- */
 const QUIZ=[
  ['전문가 시스템이 인공지능이지만 머신러닝은 아닌 이유','사람이 작성한 규칙으로 결론을 내고 데이터로 학습하지 않으므로 머신러닝에 속하지 않습니다.',['규칙을 사람이 작성함','데이터로 학습하지 않음'],[9,14]],
  ['분류, 회귀, 군집의 차이와 각각의 예','분류는 스팸 메일 구분처럼 정해진 범주를 예측하고 회귀는 내일 기온처럼 숫자를 예측합니다. 군집은 정답 없이 비슷한 고객끼리 집단을 구성합니다.',['분류는 범주, 회귀는 숫자를 예측함','군집에는 정답이 없음','각각의 예'],[20,21]],
  ['학습 데이터의 정확도만으로 모델을 평가하면 안 되는 이유','학습 데이터는 외워서 맞힐 수 있으므로 새 데이터로 평가해야 합니다. 과일 실습에서 처음 데이터로 학습한 모델은 학습 데이터를 모두 맞혔지만 새 과일은 8개 중 2개만 맞혔습니다.',['학습 데이터는 외워서 맞힐 수 있음','새 데이터로 평가함'],[44,54]],
  ['다른 병원의 영상에서 모델의 성능이 낮아진 이유','병원마다 장비와 환자의 구성이 달라 학습 때와 다른 입력이 들어옵니다. 모델이 질병과 관계없는 병원의 특징을 단서로 사용했을 수도 있습니다.',['학습 때와 입력이 다름','질병과 관계없는 단서를 사용했을 가능성'],[45]],
  ['챗봇의 답에 출처가 있어도 원문을 확인해야 하는 이유','출처가 잘못 연결되었거나 원문에 없는 내용을 답했을 수 있습니다.',['잘못 연결된 출처','원문에 없는 내용'],[46]]];
 function quiz(root,s){
  const d=state.quiz??={open:{},has:{}};
  function show(focus){
   const written=QUIZ.filter((_,i)=>text(d[`q${i}`])).length,all=QUIZ.reduce((n,q)=>n+q[2].length,0),got=Object.values(d.has).filter(Boolean).length;
   draw(root,s,'답을 먼저 쓴 뒤 예시 답안과 비교합니다. 표현이 달라도 필요한 내용이 들어 있으면 됩니다.',
    `<ol class="c2-quiz">${QUIZ.map(([q,a,keys,pages],i)=>`<li class="ch5-panel"><h3 id="c2-q${i}"><span class="c2-no">${i+1}</span>${q}</h3><textarea data-field="q${i}" rows="3" aria-labelledby="c2-q${i}" placeholder="답을 두세 문장으로 씁니다.">${esc(d[`q${i}`])}</textarea>${d.open[i]?`<div class="ch5-result" role="status" tabindex="-1" data-result="${i}"><strong>예시 답안</strong><p>${a}</p></div><fieldset class="c2-keys"><legend>내 답에 들어간 내용</legend>${keys.map((k,j)=>`<label class="ch5-check"><input type="checkbox" data-key="${i}-${j}" ${d.has[`${i}-${j}`]?'checked':''}>${k}</label>`).join('')}</fieldset><p class="c2-pages">관련 쪽 ${pages.map(p=>`<a href="#slide-${p}">${p}쪽</a>`).join(' ')}</p>`:`<div class="ch5-inline">${btn(`open:${i}`,'예시 답안 보기',{disabled:!text(d[`q${i}`])})}</div>`}</li>`).join('')}</ol>
    <div class="ch5-result" role="status" data-total>${total(written,got,all)}</div>`,focus);
   root.querySelectorAll('[data-key]').forEach(e=>e.onchange=()=>{d.has[e.dataset.key]=e.checked;save();tally()});
  }
  const total=(w,g,all)=>`<strong>작성한 문항 ${w} / ${QUIZ.length}</strong>${Object.keys(d.open).length?`<p>답에 필요한 내용 ${all}개 가운데 ${g}개를 썼습니다. 빠진 내용은 관련 쪽에서 다시 확인합니다.</p>`:''}`;
  function tally(){root.querySelector('[data-total]').innerHTML=total(QUIZ.filter((_,i)=>text(d[`q${i}`])).length,Object.values(d.has).filter(Boolean).length,QUIZ.reduce((n,q)=>n+q[2].length,0))}
  wire(root,d,{open(i){d.open[i]=true;save();show(`[data-result="${i}"]`)}},f=>{const b=root.querySelector(`[data-act="open:${f.slice(1)}"]`);if(b)b.disabled=!text(d[f]);tally()});
  show();
 }

 /* ---------- Records as a text file that opens in any editor ---------- */
 function report(){
  const out=['AI교육의 이해 / 언플러그드AI교육','Chapter 2 인공지능 이해, 활동 기록'],add=(title,rows)=>{const r=rows.filter(Boolean);if(r.length)out.push('',title,...r)},row=(l,v)=>text(v)?`- ${l}: ${text(v)}`:'';
  const f=state.functions,n=state.neuron,r=state.relation,t=state.threshold,c=state.case,q=state.quiz;
  if(f)add('서비스에 쓰인 기능 찾기',[...SERVICES.map(([k,name])=>{const p=f.pick[k]||[];return p.length||text(f[`${k}-in`])||text(f[`${k}-out`])?`- ${name}: 입력 ${text(f[`${k}-in`])||'-'}, 결과 ${text(f[`${k}-out`])||'-'}, 기능 ${p.join(', ')||'-'}`:''}),row('자동문',f.door),row('판단한 이유',f.doorWhy)]);
  if(n&&(n.steps||text(n.why)))add('인공 뉴런으로 소풍 결정하기',[`- 가중치: ${INPUTS.map(([l],i)=>`${l} ${tenth(n.w[i])}`).join(', ')}`,`- 임계값: ${tenth(n.t)}, 가중치 조정 ${n.steps}회`,row('달라진 가중치와 그 이유',n.why)]);
  if(r)add('포함 관계로 사례 구분하기',[...CASES.map(([name,k],i)=>{const a=r.ans[i];if(!a||(a.learn&&a.deep===undefined))return '';const p=a.learn?(a.deep?'C':'B'):'A';return `- ${name}: ${p}${p===k?'':`, 예시 답 ${k}`}`}),row('만드는 방법에 따라 달라지는 사람의 일',r.compare)]);
  if(t)add('불량 판정 기준값 정하기',[...PRODUCTS.map(([k,name])=>{const v=t.saved[k];if(!v)return '';const m=count(v);return `- ${name}: 기준값 ${v}%, 놓친 불량 ${m.missed}개, 재검사할 정상 제품 ${m.recheck}개`}),row('기준값을 정한 이유',t.why)]);
  if(c)add('활용 사례 분석표 작성하기',[row('사례',c.name),...PARTS.map(([k,l])=>row(l,c[k])),row('한계가 나타나는 단계',c.stage)]);
  if(q)add('형성평가 답안 작성하기',QUIZ.map(([ask],i)=>text(q[`q${i}`])?`${i+1}. ${ask}\n   ${text(q[`q${i}`])}`:''));
  return out.length>2?out:[...out,'','작성한 기록이 없습니다.'];
 }
 function download(){
  const a=document.createElement('a');a.href=URL.createObjectURL(new Blob(['\ufeff'+report().join('\r\n').replace(/\r?\n/g,'\r\n')],{type:'text/plain;charset=utf-8'}));
  a.download='인공지능이해_활동기록.txt';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000);
 }

 const handlers={functions,neuron,relation,threshold,case:caseStudy,quiz};
 window.aiEducationLabs={mount(root,s){root.onclick=root.oninput=null;(handlers[s.lab]||(r=>{r.innerHTML='<div class="ch5-sheet"><p>이 활동을 불러오지 못했습니다.</p></div>'}))(root,s)}};
})();
