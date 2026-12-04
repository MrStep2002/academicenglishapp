/* Each subject collection supplies its topic banks and saved selection. The English engine renders and marks every game. */
(() => {
  'use strict';
  const cfg=document.getElementById('app').dataset;
  const subjectName=cfg.name;
  const storagePrefix='aea:'+cfg.store.replace(/^en-/, '');
  const layoutURL=new URL('layout.html',document.currentScript.src);
  const topicButtons=document.getElementById('collection-topics').content;
  const levelCodes = ['A1','A2','B1','B2','C1'];
  const levelNames = ['Foundation','Foundation+','Intermediate','Intermediate+','Advanced'];
  const scopeKey = storagePrefix+':selection';
  const ratingKey = storagePrefix+':self-rating';
  const circuitKey = storagePrefix+':circuit-selection';
  const topics = [...topicButtons.querySelectorAll('[data-topic]')].map(b => ({
    id:b.dataset.topic, name:b.title || b.textContent, folder:b.dataset.folder,
    store:b.dataset.store, wordReferences:b.dataset.wordReferences, list:b.dataset.list, reportTopic:b.dataset.reportTopic, hide:b.dataset.hide
  }));
  const stages = {known:'Known',fam:'Familiar',learn:'Learning',new:'New'};
  const $ = id => document.getElementById(id);
  const read = (key, fallback) => { try { return JSON.parse(localStorage.getItem(key)) ?? fallback; } catch { return fallback; } };
  const save = (key,value) => { try { localStorage.setItem(key, JSON.stringify(value)); } catch {} };
  const choose = arr => arr[Math.floor(Math.random()*arr.length)];
  const clamp = n => Math.max(1,Math.min(5,n));
  const names = ids => topics.filter(t=>ids.includes(t.id)).map(t=>t.name);
  const saved = read(scopeKey,{});
  let ids = topics.map(t=>t.id).filter(id=>!Array.isArray(saved.topics) || saved.topics.includes(id));
  let levels = levelCodes.filter(code=>(Array.isArray(saved.levels)?saved.levels:['B1']).includes(code));
  let dashboardHtml, sharedKnowledge, full, subject, api, levelNumber;
  let session, rotation, matchTimer, ratingDeck;
  const sources = new WeakMap();
  const reportTopics = new Map();
  const mixed = () => window.AEA_MIX?.active();
  function checkpoint(){
    if(!mixed()){
      if(window.AEA_POINTS?.trial?.visible && location.hash==='#main-game'){
        const {answers,correct,points,rp}=session;
        history.replaceState({...history.state,scoreTrialRun:{answers,correct,points,rp}},'');
      }
      return;
    }
    window.AEA_MIX.local().collection = {...session, history:session.history.map(r=>({
      game:r.game, topic:r.topic, seen:[...r.seen]
    }))};
    window.AEA_MIX.save();
  }
  function advance(){ if(mixed()) window.AEA_MIX.next(); else nextRound(); }

  async function loadLayout(){
    const response=await fetch(layoutURL);
    if(!response.ok) throw new Error('Could not load the subject page layout');
    const template=document.createElement('template');
    template.innerHTML=await response.text();
    const content=template.content;
    content.querySelector('#tH').textContent=subjectName;
    const eyebrow=content.querySelector('.t-title .t-eyebrow');
    eyebrow.textContent=cfg.eyebrow;
    eyebrow.style.color=window.AEA_SUBJECTS.areaOf(cfg.area || cfg.collection).color;
    content.querySelector('.business-topics').setAttribute('aria-label',subjectName+' topics');
    content.querySelector('.business-dashboard').setAttribute('aria-label',subjectName+' practice');
    content.querySelector('#all-topics').before(topicButtons.cloneNode(true));
    return template.innerHTML;
  }
  async function load(files, parse, build, number){
    levelNumber=number;
    const base=new URL('../../content/'+cfg.collection+'/',document.baseURI);
    const requests=new Map();
    function read(url){
      if(!requests.has(url)) requests.set(url,fetch(url,{cache:'no-cache'}).then(async response=>{
        if(response.status===404) return null;
        if(!response.ok) throw new Error('Could not load '+url);
        return parse(await response.text());
      }));
      return requests.get(url);
    }
    async function table(folder,file,topic){
      const url=new URL(folder+'/'+window.AEA_SUBJECTS.englishFile(topic,file),base).href;
      const rows=await read(url);
      if(!rows && file==='words') throw new Error('Could not load '+url);
      return rows||[];
    }
    const [layout,banks,knowledge]=await Promise.all([
      loadLayout(),
      Promise.all(topics.map(async topic=>{
        const jobs=files.map(async f=>[f,await table(topic.folder,f,topic.id)]);
        if(topic.wordReferences) jobs.push(window.AEA_SUBJECTS.referenceWords(new URL(topic.folder+'/',base),read).then(rows=>['references',rows]));
        const tables=await Promise.all(jobs);
        const bank=build(Object.fromEntries(tables),topic);
        for(const [field,rows] of Object.entries(bank)) if(field!=='allWords' && Array.isArray(rows)) for(const item of rows){
          sources.set(item,topic);
          if(topic.reportTopic && item.id) reportTopics.set(item.id,topic.reportTopic);
        }
        return bank;
      })),
      cfg.knowledgeFolder ? table(cfg.knowledgeFolder,'knowledge').then(rows=>build({knowledge:rows}).gk) : []
    ]);
    dashboardHtml=layout;
    sharedKnowledge=knowledge;
    for(const question of sharedKnowledge) question.sharedKnowledge=true;
    full=build({});
    for(const field of Object.keys(full)) if(Array.isArray(full[field])) full[field]=banks.flatMap(b=>b[field]||[]);
    // The dictionary must point at the same word objects the games deal and mark.
    full.allWords=[...new Map([...full.allWords,...full.words].map(w=>[w.id,w])).values()];
    full.gk.push(...sharedKnowledge);
    subject={...full};
    return subject;
  }
  // Students may already have a measured level from practising individual topic pages.
  // Combine their existing results for display, without copying those answers into their record.
  const topicStores=[cfg.store,...topics.map(t=>t.store)];
  function measuredTopic(records){
    let n=0, weighted=0;
    for(const key of topicStores){
      const t=records[key];
      if(t?.n>0 && Number.isFinite(t.r)){n+=t.n;weighted+=t.r*t.n;}
    }
    return n ? {n,r:weighted/n} : null;
  }
  function included(item){
    const n=levelNumber(item.level);
    return levels.length>0 && (n==null || levels.includes(levelCodes[clamp(Math.floor(n))-1]));
  }
  function apply(target, selected=ids, general=selected.length===topics.length){
    for(const field of Object.keys(full)){
      // Every authored word stays in the dictionary so a passage can mark its own gaps.
      if(!Array.isArray(full[field]) || ['allWords','alike','accept'].includes(field)) continue;
      target[field]=full[field].filter(item=>{
        const topic=sources.get(item);
        return (topic ? selected.includes(topic.id) : general && field==='gk') && included(item);
      });
    }
  }
  function eligibleGames(){
    return api.games.filter(g=>(g.form || g.key==='gk') && g.items().length>=g.min);
  }
  const signature=()=>JSON.stringify([ids,levels]);
  function levelsLabel(){
    return levels.length===5 ? 'All levels' : levels.map(c=>levelNames[levelCodes.indexOf(c)]).join(' · ');
  }
  function target(proved){
    const rating=read(ratingKey,null);
    if(!rating || !Number.isFinite(rating.level)) return proved;
    const answered=api?.progress.topic()?.n||0;
    const weight=.5/(1+Math.max(0,answered-rating.at)/24);
    return proved+weight*(rating.level-proved);
  }
  function change(group,value){
    const topic=group==='topics', all=topic ? topics.map(t=>t.id) : levelCodes;
    let picks=topic ? ids : levels;
    picks=value==='all' ? [...all] : all.filter(k=>k===value ? !picks.includes(k) : picks.includes(k));
    if(topic) ids=picks; else levels=picks;
    save(scopeKey,{topics:ids,levels});
    const focus=document.activeElement?.id || null;
    const scroll=window.scrollY;
    apply(subject); dashboard();
    window.scrollTo(0,scroll);
    const selector=topic ? '[data-topic]' : '[data-level]';
    const button=focus ? $(focus) : [...$('app').querySelectorAll(selector)].find(b=>(b.dataset.topic||b.dataset.level)===value);
    button?.focus({preventScroll:true});
  }
  function dashboard(){
    api.progress.refresh();
    api.frame({href:'../index.html',label:'Home'},dashboardHtml+api.gameColumnsHtml(),subjectName,'topic');
    const bind=(button,picked,fn)=>{button.setAttribute('aria-pressed',String(picked));button.onclick=fn;};
    for(const b of $('app').querySelectorAll('button[data-topic]')) bind(b,ids.includes(b.dataset.topic),()=>change('topics',b.dataset.topic));
    for(const b of $('app').querySelectorAll('button[data-level]')) bind(b,levels.includes(b.dataset.level),()=>change('levels',b.dataset.level));
    bind($('all-topics'),ids.length===topics.length,()=>change('topics','all'));
    bind($('all-levels'),levels.length===5,()=>change('levels','all'));

    const measured=api.progress.topic(), n=measured?.n || 0;
    const label=api.progress.label(api.progress.rating());
    const level=n>=api.progress.CAL ? label.name : 'Finding it';
    const percent=n>=api.progress.CAL ? label.pct : n*100/api.progress.CAL;
    const levelName=document.querySelector('.business-current-level .lvl-now');
    levelName.textContent=level;
    if(window.AEA_POINTS?.trial?.visible) levelName.insertAdjacentHTML('afterend',window.AEA_POINTS.trial.readingHtml());
    $('business-progress-heading').querySelector('span').textContent=level;
    const bar=document.querySelector('.business-current-level .lvl-bar');
    bar.firstElementChild.style.width=percent+'%';
    bar.setAttribute('aria-label',n>=api.progress.CAL ? level+' · '+percent+'%' : n+' of '+api.progress.CAL+' answers towards finding your level');
    const counts={known:0,fam:0,learn:0,new:0};
    subject.words.forEach(w=>counts[api.stageOf(w)]++);
    $('known-total').textContent=counts.known+counts.fam;
    $('words-total').textContent=subject.words.length;
    const progress=$('word-progress-bar');
    for(const [key,count] of Object.entries(counts)){
      document.querySelector('[data-count="'+key+'"]').textContent=count;
      const segment=document.createElement('i'); segment.className='st-'+key;
      segment.style.width=(subject.words.length?100*count/subject.words.length:0)+'%';progress.append(segment);
    }
    drawWords();
    const ready=eligibleGames();
    const reason=!ids.length?'Choose a topic to practise.':!levels.length?'Choose a level to practise.':'There are no questions at this level for your selected topics.';
    if(!ready.length){
      $('lets-go').removeAttribute('href');$('lets-go').setAttribute('aria-disabled','true');
      document.querySelector('.business-go-copy p').textContent=reason;
    }
    $('open-word-list').disabled=!subject.words.length;
    $('open-word-list').onclick=()=>api.go('#rate');
    const circuit=$('start-circuit'), C=window.AEA_CIRCUIT;
    const canCircuit=ready.some(g=>['gap','rw','meaning','tf'].includes(g.key));
    circuit.disabled=!canCircuit;
    if(!canCircuit) document.querySelector('.business-circuit p').textContent='There are no quick-fire rounds in this selection yet.';
    const resume=C.active('en') && read(circuitKey,'')===signature();
    circuit.textContent=resume?'Continue the circuit':'Start the circuit';
    circuit.onclick=()=>{ if(resume) C.cont('en'); else {save(circuitKey,signature());C.start('en');} };
  }
  function drawWords(){
    const words=[...subject.words], card=$('business-fc'), flip=$('flip-card');
    let index=0, back=false;
    const show=()=>{
      const w=words[index], stage=w ? api.stageOf(w) : 'new';
      card.classList.toggle('flipped',back);
      for(const face of card.querySelectorAll('.fc-face')){
        const hidden=face.classList.contains('fc-front')===back;
        face.inert=hidden;face.setAttribute('aria-hidden',String(hidden));
      }
      for(const badge of card.querySelectorAll('.fc-stage')){badge.className='fc-stage st-'+stage;badge.textContent=w?stages[stage]:'';}
      const set=(selector,value)=>card.querySelector(selector).textContent=value;
      set('[data-card-word]',w?.w||'No words in this selection');
      set('[data-back-word]',w?.w||''); set('[data-card-pos]',w?.pos||'');
      set('[data-card-topic]',w ? sources.get(w).name : 'Choose another topic or level.');
      set('[data-card-definition]',w?.def||'');
      $('word-number').textContent=(w?index+1:0)+' / '+words.length;
      flip.textContent=back?'Show the word':'Turn over';flip.disabled=!w;flip.setAttribute('aria-pressed',String(back));
      card.querySelector('[data-speak]').disabled=!w || !window.speechSynthesis;
    };
    const move=d=>{if(!words.length)return;index=(index+d+words.length)%words.length;back=false;show();};
    for(const [id,fn] of [['previous-word',()=>move(-1)],['next-word',()=>move(1)],['shuffle-words',()=>{
      for(let i=words.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[words[i],words[j]]=[words[j],words[i]];}
      index=0;back=false;show();
    }]]){const b=$(id);b.disabled=words.length<2;b.onclick=fn;}
    flip.onclick=()=>{back=!back;show();};
    card.querySelector('[data-speak]').onclick=()=>api.sayIt(words[index].w);
    let swiped=false;
    card.onclick=e=>{if(!swiped && words.length && !e.target.closest('button'))flip.click();swiped=false;};
    document.querySelector('.business-vocab').onkeydown=e=>{if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();move(e.key==='ArrowLeft'?-1:1);}};
    swipe(card,(dx,dy)=>{if(Math.abs(dx)>Math.abs(dy)){swiped=true;move(dx<0?1:-1);}});
    show();
  }
  function swipe(face,commit,preview){
    let start;
    face.addEventListener('pointerdown',e=>{if(e.target.closest('button'))return;start=[e.clientX,e.clientY];face.setPointerCapture(e.pointerId);});
    face.addEventListener('pointermove',e=>{if(start && preview) preview(e.clientX-start[0],e.clientY-start[1]);});
    face.addEventListener('pointerup',e=>{if(!start)return;const dx=e.clientX-start[0],dy=e.clientY-start[1];start=null;if(Math.max(Math.abs(dx),Math.abs(dy))>=36)commit(dx,dy);else preview?.(0,0);});
    face.addEventListener('pointercancel',()=>{start=null;preview?.(0,0);});
  }
  function frame(title,html,view='game'){
    api.frame({href:'#',label:subjectName},html,title,view);
    for(const el of $('app').querySelectorAll('[data-subject-name]')) el.textContent=subjectName;
  }
  function rate(){
    const choices=['Easy','Known','Unsure','What?'], adjustments=[1,.35,-.45,-1];
    if(!ratingDeck.length){
      frame('Tell us what you know','<section class="g-box"><h1>Tell us what you know</h1><p>You’ve seen every word in this selection.</p><a class="btn" href="#">Back to <span data-subject-name></span></a></section>');return;
    }
    const aim=target(api.progress.rating())+Math.random()-.5;
    let best=Infinity,index=0;
    ratingDeck.forEach((w,i)=>{const score=Math.abs((levelNumber(w.level)||3)-aim)+Math.random()*.4;if(score<best){best=score;index=i;}});
    const word=ratingDeck.splice(index,1)[0];
    frame('Tell us what you know','<div class="g-head"><div class="g-title"><p class="g-eyebrow" data-subject-name></p><h1>Tell us what you know</h1></div><a class="btn" href="#">Done</a></div><section class="g-box business-rating"><div class="rating-face"><p class="t-eyebrow"></p><h2></h2><span class="gesture"></span></div><div class="ratings"></div></section>');
    const face=document.querySelector('.rating-face'), buttons=document.querySelector('.ratings');
    face.querySelector('p').textContent=sources.get(word).name;face.querySelector('h2').textContent=word.w;
    function answer(i){
      if(!face.isConnected)return;
      const previous=read(ratingKey,null), observation=clamp((levelNumber(word.level)||3)+adjustments[i]);
      save(ratingKey,{level:previous?.level ? clamp(previous.level*.6+observation*.4) : observation,at:api.progress.topic()?.n||0});
      rate();
    }
    choices.forEach((choice,i)=>{const b=document.createElement('button');b.className='btn';b.textContent=choice;b.onclick=()=>answer(i);buttons.append(b);});
    const direction=(dx,dy)=>Math.abs(dx)>=Math.abs(dy)?(dx>0?0:3):(dy<0?1:2);
    swipe(face,(dx,dy)=>answer(direction(dx,dy)),(dx,dy)=>{face.querySelector('.gesture').textContent=Math.max(Math.abs(dx),Math.abs(dy))>=36?choices[direction(dx,dy)]:'';});
  }

  function newSession(){return {n:0,correct:0,answers:0,points:0,history:[],retries:[]};}
  function leastRecent(options,field){
    const history=session.history, recent=history.at(-1)?.[field];
    const choices=options.length>1 ? options.filter(x=>x!==recent) : options;
    const counts=choices.map(x=>history.filter(r=>r[field]===x).length);
    return choose(choices.filter((_,i)=>counts[i]===Math.min(...counts)));
  }
  function nextRound(){
    if(location.hash!=='#main-game' && !mixed())return;
    clearInterval(matchTimer);
    const pools=[];
    const trial=window.AEA_POINTS?.trial;
    for(const id of ids){
      apply(subject,[id],false);
      const games=eligibleGames().filter(g=>!trial?.visible || trial.supports(g.key));
      if(games.length)pools.push({id,games});
    }
    if(ids.length===topics.length && sharedKnowledge.some(included)){
      apply(subject,[],true);pools.push({id:'general',games:eligibleGames()});
    }
    if(!pools.length){if(mixed())window.AEA_MIX.unavailable();else api.go('#');return;}
    const index=session.retries.findIndex(r=>r.due<=session.n && pools.some(p=>p.id===r.topic && p.games.some(g=>g.key===r.game)));
    const retry=index<0 ? null : session.retries.splice(index,1)[0];
    const topic=retry?.topic ?? leastRecent(pools.map(p=>p.id),'topic');
    const pool=pools.find(p=>p.id===topic);
    const key=retry?.game ?? leastRecent(pool.games.map(g=>g.key),'game');
    const game=pool.games.find(g=>g.key===key);
    apply(subject,topic==='general'?[]:[topic],topic==='general');
    if(key==='tf' && retry){
      if(subject.words.some(w=>w.id===retry.id)) subject.tf=[];
      else subject.words=[];
    }
    // Keep the original correction and grade. Optional teaching notes belong to individual practice.
    for(const field of ['gaps','rw','gk','tf','extracts','questions','builds','evidence','wchoice','wform','ocloze']){
      subject[field]=subject[field].map(row=>({...row,why:''}));
    }
    rotation={topic,game:key,retry,seen:new Set(),first:true};
    session.n++;
    session.history.push(rotation);
    if(session.history.length>65)session.history.shift();
    $('app').dataset.mainGame=key;
    game.run();
    const title=topic==='general'?cfg.eyebrow+' General Knowledge':names([topic])[0];
    const head=document.querySelector('.g-head');
    const skipQuestion=()=>document.querySelector('#feed .card')?.dispatchEvent(new Event('aea:skip-question'));
    let clock;
    if(mixed()){
      window.AEA_MIX.controls(head,title,key==='match',skipQuestion);
      checkpoint();
    } else {
      head.querySelector('.g-eyebrow').textContent='Main Game · '+title;
      const controls=document.createElement('div'); controls.className='business-session-controls';
      controls.innerHTML='<span class="business-clock"></span><button type="button" class="btn">Skip</button><a href="#finished" class="btn">Finish</a>';
      controls.querySelector('button').onclick=()=>{skipQuestion();nextRound();};head.append(controls);
      clock=controls.firstElementChild;
    }
    // Timed boards keep their five pairs and native three-pair refill.
    if(key==='match' && !mixed()){
      const end=Date.now()+30000;
      const tick=()=>{const left=Math.max(0,Math.ceil((end-Date.now())/1000));clock.textContent=left+'s';if(!left)advance();};
      tick();matchTimer=setInterval(tick,200);
    }
  }
  function order(queue){
    if(!rotation)return;
    const seen=new Set(session.history.filter(r=>r.game===rotation.game && r.topic===rotation.topic).flatMap(r=>[...r.seen]));
    const rank=item=>item.id===rotation.retry?.id && rotation.first ? -1 : seen.has(item.id)?1:0;
    queue.sort((a,b)=>rank(a)-rank(b));
  }
  function dealt(item){
    if(!rotation || !item)return;
    rotation.seen.add(item.id);rotation.first=false;
  }
  function scheduleRetry(item){
    if(!rotation || !item?.id || rotation.retry?.id===item.id)return;
    const {topic,game}=rotation;
    if(!session.retries.some(r=>r.topic===topic && r.game===game && r.id===item.id))
      session.retries.push({topic,game,id:item.id,due:session.n+3+Math.floor(Math.random()*3)});
    checkpoint();
  }
  function route(hash,engine){
    api=engine; rotation=null;
    document.body.classList.toggle('business-main',hash==='main-game' || !!mixed());
    if(mixed()){
      session=window.AEA_MIX.local().collection || newSession();
      session.history=session.history.map(r=>({...r,seen:new Set(r.seen)}));
      nextRound();return true;
    }
    if(hash==='main-game'){
      session=newSession();
      if(window.AEA_POINTS?.trial?.visible) Object.assign(session,{rp:0},history.state?.scoreTrialRun);
      nextRound();return true;
    }
    if(hash==='rate'){ratingDeck=[...subject.words];rate();return true;}
    if(hash==='finished' && window.AEA_POINTS?.trial?.visible){
      if(session){
        const {answers,correct,points,rp}=session;
        history.replaceState({...history.state,scoreTrialResult:{answers,correct,points,rp}},'');
      } else session=history.state?.scoreTrialResult;
    }
    if(hash==='finished' && session){
      const points=session.rp==null ? session.points+' points' : session.points+' GP · '+session.rp+' RP';
      frame('Session complete','<div class="g-head"><div class="g-title"><p class="g-eyebrow">Main Game</p><h1>Session complete</h1></div></div><section class="g-box"><h2>Your practice</h2><p>'+session.correct+' of '+session.answers+' answers correct · '+points+'</p><p><a class="btn" href="#main-game">Play again</a> <a class="btn" href="#">Back to <span data-subject-name></span></a></p></section>');return true;
    }
    if(hash==='done'){
      frame('Five Minute Circuit','<div class="g-head"><div class="g-title"><p class="g-eyebrow" data-subject-name></p><h1>Five Minute Circuit</h1></div></div><div class="aea-page cc-page" id="subject-results" data-side="en" data-back="#"></div>');
      window.AEA_CIRCUIT.results($('subject-results'));return true;
    }
    return false;
  }
  window.addEventListener('hashchange',()=>{clearInterval(matchTimer);rotation=null;document.body.classList.remove('business-main');});
  window.AEA_COLLECTION={
    load,apply,route,dashboard,target,levelsLabel,order,dealt,measuredTopic,
    get hasReportTopics(){return reportTopics.size>0;},
    reportTopic(id){return id && reportTopics.get(String(id).split('#')[0]);},
    hideSynonyms(word){return sources.get(word)?.hide==='syn';},
    get wordsForProgress(){return full.words;},
    get advance(){return rotation ? advance : null;},
    get score(){return rotation ? session : null;},
    retry(item){if(rotation?.game!=='match')scheduleRetry(item);},
    missedPair:scheduleRetry,
    mark(ok,points,rp){
      if(!rotation)return;
      session.answers++;session.correct+=Number(ok);session.points+=points;
      if(rp!=null) session.rp=(session.rp||0)+rp;
      checkpoint();
    }
  };
})();
