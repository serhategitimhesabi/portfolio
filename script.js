/* ═══════════════════════════════════════════════════════
   SERHAT YAZICI — Editorial Portfolio Interactions
   Live Bursa Clock · Case Study & Cert Modals · Nav · Toast
   ═══════════════════════════════════════════════════════ */

document.addEventListener('DOMContentLoaded', () => {
    'use strict';

    // ── 1. Live Bursa Time (Europe/Istanbul, UTC+3) ──
    const clockEl = document.getElementById('bursaClock');
    const updateClock = () => {
        if (!clockEl) return;
        const now = new Date();
        clockEl.textContent = now.toLocaleTimeString('tr-TR', {
            timeZone: 'Europe/Istanbul',
            hour: '2-digit',
            minute: '2-digit',
            second: '2-digit',
            hour12: false
        });
    };
    updateClock();
    setInterval(updateClock, 1000);

    // ── 2. Mobile Navigation Drawer & Active Pill State ──
    const mobileMenuBtn = document.getElementById('mobileMenuBtn');
    const navPillGroup = document.getElementById('navPillGroup');
    const navLinks = document.querySelectorAll('.nav-pill');

    if (mobileMenuBtn && navPillGroup) {
        mobileMenuBtn.addEventListener('click', () => {
            const isOpen = navPillGroup.classList.toggle('open');
            mobileMenuBtn.setAttribute('aria-expanded', String(isOpen));
            const icon = mobileMenuBtn.querySelector('i');
            if (icon) {
                icon.className = isOpen ? 'fas fa-times' : 'fas fa-bars';
            }
        });

        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                navLinks.forEach(l => l.classList.remove('active'));
                link.classList.add('active');
                navPillGroup.classList.remove('open');
                mobileMenuBtn.setAttribute('aria-expanded', 'false');
                const icon = mobileMenuBtn.querySelector('i');
                if (icon) icon.className = 'fas fa-bars';
            });
        });

        document.addEventListener('click', (e) => {
            if (
                navPillGroup.classList.contains('open') &&
                !navPillGroup.contains(e.target) &&
                !mobileMenuBtn.contains(e.target)
            ) {
                navPillGroup.classList.remove('open');
                mobileMenuBtn.setAttribute('aria-expanded', 'false');
                const icon = mobileMenuBtn.querySelector('i');
                if (icon) icon.className = 'fas fa-bars';
            }
        });
    }

    // Floating sticky navbar on scroll + active section tracking
    const sectionTargets = Array.from(navLinks)
        .map(link => {
            const id = link.getAttribute('href');
            return id && id.startsWith('#') ? { link, el: document.querySelector(id) } : null;
        })
        .filter(item => item && item.el);

    const handleScrollNav = () => {
        const y = window.scrollY || window.pageYOffset;
        const floating = y > 90;
        if (navPillGroup) navPillGroup.classList.toggle('is-floating', floating);
        if (mobileMenuBtn) mobileMenuBtn.classList.toggle('is-floating', floating);

        let current = sectionTargets[0];
        const triggerY = y + 220;
        for (const item of sectionTargets) {
            if (item.el.offsetTop <= triggerY) {
                current = item;
            }
        }
        if (current) {
            navLinks.forEach(l => l.classList.toggle('active', l === current.link));
        }
    };

    window.addEventListener('scroll', handleScrollNav, { passive: true });
    handleScrollNav();

    // ── 3. Project Case Study Data & Modal ──
    const PROJECTS = {
        bizbize: {
            category: 'Full-Stack Web App',
            title: 'BizBize — Çiftlere Özel Kapalı Devre Web Uygulaması',
            preview: 'contents/project1.png',
            desc: 'Standart sosyal medyanın karmaşasından uzak, yalnızca iki kişiye özel anı biriktirme, zaman kapsülü, günün sorusu ve karar çarkı sunan mobil öncelikli kapalı devre web platformu.',
            challenge: 'Kullanıcı gizliliğini ön planda tutan, davet tabanlı kapalı devre bir sistem kurulması ve akıcı bir mobil anı paylaşımı altyapısının oluşturulması.',
            solution: 'Oturum tabanlı güvenli eşleştirme mekanizması, SQLite ile hafif ve taşınabilir veritabanı mimarisi, mobile-first responsive tasarım yaklaşımı.',
            arch: 'PHP back-end ile modüler servis yapısı, SQLite veritabanı ve vanilla JavaScript ile dinamik ön yüz etkileşimleri.',
            stack: ['PHP', 'SQLite', 'HTML5 / CSS3', 'JavaScript', 'UI/UX'],
            github: 'https://github.com/serhategitimhesabi'
        },
        bafmobilya: {
            category: 'Kurumsal Web & Canlı Yayın',
            title: 'Baf Mobilya — Kurumsal Web Sitesi',
            preview: 'contents/bussines1.png',
            desc: 'Markanın ürün gamını modern bir arayüzle sergileyebileceği, mobil cihazlarla tam uyumlu, hızlı yüklenen kurumsal web sitesi tasarlandı ve canlı sunucuya taşındı.',
            stack: ['HTML5', 'CSS3', 'JavaScript', 'Responsive UI', 'cPanel'],
            live: 'https://www.bafmobilya.com/'
        },
        cidokafe: {
            category: 'Marka Web & Dijital Menü',
            title: 'Cido Butik Kafe — Kurumsal Web & Menü Arayüzü',
            preview: 'contents/bussines2.png',
            desc: 'Butik kafenin sıcak marka kimliğini dijital ortama taşıyan, müşterilerin mobilden hızlıca inceleyebileceği kurumsal tanıtım ve dijital menü arayüzü.',
            stack: ['UI/UX Tasarım', 'HTML5 / CSS3', 'Responsive Menü', 'JavaScript'],
            live: 'https://cidobutikcafe.com/'
        },
        kulahaber: {
            category: 'Back-End & Yönetim Paneli',
            title: 'Kula Haber — İçerik Yönetim Sistemi (CMS)',
            desc: 'Yerel haber akışının hızlı ve hatasız yönetilebilmesi için kategori, yazar ve içerik kontrolünü tek merkezden sağlayan özel yönetim paneli.',
            challenge: 'Çoklu içerik türlerinin kategori ve yazar bazında etkili yönetimi, hızlı CRUD operasyonları ve güvenli veri işleme.',
            solution: 'Modüler CRUD paneli mimarisi, normalleştirilmiş ilişkisel veritabanı tasarımı ve Bootstrap ile pratik yönetim arayüzü.',
            arch: 'PHP back-end, MySQL ilişkisel veritabanı ve Bootstrap tabanlı yönetim paneli.',
            stack: ['PHP', 'MySQL', 'CRUD Mimarisi', 'Bootstrap'],
            github: 'https://github.com/serhategitimhesabi'
        },
        bookora: {
            category: 'Web Uygulaması',
            title: 'Bookora Konsepti — Dijital Hikaye ve Kitap Platformu',
            desc: 'Kullanıcıların dijital içerik ve hikayelerini paylaşabildiği, okuma deneyimini merkeze alan dinamik web platformu mimarisi.',
            challenge: 'Dinamik içerik akışı yönetimi, kullanıcı etkileşim altyapısı ve ölçeklenebilir platform mimarisi kurulması.',
            solution: 'ASP.NET MVC deseni ile katmanlı mimari yaklaşımı, SQL tabanlı ilişkisel veri yönetimi ve sade okuma arayüzü.',
            arch: 'ASP.NET MVC, C# iş katmanı, SQL Server veritabanı ve sunucu taraflı görünüm motoru.',
            stack: ['ASP.NET', 'C#', 'SQL', 'Modern UI'],
            github: 'https://github.com/serhategitimhesabi'
        },
        campusportfolio: {
            category: 'Öğrenci Platformu Konsepti',
            title: 'CampusPortfolio — Üniversite Yaşamının Dijital Vitrini',
            preview: 'contents/project2.jfif',
            desc: 'Üniversite öğrencilerinin projelerini, becerilerini, kulüp etkinliklerini ve kariyer adımlarını tek bir dijital portfolyoda toplayıp sergilemesini amaçlayan platform konsepti.',
            challenge: 'Farklı disiplinlerden öğrencilerin projelerini görsel açıdan tutarlı ve işverenler tarafından kolayca taranabilir biçimde sunması.',
            solution: 'Kart tabanlı portfolyo vitrini, beceri etiketleme sistemi ve görsel odaklı sade profil hiyerarşisi tasarlandı.',
            arch: 'Modüler ön yüz bileşen yapısı, responsive grid sistemi ve yapılandırılmış profil veri şeması.',
            stack: ['UI/UX Tasarım', 'HTML5 / CSS3', 'Figma', 'Konsept Mimari'],
            github: 'https://github.com/serhategitimhesabi'
        },
        budgetify: {
            category: 'Finans & Yönetim Paneli',
            title: 'Budgetify — Kişisel Bütçe & Finansal Analiz Paneli',
            preview: 'contents/project3.jfif',
            desc: 'Kullanıcıların gelir ve gider dağılımlarını grafiklerle takip edebildiği, veri yedekleme, akıllı raporlama ve net bakiye özeti sunan yönetim paneli.',
            challenge: 'Karmaşık finansal hareketlerin tek bakışta anlaşılır grafiklere ve mobil uyumlu özet kartlara dönüştürülmesi.',
            solution: 'Halka grafik tabanlı gelir/gider görselleştirmesi, hızlı işlem kaydı ve tek noktadan kontrol sağlayan sade admin arayüzü.',
            arch: 'PHP sunucu katmanı, ilişkisel veritabanı kayıtları ve dinamik veri görselleştirme arayüzü.',
            stack: ['PHP', 'Dashboard UI', 'Analitik Grafikler', 'Veri Yedekleme'],
            github: 'https://github.com/serhategitimhesabi'
        }
    };

    const projectModal = document.getElementById('projectModal');
    const certModal = document.getElementById('certModal');
    const contactModal = document.getElementById('contactModal');
    const refsModal = document.getElementById('refsModal');

    const pmPreviewWrap = document.getElementById('pmPreviewWrap');
    const pmPreviewImg = document.getElementById('pmPreviewImg');
    const pmCat = document.getElementById('pmCat');
    const pmTitle = document.getElementById('pmTitle');
    const pmDesc = document.getElementById('pmDesc');
    const pmChallenge = document.getElementById('pmChallenge');
    const pmSolution = document.getElementById('pmSolution');
    const pmArch = document.getElementById('pmArch');
    const pmStack = document.getElementById('pmStack');
    const pmActions = document.getElementById('pmActions');

    const certModalTitle = document.getElementById('certModalTitle');
    const certModalImg = document.getElementById('certModalImg');

    const openModal = (modal) => {
        if (!modal) return;
        modal.classList.add('active');
        document.body.style.overflow = 'hidden';
    };

    const closeAllModals = () => {
        [projectModal, certModal, contactModal, refsModal].forEach(m => {
            if (m) m.classList.remove('active');
        });
        document.body.style.overflow = '';
    };

    document.querySelectorAll('[data-project-id]').forEach(btn => {
        btn.addEventListener('click', () => {
            const data = PROJECTS[btn.dataset.projectId];
            if (!data) return;

            if (data.preview && pmPreviewWrap && pmPreviewImg) {
                pmPreviewImg.src = data.preview;
                pmPreviewImg.alt = data.title;
                pmPreviewWrap.hidden = false;
            } else if (pmPreviewWrap) {
                pmPreviewWrap.hidden = true;
            }

            pmCat.textContent = data.category;
            pmTitle.textContent = data.title;
            pmDesc.textContent = data.desc;

            [
                [pmChallenge, data.challenge],
                [pmSolution, data.solution],
                [pmArch, data.arch]
            ].forEach(([el, val]) => {
                if (!el) return;
                const block = el.closest('.modal-block');
                if (val) {
                    el.textContent = val;
                    if (block) block.hidden = false;
                } else {
                    el.textContent = '';
                    if (block) block.hidden = true;
                }
            });

            pmStack.innerHTML = '';
            data.stack.forEach(tech => {
                const span = document.createElement('span');
                span.textContent = tech;
                pmStack.appendChild(span);
            });

            pmActions.innerHTML = '';
            if (data.live) {
                const liveBtn = document.createElement('a');
                liveBtn.href = data.live;
                liveBtn.target = '_blank';
                liveBtn.rel = 'noopener noreferrer';
                liveBtn.className = 'cta-pill cta-pill--light cta-pill--sm';
                liveBtn.innerHTML = '<span>Canlı Siteyi Aç</span> <span class="cta-arrow cta-arrow--accent"><i class="fas fa-arrow-up-right-from-square"></i></span>';
                pmActions.appendChild(liveBtn);
            }
            if (data.github) {
                const gitBtn = document.createElement('a');
                gitBtn.href = data.github;
                gitBtn.target = '_blank';
                gitBtn.rel = 'noopener noreferrer';
                gitBtn.className = 'cta-pill cta-pill--glass cta-pill--sm';
                gitBtn.innerHTML = '<i class="fab fa-github"></i> <span>GitHub Deposu</span>';
                pmActions.appendChild(gitBtn);
            }

            openModal(projectModal);
        });
    });

    // Certificate Lightbox
    document.querySelectorAll('[data-cert-img]').forEach(btn => {
        btn.addEventListener('click', () => {
            const imgSrc = btn.dataset.certImg;
            const title = btn.dataset.certTitle || 'Sertifika';
            if (!imgSrc || !certModalImg || !certModalTitle) return;

            certModalTitle.textContent = title;
            certModalImg.src = imgSrc;
            certModalImg.alt = title;
            openModal(certModal);
        });
    });

    document.querySelectorAll('[data-open-contact]').forEach(btn => {
        btn.addEventListener('click', () => openModal(contactModal));
    });

    document.querySelectorAll('[data-open-refs]').forEach(btn => {
        btn.addEventListener('click', () => openModal(refsModal));
    });

    ['pmClose', 'certClose', 'cmClose', 'rmClose'].forEach(id => {
        const el = document.getElementById(id);
        if (el) el.addEventListener('click', closeAllModals);
    });

    [projectModal, certModal, contactModal, refsModal].forEach(modal => {
        if (!modal) return;
        modal.addEventListener('click', (e) => {
            if (e.target === modal) closeAllModals();
        });
    });

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') closeAllModals();
    });

    // ── 4. Clipboard & Toast ──
    const toast = document.getElementById('toast');
    const toastMsg = document.getElementById('toastMsg');
    let toastTimer;

    const showToast = (msg) => {
        if (!toast || !toastMsg) return;
        toastMsg.textContent = msg;
        toast.classList.add('show');
        clearTimeout(toastTimer);
        toastTimer = setTimeout(() => toast.classList.remove('show'), 2400);
    };

    const copyText = async (text) => {
        try {
            await navigator.clipboard.writeText(text);
        } catch {
            const ta = document.createElement('textarea');
            ta.value = text;
            ta.style.position = 'fixed';
            ta.style.opacity = '0';
            document.body.appendChild(ta);
            ta.select();
            document.execCommand('copy');
            document.body.removeChild(ta);
        }
    };

    document.querySelectorAll('.copy-email-btn').forEach(btn => {
        btn.addEventListener('click', async () => {
            const email = btn.dataset.email;
            if (!email) return;
            await copyText(email);
            showToast('E-posta adresi kopyalandı!');
        });
    });

    // ── 5. Scroll Reveal Animations ──
    const revealEls = document.querySelectorAll('.reveal');
    if ('IntersectionObserver' in window) {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('is-visible');
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.08 });

        revealEls.forEach(el => observer.observe(el));
    } else {
        revealEls.forEach(el => el.classList.add('is-visible'));
    }
});
