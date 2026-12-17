/**
 * <chibi-figure clip="halfSplit_A"> : the app's exercise figure, drawn by the app's own code (draw.ts) on a canvas.
 * It loads its clip only when it comes near the screen, runs at 30 fps only while it is seen, and shows the held
 * moment, still, under Reduce Motion.
 *
 * Attributes: clip (a file of /motion), fit ("figure" | "stage" | "unit"), mirrored, bare, still, paused, speed.
 */
import { drawFrame } from './draw';
import { frameAt, loadMotion, type Motion } from './motion';

const FPS = 30;
/** the largest width and height among the shipped clips (public/motion), in figure units */
const UNIT_W = 240;
const UNIT_H = 225;
const REF_H = 284;
const PAD = 12;
const FLOOR_PAD = 2;
const reduce = matchMedia('(prefers-reduced-motion: reduce)');

class ChibiFigure extends HTMLElement {
  static observedAttributes = ['clip', 'paused', 'mirrored'];
  private canvas = document.createElement('canvas');
  private ctx = this.canvas.getContext('2d')!;
  private model?: Motion;
  private clock = 0;
  private raf = 0;
  private last = 0;
  private acc = 0;
  private seen = false;
  private near = false;
  private w = 0;
  private h = 0;
  private io?: IntersectionObserver;
  private ro?: ResizeObserver;
  /** a time, in seconds, set from outside (a scrubber): the clock stops and this pose is drawn */
  private pinned: number | null = null;

  connectedCallback() {
    if (!this.hasAttribute('role')) this.setAttribute('role', 'img');
    this.canvas.style.cssText = 'display:block;width:100%;height:100%';
    this.appendChild(this.canvas);
    this.ro = new ResizeObserver(() => this.resize());
    this.ro.observe(this);
    this.io = new IntersectionObserver(
      (es) => {
        for (const e of es) {
          this.seen = e.isIntersecting;
          if (e.isIntersecting && !this.near) {
            this.near = true;
            this.load();
          }
          this.sync();
        }
      },
      { rootMargin: '200px' },
    );
    this.io.observe(this);
    reduce.addEventListener('change', this.sync);
    document.addEventListener('visibilitychange', this.sync);
  }

  disconnectedCallback() {
    this.io?.disconnect();
    this.ro?.disconnect();
    cancelAnimationFrame(this.raf);
    reduce.removeEventListener('change', this.sync);
    document.removeEventListener('visibilitychange', this.sync);
  }

  attributeChangedCallback(name: string, a: string | null, b: string | null) {
    if (a === b) return;
    if (name === 'clip' && this.near) {
      this.model = undefined;
      this.clock = 0;
      this.load();
    } else this.sync();
  }

  /** duration of the loaded clip, in seconds */
  get duration() {
    return this.model?.header.dur ?? 0;
  }

  /** draws the pose at t seconds and holds it; null hands the clock back */
  pin(t: number | null) {
    this.pinned = t;
    if (t != null) this.draw(t);
    this.sync();
  }

  private async load() {
    const clip = this.getAttribute('clip');
    if (!clip) return;
    try {
      const m = await loadMotion(`${import.meta.env.BASE_URL.replace(/\/$/, '')}/motion/${clip}.bin`);
      if (this.getAttribute('clip') !== clip) return;
      this.model = m;
      // the held moment, as the app shows it first
      this.clock = m.header.dur * 0.45;
      this.draw(this.clock);
      this.dispatchEvent(new CustomEvent('chibi-ready', { bubbles: true }));
      this.sync();
    } catch (e) {
      console.warn('chibi', e);
    }
  }

  private resize() {
    const r = this.getBoundingClientRect(), dpr = Math.min(2, devicePixelRatio || 1);
    if (!r.width || !r.height) return;
    this.w = r.width;
    this.h = r.height;
    this.canvas.width = Math.round(r.width * dpr);
    this.canvas.height = Math.round(r.height * dpr);
    this.draw(this.pinned ?? this.clock);
  }

  private moving() {
    return !!this.model && this.seen && !document.hidden && !reduce.matches && this.pinned == null && !this.hasAttribute('paused') && !this.hasAttribute('still');
  }

  private sync = () => {
    cancelAnimationFrame(this.raf);
    this.last = 0;
    if (!this.model) return;
    if (!this.moving()) {
      this.draw(this.pinned ?? (reduce.matches || this.hasAttribute('still') ? this.model.header.dur * 0.45 : this.clock));
      return;
    }
    const speed = Number(this.getAttribute('speed') ?? 1) || 1;
    const tick = (now: number) => {
      const dt = this.last ? Math.min(0.1, (now - this.last) / 1000) : 0;
      this.last = now;
      this.clock += dt * speed;
      this.acc += dt;
      if (this.acc >= 1 / FPS - 0.004) {
        this.acc = Math.min(this.acc - 1 / FPS, 1 / FPS);
        this.draw(this.clock);
        this.dispatchEvent(new CustomEvent('chibi-frame', { detail: { t: this.clock % this.duration } }));
      }
      this.raf = requestAnimationFrame(tick);
    };
    this.raf = requestAnimationFrame(tick);
  };

  private draw(t: number) {
    const m = this.model;
    if (!m || !this.w) return;
    const { ctx, w, h } = this;
    const dpr = this.canvas.width / w;
    const fitAttr = this.getAttribute('fit');
    const fit = fitAttr === 'stage' || fitAttr === 'unit' ? fitAttr : 'figure';
    const mirrored = this.hasAttribute('mirrored') !== (m.header.rightLeg === false);
    const [x0, y0, x1, floor] = m.header.bbox;
    const pad = fit !== 'stage' ? Math.max(1, Math.min(w, h) * 0.04) : PAD;
    // "unit": one scale for every clip, from the largest pose we ship, so the head is the same size in every box of a size
    const k =
      fit === 'unit'
        ? Math.min((w - 2 * pad) / UNIT_W, (h - 2 * pad) / UNIT_H)
        : fit === 'figure'
          ? Math.min((w - 2 * pad) / (x1 - x0), (h - 2 * pad) / (floor - y0))
          : Math.min(h / REF_H, (w - 2 * PAD) / (x1 - x0), (h - PAD - FLOOR_PAD) / (floor - y0));
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
    ctx.scale(dpr, dpr);
    if (mirrored) {
      ctx.translate(w, 0);
      ctx.scale(-1, 1);
    }
    // "unit" stands every figure on the same floor line, at the foot of the shared box
    const ty =
      fit === 'unit' ? h / 2 + (UNIT_H / 2) * k - floor * k : fit === 'figure' ? h / 2 - ((y0 + floor) / 2) * k : h - FLOOR_PAD - floor * k;
    ctx.translate(w / 2 - ((x0 + x1) / 2) * k, ty);
    ctx.scale(k, k);
    drawFrame(ctx, m.header, frameAt(m, t), this.hasAttribute('bare'));
  }
}

if (!customElements.get('chibi-figure')) customElements.define('chibi-figure', ChibiFigure);
