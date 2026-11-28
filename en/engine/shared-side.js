/* Maths, My progress and Log in are shared by the two versions of the site.
   Resolve the version before the page and sidebar choose their labels. */
(function(){
  'use strict';
  const script = document.currentScript;
  const root = new URL('../../', script.src);
  const html = document.documentElement;

  function sideOf(value){
    // Account links can contain a return path, e.g. Log in -> My progress -> Maths.
    while(value){
      if(value === 'en' || value === 'zh') return value;
      let url;
      try{ url = new URL(value, root); }catch(e){ return null; }
      if(url.origin !== root.origin || !url.pathname.startsWith(root.pathname)) return null;
      const section = url.pathname.slice(root.pathname.length).split('/')[0];
      if(section === 'en' || section === 'zh') return section;
      if(!section || section === 'index.html') return 'en';
      if(!['maths', 'progress', 'login'].includes(section)) return null;
      value = url.searchParams.get('from');
    }
    return null;
  }

  const side = sideOf(location.href) || sideOf(document.referrer) || 'en';
  html.dataset.siteSide = side;
  if(!script.hasAttribute('data-maths')) return;

  function mathsUrl(href){
    const url = new URL(href, location.href);
    url.searchParams.set('from', side);
    url.searchParams.delete('ui');
    return url;
  }

  // Older Maths bookmarks could request Chinese instructions on the English edition.
  const current = new URL(location.href);
  if(current.searchParams.has('ui') || (side === 'zh' && current.searchParams.get('from') !== side)){
    history.replaceState(history.state, '', mathsUrl(current));
  }
  function updateLinks(){
    document.querySelectorAll('a[data-maths-link]').forEach(a=>{ a.href = mathsUrl(a.href).href; });
  }
  function label(en, zh){
    return side === 'zh' && zh ? `<span class="t-en">${en}</span><span class="t-zh" lang="zh-CN">${zh}</span>` : en;
  }
  window.AEA_MATHS_LANGUAGE = {label, updateLinks};

  html.dataset.ui = side;
  if(side === 'zh'){
    try{ if(localStorage.getItem('aea:ui-lang') === 'en') html.dataset.ui = 'en'; }catch(e){}
  }
})();
