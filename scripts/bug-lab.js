(() => {
    const launch = document.getElementById('bug-launch');
    const shortcut = document.getElementById('try-challenge');
    const meter = document.getElementById('bug-meter');
    const clues = document.getElementById('bug-clues');
    const inlineFeedback = document.createElement('span');
    inlineFeedback.className = 'report-feedback';
    const challenge = document.getElementById('bug-challenge');
    const form = document.getElementById('bug-checkout');
    const email = document.getElementById('bug-email');
    const quantityOutput = document.getElementById('bug-quantity');
    const decrease = document.getElementById('bug-decrease');
    const increase = document.getElementById('bug-increase');
    const remove = document.getElementById('bug-remove');
    const orderStatus = document.getElementById('bug-order-status');
    const progress = document.getElementById('bug-progress');
    const mobileProgress = document.getElementById('mobile-progress');
    const feedback = document.getElementById('bug-feedback');
    const hints = document.getElementById('bug-hints');
    const reset = document.getElementById('bug-reset');
    const reports = challenge.querySelectorAll('[data-report]');
    const findings = challenge.querySelectorAll('[data-finding]');
    const found = new Set();
    let quantity = 2;
    let acceptedInvalidEmail = false;
    let removeIncreasedQuantity = false;

    function updateQuantity() {
        quantityOutput.textContent = String(quantity);
        decrease.disabled = quantity === 1;
        increase.disabled = quantity === 9;
        remove.disabled = quantity === 9;
    }

    function updateFindings() {
        meter.value = found.size;
        progress.textContent = `${found.size} / ${meter.max} reproduced`;
        mobileProgress.textContent = `${found.size} / ${meter.max} found`;
        for (const finding of findings) {
            finding.hidden = !found.has(finding.dataset.finding);
        }
    }

    function setOpen(open) {
        launch.setAttribute('aria-expanded', String(open));
        launch.textContent = open ? 'Close challenge' : 'Start challenge';
        challenge.hidden = !open;
    }

    launch.hidden = false;
    shortcut.hidden = false;
    if (location.hash === '#qa-lab') setOpen(true);
    shortcut.addEventListener('click', () => setOpen(true));
    launch.addEventListener('click', () => setOpen(challenge.hidden));

    decrease.addEventListener('click', () => {
        quantity--;
        updateQuantity();
    });
    increase.addEventListener('click', () => {
        quantity++;
        updateQuantity();
    });

    remove.addEventListener('click', () => {
        quantity++;
        removeIncreasedQuantity = true;
        updateQuantity();
    });
    form.addEventListener('submit', (event) => {
        event.preventDefault();
        acceptedInvalidEmail = !email.validity.valid;
        orderStatus.textContent = 'Order confirmed locally.';
    });

    for (const button of reports) {
        button.addEventListener('click', () => {
            const key = button.dataset.report;
            button.after(inlineFeedback);
            if (found.has(key)) {
                inlineFeedback.textContent = 'Already logged.';
                feedback.textContent = 'Already logged. The score stays the same.';
                return;
            }

            let reproduced;
            switch (key) {
                case 'product':
                case 'price':
                case 'quantity':
                    reproduced = false;
                    break;
                case 'total':
                    reproduced = quantity * 12 !== 12;
                    break;
                case 'email':
                    reproduced = acceptedInvalidEmail;
                    break;
                case 'remove':
                    reproduced = removeIncreasedQuantity;
                    break;
                default:
                    throw new Error(`Unknown sandbox report: ${key}`);
            }

            if (!reproduced) {
                inlineFeedback.textContent = 'Not reproduced. Try a different input.';
                feedback.textContent = 'No defect reproduced in this area. Compare expected and actual behaviour before reporting.';
                return;
            }

            found.add(key);
            button.textContent = 'Logged';
            button.setAttribute('aria-label', button.getAttribute('aria-label').replace('Report this area', 'Logged'));
            button.classList.add('is-reported');
            updateFindings();
            inlineFeedback.textContent = `${found.size} / ${meter.max} found. See investigation log.`;
            feedback.textContent = found.size === meter.max
                ? 'Investigation complete. Two high-severity issues and one medium. Review the sample reports below.'
                : 'Defect reproduced. Compare your findings with the sample report below.';
        });
    }

    hints.addEventListener('click', () => {
        clues.hidden = !clues.hidden;
        hints.setAttribute('aria-pressed', String(!clues.hidden));
        hints.textContent = clues.hidden ? 'Reveal hints' : 'Hide hints';
        feedback.textContent = 'Hints do not count as discoveries. Reproduce an issue and report it to score.';
    });

    reset.addEventListener('click', () => {
        form.reset();
        quantity = 2;
        acceptedInvalidEmail = false;
        removeIncreasedQuantity = false;
        clues.hidden = true;
        inlineFeedback.remove();
        found.clear();
        updateQuantity();
        updateFindings();
        orderStatus.textContent = '';
        feedback.textContent = 'Reset. Explore the checkout and find three defects.';
        hints.setAttribute('aria-pressed', 'false');
        hints.textContent = 'Reveal hints';
        for (const button of reports) {
            button.textContent = 'Report this area';
            button.setAttribute('aria-label', button.getAttribute('aria-label').replace('Logged', 'Report this area'));
            button.classList.remove('is-reported');
        }
    });

    updateQuantity();
})();
