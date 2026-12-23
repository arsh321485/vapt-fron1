<template>
  <canvas ref="canvas" aria-hidden="true"></canvas>
</template>

<script>
const CHARS = '01ABCDEF<>/{}#$%';
const CELL = 18;
const FRAME_MS = 55;

/** Falling-character background used behind the marketing heroes. */
export default {
  name: 'MatrixRain',
  mounted() {
    // Kept off reactive data: these change on every frame.
    this.drops = [];
    this.motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    this.motionQuery.addEventListener('change', this.restart);
    window.addEventListener('resize', this.onResize);
    this.resizeCanvas();
    this.restart();
  },
  beforeUnmount() {
    cancelAnimationFrame(this.frame);
    this.motionQuery.removeEventListener('change', this.restart);
    window.removeEventListener('resize', this.onResize);
  },
  methods: {
    onResize() {
      this.resizeCanvas();
      if (this.motionQuery.matches) this.drawStill();
    },
    resizeCanvas() {
      const canvas = this.$refs.canvas;
      if (!canvas) return;
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
      this.drops = Array.from({ length: Math.ceil(canvas.width / CELL) }, () => Math.random() * -40);
    },
    restart() {
      cancelAnimationFrame(this.frame);
      if (this.motionQuery.matches) {
        this.drawStill();
        return;
      }
      let last = 0;
      const loop = (time) => {
        this.frame = requestAnimationFrame(loop);
        if (time - last > FRAME_MS) {
          last = time;
          this.drawFrame();
        }
      };
      this.frame = requestAnimationFrame(loop);
    },
    isLight() {
      return document.documentElement.classList.contains('vf-light');
    },
    drawChar(ctx, column, y) {
      const light = this.isLight();
      if (Math.random() > 0.975) ctx.fillStyle = light ? '#DC2626' : '#EF4444';
      else if (column % 7 === 0) ctx.fillStyle = light ? 'rgba(13,148,136,.75)' : 'rgba(94,234,212,.9)';
      else ctx.fillStyle = light ? 'rgba(13,148,136,.32)' : 'rgba(45,212,191,.45)';
      ctx.fillText(CHARS[Math.floor(Math.random() * CHARS.length)], column * CELL, y);
    },
    drawFrame() {
      const canvas = this.$refs.canvas;
      if (!canvas) return;
      const ctx = canvas.getContext('2d');
      // Follows the light / dark theme of the marketing pages.
      const light = this.isLight();
      if (light !== this.wasLight) {
        this.wasLight = light;
        ctx.clearRect(0, 0, canvas.width, canvas.height);
      }
      ctx.fillStyle = light ? 'rgba(244,246,250,.16)' : 'rgba(7,4,15,.14)';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.font = '14px JetBrains Mono, monospace';
      this.drops.forEach((row, column) => {
        const y = row * CELL;
        this.drawChar(ctx, column, y);
        this.drops[column] = y > canvas.height && Math.random() > 0.97 ? 0 : row + 1;
      });
    },
    drawStill() {
      const canvas = this.$refs.canvas;
      if (!canvas) return;
      const ctx = canvas.getContext('2d');
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.font = '14px JetBrains Mono, monospace';
      for (let pass = 0; pass < 30; pass += 1) {
        this.drops.forEach((_, column) => {
          if (Math.random() <= 0.25) this.drawChar(ctx, column, Math.random() * canvas.height);
        });
      }
    },
  },
};
</script>
