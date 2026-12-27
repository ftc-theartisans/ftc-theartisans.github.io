document.querySelectorAll('.bar details').forEach(d => {
  const summary = d.querySelector('summary');
  let timer, pointer;
  d.querySelectorAll('div a').forEach(a =>
    a.insertAdjacentHTML('afterbegin', '<img src="blank.svg" alt="">'));
  const show = () => {
    clearTimeout(timer);
    d.open = true;
    d.offsetHeight;
    d.classList.add('show');
  };
  const hide = (delay = 0) => {
    clearTimeout(timer);
    timer = setTimeout(() => {
      d.classList.remove('show');
      timer = setTimeout(() => d.open = false, 300);
    }, delay);
  };
  summary.addEventListener('pointerdown', e => pointer = e.pointerType);
  summary.addEventListener('click', e => {
    e.preventDefault();
    if (pointer !== 'mouse' && d.classList.contains('show')) hide();
    else show();
    pointer = '';
  });
  d.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse') show(); });
  d.addEventListener('pointerleave', e => { if (e.pointerType === 'mouse') hide(200); });
  document.addEventListener('pointerdown', e => { if (d.open && !d.contains(e.target)) hide(); });
});