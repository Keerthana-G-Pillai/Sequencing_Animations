// ─────────────────────────────────────────
//  Utilities
// ─────────────────────────────────────────

function delay(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
}

function setCardActive(id, active) {
    const card = document.getElementById(`card-${id}`);
    if (!card) return;
    if (active) {
        card.classList.add('active');
    } else {
        card.classList.remove('active');
    }
}

function setButtonRunning(running) {
    const btn = document.getElementById('run-btn');
    if (!btn) return;
    if (running) {
        btn.disabled = true;
        btn.classList.add('running');
        btn.querySelector('.btn-label').textContent = 'Running…';
    } else {
        btn.disabled = false;
        btn.classList.remove('running');
        btn.querySelector('.btn-label').textContent = 'Run All Sequences';
    }
}

// ─────────────────────────────────────────
//  Sequence 1 – Sequential Glow
// ─────────────────────────────────────────

async function sequence_glowPattern() {
    setCardActive(1, true);
    const nodes = document.querySelectorAll('.glow-item');
    const connectors = document.querySelectorAll('.connector');

    // Reset
    nodes.forEach(n => {
        n.classList.remove('glowing');
        n.textContent = n.id.replace('glow', '');
    });
    connectors.forEach(c => c.classList.remove('lit'));

    for (let i = 0; i < nodes.length; i++) {
        const node = nodes[i];
        node.classList.add('glowing');
        node.textContent = '✦';
        await delay(550);
        node.classList.remove('glowing');
        node.textContent = node.id.replace('glow', '');

        // Light connector between this and next node
        if (connectors[i]) {
            connectors[i].classList.add('lit');
        }

        await delay(80);
    }

    await delay(400);
    connectors.forEach(c => c.classList.remove('lit'));
    setCardActive(1, false);
}

// ─────────────────────────────────────────
//  Sequence 2 – Linear Progression
// ─────────────────────────────────────────

function clearSteps() {
    document.querySelectorAll('.step').forEach(s => s.classList.remove('active'));
}

async function sequence_linearChain() {
    setCardActive(2, true);
    const box = document.getElementById('box-linear');

    // Reset
    box.className = 'box';
    box.textContent = 'Idle';
    box.style.transform = '';
    clearSteps();

    await delay(300);

    // Step 1 – Fade in
    document.getElementById('step-fade').classList.add('active');
    box.textContent = 'Fade In';
    box.classList.add('fade-in');
    await delay(900);

    // Step 2 – Scale up
    document.getElementById('step-fade').classList.remove('active');
    document.getElementById('step-scale').classList.add('active');
    box.className = 'box scale-up';
    box.textContent = 'Scale Up';
    await delay(900);

    // Step 3 – Slide right
    document.getElementById('step-scale').classList.remove('active');
    document.getElementById('step-slide').classList.add('active');
    box.className = 'box slide-right';
    box.textContent = '→ Slide';
    await delay(900);

    // Reset
    document.getElementById('step-slide').classList.remove('active');
    box.className = 'box';
    box.textContent = 'Idle';
    await delay(300);

    setCardActive(2, false);
}

// ─────────────────────────────────────────
//  Sequence 3 – Cascade Effect
// ─────────────────────────────────────────

async function sequence_cascadeEffect() {
    setCardActive(3, true);
    const items = document.querySelectorAll('.list-item');

    // Reset
    items.forEach(item => {
        item.classList.remove('visible');
    });

    await delay(200);

    for (const item of items) {
        item.classList.add('visible');
        await delay(200);
    }

    await delay(600);

    // Ripple reset
    for (const item of [...items].reverse()) {
        item.classList.remove('visible');
        await delay(100);
    }

    setCardActive(3, false);
}

// ─────────────────────────────────────────
//  Sequence 4 – Conditional Branching
// ─────────────────────────────────────────

function simulateNetworkCall() {
    return new Promise(resolve => {
        const success = Math.random() > 0.3;
        setTimeout(() => resolve(success), 1400);
    });
}

async function sequence_conditionalBranching() {
    setCardActive(4, true);
    const box = document.getElementById('box-conditional');

    // Reset
    box.className = 'box';
    box.textContent = 'Idle';

    await delay(300);

    // Waiting state
    box.className = 'box waiting';
    box.textContent = 'Fetching…';

    const isSuccess = await simulateNetworkCall();

    box.classList.remove('waiting');

    if (isSuccess) {
        box.classList.add('success');
        box.textContent = '✓ Success';
        await delay(1200);
    } else {
        box.classList.add('error');
        box.textContent = '✗ Failed';
        await delay(1200);
    }

    // Reset back
    box.className = 'box';
    box.textContent = 'Idle';
    await delay(300);

    setCardActive(4, false);
}

// ─────────────────────────────────────────
//  Run All
// ─────────────────────────────────────────

async function runAllSequences() {
    setButtonRunning(true);

    await sequence_glowPattern();
    await delay(800);

    await sequence_linearChain();
    await delay(800);

    await sequence_cascadeEffect();
    await delay(800);

    await sequence_conditionalBranching();

    setButtonRunning(false);
}
