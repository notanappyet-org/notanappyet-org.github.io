// Runs in the visitor's browser: counts the first click on each price, then opens the early access box.
(() => {
  const offer = document.querySelector('.offer'), box = document.getElementById('early');
  let frame = box.querySelector('iframe'), shown = '', touched = false;
  const buttons = offer.querySelectorAll('.price'), seen = new Set(), waiting = [];
  // Also works inside the TikTok and Instagram browsers. A computer gives "other".
  const phone = /android/i.test(navigator.userAgent) ? 'android' : /iphone|ipad|ipod/i.test(navigator.userAgent) ? 'iphone' : 'other';
  const counted = document.querySelector('script[data-goatcounter]');
  const send = () => {
    if (window.goatcounter?.count) while (waiting.length) window.goatcounter.count(waiting.shift());
    else if (waiting.length) setTimeout(send, 500);
  };
  // A click inside the form moves the focus into its iframe. From then on, never reload it: that would wipe a typed email.
  window.addEventListener('blur', () => { if (shown && document.activeElement === frame) touched = true; });
  const showForm = price => {
    if (!frame || price === shown || touched) return;
    // A fresh iframe for each price, so the Back button doesn't step through old forms.
    const fresh = frame.cloneNode(); fresh.removeAttribute('src');
    const url = `${frame.dataset.form}&price=${encodeURIComponent(price)}&phone=${phone}`;
    fresh.dataset.tallySrc = url; frame.replaceWith(fresh); frame = fresh; shown = price;
    window.Tally?.loadEmbeds?.();
    setTimeout(() => { if (!fresh.getAttribute('src')) fresh.src = url; }, window.Tally ? 800 : 0);
  };
  buttons.forEach(button => button.addEventListener('click', () => {
    const {price} = button.dataset, {app} = offer.dataset;
    buttons.forEach(b => b.setAttribute('aria-expanded', String(b === button)));
    if (counted && !seen.has(price)) { seen.add(price); waiting.push({path: `${app}-price-${price}`, title: `${app} price click`, event: true}); send(); }
    box.hidden = false;
    showForm(price);
    box.focus({preventScroll: true});
    box.scrollIntoView({behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'nearest'});
  }));
})();
