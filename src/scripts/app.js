import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';

gsap.registerPlugin(ScrollTrigger);

const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const isFinePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

let lenisInstance = null;

function initPreloader() {
  const html = document.documentElement;
  const ldr = document.querySelector('[data-ldr]');
  if (!ldr || !html.classList.contains('ld')) {
    html.classList.remove('ld');
    return Promise.resolve();
  }

  const pctEl = ldr.querySelector('[data-ldr-pct]');
  const codeEl = ldr.querySelector('[data-ldr-code]');
  const fillEl = ldr.querySelector('[data-ldr-fill]');
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789/.-';
  const targetText = 'SYS.READY // SABARI';

  return new Promise((resolve) => {
    let finished = false;
    const finish = () => {
      if (finished) return;
      finished = true;
      try {
        sessionStorage.setItem('sabari_seen', '1');
      } catch {}
      html.classList.remove('ld');
      ldr.style.display = 'none';
      resolve();
    };

    // Safety fallback in case tab is backgrounded / rAF is throttled
    const fallbackTimer = window.setTimeout(finish, 1800);

    const state = { val: 0 };
    gsap.to(state, {
      val: 100,
      duration: 1.05,
      ease: 'power2.inOut',
      onUpdate() {
        const p = Math.round(state.val);
        if (pctEl) pctEl.textContent = String(p).padStart(3, '0');
        if (fillEl) fillEl.style.width = `${p}%`;
        if (codeEl) {
          const revealCount = Math.floor((p / 100) * targetText.length);
          let out = '';
          for (let i = 0; i < targetText.length; i++) {
            out += i < revealCount ? targetText[i] : chars[(p + i * 3) % chars.length];
          }
          codeEl.textContent = out;
        }
      },
      onComplete() {
        window.clearTimeout(fallbackTimer);
        gsap.to(ldr, {
          yPercent: -100,
          duration: 0.55,
          ease: 'expo.inOut',
          onComplete: finish,
        });
      },
    });
  });
}

function initLenis() {
  const heroWrap = document.querySelector('[data-hero-wrap]');
  const syncHeaderState = () => {
    if (!heroWrap) return;
    const threshold = Math.max(200, heroWrap.offsetHeight - 130);
    document.body.classList.toggle('past-hero', window.scrollY > threshold);
  };

  window.addEventListener('scroll', syncHeaderState, { passive: true });
  syncHeaderState();

  if (prefersReduced) return;

  lenisInstance = new Lenis({
    lerp: 0.1,
    smoothWheel: true,
    wheelMultiplier: 0.95,
  });

  window.__lenis = lenisInstance;

  lenisInstance.on('scroll', () => {
    ScrollTrigger.update();
    syncHeaderState();
  });

  gsap.ticker.add((time) => {
    lenisInstance?.raf(time * 1000);
  });
  gsap.ticker.lagSmoothing(0);

  // Smooth anchor scrolling (force overrides in-flight tweens cleanly)
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', (e) => {
      const href = anchor.getAttribute('href');
      if (!href || href === '#') return;
      const target = document.querySelector(href);
      if (!target) return;
      e.preventDefault();
      if (href === '#top') {
        lenisInstance.scrollTo(0, { duration: 0.9, force: true });
      } else {
        lenisInstance.scrollTo(target, { offset: -74, duration: 0.95, force: true });
      }
    });
  });
}

