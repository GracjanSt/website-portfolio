(() => {
    const main = document.querySelector('main');
    const targets = document.querySelectorAll('[data-test-note]');
    const toolbar = document.createElement('div');
    toolbar.className = 'inspection-toolbar';

    const label = document.createElement('p');
    label.className = 'interface-label';
    label.textContent = 'Observe / Question / Verify';

    const toggle = document.createElement('button');
    toggle.type = 'button';
    toggle.className = 'inspection-toggle';
    toggle.textContent = "Tester's view";
    toggle.setAttribute('aria-pressed', 'false');
    toggle.setAttribute('aria-controls', 'testers-notes');

    const panel = document.createElement('aside');
    panel.id = 'testers-notes';
    panel.className = 'inspection-panel glass-panel';
    panel.setAttribute('aria-label', "Tester's notes");
    panel.hidden = true;

    const introduction = document.createElement('p');
    introduction.textContent = 'A few things I would check here. These are test ideas, not an automated score or an audit.';
    const notes = document.createElement('ol');
    notes.className = 'inspection-notes';

    for (const target of targets) {
        const item = document.createElement('li');
        const title = document.createElement('strong');
        title.textContent = target.dataset.testLabel;
        const description = document.createElement('p');
        description.textContent = target.dataset.testNote;
        item.append(title, description);
        notes.append(item);
    }

    panel.append(introduction, notes);
    toolbar.append(label, toggle);
    main.prepend(toolbar, panel);

    toggle.addEventListener('click', () => {
        const enabled = toggle.getAttribute('aria-pressed') !== 'true';
        toggle.setAttribute('aria-pressed', String(enabled));
        toggle.textContent = enabled ? "Tester's view: on" : "Tester's view";
        document.body.classList.toggle('testers-active', enabled);
        panel.hidden = !enabled;
    });
})();
