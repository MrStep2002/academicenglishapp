/* Shared topic registry and English subject catalogue. The original topic lists support the game
   engines, Daily Circuit and site content pages. The English home and sidebar use homeSubjects.
   To add a topic, add its page to SUBJECTS in the appropriate area.
   - path: the page, from the site's top folder (the same address the Daily Circuit switches use)
   - area: one of AREAS (the order of AREAS is the order on the pages)
   - always: everyone has it, always ticked.
   - circuit: false = not in the Daily Circuit: Reading Comprehension, Maths (they can be ticked in Subjects, so they are on
     the student's home page, but circuit.js leaves them out of the circuit)
   - soon: shown greyed as "Coming soon", no page yet
   Load it before shell.js:  <script src="…/en/engine/subjects.js?v=…"></script>
   THE CHINESE VERSION'S LIST (stage 4, 8 Nov 2026): ZH_SUBJECTS below, the same areas and conventions with fewer subjects;
   zh: the Chinese name, shown on the Chinese side (the English name shows when the student picks EN). forSide('zh') gives
   the list for that side. */
(function(){
'use strict';
const AREAS = [
  {key: 'eng',   name: 'English', zh: '英语', color: '#b4286a'},   // "English Language" until 11 Nov 2026 (teacher: English, with all the reading in it)
  {key: 'media', name: 'Media', zh: '媒体', color: '#1a5cb0'},
  {key: 'maths', name: 'Maths', zh: '数学', color: '#9a4a00'},
  {key: 'sci',   name: 'Science', zh: '科学', color: '#11694a'},
  {key: 'business', name: 'Business', zh: '商务', color: '#6c4493'},
  {key: 'every', name: 'Every subject', zh: '所有学科', color: 'var(--sh-ink, #151935)'}   // navy (white in dark mode)
];
const businessTopics = [
  {key:'business-activity', dir:'business/1-understanding-business-activity', name:'Understanding business activity'},
  {key:'people-in-business', dir:'business/2-people-in-business', name:'People in business'},
  {key:'marketing', dir:'business/3-marketing', name:'Marketing'},
  {key:'operations-management', dir:'business/4-operations-management', name:'Operations management'},
  {key:'financial-information-and-decisions', dir:'business/5-financial-information-and-decisions', name:'Financial information and decisions'},
  {key:'external-influences', dir:'business/6-external-influences', name:'External influences on business activity'}
];
const SUBJECTS = [
  {path: 'en/reading-comprehension/index.html', name: 'Reading',               area: 'every', always: true, circuit: false},
  // Quick Fire Maths and General knowledge (11 Nov 2026, teacher): KS3 mental maths (maths/engine/mental.js) and the
  // must-know quiz (content/general/). Not Daily Circuit stations yet (general knowledge already has a round in each one).
  // progress: where a subject's level is kept when it isn't the English progress (Quick Fire Maths: the maths progress)
  {path: 'maths/quick-fire/index.html?from=en', name: 'Quick Fire Maths',    area: 'every', always: true, circuit: false, progress: 'maths:mental'},
  {path: 'en/general/index.html',               name: 'General knowledge',   area: 'every', always: true, circuit: false},
  {path: 'en/descriptive/index.html',           name: 'Descriptive language',  area: 'eng'},
  {path: 'en/doing-words/index.html',           name: 'Doing words',           area: 'eng'},
  {path: 'en/essentials/index.html',            name: 'Argument and analysis', area: 'eng'},
  {path: 'en/mockingbird/index.html',           name: 'To Kill a Mockingbird', area: 'eng'},   // English version only (8 Nov 2026)
  // Listening: hidden until it is ready (26 Oct 2026). The page still works at en/listening/. To show it, remove the // below.
  // {path: 'en/listening/index.html',          name: 'Listening',             area: 'eng', circuit: false},
  {path: 'en/web-design/index.html',            name: 'Web design',            area: 'media'},
  {path: 'en/representation/index.html',        name: 'Representation',        area: 'media'},
  {path: 'en/describing-people/index.html',     name: 'Media Descriptors',     area: 'media'},
  {path: 'en/advertising/index.html',           name: 'Advertising',           area: 'media'},
  {path: 'maths/index.html?from=en',            name: 'Maths',                 area: 'maths', circuit: false},
  ...businessTopics.map(t => ({path: 'en/'+t.key+'/index.html', name: t.name, area: 'business'})),
  {path: 'en/chemistry/index.html',             name: 'Chemistry',             area: 'sci'},
  {path: 'en/physics/index.html',               name: 'Physics',               area: 'sci'},
  {path: '',                                    name: 'Biology',               area: 'sci', soon: true}
];
// The Chinese version (zh/): Essentials, the topics that have their Chinese, and Maths (its pages are in both languages).
// Mockingbird and Reading are English only.
const ZH_SUBJECTS = [
  {path: 'zh/essentials/index.html',        name: 'Academic Essentials', zh: '学术基础', area: 'every', always: true},
  {path: 'maths/quick-fire/index.html?from=zh', name: 'Quick Fire Maths', zh: '快速心算', area: 'every', always: true, circuit: false, progress: 'maths:mental'},
  {path: 'zh/descriptive/index.html',       name: 'Descriptive language', zh: '描写性语言', area: 'eng'},
  {path: 'zh/web-design/index.html',        name: 'Web design',           zh: '网页设计',   area: 'media'},
  {path: 'zh/representation/index.html',    name: 'Representation',       zh: '再现',       area: 'media'},
  {path: 'zh/describing-people/index.html', name: 'Media Descriptors',    zh: '媒体描述词', area: 'media'},
  {path: 'zh/advertising/index.html',       name: 'Advertising',          zh: '广告',       area: 'media'},
  {path: 'maths/index.html?from=zh',        name: 'Maths',                zh: '数学',       area: 'maths', circuit: false},
  {path: 'zh/business-activity/index.html', name: 'Understanding business activity', zh: '理解商业活动', area: 'business'},
  {path: 'zh/people-in-business/index.html', name: 'People in business', zh: '企业中的人员', area: 'business'},
  {path: 'zh/marketing/index.html', name: 'Marketing', zh: '市场营销', area: 'business'},
  {path: 'zh/operations-management/index.html', name: 'Operations management', zh: '运营管理', area: 'business'},
  {path: 'zh/financial-information-and-decisions/index.html', name: 'Financial information and decisions', zh: '财务信息与决策', area: 'business'},
  {path: 'zh/external-influences/index.html', name: 'External influences on business activity', zh: '商业活动的外部影响', area: 'business'},
  {path: 'zh/chemistry/index.html',         name: 'Chemistry',            zh: '化学',       area: 'sci'},
  {path: 'zh/physics/index.html',           name: 'Physics',              zh: '物理',       area: 'sci'},
  {path: '',                                name: 'Biology',              zh: '生物',       area: 'sci', soon: true}
];

const esc = s => String(s==null?'':s).replace(/[&<>"]/g, c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const areaOf = key => AREAS.find(a=>a.key===key) || AREAS[0];
// In area order (as the pages show them)
const ordered = () => AREAS.flatMap(a=>SUBJECTS.filter(s=>s.area===a.key));
const switchable = s => !s.soon && !s.always && s.circuit !== false;

// The old topic-list markup (the Site content pages in status/ used to read en/index.html for this; they now ask here):
// Links are relative to the English home.
function legacyHtml(){
  const rel = p => p.indexOf('en/') === 0 ? p.slice(3) : '../' + p;
  let html = '';
  AREAS.forEach(a=>{
    const list = SUBJECTS.filter(s=>s.area===a.key && !s.soon);
    if(!list.length) return;
    html += `<section class="topic-group"><h2>${esc(a.name)}</h2>` + list.map(s=> switchable(s)
      ? `<div class="topic topic-sw"><a class="topic-link" href="${esc(rel(s.path))}"><span class="topic-name">${esc(s.name)}</span></a></div>`
      : `<a class="topic" href="${esc(rel(s.path))}"><span class="topic-name">${esc(s.name)}</span></a>`).join('') + `</section>`;
  });
  return html;
}

// One side's list: {SUBJECTS, ordered()} for 'en' (also maths) or 'zh'
const forSide = side => { const list = side === 'zh' ? ZH_SUBJECTS : SUBJECTS; return {SUBJECTS: list, ordered: () => AREAS.flatMap(a=>list.filter(s=>s.area===a.key))}; };

// The English home and sidebar share subject choices. Topic switches for the Daily Circuit
// keep their original storage and paths. Only an explicit home choice creates a saved preference.
const collection = (name, area, folder) => ({
  name, area, path: 'en/'+folder+'/index.html', topics: SUBJECTS.filter(s=>s.area===area && !s.soon)
});
const subjects = [
  collection('English', 'eng', 'english'),
  collection('Media', 'media', 'media-studies'),
  ...SUBJECTS.filter(s=>!s.soon && (s.area==='maths' || s.area==='sci')),
  collection('Business Studies', 'business', 'business-studies')
];
const selectionKey = 'aea:home-subjects:en:v1';
let unsavedPaths = null;
function selected(){
  if(unsavedPaths) return subjects.filter(s=>unsavedPaths.includes(s.path));
  let paths;
  try{ paths = JSON.parse(localStorage.getItem(selectionKey)); }catch{}
  return Array.isArray(paths) ? subjects.filter(s=>paths.includes(s.path)) : subjects.slice();
}
function setSelected(subject, on){
  const paths = new Set(selected().map(s=>s.path));
  if(on) paths.add(subject.path); else paths.delete(subject.path);
  const next = [...paths];
  try{ localStorage.setItem(selectionKey, JSON.stringify(next)); unsavedPaths = null; }
  catch{ unsavedPaths = next; }
  window.dispatchEvent(new Event('aea:home-subjects'));
}
const homeSubjects = {subjects, shared: SUBJECTS.filter(s=>s.always && !s.soon), selected, setSelected, selectionKey};

function englishTopicName(key, fallback){
  return SUBJECTS.find(s=>s.path === 'en/'+key+'/index.html')?.name || fallback;
}

// Only the English edition uses these alternative files. The Chinese courses keep their original banks.
const englishFiles = {
  descriptive: {words:'words-en', builds:'builds-en'},
  essentials: {words:'words-en'}
};
function englishFile(topic, file){ return (englishFiles[topic]?.[file] || file)+'.csv'; }
// A literary passage can draw on words now taught in another topic. Only its own words are dealt.
async function referenceWords(dir, read){
  const sources=await read(new URL('word-references.csv',dir).href);
  if(!sources) throw new Error('Could not load the word references for '+dir);
  const groups=await Promise.all(sources.map(async source=>{
    const words=await read(new URL(source.file,dir).href);
    if(!words) throw new Error('Could not load '+source.file);
    if(!source.id) return words;
    const word=words.find(w=>w.id===source.id);
    if(!word) throw new Error('Missing word '+source.id+' in '+source.file);
    return [word];
  }));
  return groups.flat();
}

window.AEA_SUBJECTS = {businessTopics, englishFile, referenceWords, englishTopicName, homeSubjects, AREAS, SUBJECTS, ZH_SUBJECTS, areaOf, ordered, switchable, legacyHtml, forSide};
})();
