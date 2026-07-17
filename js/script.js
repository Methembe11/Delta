/**
 * Delta Heritage Digital — Multi-Page Interactions
 */
(function () {
    'use strict';

    // ========== DOM (safe lookups) ==========
    var navbar = document.getElementById('navbar');
    var hamburger = document.getElementById('hamburger');
    var mobileNav = document.getElementById('mobileNav');
    var ageGate = document.getElementById('ageGate');
    var lightbox = document.getElementById('lightbox');
    var lightboxImg = document.getElementById('lightboxImg');

    // ========== Age Gate ==========
    if (ageGate) {
        var enterBtn = document.getElementById('ageEnter') || document.getElementById('ageYes');
        var exitBtn = document.getElementById('ageExit') || document.getElementById('ageNo');

        if (enterBtn) {
            enterBtn.addEventListener('click', function () {
                ageGate.classList.add('hidden');
                document.body.style.overflow = '';
                sessionStorage.setItem('ageVerified', '1');
            });
        }
        if (exitBtn) {
            exitBtn.addEventListener('click', function () {
                window.location.href = 'https://www.google.com';
            });
        }
        if (sessionStorage.getItem('ageVerified')) {
            ageGate.classList.add('hidden');
        } else {
            document.body.style.overflow = 'hidden';
        }
    }

    // ========== Navbar Scroll ==========
    function onScroll() {
        if (!navbar) return;
        navbar.classList.toggle('scrolled', window.scrollY > 60);
    }
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    // ========== Active Link Tracking ==========
    function trackActive() {
        var sections = document.querySelectorAll('section[id]');
        var y = window.scrollY + 150;
        sections.forEach(function (s) {
            if (y >= s.offsetTop && y < s.offsetTop + s.offsetHeight) {
                var id = s.getAttribute('id');
                document.querySelectorAll('.navbar__link').forEach(function (a) {
                    a.classList.toggle('active', a.getAttribute('href') === '#' + id);
                });
            }
        });
    }
    window.addEventListener('scroll', trackActive, { passive: true });

    // ========== Mobile Nav ==========
    if (hamburger && mobileNav) {
        hamburger.addEventListener('click', function () {
            var open = mobileNav.classList.toggle('active');
            hamburger.classList.toggle('active');
            hamburger.setAttribute('aria-expanded', open);
            document.body.style.overflow = open ? 'hidden' : '';
        });

        mobileNav.querySelectorAll('.mobile-nav__link').forEach(function (link) {
            link.addEventListener('click', function () {
                mobileNav.classList.remove('active');
                hamburger.classList.remove('active');
                hamburger.setAttribute('aria-expanded', 'false');
                document.body.style.overflow = '';
            });
        });
    }

    // ========== Smooth Scroll ==========
    document.querySelectorAll('a[href^="#"]').forEach(function (a) {
        a.addEventListener('click', function (e) {
            var href = this.getAttribute('href');
            if (href === '#') return;
            e.preventDefault();
            var target = document.querySelector(href);
            if (target) {
                var offset = 80;
                window.scrollTo({
                    top: target.getBoundingClientRect().top + window.pageYOffset - offset,
                    behavior: 'smooth'
                });
            }
        });
    });

    // ========== Scroll Reveal ==========
    if ('IntersectionObserver' in window) {
        var revealObs = new IntersectionObserver(function (entries) {
            entries.forEach(function (e) {
                if (e.isIntersecting) {
                    e.target.classList.add('visible');
                    revealObs.unobserve(e.target);
                }
            });
        }, { threshold: 0.08, rootMargin: '0px 0px -40px 0px' });

        document.querySelectorAll('.reveal, .reveal-left, .reveal-right, .reveal-stagger').forEach(function (el) {
            revealObs.observe(el);
        });
    } else {
        document.querySelectorAll('.reveal, .reveal-left, .reveal-right, .reveal-stagger').forEach(function (el) {
            el.classList.add('visible');
        });
    }

    // ========== Hero Parallax ==========
    var heroBg = document.querySelector('.hero__bg img');
    if (heroBg) {
        window.addEventListener('scroll', function () {
            var y = window.scrollY;
            if (y < window.innerHeight) {
                heroBg.style.transform = 'scale(1.05) translateY(' + (y * 0.12) + 'px)';
            }
        }, { passive: true });
    }

    // ========== Page Hero Parallax ==========
    var pageHeroBg = document.querySelector('.page-hero__bg img');
    if (pageHeroBg) {
        window.addEventListener('scroll', function () {
            var y = window.scrollY;
            if (y < window.innerHeight) {
                pageHeroBg.style.transform = 'scale(1.05) translateY(' + (y * 0.12) + 'px)';
            }
        }, { passive: true });
    }

    // ========== Hero Loaded Animation ==========
    window.addEventListener('load', function () {
        var hero = document.querySelector('.hero');
        if (hero) hero.classList.add('loaded');
        var pageHero = document.querySelector('.page-hero');
        if (pageHero) pageHero.classList.add('loaded');

        // Dismiss video loading skeleton
        var skeleton = document.getElementById('heroSkeleton');
        if (skeleton) {
            skeleton.classList.add('loaded');
            setTimeout(function () { skeleton.remove(); }, 700);
        }
    });

    // ========== Video Skeleton Auto-Dismiss ==========
    document.querySelectorAll('.hero__video').forEach(function (video) {
        video.addEventListener('canplay', function () {
            var skeleton = document.getElementById('heroSkeleton');
            if (skeleton && !skeleton.classList.contains('loaded')) {
                skeleton.classList.add('loaded');
                setTimeout(function () { skeleton.remove(); }, 700);
            }
        });
    });

    // ========== Gallery Lightbox ==========
    function openLB(src, alt) {
        if (!lightbox || !lightboxImg) return;
        lightboxImg.src = src;
        lightboxImg.alt = alt || '';
        lightbox.classList.add('active');
        document.body.style.overflow = 'hidden';
    }

    function closeLB() {
        if (!lightbox || !lightboxImg) return;
        lightbox.classList.remove('active');
        lightboxImg.src = '';
        document.body.style.overflow = '';
    }

    document.querySelectorAll('.gallery__item, .cocktail-card, .collection__item').forEach(function (item) {
        item.setAttribute('tabindex', '0');
        item.setAttribute('role', 'button');

        item.addEventListener('click', function () {
            var img = this.querySelector('img');
            if (img) openLB(img.src, img.alt);
        });

        item.addEventListener('keydown', function (e) {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                var img = this.querySelector('img');
                if (img) openLB(img.src, img.alt);
            }
        });
    });

    if (lightbox) {
        var closeBtn = lightbox.querySelector('.lightbox__close');
        if (closeBtn) closeBtn.addEventListener('click', closeLB);
        lightbox.addEventListener('click', function (e) {
            if (e.target === lightbox) closeLB();
        });
    }

    document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape') {
            closeLB();
            if (mobileNav && mobileNav.classList.contains('active')) {
                mobileNav.classList.remove('active');
                hamburger.classList.remove('active');
                hamburger.setAttribute('aria-expanded', 'false');
                document.body.style.overflow = '';
            }
        }
    });

    // ========== Newsletter ==========
    document.querySelectorAll('.newsletter__form').forEach(function (form) {
        form.addEventListener('submit', function (e) {
            e.preventDefault();
            var input = this.querySelector('input');
            var success = this.parentElement.querySelector('.newsletter__success');
            if (input && input.value.trim()) {
                this.style.display = 'none';
                if (success) success.classList.add('active');
            }
        });
    });

    // ========== Contact Form ==========
    var contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', function (e) {
            e.preventDefault();
            var success = document.getElementById('contactSuccess');
            this.style.display = 'none';
            if (success) success.classList.add('active');
        });
    }

    // ========== Horizontal Scroll - Drag to Scroll ==========
    var track = document.querySelector('.products-scroll__track');
    if (track) {
        var isDown = false, startX, scrollL;

        track.addEventListener('mousedown', function (e) {
            isDown = true;
            track.style.cursor = 'grabbing';
            startX = e.pageX - track.offsetLeft;
            scrollL = track.scrollLeft;
        });

        track.addEventListener('mouseleave', function () { isDown = false; track.style.cursor = ''; });
        track.addEventListener('mouseup', function () { isDown = false; track.style.cursor = ''; });

        track.addEventListener('mousemove', function (e) {
            if (!isDown) return;
            e.preventDefault();
            var x = e.pageX - track.offsetLeft;
            track.scrollLeft = scrollL - (x - startX) * 1.5;
        });
    }

})();
