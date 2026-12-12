(() => {
  'use strict';

  document.documentElement.classList.add('js-ready');

  // 0. Brand Film Player (Autoplay muted, accessible play/pause & mute/unmute, fallback overlay)
  const filmFrame = document.getElementById('brand-film-frame');
  const filmVideo = document.getElementById('brand-film-video');
  const filmPlayOverlay = document.getElementById('brand-film-play-overlay');
  const filmOverlayLabel = document.getElementById('brand-film-overlay-label');
  const filmPlayBtn = document.getElementById('brand-film-toggle-play');
  const filmPlayLabel = document.getElementById('brand-film-play-label');
  const filmMuteBtn = document.getElementById('brand-film-toggle-mute');
  const filmMuteLabel = document.getElementById('brand-film-mute-label');
  const filmProgressFill = document.getElementById('brand-film-progress-fill');

  if (filmFrame && filmVideo && filmPlayBtn && filmMuteBtn) {
    let autoplayBlocked = false;
    let hasPlayed = false;

    const syncFilmUI = () => {
      const isPlaying = !filmVideo.paused && !filmVideo.ended;
      const isMuted = filmVideo.muted || filmVideo.volume === 0;

      filmFrame.classList.toggle('is-playing', isPlaying);
      filmFrame.classList.toggle('is-muted', isMuted);

      filmPlayBtn.setAttribute('aria-pressed', String(!isPlaying));
      if (filmVideo.ended) {
        filmPlayBtn.setAttribute('aria-label', 'Replay film');
        if (filmPlayLabel) filmPlayLabel.textContent = 'Replay';
      } else if (isPlaying) {
        filmPlayBtn.setAttribute('aria-label', 'Pause film');
        if (filmPlayLabel) filmPlayLabel.textContent = 'Pause';
      } else {
        filmPlayBtn.setAttribute('aria-label', 'Play film');
        if (filmPlayLabel) filmPlayLabel.textContent = 'Play';
      }

      filmMuteBtn.setAttribute('aria-pressed', String(isMuted));
      if (isMuted) {
        filmMuteBtn.setAttribute('aria-label', 'Unmute narration');
        if (filmMuteLabel) filmMuteLabel.textContent = 'Unmute Narration';
      } else {
        filmMuteBtn.setAttribute('aria-label', 'Mute narration');
        if (filmMuteLabel) filmMuteLabel.textContent = 'Mute';
      }

      if (filmPlayOverlay) {
        const showOverlay = autoplayBlocked || filmVideo.ended || (hasPlayed && filmVideo.paused);
        filmPlayOverlay.hidden = !showOverlay;
        if (filmOverlayLabel) {
          filmOverlayLabel.textContent = filmVideo.ended
            ? 'Replay BHOOMINI Film'
            : 'Watch BHOOMINI Film';
        }
        filmPlayOverlay.setAttribute(
          'aria-label',
          filmVideo.ended ? 'Replay BHOOMINI brand film' : 'Play BHOOMINI brand film'
        );
      }
    };

    const startPlayback = () => {
      autoplayBlocked = false;
      const playPromise = filmVideo.play();
      if (playPromise && typeof playPromise.then === 'function') {
        playPromise
          .then(() => {
            autoplayBlocked = false;
            hasPlayed = true;
            syncFilmUI();
          })
          .catch(() => {
            autoplayBlocked = true;
            syncFilmUI();
          });
      } else {
        syncFilmUI();
      }
    };

    const togglePlay = () => {
      if (filmVideo.paused || filmVideo.ended) {
        if (filmVideo.ended) {
          filmVideo.currentTime = 0;
        }
        startPlayback();
      } else {
        filmVideo.pause();
        syncFilmUI();
      }
    };

    const toggleMute = () => {
      const nextMuted = !(filmVideo.muted || filmVideo.volume === 0);
      filmVideo.muted = nextMuted;
      if (!nextMuted && filmVideo.volume === 0) {
        filmVideo.volume = 1;
      }
      if (!nextMuted && filmVideo.paused) {
        if (filmVideo.ended) {
          filmVideo.currentTime = 0;
        }
        startPlayback();
      } else {
        syncFilmUI();
      }
    };

    filmPlayBtn.addEventListener('click', togglePlay);
    filmMuteBtn.addEventListener('click', toggleMute);
    filmVideo.addEventListener('click', togglePlay);
    if (filmPlayOverlay) {
      filmPlayOverlay.addEventListener('click', togglePlay);
    }

    filmVideo.addEventListener('play', () => {
      autoplayBlocked = false;
      hasPlayed = true;
      syncFilmUI();
    });
    filmVideo.addEventListener('pause', syncFilmUI);
    filmVideo.addEventListener('ended', () => {
      if (filmProgressFill) filmProgressFill.style.width = '100%';
      syncFilmUI();
    });
    filmVideo.addEventListener('volumechange', syncFilmUI);
    filmVideo.addEventListener('timeupdate', () => {
      if (!filmProgressFill || !filmVideo.duration) return;
      const pct = Math.min(100, Math.max(0, (filmVideo.currentTime / filmVideo.duration) * 100));
      filmProgressFill.style.width = `${pct.toFixed(2)}%`;
    });

    // Enforce muted inline state for reliable browser autoplay
    filmVideo.muted = true;
    filmVideo.defaultMuted = true;
    filmVideo.playsInline = true;
    filmVideo.loop = false;

    syncFilmUI();
    startPlayback();
  }

  const menuToggle = document.querySelector('.menu-toggle');
  const mobileNav = document.getElementById('mobile-nav');
  const mobileLinks = document.querySelectorAll('.mobile-nav-link');
  const siteHeader = document.querySelector('.site-header');
  const navLinks = Array.from(document.querySelectorAll('.primary-nav .nav-link'));
  const copyBtn = document.getElementById('copy-email-btn');
  const copyFeedback = document.getElementById('copy-feedback');

  // 1. Mobile navigation toggle (with Escape and outside-click close)
  if (menuToggle && mobileNav) {
    const closeMenu = () => {
      menuToggle.setAttribute('aria-expanded', 'false');
      mobileNav.hidden = true;
    };

    menuToggle.addEventListener('click', () => {
      const isExpanded = menuToggle.getAttribute('aria-expanded') === 'true';
      menuToggle.setAttribute('aria-expanded', String(!isExpanded));
      mobileNav.hidden = isExpanded;
    });

    mobileLinks.forEach((link) => {
      link.addEventListener('click', closeMenu);
    });

    document.addEventListener('click', (event) => {
      if (!mobileNav.hidden && siteHeader && !siteHeader.contains(event.target)) {
        closeMenu();
      }
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && !mobileNav.hidden) {
        closeMenu();
        menuToggle.focus();
      }
    });
  }

  // 2. Scroll-spy mapped strictly to primary nav targets (no dead zones, reliable bottom activation)
  if (navLinks.length) {
    const navTargets = navLinks
      .map((link) => {
        const href = link.getAttribute('href');
        if (!href || !href.startsWith('#')) return null;
        const section = document.getElementById(href.slice(1));
        return section ? { link, section } : null;
      })
      .filter(Boolean);

    const setActiveNav = (activeLink) => {
      navLinks.forEach((link) => {
        link.classList.toggle('is-active', link === activeLink);
      });
    };

    const updateActiveNav = () => {
      if (!navTargets.length) return;

      const scrollBottom = window.innerHeight + window.scrollY;
      const docHeight = document.documentElement.scrollHeight;
      if (scrollBottom >= docHeight - 64) {
        setActiveNav(navTargets[navTargets.length - 1].link);
        return;
      }

      const probeLine = window.innerHeight * 0.35;
      const firstTop = navTargets[0].section.getBoundingClientRect().top;
      if (firstTop > probeLine + 60) {
        setActiveNav(null);
        return;
      }

      let current = navTargets[0].link;
      for (const item of navTargets) {
        if (item.section.getBoundingClientRect().top <= probeLine) {
          current = item.link;
        }
      }
      setActiveNav(current);
    };

    let navTicking = false;
    const onScrollOrResize = () => {
      if (navTicking) return;
      navTicking = true;
      window.requestAnimationFrame(() => {
        updateActiveNav();
        navTicking = false;
      });
    };

    window.addEventListener('scroll', onScrollOrResize, { passive: true });
    window.addEventListener('resize', onScrollOrResize, { passive: true });
    updateActiveNav();
  }

  // 3. Purposeful scroll reveal (resilient to anchor jumps & reduced motion)
  const revealNodes = Array.from(document.querySelectorAll('[data-reveal]'));
  if (revealNodes.length) {
    const prefersReducedMotion =
      window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion || !('IntersectionObserver' in window)) {
      revealNodes.forEach((node) => node.classList.add('is-visible'));
    } else {
      const revealObserver = new IntersectionObserver(
        (entries, observer) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          });
        },
        {
          rootMargin: '0px 0px -6% 0px',
          threshold: 0.05
        }
      );

      const revealPassedAndVisible = () => {
        const thresholdY = window.innerHeight * 0.96;
        revealNodes.forEach((node) => {
          if (node.classList.contains('is-visible')) return;
          const rect = node.getBoundingClientRect();
          if (rect.top <= thresholdY) {
            node.classList.add('is-visible');
            revealObserver.unobserve(node);
          }
        });
      };

      revealNodes.forEach((node) => {
        const rect = node.getBoundingClientRect();
        if (rect.top <= window.innerHeight * 0.96) {
          node.classList.add('is-visible');
        } else {
          revealObserver.observe(node);
        }
      });

      let revealTicking = false;
      const scheduleRevealCheck = () => {
        if (revealTicking) return;
        revealTicking = true;
        window.requestAnimationFrame(() => {
          revealPassedAndVisible();
          revealTicking = false;
        });
      };

      window.addEventListener('scroll', scheduleRevealCheck, { passive: true });
      window.addEventListener('hashchange', () => {
        setTimeout(revealPassedAndVisible, 60);
        setTimeout(revealPassedAndVisible, 450);
      });
    }
  }

  // Helper: WAI-ARIA Tablist binding (ArrowLeft, ArrowRight, Home, End, roving tabindex)
  const bindTablist = (tabs, panel, onSelect) => {
    const tabArray = Array.from(tabs);
    if (!tabArray.length) return;

    const activate = (index, shouldFocus = false) => {
      const targetTab = tabArray[index];
      if (!targetTab) return;

      tabArray.forEach((tab, idx) => {
        const isSelected = idx === index;
        tab.classList.toggle('is-active', isSelected);
        tab.setAttribute('aria-selected', String(isSelected));
        tab.setAttribute('tabindex', isSelected ? '0' : '-1');
      });

      if (panel && targetTab.id) {
        panel.setAttribute('aria-labelledby', targetTab.id);
      }

      if (shouldFocus) {
        targetTab.focus();
      }

      onSelect(targetTab, index);
    };

    tabArray.forEach((tab, index) => {
      tab.addEventListener('click', () => activate(index, false));
      tab.addEventListener('keydown', (event) => {
        let nextIndex = null;
        if (event.key === 'ArrowRight') {
          nextIndex = (index + 1) % tabArray.length;
        } else if (event.key === 'ArrowLeft') {
          nextIndex = (index - 1 + tabArray.length) % tabArray.length;
        } else if (event.key === 'Home') {
          nextIndex = 0;
        } else if (event.key === 'End') {
          nextIndex = tabArray.length - 1;
        }

        if (nextIndex !== null) {
          event.preventDefault();
          activate(nextIndex, true);
        }
      });
    });

    return activate;
  };

  // 4. Interactive Climate-Financed Flywheel Explorer (#model)
  const flywheelStages = [
    {
      kicker: 'STAGE 01 · BIOMASS FEEDSTOCK',
      title: 'Post-Harvest Agricultural Residue',
      body: 'Crop stalks, husks, and woody agricultural residues are aggregated instead of being burned in open fields, supplying consistent biomass feedstock into the network.'
    },
    {
      kicker: 'STAGE 02 · CONTROLLED PYROLYSIS & CDR',
      title: 'Thermochemical Conversion & Carbon Stability',
      body: 'Oxygen-limited pyrolysis converts residue into recalcitrant biochar with logged reactor parameters designed to support future carbon-removal verification (credits not yet issued).'
    },
    {
      kicker: 'STAGE 03 · BIOCHAR MOISTURE SENSING',
      title: 'Calibrated Biochar as a Sensing Medium',
      body: 'Controlled biochar material exhibits repeatable electrical conductivity, resistance, and impedance shifts with moisture—under active POC 01 characterisation for precision agriculture.'
    },
    {
      kicker: 'STAGE 04 · PROPOSED CARBON FINANCE LOOP',
      title: 'Zero-Upfront Access & Proposed 40% Farmer Share',
      body: 'Under BHOOMINI’s proposed commercial model, future carbon removal finance subsidises sensing hardware at zero upfront cost and shares a proposed 40% of carbon revenue with farmers.'
    }
  ];

  const flywheelTabs = document.querySelectorAll('[data-flywheel-step].tab-btn');
  const flywheelNodes = document.querySelectorAll('.fw-node[data-flywheel-step]');
  const flywheelArcs = document.querySelectorAll('[data-fw-arc]');
  const flywheelReadout = document.getElementById('flywheel-readout');

  const updateFlywheelUI = (idx) => {
    const stage = flywheelStages[idx];
    if (!stage || !flywheelReadout) return;

    flywheelNodes.forEach((node) => {
      const active = Number(node.getAttribute('data-flywheel-step')) === idx;
      node.classList.toggle('is-active', active);
      node.setAttribute('aria-pressed', String(active));
    });

    flywheelArcs.forEach((arc) => {
      const active = Number(arc.getAttribute('data-fw-arc')) === idx;
      arc.classList.toggle('is-active', active);
    });

    const kickerEl = flywheelReadout.querySelector('.mono-label');
    const titleEl = flywheelReadout.querySelector('h3');
    const bodyEl = flywheelReadout.querySelector('p');
    if (kickerEl) kickerEl.textContent = stage.kicker;
    if (titleEl) titleEl.textContent = stage.title;
    if (bodyEl) bodyEl.textContent = stage.body;
  };

  const activateFlywheelTab = bindTablist(flywheelTabs, flywheelReadout, (_tab, idx) => {
    updateFlywheelUI(idx);
  });

  flywheelNodes.forEach((node) => {
    const triggerNode = () => {
      const idx = Number(node.getAttribute('data-flywheel-step'));
      if (activateFlywheelTab) {
        activateFlywheelTab(idx, false);
      } else {
        updateFlywheelUI(idx);
      }
    };

    node.addEventListener('click', triggerNode);
    node.addEventListener('keydown', (event) => {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        triggerNode();
      }
    });
  });

  // 5. Interactive Biochar Moisture Sensing Explorer (#sensing)
  const sensingStates = [
    {
      caption: 'Low adsorbed moisture',
      x: 58,
      zy: 65,
      cy: 165,
      lowOpacity: '0.28',
      midOpacity: '0',
      highOpacity: '0',
      lead: 'Dry Matrix:',
      text: ' Conduction occurs primarily across the solid carbonised backbone; baseline DC resistance and impedance |Z| remain high.'
    },
    {
      caption: 'Partial ionic pore bridging',
      x: 128,
      zy: 143,
      cy: 110,
      lowOpacity: '0.2',
      midOpacity: '1',
      highOpacity: '0',
      lead: 'Moist State:',
      text: ' Adsorbed water films form partial ionic pathways across mineral ash sites and mesopores, lowering measured impedance |Z|.'
    },
    {
      caption: 'Continuous pore-water network',
      x: 194,
      zy: 166,
      cy: 61,
      lowOpacity: '0.1',
      midOpacity: '0.4',
      highOpacity: '1',
      lead: 'Saturated:',
      text: ' Continuous pore-water bridges increase ionic mobility across the biochar matrix, producing a distinct electrical signature for calibration.'
    }
  ];

  const sensingTabs = document.querySelectorAll('[data-sensing-state]');
  const sensingPanel = document.getElementById('sensing-diagram-panel');
  const sensingNote = document.getElementById('sensing-readout-note');
  const matrixCaption = document.getElementById('matrix-state-caption');
  const guideLine = document.getElementById('curve-guide-line');
  const markerZ = document.getElementById('curve-marker-z');
  const markerC = document.getElementById('curve-marker-c');
  const waterLow = document.getElementById('pore-water-low');
  const waterMid = document.getElementById('pore-water-mid');
  const waterHigh = document.getElementById('pore-water-high');

  bindTablist(sensingTabs, sensingPanel, (_tab, idx) => {
    const state = sensingStates[idx];
    if (!state) return;

    if (matrixCaption) matrixCaption.textContent = state.caption;
    if (sensingNote) {
      const strong = document.createElement('strong');
      strong.textContent = state.lead;
      sensingNote.replaceChildren(strong, document.createTextNode(state.text));
    }
    if (waterLow) waterLow.setAttribute('opacity', state.lowOpacity);
    if (waterMid) waterMid.setAttribute('opacity', state.midOpacity);
    if (waterHigh) waterHigh.setAttribute('opacity', state.highOpacity);

    if (guideLine) {
      guideLine.setAttribute('x1', String(state.x));
      guideLine.setAttribute('x2', String(state.x));
    }
    if (markerZ) {
      markerZ.setAttribute('cx', String(state.x));
      markerZ.setAttribute('cy', String(state.zy));
    }
    if (markerC) {
      markerC.setAttribute('cx', String(state.x));
      markerC.setAttribute('cy', String(state.cy));
    }
  });

  // 6. Stakeholder Inquiry Track Selector (#contact)
  const inquiryTabs = document.querySelectorAll('[data-inquiry-track]');
  const contactActionsPanel = document.getElementById('contact-actions-panel');
  const emailInquiryLink = document.getElementById('email-inquiry-link');
  const trackBodies = {
    'Research & Prototyping': 'Hello Manish,\n\nI am reaching out regarding BHOOMINI’s biochar-based moisture sensing and pyrolysis R&D.',
    'Carbon Finance & CDR': 'Hello Manish,\n\nI am reaching out regarding BHOOMINI’s climate-financed agricultural network and future carbon-removal pathway.',
    'Farmer & FPO Pilots': 'Hello Manish,\n\nI am reaching out regarding future farmer/FPO field pilots and zero-upfront technology access.'
  };

  bindTablist(inquiryTabs, contactActionsPanel, (tab) => {
    const track = tab.getAttribute('data-inquiry-track') || 'Collaboration';
    if (emailInquiryLink) {
      const subject = encodeURIComponent(`BHOOMINI Inquiry — ${track}`);
      const body = encodeURIComponent(trackBodies[track] || '');
      emailInquiryLink.setAttribute('href', `mailto:yavannagarimanish@gmail.com?subject=${subject}&body=${body}`);
    }
  });

  // 7. Copy email helper in Contact section (preserved integration)
  if (copyBtn && copyFeedback) {
    let feedbackTimer;

    copyBtn.addEventListener('click', async () => {
      const email = copyBtn.getAttribute('data-email') || 'yavannagarimanish@gmail.com';
      let copied = false;

      if (navigator.clipboard && window.isSecureContext) {
        try {
          await navigator.clipboard.writeText(email);
          copied = true;
        } catch {
          copied = false;
        }
      }

      if (!copied) {
        const tempInput = document.createElement('input');
        tempInput.value = email;
        tempInput.setAttribute('readonly', '');
        tempInput.style.position = 'absolute';
        tempInput.style.left = '-9999px';
        document.body.appendChild(tempInput);
        tempInput.select();
        try {
          copied = document.execCommand('copy');
        } catch {
          copied = false;
        }
        document.body.removeChild(tempInput);
      }

      copyFeedback.textContent = copied
        ? `Copied ${email} to clipboard.`
        : `Email: ${email}`;

      clearTimeout(feedbackTimer);
      feedbackTimer = setTimeout(() => {
        copyFeedback.textContent = '';
      }, 4000);
    });
  }
})();
