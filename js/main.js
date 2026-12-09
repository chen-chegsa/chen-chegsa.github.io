/* ===================================
   ChEGSA - Main JavaScript
   =================================== */

document.addEventListener('DOMContentLoaded', function() {

    // ===========================
    // PRELOADER
    // ===========================
    const preloader = document.getElementById('preloader');
    if (preloader) {
        window.addEventListener('load', function() {
            setTimeout(function() {
                preloader.classList.add('hidden');
                document.body.style.overflow = 'auto';
            }, 1500);
        });

        // Fallback: hide after 3s regardless
        setTimeout(function() {
            preloader.classList.add('hidden');
            document.body.style.overflow = 'auto';
        }, 3000);
    }

    // ===========================
    // STICKY HEADER
    // ===========================
    const header = document.getElementById('main-header');
    let lastScroll = 0;

    window.addEventListener('scroll', function() {
        const currentScroll = window.pageYOffset;

        if (currentScroll > 100) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }

        lastScroll = currentScroll;
    });

    // ===========================
    // MOBILE NAVIGATION
    // ===========================
    const mobileToggle = document.getElementById('mobileToggle');
    const navMenu = document.getElementById('navMenu');

    if (mobileToggle && navMenu) {
        mobileToggle.addEventListener('click', function() {
            this.classList.toggle('active');
            navMenu.classList.toggle('active');
            document.body.style.overflow = navMenu.classList.contains('active') ? 'hidden' : 'auto';
        });

        // Mobile dropdown toggle
        const dropdownItems = document.querySelectorAll('.has-dropdown > a');
        dropdownItems.forEach(function(item) {
            item.addEventListener('click', function(e) {
                if (window.innerWidth <= 992) {
                    e.preventDefault();
                    const parent = this.parentElement;
                    parent.classList.toggle('open');

                    // Close other open dropdowns
                    document.querySelectorAll('.has-dropdown.open').forEach(function(el) {
                        if (el !== parent) {
                            el.classList.remove('open');
                        }
                    });
                }
            });
        });

        // Close menu on link click
        const navLinks = document.querySelectorAll('.dropdown li a');
        navLinks.forEach(function(link) {
            link.addEventListener('click', function() {
                if (window.innerWidth <= 992) {
                    mobileToggle.classList.remove('active');
                    navMenu.classList.remove('active');
                    document.body.style.overflow = 'auto';
                }
            });
        });

        // Close on outside click
        document.addEventListener('click', function(e) {
            if (window.innerWidth <= 992 && navMenu.classList.contains('active')) {
                if (!navMenu.contains(e.target) && !mobileToggle.contains(e.target)) {
                    mobileToggle.classList.remove('active');
                    navMenu.classList.remove('active');
                    document.body.style.overflow = 'auto';
                }
            }
        });
    }

    // ===========================
    // HERO SLIDER
    // ===========================
    const heroSlider = document.getElementById('heroSlider');
    if (heroSlider) {
        const slides = heroSlider.querySelectorAll('.slide');
        const dotsContainer = document.getElementById('sliderDots');
        const prevBtn = document.getElementById('prevSlide');
        const nextBtn = document.getElementById('nextSlide');
        let currentSlide = 0;
        let slideInterval;

        // Create dots
        if (dotsContainer) {
            slides.forEach(function(_, index) {
                const dot = document.createElement('span');
                dot.classList.add('dot');
                if (index === 0) dot.classList.add('active');
                dot.addEventListener('click', function() {
                    goToSlide(index);
                });
                dotsContainer.appendChild(dot);
            });
        }

        function goToSlide(index) {
            slides[currentSlide].classList.remove('active');
            if (dotsContainer) {
                dotsContainer.children[currentSlide].classList.remove('active');
            }

            currentSlide = index;
            if (currentSlide >= slides.length) currentSlide = 0;
            if (currentSlide < 0) currentSlide = slides.length - 1;

            slides[currentSlide].classList.add('active');
            if (dotsContainer) {
                dotsContainer.children[currentSlide].classList.add('active');
            }
        }

        function nextSlide() {
            goToSlide(currentSlide + 1);
        }

        function prevSlide() {
            goToSlide(currentSlide - 1);
        }

        // Auto-advance
        function startSlider() {
            slideInterval = setInterval(nextSlide, 5000);
        }

        function stopSlider() {
            clearInterval(slideInterval);
        }

        startSlider();

        // Controls
        if (nextBtn) {
            nextBtn.addEventListener('click', function() {
                stopSlider();
                nextSlide();
                startSlider();
            });
        }

        if (prevBtn) {
            prevBtn.addEventListener('click', function() {
                stopSlider();
                prevSlide();
                startSlider();
            });
        }

        // Pause on hover
        heroSlider.addEventListener('mouseenter', stopSlider);
        heroSlider.addEventListener('mouseleave', startSlider);

        // Touch/swipe support
        let touchStartX = 0;
        let touchEndX = 0;

        heroSlider.addEventListener('touchstart', function(e) {
            touchStartX = e.changedTouches[0].screenX;
            stopSlider();
        }, { passive: true });

        heroSlider.addEventListener('touchend', function(e) {
            touchEndX = e.changedTouches[0].screenX;
            handleSwipe();
            startSlider();
        }, { passive: true });

        function handleSwipe() {
            const diff = touchStartX - touchEndX;
            if (Math.abs(diff) > 50) {
                if (diff > 0) {
                    nextSlide();
                } else {
                    prevSlide();
                }
            }
        }
    }

    // ===========================
    // COUNTER ANIMATION
    // ===========================
    const counters = document.querySelectorAll('.stat-num');

    function animateCounters() {
        counters.forEach(function(counter) {
            if (counter.dataset.animated) return;

            const rect = counter.getBoundingClientRect();
            if (rect.top < window.innerHeight && rect.bottom > 0) {
                counter.dataset.animated = 'true';
                const target = parseInt(counter.getAttribute('data-target'));
                const duration = 2000;
                const startTime = Date.now();

                function updateCounter() {
                    const elapsed = Date.now() - startTime;
                    const progress = Math.min(elapsed / duration, 1);
                    // Ease out cubic
                    const easeProgress = 1 - Math.pow(1 - progress, 3);
                    const current = Math.floor(easeProgress * target);
                    counter.textContent = current;

                    if (progress < 1) {
                        requestAnimationFrame(updateCounter);
                    } else {
                        counter.textContent = target;
                    }
                }

                updateCounter();
            }
        });
    }

    if (counters.length > 0) {
        window.addEventListener('scroll', animateCounters);
        animateCounters(); // Check on load
    }

    // ===========================
    // SCROLL ANIMATIONS
    // ===========================
    const animatedElements = document.querySelectorAll(
        '.fade-in-up, .fade-in-left, .fade-in-right, .scale-in, .stagger-children'
    );

    // Also animate cards and sections on scroll
    const scrollElements = document.querySelectorAll(
        '.event-card, .leader-card, .committee-card, .blog-card, .newsletter-card, .resource-card, .merch-card, .symposium-card, .past-event-card, .booklet-item'
    );

    scrollElements.forEach(function(el) {
        el.classList.add('fade-in-up');
    });

    function checkScroll() {
        const allAnimated = document.querySelectorAll('.fade-in-up, .fade-in-left, .fade-in-right, .scale-in, .stagger-children');

        allAnimated.forEach(function(el) {
            const rect = el.getBoundingClientRect();
            const triggerPoint = window.innerHeight * 0.85;

            if (rect.top < triggerPoint && rect.bottom > 0) {
                el.classList.add('visible');
            }
        });
    }

    window.addEventListener('scroll', checkScroll);
    checkScroll(); // Initial check

    // ===========================
    // EVENT FILTER TABS
    // ===========================
    const filterTabs = document.querySelectorAll('.event-filter-tabs .filter-tab');
    const eventItems = document.querySelectorAll('.event-list-item');

    filterTabs.forEach(function(tab) {
        tab.addEventListener('click', function() {
            // Update active tab
            filterTabs.forEach(function(t) { t.classList.remove('active'); });
            this.classList.add('active');

            const filter = this.getAttribute('data-filter');

            eventItems.forEach(function(item) {
                if (filter === 'all' || item.getAttribute('data-category') === filter) {
                    item.classList.remove('hidden');
                    item.style.display = '';
                } else {
                    item.classList.add('hidden');
                    item.style.display = 'none';
                }
            });
        });
    });

    // ===========================
    // BLOG CATEGORY TABS
    // ===========================
    const blogTabs = document.querySelectorAll('.blog-tab');
    const blogCards = document.querySelectorAll('.blog-card');

    blogTabs.forEach(function(tab) {
        tab.addEventListener('click', function() {
            blogTabs.forEach(function(t) { t.classList.remove('active'); });
            this.classList.add('active');

            const category = this.getAttribute('data-category');

            blogCards.forEach(function(card) {
                if (category === 'all' || card.getAttribute('data-category') === category) {
                    card.classList.remove('hidden');
                    card.style.display = '';
                } else {
                    card.classList.add('hidden');
                    card.style.display = 'none';
                }
            });
        });
    });

    // ===========================
    // ARCHIVE YEAR FILTER
    // ===========================
    const archiveFilters = document.querySelectorAll('.archive-filter .filter-tab');
    const pastEventCards = document.querySelectorAll('.past-event-card');

    archiveFilters.forEach(function(tab) {
        tab.addEventListener('click', function() {
            archiveFilters.forEach(function(t) { t.classList.remove('active'); });
            this.classList.add('active');

            const year = this.getAttribute('data-year');

            pastEventCards.forEach(function(card) {
                if (card.getAttribute('data-year') === year) {
                    card.classList.remove('hidden');
                    card.style.display = '';
                } else {
                    card.classList.add('hidden');
                    card.style.display = 'none';
                }
            });
        });
    });

    // ===========================
    // RESOURCE TABS
    // ===========================
    const resourceTabs = document.querySelectorAll('.resource-tab');
    const resourceContents = document.querySelectorAll('.resource-content');

    resourceTabs.forEach(function(tab) {
        tab.addEventListener('click', function() {
            resourceTabs.forEach(function(t) { t.classList.remove('active'); });
            resourceContents.forEach(function(c) { c.classList.remove('active'); });

            this.classList.add('active');
            const targetTab = this.getAttribute('data-tab');
            const targetContent = document.getElementById(targetTab);
            if (targetContent) {
                targetContent.classList.add('active');
            }
        });
    });

    // Subscribe modal removed — subscribe button now links directly

    // ===========================
    // BACK TO TOP BUTTON
    // ===========================
    const backToTop = document.getElementById('backToTop');

    if (backToTop) {
        window.addEventListener('scroll', function() {
            if (window.pageYOffset > 400) {
                backToTop.classList.add('visible');
            } else {
                backToTop.classList.remove('visible');
            }
        });

        backToTop.addEventListener('click', function() {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }

        // ===========================
    // SMOOTH SCROLL FOR ANCHORS
    // ===========================
    var anchorLinks = document.querySelectorAll('a[href^="#"]');
    anchorLinks.forEach(function(link) {
        link.addEventListener('click', function(e) {
            var href = this.getAttribute('href');

            if (href === '#') return;

            var tabId = href.replace('#', '');

            // Check if this is a resource tab link
            var isTab = activateResourceTab(tabId);

            var scrollTarget;
            if (isTab) {
                e.preventDefault();
                scrollTarget = document.querySelector('.resource-tabs');
            } else {
                scrollTarget = document.querySelector(href);
                if (scrollTarget) {
                    e.preventDefault();
                }
            }

            if (scrollTarget) {
                var headerOffset = document.getElementById('main-header').offsetHeight;
                var elementPosition = scrollTarget.getBoundingClientRect().top;
                var offsetPosition = elementPosition + window.pageYOffset - headerOffset - 20;

                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });

                // Close mobile menu if open
                if (navMenu && navMenu.classList.contains('active')) {
                    mobileToggle.classList.remove('active');
                    navMenu.classList.remove('active');
                    document.body.style.overflow = 'auto';
                }
            }
        });
    });

    // ===========================
    // ADD TO CALENDAR FUNCTIONALITY
    // ===========================
    const calendarButtons = document.querySelectorAll('.add-to-cal');

    calendarButtons.forEach(function(btn) {
        btn.addEventListener('click', function(e) {
            e.preventDefault();

            const title = this.getAttribute('data-title');
            const date = this.getAttribute('data-date');
            const time = this.getAttribute('data-time');
            const location = this.getAttribute('data-location');

            // Format for Google Calendar
            const startDate = date.replace(/-/g, '') + 'T' + time.replace(':', '') + '00';
            // Assume 2 hour event
            const endTime = parseInt(time.split(':')[0]) + 2;
            const endDate = date.replace(/-/g, '') + 'T' + String(endTime).padStart(2, '0') + time.split(':')[1] + '00';

            const googleUrl = `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent(title)}&dates=${startDate}/${endDate}&location=${encodeURIComponent(location)}&details=${encodeURIComponent('ChEGSA Event - ' + title)}`;

            // Show options modal
            showCalendarOptions(googleUrl, title, date, time, location);
        });
    });

    function showCalendarOptions(googleUrl, title, date, time, location) {
        // Create a mini modal for calendar options
        const overlay = document.createElement('div');
        overlay.className = 'modal-overlay active';
        overlay.id = 'calendarModal';

        const startDate = date.replace(/-/g, '') + 'T' + time.replace(':', '') + '00';
        const endTime = parseInt(time.split(':')[0]) + 2;
        const endDate = date.replace(/-/g, '') + 'T' + String(endTime).padStart(2, '0') + time.split(':')[1] + '00';

        // Create ICS content for Outlook/Apple Calendar
        const icsContent = [
            'BEGIN:VCALENDAR',
            'VERSION:2.0',
            'BEGIN:VEVENT',
            `DTSTART:${startDate}`,
            `DTEND:${endDate}`,
            `SUMMARY:${title}`,
            `LOCATION:${location}`,
            `DESCRIPTION:ChEGSA Event - ${title}`,
            'END:VEVENT',
            'END:VCALENDAR'
        ].join('\n');

        const icsBlob = new Blob([icsContent], { type: 'text/calendar' });
        const icsUrl = URL.createObjectURL(icsBlob);

        overlay.innerHTML = `
            <div class="modal" style="max-width: 380px;">
                <button class="modal-close" id="closeCalModal">&times;</button>
                <h3 style="font-size: 1.2rem;">Add to Calendar</h3>
                <p style="color: #6c757d; font-size: 0.9rem;">${title}</p>
                <div style="display: flex; flex-direction: column; gap: 12px; margin-top: 20px;">
                    <a href="${googleUrl}" target="_blank" class="btn btn-primary btn-block" style="justify-content: center;">
                        <i class="fab fa-google"></i> Google Calendar
                    </a>
                    <a href="${icsUrl}" download="${title.replace(/\s+/g, '_')}.ics" class="btn btn-outline btn-block" style="justify-content: center;">
                        <i class="fab fa-microsoft"></i> Outlook / Apple Calendar
                    </a>
                </div>
            </div>
        `;

        document.body.appendChild(overlay);

        // Close handlers
        const closeBtn = overlay.querySelector('#closeCalModal');
        closeBtn.addEventListener('click', function() {
            overlay.remove();
        });

        overlay.addEventListener('click', function(e) {
            if (e.target === overlay) {
                overlay.remove();
            }
        });

        // Clean up blob URL after download
        const downloadLink = overlay.querySelector('a[download]');
        downloadLink.addEventListener('click', function() {
            setTimeout(function() {
                URL.revokeObjectURL(icsUrl);
                overlay.remove();
            }, 1000);
        });

        // Close Google link after click
        const googleLink = overlay.querySelector('a[target="_blank"]');
        googleLink.addEventListener('click', function() {
            setTimeout(function() {
                overlay.remove();
            }, 500);
        });
    }

    // Google Calendar button on events page
    const addGoogleCal = document.getElementById('addGoogleCal');
    if (addGoogleCal) {
        addGoogleCal.addEventListener('click', function(e) {
            e.preventDefault();
            window.open('https://calendar.google.com/calendar/r?cid=chen-chegsa@tamu.edu', '_blank');
        });
    }

    // Outlook Calendar button on events page
    const addOutlookCal = document.getElementById('addOutlookCal');
    if (addOutlookCal) {
        addOutlookCal.addEventListener('click', function(e) {
            e.preventDefault();
            window.open('https://outlook.live.com/calendar/0/addcalendar', '_blank');
        });
    }

    // ===========================
    // MERCHANDISE SIZE SELECTION
    // ===========================
    const sizeOptions = document.querySelectorAll('.size');

    sizeOptions.forEach(function(size) {
        size.addEventListener('click', function() {
            // Remove selected from siblings
            const siblings = this.parentElement.querySelectorAll('.size');
            siblings.forEach(function(s) { s.classList.remove('selected'); });
            this.classList.add('selected');
        });
    });

    // ===========================
    // LOAD MORE FUNCTIONALITY
    // ===========================
    const loadMorePosts = document.getElementById('loadMorePosts');
    if (loadMorePosts) {
        loadMorePosts.addEventListener('click', function() {
            // Simulate loading more posts
            this.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Loading...';
            this.disabled = true;

            setTimeout(function() {
                // In production, this would fetch from a CMS or API
                loadMorePosts.innerHTML = 'No More Posts';
                loadMorePosts.classList.add('disabled');
                loadMorePosts.style.opacity = '0.5';
                loadMorePosts.style.cursor = 'not-allowed';
            }, 1500);
        });
    }

    const loadMoreNewsletters = document.getElementById('loadMoreNewsletters');
    if (loadMoreNewsletters) {
        loadMoreNewsletters.addEventListener('click', function() {
            this.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Loading...';
            this.disabled = true;

            setTimeout(function() {
                loadMoreNewsletters.innerHTML = 'No More Newsletters';
                loadMoreNewsletters.classList.add('disabled');
                loadMoreNewsletters.style.opacity = '0.5';
                loadMoreNewsletters.style.cursor = 'not-allowed';
            }, 1500);
        });
    }

    // ===========================
    // ACTIVE NAV HIGHLIGHTING
    // ===========================
    function setActiveNav() {
        const currentPage = window.location.pathname.split('/').pop() || 'index.html';
        const navItems = document.querySelectorAll('.nav-item');

        navItems.forEach(function(item) {
            item.classList.remove('active');
            const link = item.querySelector('a');
            if (link) {
                const href = link.getAttribute('href');
                if (href === currentPage) {
                    item.classList.add('active');
                }
            }
        });
    }

    setActiveNav();

    // ===========================
    // HASH NAVIGATION (for direct links to sections)
    // ===========================
    function activateResourceTab(tabId) {
        const resourceTab = document.querySelector('.resource-tab[data-tab="' + tabId + '"]');
        if (resourceTab) {
            // Activate the tab button
            document.querySelectorAll('.resource-tab').forEach(function(t) { t.classList.remove('active'); });
            document.querySelectorAll('.resource-content').forEach(function(c) { c.classList.remove('active'); });
            resourceTab.classList.add('active');
            var targetContent = document.getElementById(tabId);
            if (targetContent) {
                targetContent.classList.add('active');
            }
            return true;
        }
        return false;
    }

    // Map hash fragments to blog category data-category values
    var blogCategoryMap = {
        'student-spotlights': 'Student Spotlight',
        'alumni-highlights': 'Alumni Highlight'
    };

    function activateBlogCategory(hashId) {
        var category = blogCategoryMap[hashId];
        if (category) {
            var blogTab = document.querySelector('.blog-tab[data-category="' + category + '"]');
            if (blogTab) {
                blogTab.click();
                return true;
            }
        }
        return false;
    }

    function handleHash() {
        var hash = window.location.hash;
        if (hash) {
            var tabId = hash.replace('#', '');

            setTimeout(function() {
                // Try to activate a resource tab first
                var isTab = activateResourceTab(tabId);

                // Try to activate a blog category tab
                var isBlogTab = !isTab && activateBlogCategory(tabId);

                // Now scroll to the target (which is now visible if it was a tab)
                var scrollTarget;
                if (isTab) {
                    // Scroll to the tabs section, not the content div
                    scrollTarget = document.querySelector('.resource-tabs');
                } else if (isBlogTab) {
                    scrollTarget = document.getElementById('blog-listing');
                } else {
                    scrollTarget = document.querySelector(hash);
                }

                if (scrollTarget) {
                    var headerOffset = document.getElementById('main-header').offsetHeight;
                    var elementPosition = scrollTarget.getBoundingClientRect().top;
                    var offsetPosition = elementPosition + window.pageYOffset - headerOffset - 20;

                    window.scrollTo({
                        top: offsetPosition,
                        behavior: 'smooth'
                    });
                }
            }, 500);
        }
    }

    handleHash();
    window.addEventListener('hashchange', handleHash);

    // ===========================
    // IMAGE LAZY LOADING
    // ===========================
    if ('IntersectionObserver' in window) {
        const lazyImages = document.querySelectorAll('img[data-src]');
        const imageObserver = new IntersectionObserver(function(entries) {
            entries.forEach(function(entry) {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    img.src = img.dataset.src;
                    img.removeAttribute('data-src');
                    imageObserver.unobserve(img);
                }
            });
        }, { rootMargin: '50px' });

        lazyImages.forEach(function(img) {
            imageObserver.observe(img);
        });
    }

    // ===========================
    // PARALLAX EFFECT (subtle)
    // ===========================
    const parallaxElements = document.querySelectorAll('.page-banner');

    window.addEventListener('scroll', function() {
        const scrolled = window.pageYOffset;
        parallaxElements.forEach(function(el) {
            const speed = 0.3;
            const offset = scrolled * speed;
            el.style.backgroundPositionY = offset + 'px';
        });
    });

    // ===========================
    // FORM VALIDATION HELPER
    // ===========================
    function validateEmail(email) {
        const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return re.test(email);
    }

    // Add real-time validation to form inputs
    const formInputs = document.querySelectorAll('.modal form input[type="email"]');
    formInputs.forEach(function(input) {
        input.addEventListener('blur', function() {
            if (this.value && !validateEmail(this.value)) {
                this.style.borderColor = '#dc3545';
            } else if (this.value) {
                this.style.borderColor = '#28a745';
            } else {
                this.style.borderColor = '';
            }
        });

        input.addEventListener('input', function() {
            this.style.borderColor = '';
        });
    });

    // ===========================
    // KEYBOARD NAVIGATION
    // ===========================
    document.addEventListener('keydown', function(e) {
        // Close mobile nav on ESC
        if (e.key === 'Escape' && navMenu && navMenu.classList.contains('active')) {
            mobileToggle.classList.remove('active');
            navMenu.classList.remove('active');
            document.body.style.overflow = 'auto';
        }
    });

    // ===========================
    // PERFORMANCE: DEBOUNCE SCROLL
    // ===========================
    function debounce(func, wait) {
        let timeout;
        return function() {
            const context = this;
            const args = arguments;
            clearTimeout(timeout);
            timeout = setTimeout(function() {
                func.apply(context, args);
            }, wait);
        };
    }

    // Debounced scroll for parallax
    const debouncedParallax = debounce(function() {
        const scrolled = window.pageYOffset;
        parallaxElements.forEach(function(el) {
            const speed = 0.3;
            const offset = scrolled * speed;
            el.style.backgroundPositionY = offset + 'px';
        });
    }, 10);

    window.addEventListener('scroll', debouncedParallax);

    // ===========================
    // CONSOLE GREETING
    // ===========================
    console.log('%c🧪 ChEGSA Website', 'font-size: 20px; font-weight: bold; color: #500000;');
    console.log('%cChemical Engineering Graduate Student Association - Texas A&M University', 'font-size: 12px; color: #6c757d;');
    console.log('%cBuilt with ❤️ by ChEGSA Web Team', 'font-size: 11px; color: #d4a843;');

}); // End DOMContentLoaded