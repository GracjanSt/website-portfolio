(() => {
    const header = document.querySelector('[data-site-header]');
    const toggle = header.querySelector('.menu-toggle');
    const navigation = header.querySelector('.site-nav');
    const mobile = window.matchMedia('(max-width: 860px)');

    function closeMenu() {
        header.classList.remove('is-open');
        toggle.setAttribute('aria-expanded', 'false');
        toggle.setAttribute('aria-label', 'Open navigation');
    }

    header.classList.add('has-menu');
    header.classList.toggle('is-mobile', mobile.matches);
    toggle.addEventListener('click', () => {
        const open = toggle.getAttribute('aria-expanded') !== 'true';
        header.classList.toggle('is-open', open);
        toggle.setAttribute('aria-expanded', String(open));
        toggle.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
    });

    document.addEventListener('keydown', (event) => {
        if (event.key === 'Escape' && header.classList.contains('is-open')) {
            closeMenu();
            toggle.focus();
        }
    });

    document.addEventListener('click', (event) => {
        if (!header.contains(event.target)) closeMenu();
    });

    navigation.addEventListener('click', (event) => {
        if (event.target.closest('a')) closeMenu();
    });

    mobile.addEventListener('change', () => {
        const focusWasInMenu = navigation.contains(document.activeElement);
        const focusWasOnToggle = document.activeElement === toggle;
        header.classList.toggle('is-mobile', mobile.matches);
        closeMenu();
        if (mobile.matches && focusWasInMenu) toggle.focus();
        if (!mobile.matches && focusWasOnToggle) navigation.querySelector('[aria-current="page"]').focus();
    });
})();
