/* ==========================================================================
   Brimdal IT — Unslopped Lenis + GSAP ScrollTrigger Engine
   - Unified Dark (all Navy #1B2A4A) & Light (all White #FAFAFA) switcher
   - Zero gratuitous looping animations or pointer parallax (per unslop)
   - Purposeful motion only: one calm Hero entrance, scroll-synced Services
     pillar triptych, scroll-synced How-it-works horizontal steps, and once-only
     stat count-up (120, 15).
   ========================================================================== */

(function () {
  'use strict';

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* 1. Lenis Smooth Scroll Synced with GSAP Ticker */
  let lenis = null;
  const hasGSAP = typeof window.gsap !== 'undefined' && typeof window.ScrollTrigger !== 'undefined';

  if (hasGSAP) {
    window.gsap.registerPlugin(window.ScrollTrigger);
  }

  if (!prefersReducedMotion && typeof window.Lenis !== 'undefined') {
    lenis = new window.Lenis({
      duration: 1.1,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      autoRaf: false,
    });

    if (hasGSAP) {
      lenis.on('scroll', window.ScrollTrigger.update);
      window.gsap.ticker.add((time) => lenis.raf(time * 1000));
      window.gsap.ticker.lagSmoothing(0);
    } else {
      const raf = (t) => { lenis.raf(t); requestAnimationFrame(raf); };
      requestAnimationFrame(raf);
    }
  }

  /* 2. Mobile Navigation Overlay */
  const menuToggle = document.querySelector('.menu-toggle');
  const overlay = document.getElementById('mobile-overlay');

  const closeOverlay = () => {
    if (!menuToggle || !overlay) return;
    menuToggle.setAttribute('aria-expanded', 'false');
    menuToggle.setAttribute('aria-label', 'Open navigation menu');
    overlay.hidden = true;
    if (lenis) lenis.start();
  };

  if (menuToggle && overlay) {
    const openOverlay = () => {
      menuToggle.setAttribute('aria-expanded', 'true');
      menuToggle.setAttribute('aria-label', 'Close navigation menu');
      overlay.hidden = false;
      if (lenis) lenis.stop();
      if (hasGSAP && !prefersReducedMotion) {
        window.gsap.fromTo(
          overlay.querySelectorAll('.mobile-item, .mobile-drawer-foot'),
          { y: 18, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.42, stagger: 0.05, ease: 'power3.out', clearProps: 'transform,opacity' }
        );
      }
    };

    menuToggle.addEventListener('click', () => {
      if (menuToggle.getAttribute('aria-expanded') === 'true') closeOverlay();
      else openOverlay();
    });

    overlay.querySelectorAll('a').forEach((link) => link.addEventListener('click', closeOverlay));
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && !overlay.hidden) { closeOverlay(); menuToggle.focus(); }
    });
  }

  /* 3. Smooth Anchor Navigation (Closes mobile overlay + always starts pinned sections at 01) */
  const pinnedNav = { '#services': null, '#how-it-works': null };

  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', (e) => {
      const id = anchor.getAttribute('href');
      if (!id || id === '#') return;
      e.preventDefault();
      if (overlay && !overlay.hidden) closeOverlay();

      if (id === '#top') {
        if (lenis) {
          lenis.start();
          lenis.scrollTo(0, { force: true });
        } else {
          window.scrollTo({ top: 0, behavior: prefersReducedMotion ? 'auto' : 'smooth' });
        }
        return;
      }

      // Always land pinned sections (#services, #how-it-works) cleanly on slide 01
      const pinned = pinnedNav[id];
      if (pinned && pinned.trigger) {
        if (pinned.reset) pinned.reset();
        const dest = pinned.trigger.start;
        if (lenis) {
          lenis.start();
          lenis.scrollTo(dest, { force: true });
        } else {
          window.scrollTo({ top: dest, behavior: prefersReducedMotion ? 'auto' : 'smooth' });
        }
        return;
      }

      const target = document.querySelector(id);
      if (!target) return;
      if (lenis) {
        lenis.start();
        lenis.scrollTo(target, { offset: 0, force: true });
      } else {
        target.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth' });
      }
    });
  });

  /* 3b. Elevated Live Animated Cloud + Connected Devices Canvas
     - Flowing animated dashed conduits (lineDashOffset)
     - Bidirectional multi-dot trailing packets (solid #F26B21, zero rgba)
     - Arrival sync confirmation flash on device frames + cloud pulse ring
     - Pointer proximity highlights the nearest device route in Beacon Orange */
  const cloudCanvas = document.querySelector('[data-cloud-canvas]');
  if (cloudCanvas && cloudCanvas.getContext) {
    const ctx = cloudCanvas.getContext('2d');
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const W = 640;
    const H = 480;
    cloudCanvas.width = W * dpr;
    cloudCanvas.height = H * dpr;
    ctx.scale(dpr, dpr);

    const cx = 312;
    const cy = 248;

    // Deliberately asymmetrical device placement with varied distances & organic curve bends
    const devices = [
      { type: 'desktop', bx: 158, by: 96,  bend: -28, phase: 0.0, packetT: 0.12, speed: 0.0052, dir: 1,  flash: 0 },
      { type: 'laptop',  bx: 556, by: 72,  bend: -42, phase: 1.1, packetT: 0.56, speed: 0.0044, dir: -1, flash: 0 },
      { type: 'phone',   bx: 64,  by: 234, bend:  22, phase: 2.2, packetT: 0.34, speed: 0.0056, dir: 1,  flash: 0 },
      { type: 'mail',    bx: 494, by: 266, bend: -18, phase: 3.3, packetT: 0.78, speed: 0.0050, dir: -1, flash: 0 },
      { type: 'files',   bx: 186, by: 408, bend:  34, phase: 4.4, packetT: 0.44, speed: 0.0048, dir: 1,  flash: 0 },
      { type: 'phone',   bx: 548, by: 416, bend:  46, phase: 5.5, packetT: 0.88, speed: 0.0046, dir: -1, flash: 0 },
    ];

    let cloudPulse = 0; // 0..1 crisp ring expansion when a packet arrives at the cloud
    const pointer = { x: -999, y: -999, active: false };

    if (!prefersReducedMotion && window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
      cloudCanvas.addEventListener('pointermove', (e) => {
        const rect = cloudCanvas.getBoundingClientRect();
        pointer.x = ((e.clientX - rect.left) / rect.width) * W;
        pointer.y = ((e.clientY - rect.top) / rect.height) * H;
        pointer.active = true;
      }, { passive: true });
      cloudCanvas.addEventListener('pointerleave', () => {
        pointer.active = false;
      });
    }

    const traceCloudPath = (scale) => {
      ctx.scale(scale, scale);
      ctx.beginPath();
      ctx.moveTo(-60, 28);
      ctx.lineTo(56, 28);
      ctx.bezierCurveTo(80, 28, 92, 12, 92, -6);
      ctx.bezierCurveTo(92, -25, 78, -39, 59, -41);
      ctx.bezierCurveTo(51, -70, 25, -86, -4, -84);
      ctx.bezierCurveTo(-35, -82, -58, -60, -62, -31);
      ctx.bezierCurveTo(-82, -29, -96, -13, -96, 4);
      ctx.bezierCurveTo(-96, 18, -80, 28, -60, 28);
      ctx.closePath();
    };

    const drawCloud = (x, y, cloudRing, cloudFill, shieldStroke, pulseStroke) => {
      // Crisp expanding sync confirmation contour when a packet lands
      if (cloudPulse > 0.01) {
        ctx.save();
        ctx.translate(x, y + 18);
        traceCloudPath(1.0 + (1 - cloudPulse) * 0.22);
        ctx.strokeStyle = pulseStroke;
        ctx.lineWidth = 1.5;
        ctx.stroke();
        ctx.restore();
      }

      // Outer architectural contour ring around the cloud
      ctx.save();
      ctx.translate(x, y + 18);
      traceCloudPath(1.1);
      ctx.strokeStyle = cloudRing;
      ctx.lineWidth = 1.4;
      ctx.stroke();
      ctx.restore();

      // Solid sculpted cloud core (Orange in Dark Mode, Deep Navy in Light Mode)
      ctx.save();
      ctx.translate(x, y + 18);
      traceCloudPath(0.98);
      ctx.fillStyle = cloudFill;
      ctx.fill();
      ctx.restore();

      // Centered Security Shield + Checkmark ("Safe in the cloud")
      ctx.save();
      ctx.translate(x - 2, y - 4);
      ctx.strokeStyle = shieldStroke;
      ctx.lineWidth = 2.6;
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      ctx.beginPath();
      ctx.moveTo(0, -19);
      ctx.lineTo(17, -12);
      ctx.lineTo(17, 2);
      ctx.bezierCurveTo(17, 13, 8, 20, 0, 24);
      ctx.bezierCurveTo(-8, 20, -17, 13, -17, 2);
      ctx.lineTo(-17, -12);
      ctx.closePath();
      ctx.stroke();

      // Crisp verified checkmark inside the shield
      ctx.beginPath();
      ctx.moveTo(-6.5, 1.5);
      ctx.lineTo(-1.5, 6.5);
      ctx.lineTo(7.5, -3.5);
      ctx.stroke();
      ctx.restore();
    };

    const drawDeviceIcon = (type, x, y, ink, bg, frameStroke, highlightFill, highlightIcon, deviceDot, highlighted) => {
      ctx.save();
      ctx.translate(x, y);

      // Clean architectural frame (flips to highlightFill on sync arrival or hover)
      ctx.fillStyle = highlighted ? highlightFill : bg;
      ctx.strokeStyle = highlighted ? highlightFill : frameStroke;
      ctx.lineWidth = highlighted ? 2 : 1.6;
      ctx.beginPath();
      ctx.roundRect(-26, -26, 52, 52, 11);
      ctx.fill();
      ctx.stroke();

      const iconInk = highlighted ? highlightIcon : ink;
      const dotColor = highlighted && highlightFill === deviceDot ? highlightIcon : deviceDot;

      ctx.strokeStyle = iconInk;
      ctx.fillStyle = dotColor;
      ctx.lineWidth = 1.8;
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';

      if (type === 'desktop') {
        ctx.strokeRect(-14, -12, 28, 18);
        ctx.beginPath();
        ctx.moveTo(-4, 6); ctx.lineTo(-4, 12);
        ctx.moveTo(4, 6);  ctx.lineTo(4, 12);
        ctx.moveTo(-10, 12); ctx.lineTo(10, 12);
        ctx.stroke();
        ctx.beginPath(); ctx.arc(8, -6, 2.3, 0, Math.PI * 2); ctx.fill();
      } else if (type === 'laptop') {
        ctx.strokeRect(-12, -11, 24, 16);
        ctx.beginPath(); ctx.moveTo(-16, 10); ctx.lineTo(16, 10); ctx.stroke();
        ctx.beginPath(); ctx.arc(0, -3, 2.3, 0, Math.PI * 2); ctx.fill();
      } else if (type === 'phone') {
        ctx.beginPath(); ctx.roundRect(-8, -14, 16, 28, 3); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(-3, 10); ctx.lineTo(3, 10); ctx.stroke();
        ctx.beginPath(); ctx.arc(0, -7, 2.1, 0, Math.PI * 2); ctx.fill();
      } else if (type === 'mail') {
        ctx.strokeRect(-14, -10, 28, 20);
        ctx.beginPath(); ctx.moveTo(-14, -10); ctx.lineTo(0, 1); ctx.lineTo(14, -10); ctx.stroke();
        ctx.beginPath(); ctx.arc(0, 1, 2.4, 0, Math.PI * 2); ctx.fill();
      } else if (type === 'files') {
        ctx.beginPath();
        ctx.moveTo(-14, -9); ctx.lineTo(-4, -9); ctx.lineTo(-1, -4);
        ctx.lineTo(14, -4); ctx.lineTo(14, 11); ctx.lineTo(-14, 11);
        ctx.closePath();
        ctx.stroke();
        ctx.beginPath(); ctx.arc(7, 3, 2.3, 0, Math.PI * 2); ctx.fill();
      }

      ctx.restore();
    };

    const quadPt = (u, x0, y0, cx1, cy1, x1, y1) => {
      const inv = 1 - u;
      return {
        x: inv * inv * x0 + 2 * inv * u * cx1 + u * u * x1,
        y: inv * inv * y0 + 2 * inv * u * cy1 + u * u * y1,
      };
    };

    const drawScene = (time) => {
      // Strict 3-colour palette on Dark Navy Hero (#1B2A4A, #FAFAFA, #F26B21)
      const ink = '#FAFAFA';
      const bg = '#1B2A4A';
      const deviceDot = '#F26B21';
      const cloudFill = '#F26B21';
      const cloudRing = '#FAFAFA';
      const shieldStroke = '#1B2A4A';
      const packetColor = '#F26B21';
      const frameStroke = '#FAFAFA';

      ctx.clearRect(0, 0, W, H);
      const t = prefersReducedMotion ? 0 : time;

      if (cloudPulse > 0) cloudPulse = Math.max(0, cloudPulse - 0.025);

      const cloudX = cx;
      const cloudY = cy + Math.sin(t * 0.0009) * 5;

      const pts = devices.map((d) => {
        const x = d.bx + Math.sin(t * 0.0007 + d.phase) * 6;
        const y = d.by + Math.cos(t * 0.0008 + d.phase) * 7;
        const hovered = pointer.active && Math.hypot(pointer.x - x, pointer.y - y) < 58;
        if (d.flash > 0) d.flash = Math.max(0, d.flash - 0.04);
        return { d, x, y, hovered };
      });

      // Draw animated flowing conduits & multi-dot trailing packets
      pts.forEach(({ d, x, y, hovered }) => {
        const midX = (x + cloudX) / 2;
        const midY = (y + cloudY) / 2 + d.bend;

        ctx.strokeStyle = hovered ? cloudFill : ink;
        ctx.lineWidth = hovered ? 2 : 1.35;
        ctx.setLineDash([5, 7]);
        ctx.lineDashOffset = prefersReducedMotion ? 0 : -t * 0.018 * d.dir;
        ctx.beginPath();
        ctx.moveTo(x, y);
        ctx.quadraticCurveTo(midX, midY, cloudX, cloudY);
        ctx.stroke();
        ctx.setLineDash([]);
        ctx.lineDashOffset = 0;

        if (!prefersReducedMotion) {
          d.packetT += d.speed * d.dir;
          if (d.packetT >= 1) {
            d.packetT = 1;
            d.dir = -1;
            cloudPulse = 1;
          } else if (d.packetT <= 0) {
            d.packetT = 0;
            d.dir = 1;
            d.flash = 1;
          }
        }

        // Sleek 3-dot directional packet trail (lead dot + 2 smaller trailing dots)
        const trailOffsets = [0, -0.045 * d.dir, -0.085 * d.dir];
        const trailRadii = [4.6, 3.1, 1.9];
        trailOffsets.forEach((off, idx) => {
          const u = Math.max(0, Math.min(1, d.packetT + off));
          const p = quadPt(u, x, y, midX, midY, cloudX, cloudY);
          ctx.fillStyle = packetColor;
          ctx.beginPath();
          ctx.arc(p.x, p.y, trailRadii[idx], 0, Math.PI * 2);
          ctx.fill();
        });
      });

      // Draw sculpted central Cloud (static outer ring is Navy in Light Mode, emitting sync pulse is Orange)
      drawCloud(cloudX, cloudY, cloudRing, cloudFill, shieldStroke, packetColor);

      // Draw crisp device endpoints
      const highlightIcon = '#1B2A4A';
      pts.forEach(({ d, x, y, hovered }) => {
        drawDeviceIcon(d.type, x, y, ink, bg, frameStroke, cloudFill, highlightIcon, deviceDot, hovered || d.flash > 0.35);
      });

      if (!prefersReducedMotion) {
        requestAnimationFrame(drawScene);
      }
    };

    requestAnimationFrame(drawScene);
  }

  /* 4. GSAP ScrollTrigger Choreography (Purposeful Motion Only) */
  if (!hasGSAP) return;
  const { gsap, ScrollTrigger } = window;
  const mm = gsap.matchMedia();

  const progressBar = document.querySelector('[data-scroll-progress]');
  if (progressBar) {
    gsap.to(progressBar, {
      scaleX: 1,
      ease: 'none',
      scrollTrigger: {
        trigger: document.documentElement,
        start: 'top top',
        end: 'bottom bottom',
        scrub: prefersReducedMotion ? true : 0.2,
      },
    });
  }

  mm.add('(prefers-reduced-motion: no-preference)', () => {
    // One restrained Hero entrance on load
    gsap.fromTo(
      '[data-hero-reveal]',
      { opacity: 0, y: 18 },
      { opacity: 1, y: 0, duration: 0.65, stagger: 0.07, ease: 'power3.out', clearProps: 'opacity,transform' }
    );

    // Problem crescent moon rises gently behind the protected cloud on scroll
    const problemMoon = document.querySelector('[data-problem-moon]');
    if (problemMoon) {
      gsap.fromTo(
        problemMoon,
        { y: 12, rotate: -10 },
        {
          y: -6,
          rotate: 6,
          ease: 'none',
          scrollTrigger: {
            trigger: '.problem',
            start: 'top bottom',
            end: 'bottom top',
            scrub: 0.5,
            invalidateOnRefresh: true,
          },
        }
      );
    }

    // Calm entrance reveals (computed AFTER pins via refreshPriority: -2)
    gsap.utils.toArray('[data-reveal]').forEach((el) => {
      gsap.fromTo(
        el,
        { opacity: 0, y: 24 },
        {
          opacity: 1,
          y: 0,
          duration: 0.7,
          ease: 'power3.out',
          clearProps: 'opacity,transform',
          scrollTrigger: {
            trigger: el,
            start: 'top 90%',
            refreshPriority: -2,
            invalidateOnRefresh: true,
            toggleActions: 'play none none none',
          },
        }
      );
    });

    // Once-only count-up on 120 and 15
    document.querySelectorAll('[data-count-to]').forEach((el) => {
      const targetVal = parseInt(el.getAttribute('data-count-to'), 10);
      if (Number.isNaN(targetVal)) return;
      const obj = { val: 0 };
      ScrollTrigger.create({
        trigger: el,
        start: 'top 88%',
        once: true,
        refreshPriority: -2,
        onEnter: () => {
          gsap.to(obj, {
            val: targetVal,
            duration: 0.9,
            ease: 'power3.out',
            onUpdate: () => { el.textContent = String(Math.round(obj.val)); },
          });
        },
      });
    });
  });

  /* 5. All-Sizes Pinned Slide Scenes (Smooth Lenis + Calm ScrollTrigger Scrubbing) */
  mm.add('(prefers-reduced-motion: no-preference)', () => {
    /* A. Services — Kinetic Pillar Slide (Horizontal Triptych on Desktop, Vertical Accordion Slide on Mobile/Tablet) */
    const servicesEl = document.querySelector('[data-services-pin]');
    const pillars = Array.from(document.querySelectorAll('[data-pillar]'));
    const srvProgress = document.querySelector('[data-services-progress]');
    let srvTrigger = null;
    let activeSrv = 0;

    const setSrv = (idx) => {
      activeSrv = idx;
      pillars.forEach((p, i) => p.classList.toggle('is-active', i === idx));
      if (srvProgress) {
        srvProgress.style.transform = `scaleX(${((idx + 1) / pillars.length).toFixed(4)})`;
      }
    };

    if (servicesEl && pillars.length === 3) {
      document.documentElement.classList.add('js-services-pinned');
      setSrv(0);

      const srvRatios = [0.05, 0.5, 0.95];
      let srvJumpLock = false;
      let srvJumpTimer = null;

      const goToSrv = (idx, syncScroll = true) => {
        const clamped = Math.max(0, Math.min(2, idx));
        setSrv(clamped);
        if (!syncScroll || !srvTrigger) return;
        srvJumpLock = true;
        window.clearTimeout(srvJumpTimer);
        const dest = srvTrigger.start + (srvTrigger.end - srvTrigger.start) * srvRatios[clamped];
        if (lenis) lenis.scrollTo(dest, { duration: 0.75 });
        else window.scrollTo({ top: dest, behavior: 'smooth' });
        srvJumpTimer = window.setTimeout(() => { srvJumpLock = false; }, 800);
      };

      srvTrigger = ScrollTrigger.create({
        trigger: servicesEl,
        start: 'top top',
        end: () => `+=${window.innerHeight * 1.85}`,
        pin: true,
        scrub: 0.7,
        anticipatePin: 1,
        invalidateOnRefresh: true,
        onUpdate: (self) => {
          if (srvJumpLock) return;
          if (srvProgress) {
            srvProgress.style.transform = `scaleX(${(0.333 + self.progress * 0.667).toFixed(4)})`;
          }
          const idx = self.progress < 0.33 ? 0 : self.progress < 0.67 ? 1 : 2;
          if (idx !== activeSrv) setSrv(idx);
        },
      });

      pinnedNav['#services'] = { trigger: srvTrigger, reset: () => setSrv(0) };

      pillars.forEach((pillar, idx) => {
        pillar.addEventListener('click', () => goToSrv(idx, true));
        pillar.addEventListener('keydown', (e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            goToSrv(idx, true);
          }
        });
      });
    }

    /* B. How It Works — Pinned Stacked Card-Deck Slide (Smooth Scroll Scrub, Next card rises from the back) */
    const procEl = document.querySelector('[data-process-pin]');
    const procTrack = document.querySelector('[data-process-track]');
    const stepSlides = Array.from(document.querySelectorAll('[data-step-slide]'));
    const procLine = document.querySelector('[data-process-line]');
    const watermark = document.querySelector('[data-process-watermark]');
    let activeStep = 0;

    const setStep = (idx) => {
      activeStep = idx;
      if (watermark) watermark.textContent = `0${idx + 1}`;
      stepSlides.forEach((s, i) => {
        s.classList.toggle('is-active', i === idx);
      });
    };

    if (procEl && procTrack && stepSlides.length === 3) {
      document.documentElement.classList.add('js-process-pinned');
      setStep(0);

      // Initial stacked deck positions: Card 0 in front, Cards 1 & 2 peeking cleanly from behind
      gsap.set(stepSlides[0], { y: 0, scale: 1, opacity: 1 });
      gsap.set(stepSlides[1], { y: 26, scale: 0.94, opacity: 0.72 });
      gsap.set(stepSlides[2], { y: 50, scale: 0.88, opacity: 0.44 });

      const deckTl = gsap.timeline({
        scrollTrigger: {
          trigger: procEl,
          start: 'top top',
          end: () => `+=${window.innerHeight * 2.0}`,
          pin: true,
          scrub: 0.85,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            if (procLine) {
              procLine.style.transform = `scaleX(${(0.333 + self.progress * 0.667).toFixed(4)})`;
            }
            const idx = self.progress < 0.34 ? 0 : self.progress < 0.72 ? 1 : 2;
            if (idx !== activeStep) setStep(idx);
          },
        },
      });

      // Step 01 exits upward while Step 02 rises forward from the back & Step 03 steps up
      deckTl
        .to(stepSlides[0], { y: -96, scale: 0.95, opacity: 0, duration: 1, ease: 'power2.inOut' }, 0)
        .to(stepSlides[1], { y: 0, scale: 1, opacity: 1, duration: 1, ease: 'power2.inOut' }, 0)
        .to(stepSlides[2], { y: 26, scale: 0.94, opacity: 0.72, duration: 1, ease: 'power2.inOut' }, 0)
        // Step 02 exits upward while Step 03 rises forward from the back
        .to(stepSlides[1], { y: -96, scale: 0.95, opacity: 0, duration: 1, ease: 'power2.inOut' }, 1)
        .to(stepSlides[2], { y: 0, scale: 1, opacity: 1, duration: 1, ease: 'power2.inOut' }, 1);

      pinnedNav['#how-it-works'] = { trigger: deckTl.scrollTrigger, reset: () => setStep(0) };
    }

    return () => {
      pinnedNav['#services'] = null;
      pinnedNav['#how-it-works'] = null;
      document.documentElement.classList.remove('js-services-pinned');
      document.documentElement.classList.remove('js-process-pinned');
    };
  });

  window.setTimeout(() => {
    ScrollTrigger.sort();
    ScrollTrigger.refresh();
  }, 220);
})();