function initHero() {
  if (prefersReduced) return;

  const display = document.querySelector('[data-hero-display]');
  const charImg = document.querySelector('[data-hero-character]');
  const parallaxWrap = document.querySelector('[data-parallax-wrap]');
  const panel = document.querySelector('[data-hero-panel]');
  const bottom = document.querySelector('[data-hero-bottom]');

  const tl = gsap.timeline({ defaults: { ease: 'expo.out' } });
  if (display) {
    tl.from(display, { y: 34, opacity: 0, duration: 0.9 }, 0);
  }
  if (charImg) {
    tl.from(charImg, { y: 40, opacity: 0, scale: 0.96, duration: 1.0 }, 0.08);
  }
  if (panel) {
    tl.from(panel, { x: 24, opacity: 0, duration: 0.85 }, 0.14);
  }
  if (bottom) {
    tl.from(bottom.children, { y: 18, opacity: 0, stagger: 0.08, duration: 0.7 }, 0.18);
  }

  // Subtle ambient breathing + responsive mouse parallax on desktop
  if (parallaxWrap && isFinePointer && window.innerWidth > 960) {
    gsap.to(parallaxWrap, {
      y: -7,
      duration: 3.4,
      ease: 'sine.inOut',
      yoyo: true,
      repeat: -1,
    });

    const xChar = gsap.quickTo(charImg, 'x', { duration: 0.65, ease: 'power3.out' });
    const yChar = gsap.quickTo(charImg, 'y', { duration: 0.65, ease: 'power3.out' });
    const rotChar = gsap.quickTo(charImg, 'rotation', { duration: 0.75, ease: 'power3.out' });
    const xDisplay = display ? gsap.quickTo(display, 'x', { duration: 0.8, ease: 'power3.out' }) : null;

    window.addEventListener(
      'pointermove',
      (e) => {
        if (window.innerWidth <= 960) return;
        const nx = e.clientX / window.innerWidth - 0.5;
        const ny = e.clientY / window.innerHeight - 0.5;
        xChar(nx * 22);
        yChar(ny * 12);
        rotChar(nx * 1.4);
        if (xDisplay) xDisplay(nx * -12);
      },
      { passive: true }
    );
  }
}

function initIntro() {
  // Word-by-word scroll scrub on main introduction statement
  const stmt = document.querySelector('[data-scrub-words]');
  if (stmt) {
    const raw = stmt.textContent?.trim() || '';
    stmt.setAttribute('aria-label', raw);
    const words = raw.split(/\s+/);
    stmt.textContent = '';
    const spans = words.map((word, idx) => {
      const sp = document.createElement('span');
      sp.className = 'wd-scrub';
      sp.textContent = word + (idx < words.length - 1 ? ' ' : '');
      sp.style.transition = 'opacity 0.2s ease';
      stmt.appendChild(sp);
      return sp;
    });

    if (!prefersReduced) {
      gsap.set(spans, { opacity: 0.22 });
      gsap.to(spans, {
        opacity: 1,
        stagger: 0.08,
        ease: 'none',
        scrollTrigger: {
          trigger: stmt,
          start: 'top 84%',
          end: 'bottom 48%',
          scrub: true,
        },
      });
    }
  }

  // Subtle parallax on intro geometric blueprint
  const bp = document.querySelector('[data-intro-bp]');
  if (bp && !prefersReduced) {
    gsap.to(bp, {
      y: 44,
      x: -24,
      ease: 'none',
      scrollTrigger: {
        trigger: '.intro-sec',
        start: 'top bottom',
        end: 'bottom top',
        scrub: true,
      },
    });
  }

  // Pointer image trail on desktop fine pointers
  const trailZone = document.querySelector('[data-trail-zone]');
  if (trailZone && isFinePointer && !prefersReduced) {
    const imgs = [...trailZone.querySelectorAll('.trail-img')];
    if (!imgs.length) return;

    let idx = 0;
    let lastX = 0;
    let lastY = 0;

    trailZone.addEventListener(
      'pointermove',
      (e) => {
        if (window.innerWidth <= 960) return;
        const rect = trailZone.getBoundingClientRect();
        const cx = e.clientX - rect.left;
        const cy = e.clientY - rect.top;
        if (Math.hypot(cx - lastX, cy - lastY) < 135) return;
        lastX = cx;
        lastY = cy;

        const img = imgs[idx++ % imgs.length];
        gsap.killTweensOf(img);
        gsap.set(img, {
          x: cx - img.offsetWidth / 2,
          y: cy - img.offsetHeight / 2,
          opacity: 0.92,
          scale: 0.65,
          rotation: gsap.utils.random(-7, 7),
          zIndex: idx,
        });
        gsap
          .timeline()
          .to(img, { scale: 1, duration: 0.45, ease: 'expo.out' })
          .to(img, { opacity: 0, scale: 0.88, y: '+=34', duration: 0.6, ease: 'power2.in' }, 0.45);
      },
      { passive: true }
    );
  }
}

