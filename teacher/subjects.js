/* A teacher's subject groups filter the choices when setting up a Staff Room game.
   Saved games and the code that loads their questions still use the complete catalogue. */
(function(){
'use strict';
const catalogue = window.AEA_SUBJECTS;
const areas = new Map(catalogue.SUBJECTS.filter(s => s.path.startsWith('en/')).map(s => [s.path.split('/')[1], s.area]));
// Staff Room boards use the content folder key for Media Descriptors. Class games use its page key.
areas.set('media-descriptors', areas.get('describing-people'));
areas.set('all-business', 'business');
let groups = null;
const allowsGroup = key => groups === null || groups.includes(key);
const allows = key => allowsGroup(areas.get(key));
const filtered = topics => topics.filter(t => allows(t.key));
function setGroups(value){
  const next = Array.isArray(value) ? value.slice().sort() : null;
  if (JSON.stringify(next) === JSON.stringify(groups)) return;
  groups = next;
  document.querySelectorAll('[data-staff-subject-filter]').forEach(el => el.dispatchEvent(new Event('staffsubjectchange')));
}
// Bind to the current form element so a route change also removes the listener.
function watch(el, redraw){
  el.dataset.staffSubjectFilter = '';
  el.addEventListener('staffsubjectchange', redraw);
}

function chips(box, topics, cfg, change, {saved = [], counts = false, refresh = change} = {}){
  const draw = () => {
    const offered = filtered(topics);
    const kept = topics.filter(t => !allows(t.key) && saved.includes(t.key) && cfg.topics.includes(t.key));
    const visible = new Set(offered.concat(kept).map(t => t.key));
    cfg.topics = cfg.topics.filter(key => visible.has(key));
    const esc = window.AEA_BOARD.lib.esc;
    const chip = t => '<label class="bg-chip"><input type="checkbox" value="' + esc(t.key) + '"' +
      (cfg.topics.includes(t.key) ? ' checked' : '') + '><span>' + esc(t.name) +
      (counts ? ' <small data-n="' + esc(t.key) + '">…</small>' : '') + '</span></label>';
    box.innerHTML = offered.map(chip).join('') + (kept.length ? '<span class="note staff-saved-topics">Already on this saved board</span>' + kept.map(chip).join('') : '');
    if (!visible.size) box.innerHTML = '<span class="note">No topics from your subjects are available for this game.</span>';
  };
  box.onchange = () => { cfg.topics = [...box.querySelectorAll('input:checked')].map(i => i.value); change(true); };
  draw();
  watch(box, () => { draw(); refresh(false); });
}

const button = document.getElementById('staff-subjects-button'), dialog = document.getElementById('staff-subjects');
function placeButton(){
  const slot = document.querySelector('.aea-crumbs-slot');
  if (slot && button.parentNode !== slot) slot.appendChild(button);
}
function signedIn(on){
  button.hidden = !on;
  if (!on && dialog.open) dialog.close();
}
function init({auth, read, save, remember, expired}){
  document.addEventListener('DOMContentLoaded', placeButton);
  const form = dialog.querySelector('form'), fields = form.querySelector('fieldset'), list = form.querySelector('ul');
  const all = form.querySelector('#staff-subjects-all'), submit = form.querySelector('[type=submit]');
  const cancel = form.querySelector('[data-cancel]'), retry = form.querySelector('[data-retry]'), status = form.querySelector('[role=status]');
  const available = catalogue.AREAS.filter(a => window.AEA_BOARD.lib.TOPICS.some(t => areas.get(t.key) === a.key));
  const esc = window.AEA_BOARD.lib.esc;
  list.innerHTML = available.map(a => '<li class="aea-pick-row"><input type="checkbox" id="staff-area-' + esc(a.key) + '" value="' + esc(a.key) +
    '"><label for="staff-area-' + esc(a.key) + '"><span class="nm">' + esc(a.name) + '</span>' +
    (a.key === 'every' ? '<span class="note">General knowledge</span>' : '') + '</label></li>').join('');
  const inputs = [...list.querySelectorAll('input')];
  let version = 0, token = null, saving = false;
  function current(n){
    if (n !== version || !dialog.open) return false;
    if (auth()?.token === token) return true;
    dialog.close(); expired(); return false;
  }
  function ticks(){
    const n = inputs.filter(i => i.checked).length;
    all.checked = n === inputs.length;
    all.indeterminate = n > 0 && !all.checked;
    submit.disabled = fields.disabled || n === 0;
  }
  all.onchange = () => { inputs.forEach(i => { i.checked = all.checked; }); ticks(); };
  list.onchange = ticks;
  async function load(){
    const n = ++version;
    fields.disabled = true; submit.disabled = true; retry.hidden = true;
    status.textContent = 'Loading your subjects…';
    try {
      const value = await read(token);
      if (!current(n)) return;
      remember(token, value);
      inputs.forEach(i => { i.checked = allowsGroup(i.value); });
      fields.disabled = false; ticks(); status.textContent = '';
      if (!dialog.contains(document.activeElement) || document.activeElement === dialog) all.focus({preventScroll: true});
    } catch (e) {
      if (current(n)) { status.textContent = e.message; retry.hidden = false; }
    }
  }
  button.onclick = () => {
    token = auth()?.token;
    if (!token) return expired();
    inputs.forEach(i => { i.checked = allowsGroup(i.value); }); ticks();
    dialog.showModal(); load();
  };
  form.onsubmit = async e => {
    e.preventDefault();
    if (fields.disabled || submit.disabled) return;
    if (auth()?.token !== token) { dialog.close(); return expired(); }
    const n = ++version;
    const value = all.checked ? null : inputs.filter(i => i.checked).map(i => i.value);
    saving = true; fields.disabled = true; submit.disabled = true; cancel.disabled = true; status.textContent = 'Saving your subjects…';
    try {
      const result = await save(token, value);
      if (current(n)) { remember(token, result); dialog.close(); }
    } catch (e) {
      if (current(n)) { fields.disabled = false; ticks(); status.textContent = e.message; }
    } finally {
      if (n === version) { saving = false; cancel.disabled = false; }
    }
  };
  cancel.onclick = () => dialog.close();
  retry.onclick = load;
  dialog.oncancel = e => { if (saving) e.preventDefault(); };
  dialog.onclose = () => { ++version; saving = false; cancel.disabled = false; };
}
window.AEA_STAFF_SUBJECTS = {allows, filtered, setGroups, watch, chips, placeButton, signedIn, init};
})();
