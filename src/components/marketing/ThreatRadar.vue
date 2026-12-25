<template>
  <div v-if="feed && !paused" class="radar">
    <div v-if="open" id="threat-radar-panel" class="lc radar-panel" role="dialog" aria-label="Live threat radar">
      <div class="radar-head">
        <span class="pl radar-dot radar-dot-glow"></span>
        <span class="radar-title">Live threat radar</span>
        <span v-if="feed.newToday" class="radar-count">{{ feed.newToday }} new today</span>
        <button type="button" class="radar-min" aria-label="Minimise" @click="open = false">–</button>
      </div>
      <div class="radar-tabs">
        <button
          v-for="item in tabs"
          :key="item.key"
          type="button"
          class="radar-tab"
          :class="{ 'is-on': item.key === tab }"
          :aria-pressed="item.key === tab"
          @click="pickTab(item.key, $event)"
        >
          {{ item.label }}
        </button>
      </div>
      <div class="radar-list">
        <router-link v-for="item in items" :key="item.id" :to="{ path: '/live', hash: `#${item.id}` }" class="radar-row">
          <span class="radar-sev" :style="{ background: colors[item.severity] }"></span>
          <span class="radar-text">
            <span class="radar-name">{{ item.title }}</span>
            <span class="radar-meta"><span class="radar-id">{{ item.id }}</span> · {{ item.meta }}</span>
          </span>
          <span class="radar-date">{{ formatDate(item.date) }}</span>
        </router-link>
        <p v-if="!items.length" class="radar-empty">
          {{ feed.failed.includes(tab) ? 'This source is not answering right now.' : 'Nothing new here in the last 3 days.' }}
        </p>
      </div>
      <div class="radar-foot">
        <button type="button" class="radar-cta" @click="$emit('check')">Is my stack exposed? Check free</button>
        <router-link to="/live" class="radar-all">All live disclosures →</router-link>
      </div>
    </div>
    <button type="button" class="lc radar-pill" :aria-expanded="open" aria-controls="threat-radar-panel" @click="open = !open">
      <span class="pl radar-dot"></span>
      <span>
        <template v-if="feed.newToday"><b>{{ feed.newToday }}</b> new today</template>
        <template v-if="feed.newToday && feed.exploitedThisWeek"> · </template>
        <template v-if="feed.exploitedThisWeek"><b class="radar-hot">{{ feed.exploitedThisWeek }}</b> exploited this week</template>
        <template v-if="!feed.newToday && !feed.exploitedThisWeek">Live threat radar</template>
      </span>
      <span class="radar-chevron" aria-hidden="true">{{ open ? '▾' : '▴' }}</span>
    </button>
  </div>
</template>

<script>
import { FEED_TABS, FEED_TTL_MS, SEVERITY_COLORS, formatFeedDate, loadThreatFeed } from '@/services/threatFeed';

const SHOW_AFTER_MS = 4000;
const ROWS = 5;

/** Corner pill on the home page that opens a short list of live vulnerabilities. */
export default {
  name: 'ThreatRadar',
  props: {
    /** Hides the radar while a popup is open. */
    paused: { type: Boolean, default: false },
  },
  emits: ['check'],
  data() {
    return {
      open: false,
      tab: 'exploited',
      feed: null,
      tabs: FEED_TABS,
      colors: SEVERITY_COLORS,
    };
  },
  computed: {
    items() {
      return this.feed.items[this.tab].slice(0, ROWS);
    },
  },
  mounted() {
    // The feed is a few hundred KB; let the page itself load first.
    this.showTimer = setTimeout(this.load, SHOW_AFTER_MS);
    this.refreshTimer = setInterval(() => {
      if (!document.hidden) this.load();
    }, FEED_TTL_MS);
  },
  beforeUnmount() {
    clearTimeout(this.showTimer);
    clearInterval(this.refreshTimer);
  },
  methods: {
    formatDate: formatFeedDate,
    async load() {
      const feed = await loadThreatFeed();
      // With every source down there is nothing truthful to show, so the pill stays hidden.
      if (feed.failed.length < FEED_TABS.length) this.feed = feed;
    },
    pickTab(key, event) {
      this.tab = key;
      event.currentTarget.scrollIntoView({ block: 'nearest', inline: 'center', behavior: 'smooth' });
    },
  },
};
</script>