function initSkills() {
  // Single kinetic marquee
  const mqTrack = document.querySelector('[data-marquee]');
  if (mqTrack && !prefersReduced) {
    const mqTween = gsap.to(mqTrack, {
      xPercent: -50,
      duration: 28,
      ease: 'none',
      repeat: -1,
    });
    mqTrack.addEventListener('pointerenter', () => mqTween.timeScale(0.35));
    mqTrack.addEventListener('pointerleave', () => mqTween.timeScale(1));
  }

  // Category filter tabs
  const tabsWrap = document.querySelector('[data-skill-tabs]');
  const grid = document.querySelector('[data-skill-grid]');
  if (tabsWrap && grid) {
    const buttons = [...tabsWrap.querySelectorAll('[data-skill-filter]')];
    const cards = [...grid.querySelectorAll('[data-skill-card]')];

    buttons.forEach((btn) => {
      btn.addEventListener('click', () => {
        const filter = btn.dataset.skillFilter;
        buttons.forEach((b) => {
          const active = b === btn;
          b.classList.toggle('is-active', active);
          b.setAttribute('aria-selected', String(active));
        });

        grid.classList.toggle('is-filtered', filter !== 'all');
        cards.forEach((card) => {
          const show = filter === 'all' || card.dataset.skillCard === filter;
          card.classList.toggle('is-hidden', !show);
          if (show && !prefersReduced) {
            gsap.fromTo(
              card,
              { opacity: 0, y: 12 },
              { opacity: 1, y: 0, duration: 0.35, ease: 'power2.out' }
            );
          }
        });
        ScrollTrigger.refresh();
      });
    });
  }

  // Staggered pill reveal
  if (!prefersReduced) {
    document.querySelectorAll('[data-skill-card]').forEach((card) => {
      const pills = card.querySelectorAll('[data-skill-pill]');
      gsap.from(pills, {
        y: 12,
        opacity: 0,
        stagger: 0.04,
        duration: 0.45,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: card,
          start: 'top 86%',
          once: true,
        },
      });
    });
  }
}

function initProjects() {
  if (prefersReduced) return;

  const mm = gsap.matchMedia();
  mm.add('(min-width: 1024px)', () => {
    const cards = gsap.utils.toArray('[data-wkc]');
    cards.forEach((card, i) => {
      const next = cards[i + 1];
      if (!next) return;
      const inner = card.querySelector('.wkc-in');
      const dim = card.querySelector('.wkc-dim');
      const triggerCfg = {
        trigger: next,
        start: 'top bottom',
        end: 'top 92px',
        scrub: true,
      };
      if (inner) {
        gsap.to(inner, { scale: 0.94, ease: 'none', scrollTrigger: triggerCfg });
      }
      if (dim) {
        gsap.to(dim, { opacity: 0.45, ease: 'none', scrollTrigger: { ...triggerCfg } });
      }
    });
  });
}

