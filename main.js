/* Progressive enhancement: navigation remains available without JavaScript. */
(() => {
  'use strict';
  const header = document.querySelector('.site-header');
  const menu = document.querySelector('.menu-toggle');
  const nav = document.getElementById('site-nav');
  if (!header || !menu || !nav || !window.matchMedia) return;

  const mobile = window.matchMedia('(max-width: 760px)');
  const setExpanded = (expanded) => {
    menu.setAttribute('aria-expanded', String(expanded));
    nav.hidden = mobile.matches && !expanded;
  };

  const syncLayout = () => {
    const menuHadFocus = document.activeElement === menu;
    const navHadFocus = nav.contains(document.activeElement);
    menu.hidden = !mobile.matches;
    setExpanded(!mobile.matches);
    if (mobile.matches && navHadFocus) menu.focus();
    if (!mobile.matches && menuHadFocus) nav.querySelector('a')?.focus();
  };

  header.classList.add('js-nav');
  syncLayout();
  if (mobile.addEventListener) mobile.addEventListener('change', syncLayout);
  else if (mobile.addListener) mobile.addListener(syncLayout);

  menu.addEventListener('click', () => {
    setExpanded(menu.getAttribute('aria-expanded') !== 'true');
  });

  header.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && mobile.matches && menu.getAttribute('aria-expanded') === 'true') {
      setExpanded(false);
      menu.focus();
    }
  });

  nav.addEventListener('click', (event) => {
    const link = event.target.closest('a');
    if (!link || !mobile.matches || event.defaultPrevented || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    const destination = new URL(link.href, window.location.href);
    const samePage = destination.origin === window.location.origin && destination.pathname === window.location.pathname;
    if (samePage && destination.hash) {
      setExpanded(false);
      const target = document.getElementById(destination.hash.slice(1));
      if (target) {
        if (!target.hasAttribute('tabindex')) target.setAttribute('tabindex', '-1');
        target.focus({ preventScroll: true });
      } else menu.focus();
    }
  });
})();
