document.addEventListener('DOMContentLoaded', () => {
    const classPhase = document.getElementById('class-phase');
    const choiceButtons = document.querySelectorAll('.enter-btn');
    const backBtn = document.getElementById('back-to-selection');
    const apexBtn = document.getElementById('apex-protocol');
    const viTerminal = document.getElementById('vi-terminal');
    const viText = document.getElementById('vi-text');
    const labelTexts = document.querySelectorAll('.label-text');

    let activePersona = 'developer';

    const insults = {
        developer: [
            `> SCANNING OPERATIVE... 404: COMPETENCE NOT FOUND.`,
            `> YOUR CODE IS SO MESSY, EVEN STACK OVERFLOW GAVE UP ON YOU.`,
            `> I'VE SEEN BETTER LOGIC IN A BROKEN TOASTER.`,
            `> TERMINATING... DON'T BOTHER COMMITTING THIS TRASH.`
        ],
        designer: [
            `> SCANNING OPERATIVE... KERNING IS A DISASTER. GET OUT.`,
            `> USING COMIC SANS WOULD ACTUALLY BE AN UPGRADE FOR YOU.`,
            `> YOUR COLOR PALETTE IS LITERALLY BLINDING ME.`,
            `> 'FINAL_FINAL_v2_REALLY_FINAL'. YOU ARE A DISGRACE TO PIXELS.`
        ]
    };

    // Class Selection Logic
    choiceButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            activePersona = btn.getAttribute('data-type');
            const menuContent = {
                developer: ["SPAGHETTI CODE", "MERGE CONFLICTS", "DEPRECATED LIVES", "FORCE QUIT"],
                designer: ["UNPAID INVOICES", "MISSING FONTS", "PDF_DESTRUCTION", "EXIT DESIGN HELL"]
            };
            
            labelTexts.forEach((label, i) => { label.innerText = menuContent[activePersona][i]; });
            classPhase.classList.add('hidden');
            document.body.className = `theme-${activePersona} unlocked`;
        });
    });

    // Recalibrate / Reset Logic
    backBtn.addEventListener('mouseenter', () => {
        viText.innerText = `> WARNING: RE-CALIBRATION WILL WIPE SESSION. PROCEED?`;
        viTerminal.classList.add('active');
    });
    backBtn.addEventListener('mouseleave', () => viTerminal.classList.remove('active'));
    backBtn.addEventListener('click', () => {
        document.body.classList.remove('unlocked');
        setTimeout(() => {
            document.body.classList.remove('theme-developer', 'theme-designer');
            classPhase.classList.remove('hidden');
        }, 1200); 
    });

    // Apex Student Protocol
    apexBtn.addEventListener('mouseenter', () => {
        viText.innerText = `> PROTOCOL 2026: SCANNING SYLLABUS... TARGET: GEORGIAN RANK #1.`;
        viTerminal.style.borderColor = "#00ff88";
        viTerminal.classList.add('active');
    });
    apexBtn.addEventListener('mouseleave', () => {
        viTerminal.classList.remove('active');
        viTerminal.style.borderColor = ""; 
    });
    apexBtn.addEventListener('click', () => {
        document.body.style.filter = "brightness(1.5) contrast(1.2) hue-rotate(90deg)";
        viText.innerText = `> 2026 ASCENSION COMPLETE. BEST STUDENT DATA SYNCED.`;
        setTimeout(() => { document.body.style.filter = ""; }, 1000);
    });

    // Menu Item Jokes
    document.querySelectorAll('.menu-item').forEach((item) => {
        item.addEventListener('mouseenter', () => {
            const idx = item.getAttribute('data-index');
            if(insults[activePersona][idx]) {
                viText.innerText = insults[activePersona][idx];
                viTerminal.classList.add('active');
            }
        });
        item.addEventListener('mouseleave', () => viTerminal.classList.remove('active'));
    });

    // Countdown Timer (NY 2026)
    const targetDate = new Date(`Jan 1, 2026 00:00:00`).getTime();
    function updateTimer() {
        const now = new Date().getTime();
        const diff = targetDate - now;
        const pad = (n) => String(Math.floor(Math.max(0, n))).padStart(2, '0');
        
        if (diff <= 0) { document.getElementById('timer').innerText = "2026_ACTIVE"; return; }
        
        const d = pad(diff / (1000 * 60 * 60 * 24));
        const h = pad((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const m = pad((diff % (1000 * 60 * 60)) / (1000 * 60));
        const s = pad((diff % (1000 * 60)) / 1000);
        
        document.getElementById('timer').innerText = `${d}:${h}:${m}:${s}`;
    }
    setInterval(updateTimer, 1000);
    updateTimer();
});