function initServices() {
  const list = document.querySelector('[data-ix]');
  const hl = document.querySelector('[data-ix-hl]');
  const dock = document.querySelector('[data-dock]');
  const floatBox = document.querySelector('[data-ix-float]');
  if (!list || !hl) return;

  const rows = [...list.querySelectorAll('[data-ix-row]')];
  const dockImgs = dock ? [...dock.querySelectorAll('[data-dock-img]')] : [];
  const dockCounter = dock?.querySelector('[data-dock-counter]');
  const dockLabel = dock?.querySelector('[data-dock-label]');
  const floatImgs = floatBox ? [...floatBox.querySelectorAll('[data-float-img]')] : [];

  let activeIdx = 0;
  let engaged = false;

  const activate = (idx, moveHighlight = true) => {
    activeIdx = idx;
    const row = rows[idx];
    if (!row) return;

    rows.forEach((r, i) => r.classList.toggle('is-act', i === idx));

    dockImgs.forEach((img, i) => img.classList.toggle('is-on', i === idx));
    floatImgs.forEach((img, i) => img.classList.toggle('is-on', i === idx));

    if (dockCounter) {
      dockCounter.textContent = `${String(idx + 1).padStart(2, '0')} / ${String(rows.length).padStart(2, '0')}`;
    }
    if (dockLabel) {
      const title = row.querySelector('.ix-title')?.textContent?.trim() || '';
      const code = row.querySelector('.ix-code')?.textContent?.trim() || '';
      dockLabel.textContent = `${code} — ${title}`;
    }

    if (moveHighlight && !prefersReduced) {
      gsap.to(hl, {
        y: row.offsetTop,
        height: row.offsetHeight,
        opacity: 1,
        duration: engaged ? 0.48 : 0.01,
        ease: 'expo.out',
        overwrite: true,
      });
      if (!engaged) {
        gsap.fromTo(hl, { opacity: 0 }, { opacity: 1, duration: 0.3, ease: 'power2.out' });
      }
      engaged = true;
    }
  };

  rows.forEach((row, idx) => {
    row.addEventListener('pointerenter', () => {
      if (window.innerWidth > 1023) activate(idx);
    });
    row.addEventListener('focus', () => activate(idx, window.innerWidth > 1023));
    row.addEventListener('click', () => activate(idx, window.innerWidth > 1023));
  });

  list.addEventListener('pointerleave', () => {
    engaged = false;
    gsap.to(hl, { opacity: 0, duration: 0.35, ease: 'power2.out', overwrite: true });
  });

  window.addEventListener('resize', () => {
    if (engaged && rows[activeIdx]) {
      gsap.set(hl, { y: rows[activeIdx].offsetTop, height: rows[activeIdx].offsetHeight });
    }
  });

  // Floating cursor-following preview on desktop
  if (floatBox && isFinePointer && !prefersReduced) {
    let targetX = 0;
    let targetY = 0;
    let curX = 0;
    let curY = 0;

    list.addEventListener('pointerenter', (e) => {
      if (window.innerWidth <= 1023) return;
      curX = targetX = e.clientX;
      curY = targetY = e.clientY;
      floatBox.classList.add('is-on');
    });

    list.addEventListener('pointerleave', () => {
      floatBox.classList.remove('is-on');
    });

    window.addEventListener(
      'pointermove',
      (e) => {
        targetX = e.clientX;
        targetY = e.clientY;
      },
      { passive: true }
    );

    gsap.ticker.add(() => {
      if (!floatBox.classList.contains('is-on')) return;
      const dx = targetX - curX;
      curX += dx * 0.14;
      curY += (targetY - curY) * 0.14;
      const rot = gsap.utils.clamp(-7, 7, dx * 0.05);
      floatBox.style.transform = `translate3d(${curX + 34}px, ${curY - floatBox.offsetHeight / 2}px, 0) rotate(${rot}deg)`;
    });
  }
}

