<template>
  <details ref="menu" class="xp-menu">
    <summary aria-label="Experience VAPTFIX as an Admin or a User" class="xp-summary">
      <span class="xp-dot" style="width: 7px; height: 7px; border-radius: 50%; background: #2DD4BF"></span>Experience As<span style="color: #2DD4BF; font-size: 11px">▾</span>
    </summary>
    <div class="xp-pop lc">
      <div style="display: flex; align-items: center; gap: 12px; padding: 16px 16px 14px; background: linear-gradient(180deg, rgba(45,212,191,.1), rgba(45,212,191,0))">
        <svg width="46" height="48" viewBox="18 0 84 86" aria-hidden="true" style="flex: none">
          <line x1="60" y1="22" x2="60" y2="9" stroke="#2DD4BF" stroke-width="3" stroke-linecap="round" />
          <circle cx="60" cy="7" r="5" fill="#2DD4BF"><animate attributeName="fill" values="#2DD4BF;#FBBF24;#2DD4BF" dur="1.8s" repeatCount="indefinite" /></circle>
          <rect x="22" y="22" width="76" height="60" rx="22" fill="#241447" stroke="#2DD4BF" stroke-width="2" />
          <rect x="31" y="34" width="58" height="30" rx="15" fill="#07040F" />
          <ellipse cx="48" cy="49" rx="6" ry="7" fill="#5EEAD4"><animate attributeName="ry" values="7;7;1;7" keyTimes="0;.92;.95;1" dur="4.2s" repeatCount="indefinite" /></ellipse>
          <ellipse cx="72" cy="49" rx="6" ry="7" fill="#5EEAD4"><animate attributeName="ry" values="7;7;1;7" keyTimes="0;.92;.95;1" dur="4.2s" repeatCount="indefinite" /></ellipse>
          <circle cx="50" cy="46" r="2" fill="#FFFFFF" />
          <circle cx="74" cy="46" r="2" fill="#FFFFFF" />
          <circle cx="33" cy="70" r="4" fill="#F472B6" opacity=".45" />
          <circle cx="87" cy="70" r="4" fill="#F472B6" opacity=".45" />
          <path d="M50 70 Q60 78 70 70" fill="none" stroke="#5EEAD4" stroke-width="3" stroke-linecap="round" />
        </svg>
        <div style="min-width: 0">
          <div style="font-size: 15px; font-weight: 700; color: #FFFFFF">Take the 2-minute tour</div>
          <div style="margin-top: 2px; font-size: 12.5px; line-height: 1.45; color: #B9B3D1">I’m Fixy. Pick a role and I’ll show you around.</div>
        </div>
      </div>
      <div style="display: flex; flex-direction: column; gap: 8px; padding: 4px 12px 12px">
        <a href="/experience#admin" class="xp-item" @click.prevent="go('admin')">
          <span style="flex: none; width: 38px; height: 38px; border-radius: 10px; background: rgba(45,212,191,.14); color: #2DD4BF; display: flex; align-items: center; justify-content: center">
            <svg class="si" width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3l8 3v6c0 4.5-3.4 8-8 9-4.6-1-8-4.5-8-9V6z" /><path d="M9 12l2 2 4-4" /></svg>
          </span>
          <span style="flex: 1; min-width: 0">
            <span style="display: block; font-size: 15px; font-weight: 600; color: #FFFFFF">Admin</span>
            <span style="display: block; margin-top: 2px; font-size: 12.5px; line-height: 1.4; color: #B9B3D1">Set up your workspace and keep fixes on track</span>
          </span>
          <span aria-hidden="true" style="flex: none; color: #2DD4BF; font-size: 16px">→</span>
        </a>
        <a href="/experience#user" class="xp-item" @click.prevent="go('user')">
          <span style="flex: none; width: 38px; height: 38px; border-radius: 10px; background: rgba(123,131,235,.16); color: #A5ABF5; display: flex; align-items: center; justify-content: center">
            <svg class="si" width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14.7 6.3a4 4 0 0 0 5 5L22 14l-8 8-2.3-2.3a4 4 0 0 0-5-5L4 12l8-8z" transform="scale(.9) translate(1 1)" /></svg>
          </span>
          <span style="flex: 1; min-width: 0">
            <span style="display: block; font-size: 15px; font-weight: 600; color: #FFFFFF">User</span>
            <span style="display: block; margin-top: 2px; font-size: 12.5px; line-height: 1.4; color: #B9B3D1">Get your work, fix it and close it</span>
          </span>
          <span aria-hidden="true" style="flex: none; color: #A5ABF5; font-size: 16px">→</span>
        </a>
      </div>
      <div class="xp-foot">IN MICROSOFT TEAMS OR SLACK</div>
    </div>
  </details>
