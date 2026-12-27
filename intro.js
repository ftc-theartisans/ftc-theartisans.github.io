(() => {
  const s = document.querySelector('header .sig');
  if (!s) return;
  const b = s.getBBox();
  s.setAttribute('viewBox', `${b.x-5} ${b.y-5} ${b.width+10} ${b.height+10}`);
  scrollTo(0, 0);
  const root = document.documentElement;
  root.style.overflow = 'hidden';
  const cover = document.createElement('div');
  cover.style.cssText = 'position:fixed;inset:0;z-index:100;background:var(--bg);transition:opacity 1.2s';
  document.body.append(cover);
  const r = s.getBoundingClientRect();
  const k = Math.min(innerWidth*.9/r.width, innerHeight*.8/r.height);
  s.style.position = 'relative';
  s.style.zIndex = 101;
  s.style.transform = `translate(${innerWidth/2-r.left-r.width/2}px,${innerHeight/2-r.top-r.height/2}px) scale(${k})`;
  Promise.all(s.getAnimations({subtree:true}).map(a => a.finished)).finally(() => {
    s.style.transition = 'transform 1.2s ease-in-out';
    s.style.transform = 'none';
    cover.style.opacity = 0;
    setTimeout(() => { cover.remove(); root.style.overflow = ''; }, 1200);
  });
})();