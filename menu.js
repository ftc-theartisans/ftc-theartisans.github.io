document.querySelectorAll('.bar details').forEach(d => {
  let timer;
  d.querySelectorAll('div a').forEach(a =>
    a.insertAdjacentHTML('afterbegin', '<img src="blank.svg" alt="">'));
  d.addEventListener('pointerenter', e => {
    if (e.pointerType === 'mouse') { clearTimeout(timer); d.open = true; }
  });
  d.addEventListener('pointerleave', e => {
    if (e.pointerType === 'mouse') timer = setTimeout(() => d.open = false, 250);
  });
  d.querySelector('summary').addEventListener('click', e => {
    if (e.pointerType === 'mouse') { e.preventDefault(); d.open = true; }
  });
});