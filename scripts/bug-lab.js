(() => {
    const launch = document.getElementById('bug-launch');
    const challenge = document.getElementById('bug-challenge');
    const form = document.getElementById('bug-checkout');
    const email = document.getElementById('bug-email');
    const quantityOutput = document.getElementById('bug-quantity');
    const decrease = document.getElementById('bug-decrease');
    const increase = document.getElementById('bug-increase');
    const remove = document.getElementById('bug-remove');
    const orderStatus = document.getElementById('bug-order-status');
    const progress = document.getElementById('bug-progress');
    const feedback = document.getElementById('bug-feedback');
    const hints = document.getElementById('bug-hints');
    const reset = document.getElementById('bug-reset');
    const reports = challenge.querySelectorAll('[data-report]');
    const findings = challenge.querySelectorAll('[data-finding]');
    const found = new Set();
    let quantity = 2;
    let acceptedInvalidEmail = false;
    let removeIncreasedQuantity = false;
    let hintsVisible = false;

    function updateQuantity() {
        quantityOutput.textContent = String(quantity);
        decrease.disabled = quantity === 1;
        increase.disabled = quantity === 9;
        remove.disabled = quantity === 9;
    }

    function updateFindings() {
        for (const finding of findings) {
            finding.hidden = !hintsVisible && !found.has(finding.dataset.finding);
        }
    }

    launch.hidden = false;
    launch.addEventListener('click', () => {
        const open = launch.getAttribute('aria-expanded') !== 'true';
        launch.setAttribute('aria-expanded', String(open));
        launch.textContent = open ? 'Close challenge' : 'Start challenge';
        challenge.hidden = !open;
    });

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
            if (found.has(key)) {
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
                feedback.textContent = 'No defect reproduced in this area. Compare expected and actual behaviour before reporting.';
                return;
            }

            found.add(key);
            button.textContent = 'Logged';
            button.classList.add('is-reported');
            progress.textContent = `${found.size} / 3 reproduced`;
            updateFindings();
            feedback.textContent = found.size === 3
                ? 'All three defects reproduced. Tested, not assumed.'
                : 'Defect reproduced and logged. Its explanation is below.';
        });
    }

    hints.addEventListener('click', () => {
        hintsVisible = !hintsVisible;
        hints.setAttribute('aria-pressed', String(hintsVisible));
        hints.textContent = hintsVisible ? 'Hide hints' : 'Reveal hints';
        updateFindings();
        feedback.textContent = 'Hints do not count as discoveries. Reproduce an issue and report it to score.';
    });

    reset.addEventListener('click', () => {
        form.reset();
        quantity = 2;
        acceptedInvalidEmail = false;
        removeIncreasedQuantity = false;
        hintsVisible = false;
        found.clear();
        updateQuantity();
        updateFindings();
        orderStatus.textContent = '';
        progress.textContent = '0 / 3 reproduced';
        feedback.textContent = 'Reset. Explore the checkout and find three defects.';
        hints.setAttribute('aria-pressed', 'false');
        hints.textContent = 'Reveal hints';
        for (const button of reports) {
            button.textContent = 'Report this area';
            button.classList.remove('is-reported');
        }
    });

    updateQuantity();
})();
