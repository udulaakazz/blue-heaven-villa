const motion = window.matchMedia('(prefers-reduced-motion: no-preference)');

if (motion.matches && 'IntersectionObserver' in window) {
  const elements = [...document.querySelectorAll<HTMLElement>('[data-reveal]')];
  const viewportHeight = document.documentElement.clientHeight;

  function settle(element: HTMLElement) {
    element.removeAttribute('data-reveal-state');
    observer.unobserve(element);
  }

  function settleFragment() {
    const fragment = window.location.hash.slice(1);
    if (!fragment) return;

    let id = fragment;
    try {
      id = decodeURIComponent(fragment);
    } catch {
      // A malformed escape can still match a literal element ID.
    }

    const target = document.getElementById(id);
    if (!target) return;

    for (const element of elements) {
      if (element.contains(target) || target.contains(element)) settle(element);
    }
  }

  const observer = new IntersectionObserver((entries) => {
    for (const { target, isIntersecting } of entries) {
      const element = target as HTMLElement;
      if (!isIntersecting || element.dataset.revealState !== 'pending') continue;

      observer.unobserve(element);
      element.dataset.revealState = 'revealing';
    }
  }, { rootMargin: '0px 0px -18px 0px' });

  // Leave anything already on screen visible when the deferred script loads.
  const belowViewport = elements.filter((element) => element.getBoundingClientRect().top >= viewportHeight);
  for (const element of belowViewport) {
    if (element.matches(':focus-within')) continue;
    element.dataset.revealState = 'pending';
    observer.observe(element);
  }
  settleFragment();

  window.addEventListener('hashchange', settleFragment);
  document.addEventListener('focusin', (event) => {
    const element = (event.target as Element).closest<HTMLElement>('[data-reveal-state]');
    if (element) settle(element);
  });

  function finishReveal(event: AnimationEvent) {
    if (event.animationName !== 'rise-in' && event.animationName !== 'uncover-photo') return;
    settle(event.target as HTMLElement);
  }

  document.addEventListener('animationend', finishReveal);
  document.addEventListener('animationcancel', finishReveal);

  motion.addEventListener('change', () => {
    if (motion.matches) return;

    observer.disconnect();
    for (const element of elements) element.removeAttribute('data-reveal-state');
  });
}
