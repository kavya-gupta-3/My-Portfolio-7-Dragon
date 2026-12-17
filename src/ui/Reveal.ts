import { gsap } from 'gsap';
import { DrawSVGPlugin } from 'gsap/DrawSVGPlugin';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';
import { $, $$ } from './dom';

gsap.registerPlugin(ScrollTrigger, SplitText, DrawSVGPlugin);

/** Cards that hang in the air and drift while they are on screen. */
const FLOAT = '.ach, .ars-group, .vault-item, .proj, .ai-way, .skill-tree, .hero-stats li';
/** Small things inside a card that pop in after it arrives. */
const POP = '.chips li, .tags li, .ars-items li, .nodes li, .ai-stats li';

export interface RevealHooks {
  /** Pixel's colour for the hobby level on screen (an index into HOBBY_PALETTES). */
  onChapter: (palette: number) => void;
}

/**
 * Every DOM animation that is tied to scrolling: reveals, split-text
 * headlines, the pinned horizontal hobby "levels", counters, the skill-tree
 * wiring and the dream parallax.
 */
export function initReveal(hooks: RevealHooks, reduced: boolean) {
  const mm = gsap.matchMedia();

  // ------------------------------------------------------------ idle float
  // Cards hang in the air: each drifts up and down on its own slow rhythm, but
  // only while it is on screen. It moves GSAP's `y` (and a hair of rotation),
  // which the pointer tilt and the CSS hover lift leave alone.
  const floating = $$(FLOAT);
  const drift = new Map<Element, gsap.core.Tween>();
  const visible = new Set<Element>();
  const watch = new IntersectionObserver(
    (entries) => {
      for (const e of entries) {
        if (e.isIntersecting) visible.add(e.target);
        else visible.delete(e.target);
        const t = drift.get(e.target);
        if (t) (e.isIntersecting ? t.resume() : t.pause());
      }
    },
    { rootMargin: '15% 0px' },
  );
  const float = (el: HTMLElement) => {
    if (reduced || drift.has(el) || !el.matches(FLOAT)) return;
    const i = el.parentElement ? Array.prototype.indexOf.call(el.parentElement.children, el) : 0;
    const big = el.matches('.ai-way, .skill-tree, .proj');
    const amp = el.matches('.hero-stats li') ? 4 : big ? 5 : 8;
    const duration = 3.4 + (i % 5) * 0.55;
    const t = gsap.to(el, {
      y: -amp,
      rotation: big ? 0 : i % 2 ? 0.35 : -0.35,
      duration,
      delay: ((i * 0.37) % 1) * duration,
      ease: 'sine.inOut',
      yoyo: true,
      repeat: -1,
      paused: !visible.has(el),
    });
    drift.set(el, t);
  };
  for (const el of floating) watch.observe(el);

  // ---------------------------------------------------------------- reveals
  // Cards rise into place with a slight swing, then their tags pop in one by one.
  const items = $$('[data-reveal]');
  const popsOf = (el: Element) => $$(POP, el).filter((p) => p.closest('[data-reveal]') === el);
  if (reduced) {
    gsap.set(items, { opacity: 1 });
  } else {
    gsap.set(items, { opacity: 0, y: 46, rotateX: 9, scale: 0.96, transformPerspective: 1000, transformOrigin: '50% 100%' });
    gsap.set(items.flatMap(popsOf), { opacity: 0, y: 10, scale: 0.7 });
    ScrollTrigger.batch(items, {
      start: 'top 88%',
      once: true,
      onEnter: (batch) => {
        gsap.to(batch, {
          opacity: 1,
          y: 0,
          rotateX: 0,
          scale: 1,
          duration: 1.2,
          ease: 'expo.out',
          overwrite: 'auto',
          stagger: 0.09,
        });
        batch.forEach((el, k) => {
          // once it has landed, it starts to drift
          gsap.delayedCall(1.2 + k * 0.09, () => float(el as HTMLElement));
          const pops = popsOf(el);
          if (pops.length) gsap.to(pops, { opacity: 1, y: 0, scale: 1, duration: 0.6, ease: 'back.out(2.2)', stagger: 0.035, delay: 0.3 + k * 0.09 });
        });
      },
    });
  }
  // the rest float from the start (the hero pills, the skill tree as a whole)
  for (const el of floating) if (!el.hasAttribute('data-reveal')) float(el);

  // -------------------------------------------------- depth between columns
  // On wide screens every other card in a grid scrolls a little faster, so the
  // grid reads as layered rather than flat.
  if (!reduced) {
    mm.add('(min-width: 861px)', () => {
      const tweens = $$('.ach-grid > .ach:nth-child(even), .vault > .vault-item:nth-child(even), .ars-grid > .ars-group:nth-child(even)').map((el) =>
        gsap.fromTo(el, { yPercent: 7 }, { yPercent: -7, ease: 'none', scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom top', scrub: true } }),
      );
      return () => tweens.forEach((t) => t.scrollTrigger?.kill());
    });
  }

  // ----------------------------------------------------- split headlines
  for (const el of $$('.sec-title')) {
    const split = SplitText.create(el, { type: 'chars', charsClass: 'split-char' });
    if (reduced) continue;
    gsap.from(split.chars, {
      yPercent: 110,
      rotateX: -80,
      opacity: 0,
      transformOrigin: '50% 100% -40px',
      duration: 1.2,
      ease: 'expo.out',
      stagger: 0.035,
      scrollTrigger: { trigger: el, start: 'top 85%', once: true },
    });
  }
  for (const el of $$('[data-split]:not(.sec-title)')) {
    const split = SplitText.create(el, { type: 'lines,words', linesClass: 'split-line', wordsClass: 'split-word' });
    if (reduced) continue;
    gsap.from(split.words, {
      yPercent: 105,
      opacity: 0,
      duration: 1,
      ease: 'expo.out',
      stagger: 0.025,
      scrollTrigger: { trigger: el, start: 'top 88%', once: true },
    });
  }

  // ---------------------------------------------------------- the verdict
  const verdict = $('.mf-verdict-main');
  if (verdict && !reduced) {
    gsap.fromTo(
      verdict,
      { clipPath: 'inset(0 100% 0 0)', scale: 1.08 },
      {
        clipPath: 'inset(0 0% 0 0)',
        scale: 1,
        ease: 'none',
        scrollTrigger: { trigger: verdict, start: 'top 92%', end: 'top 50%', scrub: true },
      },
    );
  }

  // ------------------------------------------------- hobbies, as levels
  const pin = $('.hobby-pin');
  const track = $('.hobby-track');
  const hobbies = $$('.hobby');
  const levels = $$('.hobby-levels li');
  const xp = $('#hobby-xp');
  let current = -1;
  const last = Math.max(1, hobbies.length - 1);
  const palettes = hobbies.map((h) => Number(h.dataset.palette ?? 0));
  const setLevel = (level: number) => {
    const lv = Math.max(0, Math.min(hobbies.length - 1, Math.round(level)));
    hooks.onChapter(palettes[lv] ?? 0);
    xp?.style.setProperty('--p', String(Math.min(1, level / last + 0.001)));
    if (lv === current) return;
    current = lv;
    hobbies.forEach((h, i) => h.classList.toggle('is-on', i === lv));
    levels.forEach((l, i) => l.classList.toggle('is-on', i <= lv));
  };
  setLevel(0);
  if (pin && track) {
    mm.add('(min-width: 861px)', () => {
      const distance = () => track.scrollWidth - window.innerWidth;
      const tween = gsap.to(track, {
        x: () => -distance(),
        ease: 'none',
        scrollTrigger: {
          trigger: pin,
          start: 'top top',
          end: () => `+=${distance() * 1.15}`,
          pin: true,
          // measured first: every trigger further down the page sits below its pin spacing
          refreshPriority: 1,
          scrub: reduced ? true : 0.6,
          invalidateOnRefresh: true,
          anticipatePin: 1,
          onUpdate: (self) => setLevel(self.progress * last),
        },
      });
      // parallax inside each level
      for (const h of hobbies) {
        const visual = h.querySelector('.hv');
        if (!visual || reduced) continue;
        gsap.fromTo(visual, { xPercent: 22, rotate: 6 }, {
          xPercent: -22,
          rotate: -6,
          ease: 'none',
          scrollTrigger: { trigger: h, containerAnimation: tween, start: 'left right', end: 'right left', scrub: true },
        });
      }
      return () => tween.scrollTrigger?.kill();
    });
    mm.add('(max-width: 860px)', () => {
      const triggers = hobbies.map((h, i) =>
        ScrollTrigger.create({ trigger: h, start: 'top 60%', end: 'bottom 40%', onToggle: (s) => s.isActive && setLevel(i) }),
      );
      return () => triggers.forEach((t) => t.kill());
    });
  }

  // ----------------------------------------------------------- counters
  for (const el of $$<HTMLElement>('.ach-value[data-count]')) {
    const value = Number(el.dataset.count);
    const prefix = el.dataset.prefix ?? '';
    const suffix = el.dataset.suffix ?? '';
    const obj = { v: 0 };
    const paint = () => (el.textContent = `${prefix}${Math.round(obj.v)}${suffix}`);
    if (reduced || value === 0) continue;
    paint();
    gsap.to(obj, {
      v: value,
      duration: 2.2,
      ease: 'expo.out',
      onUpdate: paint,
      scrollTrigger: { trigger: el, start: 'top 85%', once: true },
    });
  }

  // ------------------------------------------------------ skill wiring
  const tree = $('#skill-tree');
  const svg = tree?.querySelector('svg');
  const root = tree?.querySelector('.skill-root');
  const branches = tree ? $$('.branch', tree) : [];
  const wire = () => {
    if (!tree || !svg || !root) return;
    const box = tree.getBoundingClientRect();
    const r = root.getBoundingClientRect();
    const x0 = r.left + r.width / 2 - box.left;
    const y0 = r.bottom - box.top;
    let paths = '';
    for (const b of branches) {
      const bb = b.getBoundingClientRect();
      const x1 = bb.left + bb.width / 2 - box.left;
      const y1 = bb.top - box.top;
      const my = (y0 + y1) / 2;
      paths += `<path d="M${x0},${y0} C${x0},${my} ${x1},${my} ${x1},${y1}"/><circle cx="${x1}" cy="${y1}" r="4"/>`;
    }
    svg.setAttribute('viewBox', `0 0 ${box.width} ${box.height}`);
    svg.innerHTML = paths + `<circle cx="${x0}" cy="${y0}" r="4"/>`;
    if (!reduced) {
      gsap.fromTo(svg.querySelectorAll('path'), { drawSVG: '0%' }, {
        drawSVG: '100%',
        duration: 1.6,
        ease: 'expo.inOut',
        stagger: 0.12,
        scrollTrigger: { trigger: tree, start: 'top 70%', once: true },
      });
    }
  };
  wire();
  ScrollTrigger.addEventListener('refresh', wire);

  // ------------------------------------------------------ dream parallax
  if (!reduced) {
    $$('.dream').forEach((d, i) => {
      gsap.fromTo(d, { y: 80 + i * 40 }, { y: -60 - i * 30, ease: 'none', scrollTrigger: { trigger: d, start: 'top bottom', end: 'bottom top', scrub: true } });
      gsap.from(d, { opacity: 0, duration: 1.4, ease: 'power2.out', scrollTrigger: { trigger: d, start: 'top 85%', once: true } });
    });
  }

  // fonts and late layout shifts → recompute every trigger
  document.fonts?.ready.then(() => ScrollTrigger.refresh());
}
