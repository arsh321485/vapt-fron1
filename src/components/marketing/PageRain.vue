<template>
  <canvas
    ref="canvas"
    aria-hidden="true"
    style="position: absolute; left: 0; top: 0; width: 100%; height: 100%; z-index: -1; pointer-events: none; opacity: .45"
  ></canvas>
</template>

<script>
const CHARS = '01ABCDEF<>/{}#$%';
const COL = 18;

/**
 * Faint code rain behind a whole marketing page. Follows the light / dark theme.
 * The parent must be position: relative and isolation: isolate: the canvas sits
 * at z-index -1, above the parent background and below everything else.
 */
export default {
  name: 'PageRain',
  mounted() {
    this.mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    this.size();
    if (window.ResizeObserver) {
      this.ro = new ResizeObserver(() => this.size());
      this.ro.observe(this.$refs.canvas);
    }
    let last = 0;
    const frame = (t) => {
      this.raf = requestAnimationFrame(frame);
      if (document.hidden) return;
      if (this.mq.matches) {
        if (!this.still) {
          this.draw(true);
          this.still = true;
        }
        return;
      }
      this.still = false;
      if (t - last > 60) {
        last = t;
        this.draw(false);
      }
    };
    this.raf = requestAnimationFrame(frame);
  },
  beforeUnmount() {
    cancelAnimationFrame(this.raf);
    if (this.ro) this.ro.disconnect();
  },
  methods: {
    size() {
      const c = this.$refs.canvas;
      if (!c) return;
      const w = c.offsetWidth;
      const h = c.offsetHeight;
      if (!w || !h || (c.width === w && c.height === h)) return;
      c.width = w;
      c.height = h;
      const per = Math.max(1, Math.ceil(h / 700));
      this.drops = [];
      for (let i = 0; i < Math.ceil(w / COL); i += 1) {
        for (let k = 0; k < per; k += 1) this.drops.push({ x: i * COL, y: Math.random() * h });
      }
      this.still = false;
    },
    draw(still) {
      const c = this.$refs.canvas;
      if (!c || !this.drops) return;
      const x = c.getContext('2d');
      const W = c.width;
      const H = c.height;
      const L = document.documentElement.classList.contains('vf-light');
      if (L !== this.light) {
        this.light = L;
        x.clearRect(0, 0, W, H);
      }
      if (still) {
        x.clearRect(0, 0, W, H);
      } else {
        x.fillStyle = L ? 'rgba(244,246,250,.16)' : 'rgba(7,4,15,.14)';
        x.fillRect(0, 0, W, H);
      }
      x.font = '14px JetBrains Mono, monospace';
      const pick = () => CHARS[Math.floor(Math.random() * CHARS.length)];
      this.drops.forEach((d, i) => {
        if (still) {
          x.fillStyle = L ? 'rgba(13,148,136,.25)' : 'rgba(45,212,191,.3)';
          for (let r = 0; r < 5; r += 1) x.fillText(pick(), d.x, d.y + r * COL);
          return;
        }
        if (Math.random() > 0.975) x.fillStyle = L ? '#DC2626' : '#EF4444';
        else if (i % 7 === 0) x.fillStyle = L ? 'rgba(13,148,136,.75)' : 'rgba(94,234,212,.9)';
        else x.fillStyle = L ? 'rgba(13,148,136,.32)' : 'rgba(45,212,191,.45)';
        x.fillText(pick(), d.x, d.y);
        d.y += COL;
        if (d.y > H || Math.random() < 0.004) d.y = Math.random() < 0.5 ? 0 : Math.random() * H;
      });
    },
  },
};
</script>