function initBlueprintVisuals() {
  // Animated process circuit diagram
  const bpBox = document.querySelector('[data-bp-diagram]');
  if (bpBox) {
    const path = bpBox.querySelector('[data-bp-path]');
    const head = bpBox.querySelector('[data-bp-head]');
    const nodes = bpBox.querySelectorAll('[data-bp-nodes] circle');

    if (path && typeof path.getTotalLength === 'function') {
      const len = path.getTotalLength();
      path.style.strokeDasharray = `${len} ${len}`;

      if (prefersReduced) {
        path.style.strokeDashoffset = '0';
        if (head) head.setAttribute('opacity', '0');
      } else {
        path.style.strokeDashoffset = String(len);
        gsap.set(nodes, { scale: 0, transformOrigin: 'center center' });

        ScrollTrigger.create({
          trigger: bpBox,
          start: 'top 78%',
          once: true,
          onEnter() {
            gsap.to(nodes, {
              scale: 1,
              stagger: 0.12,
              duration: 0.45,
              ease: 'back.out(1.7)',
            });

            const prog = { t: 0 };
            gsap.to(prog, {
              t: 1,
              duration: 2.2,
              delay: 0.25,
              ease: 'power2.inOut',
              onUpdate() {
                path.style.strokeDashoffset = String(len * (1 - prog.t));
                if (head) {
                  const pt = path.getPointAtLength(len * prog.t);
                  head.setAttribute('cx', pt.x.toFixed(1));
                  head.setAttribute('cy', pt.y.toFixed(1));
                  head.setAttribute('opacity', prog.t > 0.02 && prog.t < 0.99 ? '1' : '0');
                }
              },
            });
          },
        });
      }
    }
  }

  // Contact dark card animated wireframe
  const wireSvg = document.querySelector('[data-wire-svg]');
  if (wireSvg && !prefersReduced) {
    const lines = wireSvg.querySelectorAll('.wire-line');
    gsap.set(lines, { strokeDasharray: 1, strokeDashoffset: 1 });
    ScrollTrigger.create({
      trigger: wireSvg,
      start: 'top 80%',
      once: true,
      onEnter() {
        gsap.to(lines, {
          strokeDashoffset: 0,
          duration: 1.5,
          stagger: 0.14,
          ease: 'power2.out',
        });
      },
    });
  }
}

function initJourney() {
  const fill = document.querySelector('[data-journey-fill]');
  const wrap = document.querySelector('[data-journey]');
  if (!fill || !wrap) return;

  if (prefersReduced) {
    fill.style.transform = 'scaleY(1)';
    return;
  }

  gsap.to(fill, {
    scaleY: 1,
    ease: 'none',
    scrollTrigger: {
      trigger: wrap,
      start: 'top 75%',
      end: 'bottom 65%',
      scrub: true,
    },
  });
}

function initReveals() {
  if (prefersReduced) return;

  const targets = gsap.utils.toArray('[data-reveal]');
  gsap.set(targets, { y: 20, opacity: 0 });
  ScrollTrigger.batch(targets, {
    start: 'top 93%',
    once: true,
    onEnter(batch) {
      gsap.to(batch, {
        y: 0,
        opacity: 1,
        stagger: 0.06,
        duration: 0.55,
        ease: 'expo.out',
        clearProps: 'transform',
      });
    },
  });
}

