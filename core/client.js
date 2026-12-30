// Runs in the visitor's browser: counts the first click on each price, then opens the early access box.
(() => {
  const offer = document.querySelector('.offer'), box = document.getElementById('early'), frame = box.querySelector('iframe');
  const buttons = offer.querySelectorAll('.price'), seen = new Set(), waiting = [];
  // Also works inside the TikTok and Instagram browsers. A computer gives "other".
  const phone = /android/i.test(navigator.userAgent) ? 'android' : /iphone|ipad|ipod/i.test(navigator.userAgent) ? 'iphone' : 'other';
  const counted = document.querySelector('script[data-goatcounter]');
  const send = () => {
    if (window.goatcounter?.count) while (waiting.length) window.goatcounter.count(waiting.shift());
    else if (waiting.length) setTimeout(send, 500);
  };
  buttons.forEach(button => button.addEventListener('click', () => {
    const {price} = button.dataset, {app} = offer.dataset;
    buttons.forEach(b => b.setAttribute('aria-expanded', String(b === button)));
    if (counted && !seen.has(price)) { seen.add(price); waiting.push({path: `${app}-price-${price}`, title: `${app} price click`, event: true}); send(); }
    if (frame) frame.src = `${frame.dataset.src}&price=${encodeURIComponent(price)}&phone=${phone}`;
    box.hidden = false;
    box.focus({preventScroll: true});
    box.scrollIntoView({behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'nearest'});
  }));
})();