<style scoped>
/* The --vf... colours exist in the light theme only (src/assets/vfx-theme.css). */
.radar, .radar * { box-sizing: border-box; }
.radar {
  position: fixed;
  right: 24px;
  bottom: 24px;
  z-index: 30;
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 10px;
  max-width: calc(100vw - 48px);
  font-family: Inter, system-ui, sans-serif;
  line-height: normal;
  text-align: left;
}
.radar button { font-family: inherit; cursor: pointer; }
.radar a { text-decoration: none; }
.radar a:focus-visible, .radar button:focus-visible { outline: 2px solid #5eead4; outline-offset: -2px; }
.radar-panel {
  display: flex;
  flex-direction: column;
  width: 400px;
  max-width: 100%;
  max-height: calc(100vh - 172px);
  overflow: hidden;
  background: rgba(14, 9, 32, .98);
  border: 1px solid rgba(45, 212, 191, .4);
  border-radius: 18px;
  box-shadow: 0 0 50px rgba(45, 212, 191, .14), 0 24px 70px rgba(0, 0, 0, .6);
  animation: radar-in .5s cubic-bezier(.2, .9, .3, 1.2) both;
}
@keyframes radar-in { from { opacity: 0; transform: translateX(30px); } }
.radar-head { display: flex; align-items: center; gap: 10px; padding: 14px 16px; border-bottom: 1px solid rgba(45, 212, 191, .16); }
.radar-dot { flex: none; width: 9px; height: 9px; border-radius: 50%; background: #ef4444; }
.radar-dot-glow { box-shadow: 0 0 10px #ef4444; }
.radar-title { flex: 1; font-weight: 700; font-size: 15px; color: var(--vfffffff, #fff); }
.radar-count { font-size: 12px; color: var(--vfb9b3d1, #b9b3d1); }
.radar-min { width: 32px; height: 32px; padding: 0; border: 0; border-radius: 8px; background: var(--vfw08, rgba(255, 255, 255, .07)); color: var(--vfffffff, #fff); font-weight: 600; font-size: 18px; }
.radar-tabs { display: flex; flex: none; gap: 6px; padding: 10px 12px; overflow-x: auto; scrollbar-width: none; }
.radar-tabs::-webkit-scrollbar { display: none; }
.radar-tab { flex: none; padding: 6px 11px; border: 1px solid var(--vfbd, rgba(255, 255, 255, .14)); border-radius: 999px; background: transparent; color: var(--vfb9b3d1, #b9b3d1); font-weight: 600; font-size: 12.5px; }
.radar-tab.is-on { background: #2dd4bf; border-color: #2dd4bf; color: #07040f; }
.radar-list { min-height: 0; max-height: 330px; overflow-y: auto; scrollbar-width: thin; scrollbar-color: rgba(45, 212, 191, .4) transparent; }
.radar-row { display: grid; grid-template-columns: 10px minmax(0, 1fr) auto; gap: 10px; padding: 10px 16px; border-top: 1px solid var(--vfbd, rgba(255, 255, 255, .05)); color: inherit; }
.radar-row:hover { background: rgba(45, 212, 191, .06); }
.radar-sev { width: 9px; height: 9px; margin-top: 6px; border-radius: 50%; }
.radar-text { min-width: 0; }
.radar-name { display: block; overflow: hidden; color: var(--vfffffff, #fff); font-size: 13.5px; text-overflow: ellipsis; white-space: nowrap; }
.radar-meta { display: block; margin-top: 2px; color: var(--vfb9b3d1, #b9b3d1); font-size: 12px; }
.radar-id { color: var(--vf5eead4, #5eead4); font-family: 'JetBrains Mono', monospace; }
.radar-date { color: var(--vf8e88a8, #8e88a8); font-size: 12px; white-space: nowrap; }
.radar-empty { margin: 0; padding: 26px 16px; border-top: 1px solid var(--vfbd, rgba(255, 255, 255, .05)); color: var(--vfb9b3d1, #b9b3d1); font-size: 13.5px; }
.radar-foot { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 10px; padding: 12px 16px; border-top: 1px solid rgba(45, 212, 191, .16); }
.radar-cta { padding: 11px 14px; border: 0; border-radius: 10px; background: #2dd4bf; color: #07040f; font-weight: 600; font-size: 14px; }
.radar-cta:hover { background: #5eead4; }
.radar-all { color: var(--vf2dd4bf, #2dd4bf); font-size: 13px; }
.radar-all:hover { color: var(--vf5eead4, #5eead4); }
.radar-pill { display: flex; align-items: center; gap: 10px; max-width: 100%; padding: 11px 16px; border: 1px solid rgba(45, 212, 191, .45); border-radius: 999px; background: rgba(14, 9, 32, .96); color: var(--vfe9e5f5, #e9e5f5); font-weight: 500; font-size: 14px; box-shadow: 0 10px 40px rgba(0, 0, 0, .5), 0 0 30px rgba(45, 212, 191, .15); }
.radar-pill b { color: var(--vfffffff, #fff); font-weight: 700; }
.radar-pill .radar-hot { color: var(--vffca5a5, #fca5a5); }
.radar-chevron { color: var(--vf2dd4bf, #2dd4bf); }
.pl { animation: radar-pulse 1.6s ease-in-out infinite; }
@keyframes radar-pulse { 50% { opacity: .3; } }

@media (max-width: 575px) {
  .radar { right: 12px; bottom: 16px; max-width: calc(100vw - 24px); }
}
@media (prefers-reduced-motion: reduce) {
  .radar-panel, .pl { animation: none; }
}
</style>
