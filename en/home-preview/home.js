/* Local preview of the English homepage renderer in en/engine/home.js. */
(function(){
'use strict';
const SRC = (document.currentScript && document.currentScript.src) || '';
const ROOT = new URL('../../', SRC).href;
const preview = window.AEA_HOME_PREVIEW;
const HOME = document.querySelector('[data-home]');
const SIDE = 'en', ZH = false;
// Both languages on the Chinese side (the CSS shows one); A() for attributes and other places that hold only text
const L = (en, zh) => ZH ? `<span class="t-en">${en}</span><span class="t-zh" lang="zh-CN">${zh}</span>` : en;
const uiZh = () => { try{ return localStorage.getItem('aea:ui-lang') !== 'en'; }catch(e){ return true; } };
const A = (en, zh) => ZH && uiZh() ? zh : en;
const nameOf = x => ZH && x.zh ? L(esc(x.name), esc(x.zh)) : esc(x.name);

const esc = s => String(s==null?'':s).replace(/[&<>"]/g, c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const read = k => { try{ return JSON.parse(localStorage.getItem(k)); }catch(e){ return null; } };
const dayKey = x => x.getFullYear()+'-'+String(x.getMonth()+1).padStart(2,'0')+'-'+String(x.getDate()).padStart(2,'0');
const norm = p => String(p||'').split('#')[0].split('?')[0].replace(/^\/+/, '').replace(/index\.html$/, '');
const fmt = n => Number(n||0).toLocaleString('en-GB');
const svg = (d, size, sw) => `<svg width="${size||18}" height="${size||18}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${sw||2.4}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${d}</svg>`;
const ARROW = '<path d="M5 12h14"/><path d="m13 6 6 6-6 6"/>', CHECK = '<path d="m5 12 5 5 9-10"/>', RIGHT = '<path d="m9 6 6 6-6 6"/>';

// ----- levels (the same scale and names as the games: en/engine/app.js) -----
const LEVELS = ['', 'Foundation', 'Foundation+', 'Intermediate', 'Intermediate+', 'Advanced'], CAL = 10;
const LEVELS_ZH = ['', '基础', '基础+', '中级', '中级+', '高级'];
const label = r => { const b = Math.max(1, Math.min(5, Math.floor(r))); return {name: LEVELS[b], zh: LEVELS_ZH[b], pct: b >= 5 ? 100 : Math.round((r - b) * 100), next: LEVELS[b + 1] || '', nextZh: LEVELS_ZH[b + 1] || ''}; };
// A level's name (HTML), and "40% of the way to Intermediate" (text, for an aria-label)
const lvName = x => ZH ? L(esc(x.name), esc(x.zh)) : esc(x.name);
const lvTip = x => x.next ? A(`${x.pct}% of the way to ${x.next}`, `距离${x.nextZh}还有 ${100 - x.pct}%`) : A('Top level', '最高级别');
const progress = () => { const d = read('aea:progress:v1') || {}; d.topics = d.topics || {}; d.words = d.words || {}; d.days = d.days || {}; return d; };
// The overall level: every topic with 10 answers, weighted by answers (as My progress shows it)
function overall(d){ let sum = 0, n = 0; Object.values(d.topics).forEach(t=>{ if(t && t.n >= CAL){ sum += t.r * t.n; n += t.n; } }); return n ? sum / n : null; }
// The saved record for a subject's page (this side's), the one with the most answers
function topicFor(d, path){
  const want = norm(path); let best = null;
  Object.values(d.topics).forEach(t=>{ if(!t || (!ZH && t.side === 'zh')) return; const h = norm(String(t.href||'').replace(/^.*?\/(en|maths|zh)\//, '$1/'));
    if(h === want && (!best || (t.n||0) > (best.n||0))) best = t; });
  return best;
}

// A subject whose progress the maths pages keep (progress: 'maths:<topic>', e.g. Quick Fire Maths): aea:maths:v1 {r, n, last}
function progressOf(d, s){
  const m = /^maths:(.+)$/.exec(s.progress || '');
  if(!m) return topicFor(d, s.path);
  const t = (((read('aea:maths:v1') || {}).topics) || {})[m[1]];
  return t && t.n ? {n: t.n, r: t.r, last: t.last} : null;
}
function subjectProgress(d, subject) {
  let rows;
  if (subject.topics) {
    rows = [subject, ...subject.topics].map(s => topicFor(d, s.path));
  } else if (subject.area === 'maths') {
    rows = Object.values((read('aea:maths:v1') || {}).topics || {});
  } else {
    return progressOf(d, subject);
  }
  let n = 0, total = 0;
  for (const row of rows) {
    if (row?.n > 0 && Number.isFinite(row.r)) { n += row.n; total += row.r * row.n; }
  }
  return n ? {n, r: total / n} : null;
}

// ---------- HOME ----------
function hello(d){
  const a = read('aea:account'), h = new Date().getHours(), when = h < 12 ? 'Good morning' : h < 18 ? 'Good afternoon' : 'Good evening';
  const ov = overall(d), lv = ov != null ? label(ov) : null;
  const date = new Date().toLocaleDateString('en-GB', {weekday: 'long', day: 'numeric', month: 'long'});
  if(ZH){
    const whenZh = h < 12 ? '早上好' : h < 18 ? '下午好' : '晚上好', dateZh = new Date().toLocaleDateString('zh-CN', {month: 'long', day: 'numeric', weekday: 'long'});
    const nm = a && a.name ? esc(a.name) : '';
    return `<div><p class="aea-eyebrow" style="margin-bottom:6px">${L(esc(date), esc(dateZh))}</p>
      <h1 class="aea-h1">${L(when + (nm ? ', ' + nm : ''), (nm ? nm + '，' : '') + whenZh)}</h1></div>
    <div class="aea-hello-lvl">${lv
      ? `<p class="aea-mono" style="margin:0">${L('Your level', '你的水平')}: <b>${lvName(lv)}</b></p><div class="aea-bar" role="img" aria-label="${esc(lvTip(lv))}"><i style="width:${lv.pct}%"></i></div>`
      : `<p class="aea-mono" style="margin:0">${L('Your level', '你的水平')}</p><p style="margin:0;color:var(--sh-ink2)">${L(`It shows after ${CAL} answers in any subject.`, `在任一科目答 ${CAL} 题后显示。`)}</p>`}</div>`;
  }
  const L_ = lv;
  return `<div><p class="aea-eyebrow" style="margin-bottom:6px">${esc(date)}</p>
      <h1 class="aea-h1">${when}${a && a.name ? ', ' + esc(a.name) : ''}</h1></div>
    <div class="aea-hello-lvl">${L_
      ? `<p class="aea-mono" style="margin:0">Your level: <b>${esc(L_.name)}</b></p><div class="aea-bar" role="img" aria-label="${L_.next ? `${L_.pct}% of the way to ${esc(L_.next)}` : 'Top level'}"><i style="width:${L_.pct}%"></i></div>`
      : `<p class="aea-mono" style="margin:0">Your level</p><p style="margin:0;color:var(--sh-ink2)">It shows after ${CAL} answers in any subject.</p>`}</div>`;
}
function today(){
  // This week's circuits, Monday to Sunday
  const days = ((read('aea:circuit:v1') || {}).days) || {}, now = new Date(), mon = new Date(now); mon.setDate(now.getDate() - ((now.getDay() + 6) % 7));
  const NAMES = ['Monday','Tuesday','Wednesday','Thursday','Friday','Saturday','Sunday'], todayK = dayKey(now);
  const NAMES_ZH = ['星期一','星期二','星期三','星期四','星期五','星期六','星期日'], ONE_ZH = '一二三四五六日';
  const week = NAMES.map((n, i)=>{ const x = new Date(mon); x.setDate(mon.getDate() + i); const k = dayKey(x), done = !!((days[k] || {})[SIDE] || {}).runs;
    const isToday = k === todayK, future = k > todayK;
    const say = ZH ? L(`${n}: ${done ? 'done' : isToday ? 'today, not done yet' : future ? 'still to come' : 'not done'}`, `${NAMES_ZH[i]}：${done ? '已完成' : isToday ? '今天，还没完成' : future ? '还没到' : '没完成'}`)
      : `${n}: ${done ? 'done' : isToday ? 'today, not done yet' : future ? 'still to come' : 'not done'}`;
    return `<li><span class="c${done ? ' done' : isToday ? ' today' : ''}" aria-hidden="true">${done ? svg(CHECK, 18, 3) : ''}</span><span class="d" aria-hidden="true">${L(n[0], ONE_ZH[i])}</span><span class="aea-sr">${say}</span></li>`; }).join('');
  // Points this week, Monday to Sunday
  const P = window.AEA_POINTS, tot = P ? P.totals(SIDE) : {w: 0}, target = P ? P.WEEKLY_TARGET : 200;
  const pdays = (((read('aea:points:v1') || {})[SIDE]) || {}).days || {};
  const pts = NAMES.map((n, i)=>{ const x = new Date(mon); x.setDate(mon.getDate() + i); return (pdays[dayKey(x)] || {}).p || 0; });
  const max = Math.max(1, ...pts), nowI = (now.getDay() + 6) % 7;
  const words = Object.values(progress().words), known = words.filter(w=>w && w.s >= 4).length, learning = words.filter(w=>w && w.s >= 1 && w.s < 4).length;
  const choices = preview.selected();
  const playHref = choices.length === 1 ? preview.practicePath(choices[0]) : '#subjects';
  return `<div class="aea-circuit home-practice">
    <div class="business-go">
    <div class="business-go-copy">
      <h2>Let’s Go!</h2>
      <p>Put your reading into practice with a mix of questions from your chosen topics and levels.</p>
      <a class="aea-btn aea-btn-y" data-preview-play href="${esc(playHref)}"${choices.length === 1 ? '' : ' aria-haspopup="dialog"'}>Play Now</a>
    </div>
    <img class="business-mouse" src="../../game-assets/mouse-images/exercise-mouse/white-outline-bold/small/mouse-weights-white-bold.webp"
         srcset="../../game-assets/mouse-images/exercise-mouse/white-outline-bold/small/mouse-weights-white-bold.webp 320w,
                 ../../game-assets/mouse-images/exercise-mouse/white-outline-bold/png/mouse-weights-white-bold.png 1254w"
         sizes="(max-width: 370px) 110px, (max-width: 699px) 140px, (max-width: 1050px) 145px, (max-width: 1300px) 170px, 200px" alt="Mouse lifting two dumbbells" width="200" height="200">
      <div class="aea-week"><ol aria-label="Circuits this week">${week}</ol></div>
    </div>
  </div>
    <div class="aea-card aea-thisweek">
      <div class="aea-thisweek-top"><h2>${L('This week', '本周')}</h2><a href="${ROOT}progress/index.html?from=${SIDE}" style="font-size:15px;font-weight:700">${L('My progress', '我的进步')}</a></div>
      <p class="aea-big">${L(`<b>${fmt(tot.w)}</b> of ${target} points`, `<b>${fmt(tot.w)}</b> / ${target} 积分`)}</p>
      <div class="aea-chart" aria-hidden="true">${pts.map((v, i)=>`<div><span class="col"><i class="${i === nowI ? 'now' : ''}" style="height:${Math.round(v / max * 100)}%"></i></span><span>${L('MTWTFSS'[i], ONE_ZH[i])}</span></div>`).join('')}</div>
      <p class="aea-sr">${L(`Points this week: ${NAMES.map((n, i)=>`${n} ${pts[i]}`).join(', ')}.`, `本周积分：${NAMES_ZH.map((n, i)=>`${n} ${pts[i]}`).join('，')}。`)}</p>
      <p class="aea-words">${L(`Words known: <b>${fmt(known)}</b> · Learning: <b>${fmt(learning)}</b>`, `已掌握单词：<b>${fmt(known)}</b> · 学习中：<b>${fmt(learning)}</b>`)}</p>
    </div>`;
}
function mine(d){
  const list = preview.selected(), last = read('aea:lastgame:v1') || {};
  const box = s=>{
    const t = subjectProgress(d, s), found = t && t.n >= CAL, lv = found ? label(t.r) : null, lg = s.always && last[s.path];
    const cta = lg && lg.key ? {href: ROOT + s.path + '#play-' + encodeURIComponent(lg.key), html: ZH ? L('Continue: ' + esc(lg.name), '继续：' + esc(lg.zh || lg.name)) : esc('Continue: ' + lg.name)}
      : {href: ROOT + s.path, html: t ? L('Open', '打开') : L('Start', '开始')};
    const left = t ? CAL - t.n : 0;
    const lvl = found ? `<p class="aea-mono">${L('Your level', '你的水平')}: <b>${lvName(lv)}</b></p><div class="aea-bar" role="img" aria-label="${ZH ? esc(lvTip(lv)) : lv.next ? `${lv.pct}% of the way to ${esc(lv.next)}` : 'Top level'}"><i style="width:${lv.pct}%"></i></div>`
      : t && t.n ? `<p class="aea-mono">${L(`Your level: <b>finding it</b> (${left} more)`, `你的水平：<b>正在评估</b>（还需 ${left} 题）`)}</p><div class="aea-bar" aria-hidden="true"><i style="width:${t.n * 100 / CAL}%"></i></div>`
      : `<p class="aea-mono">${L('Not played yet', '还没玩过')}</p>`;
    return `<article class="aea-box">
      <h4 class="aea-box-t"><a href="${esc(ROOT + s.path)}" title="${esc(A(s.name, s.zh || s.name))}">${nameOf(s)}</a></h4>
      <div class="aea-box-lv">${lvl}</div>
      <a class="aea-btn aea-btn-line" href="${esc(cta.href)}"><span class="lbl">${cta.html}</span> ${svg(ARROW, 16, 2.6)}</a>
    </article>`; };
  const grid = entries => '<div class="aea-grid4">' + entries.map(box).join('') + '</div>';
  const picked = list.length ? grid(list) : '<div class="aea-add"><button class="aea-btn aea-btn-dark" data-open-subjects>Choose your subjects</button></div>';
  return picked + '<section class="aea-group" aria-label="Every subject"><h3 class="aea-group-h">Every subject</h3>' + grid(preview.shared) + '</section>';
}
function drawHome(){
  const d = progress();
  const put = (k, html) => { const el = HOME.querySelector(`[data-h="${k}"]`); if(el) el.innerHTML = html; };
  put('hello', hello(d)); put('today', today()); put('mine', mine(d));
}
function wireHome(){
  // Ticking a subject in Subjects (shell.js) redraws Your subjects straight away
  window.addEventListener('preview:subjects', ()=>{ const y = window.scrollY; drawHome(); window.scrollTo(0, y); });
  window.addEventListener('pageshow', e=>{ if(e.persisted) drawHome(); });
  window.addEventListener('aea:synced', drawHome);
  window.addEventListener('storage', e=>{ if(/^aea:(progress|points|circuit|lastgame|account|maths)/.test(e.key || '')) drawHome(); });
  // A link to a section (Got an idea?, All subjects) from another page: the page is drawn by now, so go there
  if(location.hash){ const el = document.getElementById(location.hash.slice(1)); if(el) setTimeout(()=>el.scrollIntoView(), 0); }
}

drawHome();
wireHome();
HOME.addEventListener('click', e => { if (e.target.closest('[data-preview-play]')) preview.play(e); });
const practicePicker = document.getElementById('practice-picker');
window.addEventListener('pagehide', () => { if (practicePicker.open) practicePicker.close(); });
})();
