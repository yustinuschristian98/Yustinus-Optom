document.addEventListener('DOMContentLoaded', () => {
    const WA_PHONE = '6285655566092';

    // 1. Navbar scroll effect
    const navbar = document.getElementById('navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 30) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // 2. Mobile menu toggle
    const mobileMenuBtn = document.getElementById('mobile-menu-btn');
    const navLinks = document.getElementById('nav-links');

    if (mobileMenuBtn && navLinks) {
        mobileMenuBtn.addEventListener('click', () => {
            navLinks.classList.toggle('open');
            const icon = mobileMenuBtn.querySelector('i');
            icon.classList.toggle('fa-bars');
            icon.classList.toggle('fa-xmark');
        });

        document.querySelectorAll('.nav-links a').forEach(link => {
            link.addEventListener('click', () => {
                navLinks.classList.remove('open');
                const icon = mobileMenuBtn.querySelector('i');
                icon.classList.add('fa-bars');
                icon.classList.remove('fa-xmark');
            });
        });
    }

    // 3. Interactive Skills Filter Tabs
    const tabBtns = document.querySelectorAll('.tab-btn');
    const skillCards = document.querySelectorAll('.skill-card');

    tabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            tabBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            const filter = btn.getAttribute('data-filter');
            skillCards.forEach(card => {
                if (filter === 'all' || card.getAttribute('data-category') === filter) {
                    card.classList.remove('hidden');
                } else {
                    card.classList.add('hidden');
                }
            });
        });
    });

    // 4. Copy Email to Clipboard
    const copyEmailBtn = document.getElementById('copy-email-btn');
    const copyText = document.getElementById('copy-text');

    if (copyEmailBtn && copyText) {
        copyEmailBtn.addEventListener('click', () => {
            const email = copyEmailBtn.getAttribute('data-email');
            navigator.clipboard.writeText(email).then(() => {
                copyText.textContent = 'Email Tersalin!';
                setTimeout(() => {
                    copyText.textContent = 'Salin Email';
                }, 2500);
            });
        });
    }

    // 5. WhatsApp Message Picker Modal
    const waModal = document.getElementById('wa-modal');
    const waCloseBtn = document.getElementById('wa-close-btn');
    const waPresetBtns = document.querySelectorAll('.wa-preset-btn');
    const waTextarea = document.getElementById('wa-custom-message');
    const waSendLink = document.getElementById('wa-send-link');
    const waCopyMsgBtn = document.getElementById('wa-copy-msg-btn');
    const waCopyMsgText = document.getElementById('wa-copy-msg-text');
    const openWaModalBtns = document.querySelectorAll('.open-wa-modal');

    function updateWaSendHref() {
        if (!waTextarea || !waSendLink) return;
        const text = waTextarea.value.trim();
        const encoded = encodeURIComponent(text);
        waSendLink.href = text
            ? `https://wa.me/${WA_PHONE}?text=${encoded}`
            : `https://wa.me/${WA_PHONE}`;
    }

    function openWaModal(presetKey) {
        if (!waModal || !waTextarea) return;

        let targetIndex = 0;
        if (presetKey === 'konsultasi') targetIndex = 2;
        if (presetKey === 'rekrutmen') targetIndex = 0;

        waPresetBtns.forEach((btn, idx) => {
            const isSelected = idx === targetIndex;
            btn.classList.toggle('active', isSelected);
            if (isSelected) {
                waTextarea.value = btn.getAttribute('data-message') || '';
            }
        });

        updateWaSendHref();
        waModal.classList.add('open');
        waModal.setAttribute('aria-hidden', 'false');
    }

    function closeWaModal() {
        if (!waModal) return;
        waModal.classList.remove('open');
        waModal.setAttribute('aria-hidden', 'true');
    }

    openWaModalBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            openWaModal(btn.getAttribute('data-preset'));
        });
    });

    waPresetBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            waPresetBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            waTextarea.value = btn.getAttribute('data-message') || '';
            updateWaSendHref();
        });
    });

    if (waTextarea) {
        waTextarea.addEventListener('input', () => {
            waPresetBtns.forEach(b => b.classList.remove('active'));
            updateWaSendHref();
        });
    }

    if (waCloseBtn) {
        waCloseBtn.addEventListener('click', closeWaModal);
    }

    if (waModal) {
        waModal.addEventListener('click', (e) => {
            if (e.target === waModal) {
                closeWaModal();
            }
        });
    }

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && waModal && waModal.classList.contains('open')) {
            closeWaModal();
        }
    });

    if (waCopyMsgBtn && waTextarea && waCopyMsgText) {
        waCopyMsgBtn.addEventListener('click', () => {
            navigator.clipboard.writeText(waTextarea.value).then(() => {
                waCopyMsgText.textContent = 'Teks Tersalin!';
                setTimeout(() => {
                    waCopyMsgText.textContent = 'Salin Teks';
                }, 2000);
            });
        });
    }

    // 6. Scroll Reveal Animation (IntersectionObserver)
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.12 });

    document.querySelectorAll('.fade-in').forEach(el => observer.observe(el));
});