function initUI() {
  // Mobile menu drawer
  const mnav = document.querySelector('[data-mnav]');
  const openers = document.querySelectorAll('[data-burger], [data-hero-burger]');
  const closer = document.querySelector('[data-mnav-close]');
  const mlinks = document.querySelectorAll('[data-mnav-link]');

  const setNavOpen = (open) => {
    if (!mnav) return;
    mnav.classList.toggle('is-open', open);
    mnav.setAttribute('aria-hidden', String(!open));
    openers.forEach((b) => b.setAttribute('aria-expanded', String(open)));
    if (open) {
      lenisInstance?.stop();
      closer?.focus();
    } else {
      lenisInstance?.start();
    }
  };

  openers.forEach((btn) => btn.addEventListener('click', () => setNavOpen(true)));
  closer?.addEventListener('click', () => setNavOpen(false));
  mlinks.forEach((a) => a.addEventListener('click', () => setNavOpen(false)));
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && mnav?.classList.contains('is-open')) setNavOpen(false);
  });

  // FAQ accordion
  const faqBtns = document.querySelectorAll('[data-faq-btn]');
  faqBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const expanded = btn.getAttribute('aria-expanded') === 'true';
      const panelId = btn.getAttribute('aria-controls');
      const panel = panelId ? document.getElementById(panelId) : null;
      btn.setAttribute('aria-expanded', String(!expanded));
      panel?.classList.toggle('is-open', !expanded);
    });
  });

  // Copy email button
  const copyBtn = document.querySelector('[data-copy-email]');
  const copyLabel = copyBtn?.querySelector('[data-copy-label]');
  if (copyBtn && copyLabel) {
    copyBtn.addEventListener('click', async () => {
      const email = copyBtn.getAttribute('data-copy-email') || '';
      try {
        await navigator.clipboard.writeText(email);
        copyLabel.textContent = 'Copied to clipboard!';
      } catch {
        copyLabel.textContent = email;
      }
      setTimeout(() => {
        copyLabel.textContent = 'Copy email';
      }, 2200);
    });
  }

  // Contact form (validates inputs and opens prefilled mail client)
  const form = document.querySelector('[data-contact-form]');
  const statusEl = document.querySelector('[data-cf-status]');
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const fd = new FormData(form);
      const name = String(fd.get('name') || '').trim();
      const email = String(fd.get('email') || '').trim();
      const topic = String(fd.get('topic') || '').trim();
      const message = String(fd.get('message') || '').trim();

      const errs = { name: '', email: '', message: '' };
      if (name.length < 2) errs.name = 'Please enter your name.';
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) errs.email = 'Please enter a valid email address.';
      if (message.length < 10) errs.message = 'Please enter a short message (10+ characters).';

      Object.entries(errs).forEach(([key, msg]) => {
        const el = form.querySelector(`[data-err-for="${key}"]`);
        if (el) el.textContent = msg;
      });

      if (errs.name || errs.email || errs.message) {
        if (statusEl) statusEl.textContent = '';
        return;
      }

      const subject = encodeURIComponent(`[Portfolio] ${topic} — from ${name}`);
      const body = encodeURIComponent(`Name: ${name}\nReply Email: ${email}\nTopic: ${topic}\n\n${message}`);
      window.location.href = `mailto:saba47559@gmail.com?subject=${subject}&body=${body}`;
      if (statusEl) {
        statusEl.textContent = 'Opening your email app — or email saba47559@gmail.com directly.';
      }
    });
  }

  // Custom Context Cursor
  const cur = document.querySelector('[data-cur]');
  const curText = cur?.querySelector('[data-cur-text]');
  if (cur && curText && isFinePointer && !prefersReduced) {
    let tx = -100;
    let ty = -100;
    let cx = -100;
    let cy = -100;

    window.addEventListener(
      'pointermove',
      (e) => {
        tx = e.clientX;
        ty = e.clientY;
      },
      { passive: true }
    );

    document.querySelectorAll('[data-cursor]').forEach((el) => {
      el.addEventListener('pointerenter', () => {
        curText.textContent = el.getAttribute('data-cursor') || 'Open';
        cur.classList.add('is-on');
      });
      el.addEventListener('pointerleave', () => {
        cur.classList.remove('is-on');
      });
    });

    gsap.ticker.add(() => {
      if (!cur.classList.contains('is-on')) return;
      cx += (tx - cx) * 0.22;
      cy += (ty - cy) * 0.22;
      cur.style.transform = `translate3d(${cx + 16}px, ${cy + 16}px, 0)`;
    });
  }
}

async function boot() {
  // Attach all UI, navigation, filters, and scroll listeners immediately
  initLenis();
  initIntro();
  initSkills();
  initProjects();
  initServices();
  initBlueprintVisuals();
  initJourney();
  initReveals();
  initUI();
  ScrollTrigger.refresh();

  await initPreloader();
  initHero();
  ScrollTrigger.refresh();
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', boot, { once: true });
} else {
  boot();
}
