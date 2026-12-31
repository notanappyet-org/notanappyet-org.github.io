// Runs in the visitor's browser: opens the signup, counts the first click on each button, and shows the phone bar.
(() => {
  const box = document.querySelector('dialog.early'), {app} = box.dataset, picked = box.querySelector('.picked'), bar = document.querySelector('.bar');
  let frame = box.querySelector('iframe'), shown = '', touched = false;
  const seen = new Set(), waiting = [];
  // Also works inside the TikTok and Instagram browsers. A computer gives "other".
  const phone = /android/i.test(navigator.userAgent) ? 'android' : /iphone|ipad|ipod/i.test(navigator.userAgent) ? 'iphone' : 'other';
  const counted = document.querySelector('script[data-goatcounter]');
  const send = () => {
    if (window.goatcounter?.count) while (waiting.length) window.goatcounter.count(waiting.shift());
    else if (waiting.length) setTimeout(send, 500);
  };
  const count = name => { if (counted && !seen.has(name)) { seen.add(name); waiting.push({path: `${app}-${name}`, title: `${app} ${name}`, event: true}); send(); } };
  // A click inside the form moves the focus into its iframe. From then on, never reload it: that would wipe a typed email.
  window.addEventListener('blur', () => { if (shown && document.activeElement === frame) touched = true; });
  const showForm = price => {
    if (!frame || price === shown || touched) return;
    // A fresh iframe each time, so the Back button doesn't step through old forms.
    const fresh = frame.cloneNode(); fresh.removeAttribute('src');
    const url = `${frame.dataset.form}&price=${encodeURIComponent(price)}&phone=${phone}`;
    fresh.dataset.tallySrc = url; frame.replaceWith(fresh); frame = fresh; shown = price;
    window.Tally?.loadEmbeds?.();
    setTimeout(() => { if (!fresh.getAttribute('src')) fresh.src = url; }, window.Tally ? 800 : 0);
  };
  document.querySelectorAll('[data-open]').forEach(button => button.addEventListener('click', () => {
    const id = button.dataset.open, isPrice = id !== 'join';
    count(isPrice ? `price-${id}` : 'join');
    picked.hidden = !isPrice;
    if (isPrice) picked.textContent = `You picked ${button.dataset.name ? `${button.dataset.name}, ` : ''}${button.querySelector('strong').lastChild.textContent} ${button.querySelector('.unit').textContent}.`;
    box.showModal();
    // Looking at the general signup after picking a price keeps that price.
    if (isPrice || !shown) showForm(isPrice ? id : 'none');
  }));
  box.querySelector('.close').addEventListener('click', () => box.close());
  box.addEventListener('click', event => { if (event.target === box) box.close(); });
  // Phones only (see base.css): the bar shows when no other signup button is on screen.
  const visible = new Set(), others = document.querySelectorAll('main [data-open]');
  const watch = new IntersectionObserver(entries => {
    entries.forEach(e => visible[e.isIntersecting ? 'add' : 'delete'](e.target));
    bar.hidden = visible.size > 0;
  });
  others.forEach(b => watch.observe(b));
  const loop = document.querySelector('.loop');
  if (loop && matchMedia('(prefers-reduced-motion: reduce)').matches) { loop.removeAttribute('autoplay'); loop.pause(); }
})();
