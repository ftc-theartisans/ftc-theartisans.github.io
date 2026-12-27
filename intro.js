(() => {
  const [s, num] = document.querySelectorAll('header .sig');
  if (!s || !num) return;
  [s, num].forEach(v => {
    const b = v.getBBox();
    v.setAttribute('viewBox', `${b.x-5} ${b.y-5} ${b.width+10} ${b.height+10}`);
  });
  const first = s.getAnimations({subtree:true});
  const second = num.getAnimations({subtree:true});
  if (sessionStorage.getItem('introSeen')) {
    [...first, ...second].forEach(a => a.finish());
    return;
  }
  sessionStorage.setItem('introSeen', '1');
  [...first, ...second].forEach(a => a.pause());
  scrollTo(0, 0);
  const root = document.documentElement;
  root.style.overflow = 'hidden';
  const cover = document.createElement('div');
  cover.style.cssText = 'position:fixed;inset:0;z-index:100;background:var(--bg);transition:opacity 1.8s';
  document.body.append(cover);
  const r = s.getBoundingClientRect();
  const k = Math.min(innerWidth*.9/r.width, innerHeight*.8/r.height);
  s.style.position = 'relative';
  s.style.zIndex = 101;
  s.style.transform = `translate(${innerWidth/2-r.left-r.width/2}px,${innerHeight/2-r.top-r.height/2}px) scale(${k})`;
  setTimeout(() => first.forEach(a => a.play()), 700);
  Promise.all(first.map(a => a.finished)).finally(() => setTimeout(() => {
    s.style.transition = 'transform 1.8s cubic-bezier(.65,0,.35,1)';
    s.style.transform = 'none';
    cover.style.opacity = 0;
    setTimeout(() => {
      cover.remove();
      s.style.zIndex = '';
      s.style.position = '';
      root.style.overflow = '';
      second.forEach(a => a.play());
    }, 1800);
  }, 600));
})();