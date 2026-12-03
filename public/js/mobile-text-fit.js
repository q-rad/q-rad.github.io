(() => {
  const mobile = window.matchMedia('(max-width: 768px)');
  const main = document.querySelector('.container > .content');
  if (!main) return;

  const titles = [
    '#typing-text', '.post-title', '.subcat-title', '.post-list .post-link',
    '.tab-subtitle', '.tab-btn', '.gallery-item .label-center', '.news-title',
    'h1', 'h2', 'h3', 'h4'
  ].join(', ');
  const copy = '.post-content p, .post-content li, .text-section';
  const selector = `${titles}, ${copy}`;
  const fitted = new Map();
  let frame = 0;

  function restoreSizes() {
    for (const [element, font] of fitted) {
      element.style.setProperty('font-size', font.value, font.priority);
    }
    fitted.clear();
  }

  function fitText(elements) {
    if (!mobile.matches) {
      restoreSizes();
      return;
    }

    const rootSize = parseFloat(getComputedStyle(document.documentElement).fontSize);
    const range = document.createRange();

    for (const element of elements) {
      const previous = fitted.get(element);
      if (previous) {
        element.style.setProperty('font-size', previous.value, previous.priority);
        fitted.delete(element);
      }
      const text = element.textContent.trim();
      if (!text || !element.clientWidth || element.closest('table, pre')) continue;
      const isTitle = element.matches(titles);
      // Fit short snippets only. Leave paragraphs and nested lists in their normal flow.
      if (!isTitle && (text.length > 100 || element.querySelector('a, img, ul, ol, p, div, br'))) continue;

      const computed = getComputedStyle(element);
      const originalSize = parseFloat(computed.fontSize);
      const minimum = rootSize * (element.matches('.label-center') ? .6875 : .875);
      if (originalSize <= minimum) continue;

      const available = element.clientWidth - parseFloat(computed.paddingLeft) - parseFloat(computed.paddingRight) - 1;
      if (available <= 0) continue;
      const font = {
        value: element.style.getPropertyValue('font-size'),
        priority: element.style.getPropertyPriority('font-size')
      };
      const spacing = element.style.getPropertyValue('white-space');
      const spacingPriority = element.style.getPropertyPriority('white-space');
      range.selectNodeContents(element);
      // Measure the unbroken text without removing intentional <br> breaks.
      element.style.setProperty('white-space', 'nowrap', 'important');
      if (range.getBoundingClientRect().width > available) {
        element.style.setProperty('font-size', `${minimum}px`, 'important');
        if (range.getBoundingClientRect().width <= available) {
          let low = minimum;
          let high = originalSize;
          while (high - low > .25) {
            const size = (low + high) / 2;
            element.style.setProperty('font-size', `${size}px`, 'important');
            if (range.getBoundingClientRect().width <= available) low = size;
            else high = size;
          }
          element.style.setProperty('font-size', `${low}px`, 'important');
          fitted.set(element, font);
        } else if (isTitle) {
          // Keep the full title visible at a readable size if it needs a second line.
          fitted.set(element, font);
        } else {
          element.style.setProperty('font-size', font.value, font.priority);
        }
      }
      element.style.setProperty('white-space', spacing, spacingPriority);
    }
  }

  function scheduleFit() {
    cancelAnimationFrame(frame);
    frame = requestAnimationFrame(() => fitText(main.querySelectorAll(selector)));
  }

  scheduleFit();
  window.addEventListener('resize', scheduleFit);
  window.addEventListener('hashchange', scheduleFit);
  document.fonts?.ready.then(scheduleFit);
  document.addEventListener('click', event => {
    if (event.target.closest('.tab-btn, .lang-toggle')) scheduleFit();
  });

  const hero = main.querySelector('#typing-text');
  if (hero) {
    new MutationObserver(() => {
      if (mobile.matches) fitText([hero]);
    }).observe(hero, { childList: true, characterData: true, subtree: true });
  }
})();
