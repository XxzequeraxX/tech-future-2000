/* ================================================
   TECH FUTURE 2000 — SCRIPT.JS
   Retro 2000s Cyber Interactivity
   ================================================ */

'use strict';

/* ---- TICKER ---- */
const TICKER_MESSAGES = [
    'ZARA VEX confirmed as KEYNOTE speaker.',
    'Early access passes selling fast — only 87 remaining.',
    'MARCUS BYTE to demo live P2P network breach.',
    'DR. LYRA CIPHER bringing classified quantum research.',
    'Venue: Silicon Nexus Convention Center — Sector 7.',
    'TECH FUTURE 2000 — August 15, 2000.',
    'Hack the future. Rewrite the rules.',
    'VIP lounge access: invite-only. Register now to qualify.',
];

let tickerIndex = 0;

function initTicker() {
    const el = document.getElementById('ticker-content');
    if (!el) return;

    function show(msg) {
        el.style.opacity = '0';
        setTimeout(() => {
            el.textContent = msg;
            el.style.transition = 'opacity 0.6s ease';
            el.style.opacity = '1';
        }, 400);
    }

    show(TICKER_MESSAGES[0]);
    setInterval(() => {
        tickerIndex = (tickerIndex + 1) % TICKER_MESSAGES.length;
        show(TICKER_MESSAGES[tickerIndex]);
    }, 4500);
}

/* ---- ANIMATED COUNTER ---- */
function animateCounter(el, target, duration = 1600) {
    const start = performance.now();
    const update = (now) => {
        const elapsed = now - start;
        const progress = Math.min(elapsed / duration, 1);
        // easeOutExpo
        const eased = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);
        el.textContent = Math.floor(eased * target);
        if (progress < 1) requestAnimationFrame(update);
        else el.textContent = target;
    };
    requestAnimationFrame(update);
}

function initCounters() {
    const counters = document.querySelectorAll('.stat-number[data-target]');
    if (!counters.length) return;

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const el = entry.target;
                const target = parseInt(el.dataset.target, 10);
                animateCounter(el, target);
                observer.unobserve(el);
            }
        });
    }, { threshold: 0.5 });

    counters.forEach(c => observer.observe(c));
}

/* ---- NAVBAR SCROLL EFFECT ---- */
function initNavbar() {
    const navbar = document.querySelector('.navbar');
    if (!navbar) return;

    window.addEventListener('scroll', () => {
        if (window.scrollY > 60) {
            navbar.style.borderBottomColor = 'rgba(255, 0, 60, 0.8)';
            navbar.style.boxShadow = '0 0 20px rgba(255, 0, 60, 0.25)';
        } else {
            navbar.style.borderBottomColor = 'rgba(255, 0, 60, 0.5)';
            navbar.style.boxShadow = 'none';
        }
    }, { passive: true });
}

/* ---- ACTIVE NAV LINK (SCROLL SPY) ---- */
function initScrollSpy() {
    const sections = document.querySelectorAll('section[id], header[id]');
    const navLinks = document.querySelectorAll('.nav-link');

    if (!sections.length || !navLinks.length) return;

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${entry.target.id}`) {
                        link.classList.add('active');
                        link.style.color = 'var(--red)';
                        link.style.textShadow = 'var(--glow-sm)';
                    } else {
                        link.style.color = '';
                        link.style.textShadow = '';
                    }
                });
            }
        });
    }, { rootMargin: '-40% 0px -50% 0px' });

    sections.forEach(s => observer.observe(s));
}

/* ---- BACK TO TOP ---- */
function initBackToTop() {
    const btn = document.getElementById('back-to-top');
    if (!btn) return;

    window.addEventListener('scroll', () => {
        if (window.scrollY > 500) {
            btn.hidden = false;
        } else {
            btn.hidden = true;
        }
    }, { passive: true });

    btn.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
}

/* ---- REGISTER FORM ---- */
function initRegisterForm() {
    const form = document.getElementById('register-form');
    const confirmation = document.getElementById('register-confirmation');
    if (!form || !confirmation) return;

    form.addEventListener('submit', (e) => {
        e.preventDefault();

        const name = document.getElementById('reg-name');
        const email = document.getElementById('reg-email');
        const type = document.getElementById('reg-type');

        // Basic validation with visual feedback
        let valid = true;

        [name, email, type].forEach(field => {
            if (!field.value.trim()) {
                field.style.borderColor = '#ff0000';
                field.style.boxShadow = '0 0 8px rgba(255,0,0,0.8)';
                valid = false;
            } else {
                field.style.borderColor = '';
                field.style.boxShadow = '';
            }
        });

        if (!valid) return;

        // Simulate submission
        const submitBtn = document.getElementById('register-submit-btn');
        if (submitBtn) {
            submitBtn.disabled = true;
            submitBtn.querySelector('.btn-text').textContent = 'PROCESSING...';
        }

        setTimeout(() => {
            form.hidden = true;
            confirmation.hidden = false;
        }, 1200);
    });

    // Remove error style on input
    form.querySelectorAll('input, select').forEach(field => {
        field.addEventListener('input', () => {
            field.style.borderColor = '';
            field.style.boxShadow = '';
        });
    });
}

/* ---- TYPING GLITCH EFFECT on hero pre-tag ---- */
function initGlitch() {
    const el = document.querySelector('.hero-pre-tag');
    if (!el) return;

    const texts = [
        '>> INITIALIZING EVENT SEQUENCE...',
        '>> LOADING SPEAKERS MODULE...',
        '>> DECRYPTING LOCATION DATA...',
        '>> ACCESS GRANTED. WELCOME.',
    ];

    let i = 0;
    setInterval(() => {
        i = (i + 1) % texts.length;
        el.textContent = texts[i];
    }, 3500);
}

/* ---- STATUS TEXT ---- */
function initStatusCycle() {
    const el = document.getElementById('status-text');
    if (!el) return;

    const statuses = [
        'SYSTEM ONLINE',
        'UPLINK ACTIVE',
        'SECURE CHANNEL',
        'NODE: SF-07',
        'ENCRYPTING...',
        'SYSTEM ONLINE',
    ];

    let idx = 0;
    setInterval(() => {
        idx = (idx + 1) % statuses.length;
        el.style.opacity = '0';
        setTimeout(() => {
            el.textContent = statuses[idx];
            el.style.transition = 'opacity 0.3s';
            el.style.opacity = '1';
        }, 200);
    }, 3000);
}

/* ---- CARD HOVER SOUND EFFECT (visual pulse substitute) ---- */
function initCardPulse() {
    const cards = document.querySelectorAll('.about-card, .speaker-card');
    cards.forEach(card => {
        card.addEventListener('mouseenter', () => {
            card.style.transition = 'box-shadow 0.25s ease, border-color 0.25s ease, transform 0.25s ease';
        });
    });
}

/* ---- INIT ALL ---- */
document.addEventListener('DOMContentLoaded', () => {
    initTicker();
    initCounters();
    initNavbar();
    initScrollSpy();
    initBackToTop();
    initRegisterForm();
    initGlitch();
    initStatusCycle();
    initCardPulse();

    console.log('%c[TF2000] SYSTEM BOOT COMPLETE', 'color: #ff003c; font-family: monospace; font-size: 14px;');
    console.log('%c>> ALL MODULES ONLINE. WELCOME, OPERATOR.', 'color: #888; font-family: monospace;');
});
