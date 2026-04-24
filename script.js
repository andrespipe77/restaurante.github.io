/* ============================================
   LUMIÈRE RESTAURANT - INTERACTIVITY
   Alta Cocina | Portfolio Piece
   ============================================ */

document.addEventListener('DOMContentLoaded', function() {

    // ============================================
    // UTILS - Safe element selector
    // ============================================
    function $(id) {
        return document.getElementById(id);
    }

    function $$(selector) {
        return document.querySelectorAll(selector);
    }

    function on(el, event, handler) {
        if (el && el.addEventListener) {
            el.addEventListener(event, handler);
        }
    }

    // ============================================
    // PRELOADER FADE IN
    // ============================================
    document.body.style.opacity = '0';
    document.body.style.transition = 'opacity 0.5s ease';
    window.addEventListener('load', function() {
        document.body.style.opacity = '1';
    });

    // ============================================
    // NAVBAR SCROLL EFFECT
    // ============================================
    var navbar = $('navbar');

    function handleScroll() {
        if (!navbar) return;
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    }

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    // ============================================
    // MOBILE MENU TOGGLE
    // ============================================
    var navToggle = $('navToggle');
    var navLinks = $('navLinks');

    if (navToggle && navLinks) {
        on(navToggle, 'click', function() {
            navToggle.classList.toggle('active');
            navLinks.classList.toggle('active');
            document.body.style.overflow = navLinks.classList.contains('active') ? 'hidden' : '';
        });

        // Close mobile menu on link click
        var navLinkItems = navLinks.querySelectorAll('.nav-link');
        navLinkItems.forEach(function(link) {
            on(link, 'click', function() {
                navToggle.classList.remove('active');
                navLinks.classList.remove('active');
                document.body.style.overflow = '';
            });
        });
    }

    // ============================================
    // SMOOTH SCROLL WITH OFFSET
    // ============================================
    var anchorLinks = document.querySelectorAll('a[href^="#"]');
    anchorLinks.forEach(function(anchor) {
        on(anchor, 'click', function(e) {
            e.preventDefault();
            var target = document.querySelector(this.getAttribute('href'));
            if (target) {
                var offset = navbar ? navbar.offsetHeight + 20 : 80;
                var targetPosition = target.getBoundingClientRect().top + window.pageYOffset - offset;
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });

    // ============================================
    // ACTIVE NAV LINK ON SCROLL
    // ============================================
    var sections = document.querySelectorAll('section[id]');
    var allNavLinks = document.querySelectorAll('.nav-link');

    function updateActiveLink() {
        var scrollPos = window.scrollY + (navbar ? navbar.offsetHeight : 70) + 100;

        sections.forEach(function(section) {
            var sectionTop = section.offsetTop;
            var sectionHeight = section.offsetHeight;
            var sectionId = section.getAttribute('id');

            if (scrollPos >= sectionTop && scrollPos < sectionTop + sectionHeight) {
                allNavLinks.forEach(function(link) {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === '#' + sectionId) {
                        link.classList.add('active');
                    }
                });
            }
        });
    }

    window.addEventListener('scroll', updateActiveLink, { passive: true });

    // ============================================
    // SCROLL REVEAL ANIMATIONS
    // ============================================
    var revealElements = document.querySelectorAll('.reveal-up, .reveal-left, .reveal-right, .reveal-scale');

    if ('IntersectionObserver' in window) {
        var revealObserver = new IntersectionObserver(function(entries) {
            entries.forEach(function(entry) {
                if (entry.isIntersecting) {
                    var parent = entry.target.parentElement;
                    var siblings = parent ? parent.querySelectorAll('.reveal-up, .reveal-left, .reveal-right, .reveal-scale') : [];
                    var index = Array.prototype.indexOf.call(siblings, entry.target);
                    var delay = index * 100;

                    setTimeout(function() {
                        entry.target.classList.add('revealed');
                    }, delay);

                    revealObserver.unobserve(entry.target);
                }
            });
        }, {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        });

        revealElements.forEach(function(el) {
            revealObserver.observe(el);
        });
    } else {
        // Fallback: show all elements immediately
        revealElements.forEach(function(el) {
            el.classList.add('revealed');
        });
    }

    // ============================================
    // COUNTER ANIMATION
    // ============================================
    var statNumbers = document.querySelectorAll('.stat-number');

    if ('IntersectionObserver' in window) {
        var counterObserver = new IntersectionObserver(function(entries) {
            entries.forEach(function(entry) {
                if (entry.isIntersecting) {
                    var target = parseInt(entry.target.getAttribute('data-target'), 10);
                    var duration = 2000;
                    var startTime = null;

                    function updateCounter(currentTime) {
                        if (!startTime) startTime = currentTime;
                        var elapsed = currentTime - startTime;
                        var progress = Math.min(elapsed / duration, 1);
                        var easeOut = 1 - Math.pow(1 - progress, 4);
                        var current = Math.floor(easeOut * target);

                        entry.target.textContent = current;

                        if (progress < 1) {
                            requestAnimationFrame(updateCounter);
                        } else {
                            entry.target.textContent = target;
                        }
                    }

                    requestAnimationFrame(updateCounter);
                    counterObserver.unobserve(entry.target);
                }
            });
        }, { threshold: 0.5 });

        statNumbers.forEach(function(stat) {
            counterObserver.observe(stat);
        });
    } else {
        statNumbers.forEach(function(stat) {
            var target = stat.getAttribute('data-target');
            if (target) stat.textContent = target;
        });
    }

    // ============================================
    // MENU TABS
    // ============================================
    var menuTabs = document.querySelectorAll('.menu-tab');
    var menuCategories = document.querySelectorAll('.menu-category');

    menuTabs.forEach(function(tab) {
        on(tab, 'click', function() {
            var category = tab.getAttribute('data-category');

            // Update tabs
            menuTabs.forEach(function(t) {
                t.classList.remove('active');
            });
            tab.classList.add('active');

            // Update categories
            menuCategories.forEach(function(cat) {
                cat.classList.remove('active');
                if (cat.getAttribute('data-category') === category) {
                    cat.classList.add('active');
                }
            });
        });
    });

    // ============================================
    // TESTIMONIALS SLIDER
    // ============================================
    var track = document.querySelector('.testimonials-track');
    var cards = document.querySelectorAll('.testimonial-card');
    var prevBtn = $('prevBtn');
    var nextBtn = $('nextBtn');
    var dots = document.querySelectorAll('.dot');
    var slider = $('testimonialsSlider');

    var currentSlide = 0;
    var totalSlides = cards.length;
    var autoSlideInterval = null;

    function goToSlide(index) {
        if (totalSlides === 0) return;
        if (index < 0) index = totalSlides - 1;
        if (index >= totalSlides) index = 0;

        currentSlide = index;
        if (track) {
            track.style.transform = 'translateX(-' + (currentSlide * 100) + '%)';
        }

        dots.forEach(function(dot, i) {
            dot.classList.toggle('active', i === currentSlide);
        });
    }

    if (prevBtn) {
        on(prevBtn, 'click', function() {
            goToSlide(currentSlide - 1);
        });
    }

    if (nextBtn) {
        on(nextBtn, 'click', function() {
            goToSlide(currentSlide + 1);
        });
    }

    dots.forEach(function(dot, index) {
        on(dot, 'click', function() {
            goToSlide(index);
        });
    });

    // Auto-slide
    if (totalSlides > 0) {
        autoSlideInterval = setInterval(function() {
            goToSlide(currentSlide + 1);
        }, 6000);
    }

    // Pause on hover
    if (slider) {
        on(slider, 'mouseenter', function() {
            if (autoSlideInterval) {
                clearInterval(autoSlideInterval);
                autoSlideInterval = null;
            }
        });
        on(slider, 'mouseleave', function() {
            if (!autoSlideInterval && totalSlides > 0) {
                autoSlideInterval = setInterval(function() {
                    goToSlide(currentSlide + 1);
                }, 6000);
            }
        });
    }

    // Touch/swipe support
    var touchStartX = 0;
    var touchEndX = 0;

    if (slider) {
        on(slider, 'touchstart', function(e) {
            touchStartX = e.changedTouches[0].screenX;
        }, { passive: true });

        on(slider, 'touchend', function(e) {
            touchEndX = e.changedTouches[0].screenX;
            var diff = touchStartX - touchEndX;
            if (Math.abs(diff) > 50) {
                if (diff > 0) {
                    goToSlide(currentSlide + 1);
                } else {
                    goToSlide(currentSlide - 1);
                }
            }
        }, { passive: true });
    }

    // ============================================
    // RESERVATION FORM
    // ============================================
    var reservationForm = $('reservationForm');
    var successModal = $('successModal');
    var closeModalBtn = $('closeModal');
    var dateInput = $('fecha');

    // Set minimum date to today
    if (dateInput) {
        var today = new Date().toISOString().split('T')[0];
        dateInput.setAttribute('min', today);
    }

    if (reservationForm) {
        on(reservationForm, 'submit', function(e) {
            e.preventDefault();

            var submitBtn = reservationForm.querySelector('button[type="submit"]');
            var originalText = submitBtn ? submitBtn.innerHTML : '';

            if (submitBtn) {
                submitBtn.innerHTML = '<span>Procesando...</span>';
                submitBtn.disabled = true;
            }

            setTimeout(function() {
                if (successModal) {
                    successModal.classList.add('active');
                }
                if (submitBtn) {
                    submitBtn.innerHTML = originalText;
                    submitBtn.disabled = false;
                }
                reservationForm.reset();
            }, 1500);
        });
    }

    if (closeModalBtn && successModal) {
        on(closeModalBtn, 'click', function() {
            successModal.classList.remove('active');
        });

        on(successModal, 'click', function(e) {
            if (e.target === successModal) {
                successModal.classList.remove('active');
            }
        });
    }

    // ============================================
    // PARALLAX EFFECT ON HERO
    // ============================================
    var heroBg = document.querySelector('.hero-bg');

    if (heroBg) {
        window.addEventListener('scroll', function() {
            var scrolled = window.pageYOffset;
            if (scrolled < window.innerHeight) {
                heroBg.style.transform = 'scale(1.1) translateY(' + (scrolled * 0.3) + 'px)';
            }
        }, { passive: true });
    }

    // ============================================
    // NEWSLETTER FORM
    // ============================================
    var newsletterForm = document.querySelector('.newsletter-form');

    if (newsletterForm) {
        on(newsletterForm, 'submit', function(e) {
            e.preventDefault();
            var input = newsletterForm.querySelector('input');
            var btn = newsletterForm.querySelector('button');

            if (btn) {
                btn.textContent = '✓';
                btn.style.background = '#4ade80';
            }
            if (input) {
                input.value = '';
                input.placeholder = '¡Gracias por suscribirte!';
            }

            setTimeout(function() {
                if (btn) {
                    btn.textContent = '→';
                    btn.style.background = '';
                }
                if (input) {
                    input.placeholder = 'Tu email';
                }
            }, 3000);
        });
    }

    // ============================================
    // HIDE SCROLL INDICATOR ON SCROLL
    // ============================================
    var scrollIndicator = document.querySelector('.scroll-indicator');

    if (scrollIndicator) {
        window.addEventListener('scroll', function() {
            if (window.scrollY > 100) {
                scrollIndicator.style.opacity = '0';
                scrollIndicator.style.pointerEvents = 'none';
            } else {
                scrollIndicator.style.opacity = '1';
                scrollIndicator.style.pointerEvents = 'auto';
            }
        }, { passive: true });
    }

    // ============================================
    // GALLERY LIGHTBOX
    // ============================================
    var galleryItems = document.querySelectorAll('.gallery-item');

    galleryItems.forEach(function(item) {
        on(item, 'click', function() {
            var img = item.querySelector('img');
            var overlay = item.querySelector('.gallery-overlay span');
            var caption = overlay ? overlay.textContent : '';

            if (!img) return;

            // Create lightbox
            var lightbox = document.createElement('div');
            lightbox.className = 'modal active';
            lightbox.style.zIndex = '3000';

            var lightboxInner = document.createElement('div');
            lightboxInner.style.position = 'relative';
            lightboxInner.style.maxWidth = '90vw';
            lightboxInner.style.maxHeight = '90vh';

            var lightboxImg = document.createElement('img');
            lightboxImg.src = img.src;
            lightboxImg.alt = caption || '';
            lightboxImg.style.maxWidth = '100%';
            lightboxImg.style.maxHeight = '85vh';
            lightboxImg.style.borderRadius = '4px';
            lightboxImg.style.display = 'block';
            lightboxInner.appendChild(lightboxImg);

            if (caption) {
                var lightboxCaption = document.createElement('p');
                lightboxCaption.textContent = caption;
                lightboxCaption.style.textAlign = 'center';
                lightboxCaption.style.marginTop = '16px';
                lightboxCaption.style.color = '#8a8580';
                lightboxCaption.style.fontFamily = "'Cormorant Garamond', Georgia, serif";
                lightboxCaption.style.fontSize = '1.2rem';
                lightboxInner.appendChild(lightboxCaption);
            }

            var closeBtn = document.createElement('button');
            closeBtn.textContent = '✕';
            closeBtn.style.position = 'absolute';
            closeBtn.style.top = '-40px';
            closeBtn.style.right = '0';
            closeBtn.style.background = 'none';
            closeBtn.style.border = 'none';
            closeBtn.style.color = '#fff';
            closeBtn.style.fontSize = '1.5rem';
            closeBtn.style.cursor = 'pointer';
            lightboxInner.appendChild(closeBtn);

            lightbox.appendChild(lightboxInner);
            document.body.appendChild(lightbox);
            document.body.style.overflow = 'hidden';

            function closeLightbox() {
                if (lightbox.parentNode) {
                    lightbox.parentNode.removeChild(lightbox);
                }
                document.body.style.overflow = '';
            }

            on(lightbox, 'click', function(e) {
                if (e.target === lightbox || e.target === closeBtn) {
                    closeLightbox();
                }
            });
        });
    });

});
