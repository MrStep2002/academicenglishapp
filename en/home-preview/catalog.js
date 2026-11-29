/* Only the unlisted English homepage preview loads this catalogue. */
(() => {
  'use strict';
  const { SUBJECTS, areaOf } = window.AEA_SUBJECTS;
  const selectionKey = 'aea:preview:home-subjects:v1';
  const grouped = (name, area, folder) => ({
    name, area, path: 'en/' + folder + '/index.html', mainGame: true,
    topics: SUBJECTS.filter(s => s.area === area && !s.soon)
  });
  const subjects = [
    grouped('English', 'eng', 'english'),
    grouped('Media', 'media', 'media-studies'),
    ...SUBJECTS.filter(s => s.area === 'maths' || (s.area === 'sci' && !s.soon)),
    grouped('Business Studies', 'business', 'business-studies')
  ];
  const shared = SUBJECTS.filter(s => s.always && !s.soon);
  const list = [...subjects, ...shared];
  const groups = [
    {name: 'Subjects', list: subjects},
    {name: areaOf('every').name, list: shared}
  ];
  let saved;
  function load() {
    try { saved = JSON.parse(localStorage.getItem(selectionKey)); } catch { saved = null; }
    if (!Array.isArray(saved)) saved = subjects.map(s => s.path);
  }
  load();
  const selected = () => subjects.filter(s => saved.includes(s.path));
  function select(subject, on) {
    saved = subjects.filter(s => s === subject ? on : saved.includes(s.path)).map(s => s.path);
    try { localStorage.setItem(selectionKey, JSON.stringify(saved)); } catch {}
    window.dispatchEvent(new Event('preview:subjects'));
  }
  window.addEventListener('storage', e => {
    if (e.key === selectionKey || e.key === null) {
      load();
      window.dispatchEvent(new Event('preview:subjects'));
    }
  });
  function practicePath(s) { return '/' + s.path + (s.mainGame ? '#main-game' : ''); }
  function play(e) {
    const choices = selected();
    if (choices.length === 1) return;
    e.preventDefault();
    if (!choices.length) {
      e.stopPropagation();
      window.AEA_SHELL.openSubjects();
      return;
    }
    const dialog = document.getElementById('practice-picker');
    const links = dialog.querySelector('ul');
    links.replaceChildren(...choices.map(s => {
      const item = document.createElement('li'), link = document.createElement('a');
      link.href = practicePath(s);
      link.textContent = s.name;
      item.append(link);
      return item;
    }));
    dialog.showModal();
  }
  window.AEA_HOME_PREVIEW = {subjects, shared, list, groups, selected, select, play, practicePath};
})();
