/* Loading screen: the knot is drawn as the page's real milestones arrive. */
{
  const boot = document.getElementById('boot');
  let seen = false;
  try { seen = sessionStorage.getItem('boot:chambers') === '1'; sessionStorage.setItem('boot:chambers', '1'); } catch {}
  const start = performance.now(), min = seen ? 0 : 1000;
  let got = 0, over = false;
  const step = n => { got += n; boot.style.setProperty('--p', Math.min(got, 1)); };
  const finish = () => {
    if (over) return;
    over = true;
    boot.style.setProperty('--p', 1);
    setTimeout(() => {
      boot.classList.add('done');
      window.bootDone = true;
      dispatchEvent(new Event('boot:done'));
    }, seen ? 0 : Math.max(380, min - (performance.now() - start)));
  };
  requestAnimationFrame(() => step(.25));
  addEventListener('DOMContentLoaded', () => step(.3));
  const loaded = new Promise(r => addEventListener('load', () => { step(.25); r(); }));
  Promise.all([loaded, document.fonts ? document.fonts.ready.then(() => step(.2)) : 0]).then(finish);
  setTimeout(finish, 12000);
}