</template>

<script>
/**
 * "Experience As" in the site header: opens the guided tour on /experience
 * as an Admin or a User.
 */
export default {
  name: 'ExperienceAsMenu',
  mounted() {
    document.addEventListener('click', this.onOutside);
    document.addEventListener('keydown', this.onKey);
  },
  beforeUnmount() {
    document.removeEventListener('click', this.onOutside);
    document.removeEventListener('keydown', this.onKey);
  },
  methods: {
    close() {
      this.$refs.menu?.removeAttribute('open');
    },
    onOutside(e) {
      if (this.$refs.menu && !this.$refs.menu.contains(e.target)) this.close();
    },
    onKey(e) {
      if (e.key === 'Escape') this.close();
    },
    go(role) {
      this.close();
      this.$emit('navigate');
      this.$router.push({ path: '/experience', hash: `#${role}` }).finally(() => {
        // Same page and same hash: the route does not change, so tell the page directly.
        window.dispatchEvent(new CustomEvent('vf-experience', { detail: { role } }));
      });
    },
  },
};
</script>

<style scoped>
.xp-menu {
  position: relative;
}

.xp-summary {
  list-style: none;
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 14px;
  font-weight: 600;
  color: #ffffff;
  border: 1px solid rgba(45, 212, 191, 0.5);
  background: rgba(45, 212, 191, 0.08);
  padding: 10px 14px;
  border-radius: 10px;
  white-space: nowrap;
}

.xp-dot {
  animation: xp-pulse 1.6s ease-in-out infinite;
}

@keyframes xp-pulse {
  50% { opacity: 0.35; }
}

@media (prefers-reduced-motion: reduce) {
  .xp-dot { animation: none; }
}

.xp-summary::-webkit-details-marker {
  display: none;
}

.xp-pop {
  position: absolute;
  right: 0;
  top: calc(100% + 10px);
  z-index: 1060;
  width: 330px;
  max-width: calc(100vw - 32px);
  background: #110a26;
  border: 1px solid rgba(45, 212, 191, 0.35);
  border-radius: 16px;
  overflow: hidden;
  box-shadow: 0 24px 60px rgba(0, 0, 0, 0.55), 0 0 30px rgba(45, 212, 191, 0.1);
}

.xp-item {
  display: flex;
  align-items: center;
  gap: 14px;
  padding: 12px 14px;
  border-radius: 12px;
  color: #ffffff;
  text-decoration: none;
  border: 1px solid rgba(255, 255, 255, 0.07);
  background: rgba(255, 255, 255, 0.03);
  transition: border-color 0.2s, background 0.2s;
}

.xp-item:hover,
.xp-item:focus-visible {
  border-color: rgba(45, 212, 191, 0.45);
  background: rgba(45, 212, 191, 0.08);
}

.xp-foot {
  padding: 10px 16px;
  border-top: 1px solid rgba(255, 255, 255, 0.07);
  font-family: 'JetBrains Mono', monospace;
  font-size: 11px;
  letter-spacing: 0.06em;
  color: var(--vf8e88a8, #8e88a8);
}

@media (max-width: 1199.98px) {
  .xp-pop {
    left: 0;
    right: auto;
  }
}
</style>

<style>
/* Light theme of the marketing pages (src/utils/vfTheme.js). Not scoped: Vue would
   compile ":global(html.vf-light) .x" to just "html.vf-light" and style the whole page. */
html.vf-light .xp-summary {
  color: #0f172a;
  border-color: rgba(13, 148, 136, 0.5);
  background: rgba(13, 148, 136, 0.08);
}

html.vf-light .xp-pop {
  border-color: rgba(13, 148, 136, 0.35);
}

html.vf-light .xp-foot {
  border-top-color: rgba(15, 23, 42, 0.08);
}

html.vf-light .xp-item {
  border-color: rgba(15, 23, 42, 0.1);
  background: #f8fafc;
}

html.vf-light .xp-item:hover,
html.vf-light .xp-item:focus-visible {
  border-color: rgba(13, 148, 136, 0.45);
  background: rgba(13, 148, 136, 0.07);
}
</style>
