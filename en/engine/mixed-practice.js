// A homepage practice session lives in this tab. Each subject still renders and grades its own games.
(() => {
  'use strict';
  const root = new URL('../../', document.currentScript.src);
  const home = new URL('en/index.html', root);
  const key = 'aea:home-practice:v1';
  const subjects = window.AEA_SUBJECTS.homeSubjects.subjects;
  const subject = path => subjects.find(s => s.path === path);
  const destination = s => {
    const url=new URL(s.area === 'maths' ? 'maths/number/index.html?from=en' : s.path, root);
    if(session?.scoringTrial) url.searchParams.set('scoring','trial');
    return url;
  };
  let session;
  try { session = JSON.parse(sessionStorage.getItem(key)); } catch {}
  const save = () => sessionStorage.setItem(key, JSON.stringify(session));
  const hash = () => '#practice-' + session.id + '-' + session.round;
  function active(){
    const current = session && subject(session.current);
    return !!current && !session.finished && location.hash === hash() &&
      location.pathname + location.search === destination(current).pathname + destination(current).search;
  }
  function shuffle(list){
    const bag = [...list];
    for(let i=bag.length-1; i>0; i--){
      const j = Math.floor(Math.random() * (i+1));
      [bag[i],bag[j]] = [bag[j],bag[i]];
    }
    return bag;
  }
  function finish(){
    session.finished = true;
    save();
    const url=new URL(home);
    if(session.scoringTrial) url.searchParams.set('scoring','trial');
    url.hash='practice-finished'; location.replace(url);
  }
  function deal(first){
    const pool = session.selected.filter(path => subject(path) && !session.unavailable.includes(path));
    if(!pool.length) return finish();
    if(!session.bag.length){
      session.bag = shuffle(pool);
      if(pool.length > 1 && session.bag[0] === session.current){
        const j = 1 + Math.floor(Math.random() * (pool.length-1));
        [session.bag[0],session.bag[j]] = [session.bag[j],session.bag[0]];
      }
    }
    session.current = session.bag.shift();
    session.round++;
    save();
    const url = destination(subject(session.current));
    url.hash = hash();
    if(first) location.assign(url); else location.replace(url);
  }
  function start(paths){
    const selected = subjects.filter(s => paths.includes(s.path)).map(s => s.path);
    if(!selected.length) return;
    session = {id:Date.now().toString(36), selected, round:0, bag:[], unavailable:[],
      current:null, finished:false, answers:0, correct:0, points:0, local:{}};
    if(window.AEA_POINTS?.trial){ session.scoringTrial=true; session.rp=0; }
    deal(true);
  }
  function next(){ if(active()) deal(false); }
  function unavailable(){
    if(!active()) return;
    session.unavailable.push(session.current);
    session.bag = session.bag.filter(path => path !== session.current);
    deal(false);
  }
  function local(){
    return session.local[session.current] ||= {};
  }
  function mark(ok, points, rp){
    if(!active()) return;
    session.answers++; session.correct += Number(ok); session.points += points;
    if(rp!=null) session.rp=(session.rp||0)+rp;
    save();
  }
  function unavailableMessage(){
    return session.unavailable.length ? 'No questions available for this selection in ' +
      session.unavailable.map(path => subject(path).name).join(', ') + '.' : '';
  }
  function controls(head, detail, timed=false, onSkip){
    const label = head.querySelector('.g-eyebrow');
    const title = ['Main Game', subject(session.current).name, detail].filter(Boolean).join(' · ');
    const bar = document.createElement('div');
    bar.className = 'aea-mix-controls'; bar.dataset.round = session.round;
    if(label) label.textContent = title;
    else {
      const name = document.createElement('span'); name.textContent = title;
      bar.append(name);
    }
    const timer = document.createElement('span'); bar.append(timer);
    for(const [text, action] of [['Skip', ()=>{ onSkip?.(); next(); }], ['Finish', finish]]){
      const button = document.createElement('button');
      button.type = 'button'; button.className = 'btn'; button.textContent = text;
      button.onclick = () => { if(active()) action(); };
      bar.append(button);
    }
    bar.addEventListener('keydown',event=>{
      if(event.key === 'Enter' || event.key === ' ') event.stopPropagation();
    });
    head.append(bar);
    const firstInput = document.querySelector('#feed input[type="text"]:enabled:not([readonly])');
    if(firstInput) requestAnimationFrame(()=>{
      if(firstInput.isConnected && document.activeElement === document.body) firstInput.focus({preventScroll:true});
    });
    if(session.unavailable.length){
      const note = document.createElement('small'); note.textContent = unavailableMessage();
      bar.append(note);
    }
    if(timed){
      const roundHash = hash(), end = Date.now()+30000;
      timer.textContent = '30s';
      const interval = setInterval(()=>{
        if(!active() || hash() !== roundHash || !timer.isConnected){ clearInterval(interval); return; }
        const seconds = Math.max(0,Math.ceil((end-Date.now())/1000));
        timer.textContent = seconds+'s';
        if(!seconds){ clearInterval(interval); next(); }
      },200);
    }
  }
  // Preserve which native science/maths games have been played and re-offer a missed question.
  function pickGame(games){
    const state = local();
    state.round = (state.round || 0) + 1;
    state.retries ||= []; state.counts ||= {}; state.replay = null;
    const due = state.retries.findIndex(r => r.due <= state.round && games.some(g => g.key === r.game));
    if(due >= 0) state.replay = state.retries.splice(due, 1)[0];
    const options = games.length > 1 ? games.filter(g => g.key !== state.game) : games;
    const min = Math.min(...options.map(g => state.counts[g.key] || 0));
    const game = state.replay ? games.find(g => g.key === state.replay.game) :
      shuffle(options.filter(g => (state.counts[g.key] || 0) === min))[0];
    state.game = game.key; state.counts[game.key] = (state.counts[game.key] || 0) + 1;
    save(); return game;
  }
  function retry(item){
    const state = local();
    if(!state.replay && !state.retries.some(r => r.game === state.game && r.item === item)){
      state.retries.push({game:state.game, item, due:state.round+3});
      save();
    }
  }
  function result(){
    if(location.hash !== '#practice-finished' || !session?.finished) return null;
    const points=session.rp==null ? session.points+' points' : session.points+' GP · '+session.rp+' RP';
    const score = session.answers ? session.correct+' of '+session.answers+' answers correct · '+points : 'No answers recorded';
    const message = [score,
      unavailableMessage()].filter(Boolean).join('. ');
    history.replaceState(history.state, '', location.pathname + location.search);
    sessionStorage.removeItem(key);
    return message;
  }
  window.AEA_MIX = {start, active, next, unavailable, controls, local, save, mark, pickGame, retry, result,
    get score(){ return active() ? session : null; }};
})();
