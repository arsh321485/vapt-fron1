<template>
  <div>
    <Header ref="pageHeader" />

    <main class="vfx" style="position: relative; isolation: isolate">
      <PageRain />
      <section class="g" style="position: relative; overflow: hidden; border-bottom: 1px solid rgba(45,212,191,.12)">
        <MatrixRain aria-hidden="true" style="position: absolute; inset: 0; width: 100%; height: 100%; opacity: .45" />
        <div class="scan"></div>
        <div class="live-hero">
          <div class="live-eyebrow"><span class="pl live-dot"></span>LIVE THREATS</div>
          <h1>New vulnerabilities, <span>as they are disclosed.</span></h1>
          <p>What is being exploited now, new CVEs in AI and cryptography, and malicious packages, straight from CISA, NVD and GitHub.</p>
          <div v-if="feed" class="live-stats">
            <div v-if="feed.newToday !== null"><b>{{ feed.newToday }}</b>new CVEs today</div>
            <div v-if="feed.exploitedThisWeek !== null"><b class="hot">{{ feed.exploitedThisWeek }}</b>exploited this week</div>
          </div>
        </div>
      </section>

      <section class="live-body">
        <div class="live-bar">
          <div class="live-tabs">
            <button
              v-for="item in tabs"
              :key="item.key"
              type="button"
              class="live-tab"
              :class="{ 'is-on': item.key === tab }"
              :aria-pressed="item.key === tab"
              @click="pickTab(item.key)"
            >
              {{ item.label }}<span v-if="feed"> {{ feed.items[item.key].length }}</span>
            </button>
          </div>
          <input v-model.trim="search" type="search" class="live-search" placeholder="Search product or CVE" aria-label="Search disclosures">
        </div>

        <p v-if="!feed && !error" class="live-note" role="status">Loading live disclosures…</p>
        <div v-else-if="error || feed.failed.includes(tab)" class="live-note" role="alert">
          This source is not answering right now.
          <button type="button" class="live-retry" :disabled="loading" @click="load">{{ loading ? 'Trying…' : 'Try again' }}</button>
        </div>
        <p v-else-if="!items.length" class="live-note">{{ search ? `No match for “${search}”.` : 'Nothing new here in the last 3 days.' }}</p>

        <div v-if="items.length" class="live-list">
          <article v-for="item in items" :id="item.id" :key="item.id" class="live-row" :class="{ 'is-target': item.id === targetId }">
            <span class="live-sev" :style="{ background: colors[item.severity] }"></span>
            <div class="live-text">
              <h2>{{ item.title }}</h2>
              <div class="live-meta"><span>{{ item.id }}</span> · {{ item.meta }}</div>
              <p v-if="item.detail !== item.title">{{ item.detail }}</p>
              <a :href="item.url" target="_blank" rel="noopener noreferrer">View advisory ↗</a>
            </div>
            <time :datetime="item.date">{{ formatDate(item.date) }}</time>
          </article>
        </div>
        <p v-if="feed" class="live-source">Updated {{ updatedAt }}. Sources: CISA KEV, NVD, GitHub Advisory Database. This product uses the NVD API but is not endorsed or certified by the NVD.</p>
      </section>

      <section class="g live-cta">
        <h2>Is my stack exposed?</h2>
        <button type="button" class="nb vf-btn" @click="$refs.pageHeader.openAdminSignUpModal()">Check free →</button>
      </section>
    </main>

    <Footer />
  </div>
</template>

<script>
import Header from '@/components/admin-component/Header.vue';
import Footer from '@/components/admin-component/Footer.vue';
import MatrixRain from '@/components/marketing/MatrixRain.vue';
import { FEED_TABS, FEED_TTL_MS, SEVERITY_COLORS, formatFeedDate, loadThreatFeed } from '@/services/threatFeed';
import PageRain from '@/components/marketing/PageRain.vue';
import '@/assets/vfx.css';

export default {
  name: 'LiveThreatsView',
  components: { PageRain, Header, Footer, MatrixRain },
  data() {
    return {
      feed: null,
      error: false,
      loading: false,
      tab: 'exploited',
      search: '',
      targetId: '',
      tabs: FEED_TABS,
      colors: SEVERITY_COLORS,
    };
  },
  computed: {
    items() {
      const all = this.feed?.items[this.tab] || [];
      const query = this.search.toLowerCase();
      return query
        ? all.filter((item) => `${item.id} ${item.title} ${item.detail}`.toLowerCase().includes(query))
        : all;
    },
    updatedAt() {
      return new Date(this.feed.fetchedAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    },
  },
  watch: {
    '$route.hash'() {
      this.showTarget();
    },
  },
  async mounted() {
    this.refreshTimer = setInterval(() => {
      if (!document.hidden) this.load();
    }, FEED_TTL_MS);
    await this.load();
    this.showTarget();
  },
  beforeUnmount() {
    clearInterval(this.refreshTimer);
  },
  methods: {
    formatDate: formatFeedDate,
    pickTab(key) {
      this.tab = key;
      this.targetId = '';
    },
    async load() {
      this.loading = true;
      try {
        const feed = await loadThreatFeed();
        const allDown = feed.failed.length === FEED_TABS.length;
        // A failed refresh keeps the list that is already on screen.
        if (!allDown) this.feed = feed;
        this.error = allDown && !this.feed;
      } finally {
        this.loading = false;
      }
    },
    /** Opens the entry named in the URL hash (links from the home page radar). */
    async showTarget() {
      const id = this.$route.hash.slice(1);
      if (!id || !this.feed) return;
      const holder = FEED_TABS.find(({ key }) => this.feed.items[key].some((item) => item.id === id));
      if (!holder) return;
      this.search = '';
      this.tab = holder.key;
      this.targetId = id;
      await this.$nextTick();
      document.getElementById(id)?.scrollIntoView({ block: 'center' });
    },
  },
};
</script>

<style scoped>
.live-hero { position: relative; max-width: 1260px; margin: 0 auto; padding: 80px 24px 60px; text-align: center; }
.live-eyebrow { display: inline-flex; align-items: center; gap: 10px; color: #fca5a5; font: 13px 'JetBrains Mono', monospace; letter-spacing: .14em; }
.live-dot { width: 9px; height: 9px; border-radius: 50%; background: #ef4444; box-shadow: 0 0 10px #ef4444; }
.live-hero h1 { margin: 20px 0 0; color: #fff; font-family: 'Space Grotesk', sans-serif; font-size: clamp(38px, 5.6vw, 70px); line-height: 1.05; letter-spacing: -.03em; }
.live-hero h1 span { color: #2dd4bf; text-shadow: 0 0 30px rgba(45, 212, 191, .45); }
.live-hero p { max-width: 640px; margin: 20px auto 0; color: #b9b3d1; font-size: 18px; line-height: 1.65; }
.live-stats { display: flex; flex-wrap: wrap; justify-content: center; gap: 14px 44px; margin-top: 30px; color: #b9b3d1; font-size: 14px; }
.live-stats b { display: block; color: #fff; font-family: 'Space Grotesk', sans-serif; font-size: 38px; }
.live-stats .hot { color: #fca5a5; }
.live-body { max-width: 1000px; min-height: 420px; margin: 0 auto; padding: 48px 24px 80px; }
.live-bar { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 14px; margin-bottom: 20px; }
.live-tabs { display: flex; flex-wrap: wrap; gap: 8px; }
.live-tab { padding: 9px 14px; border: 1px solid rgba(255, 255, 255, .14); border-radius: 999px; background: transparent; color: #b9b3d1; font-weight: 600; font-size: 14px; cursor: pointer; }
.live-tab span { margin-left: 6px; opacity: .7; font-weight: 500; }
.live-tab.is-on { background: #2dd4bf; border-color: #2dd4bf; color: #07040f; }
.live-search { width: 230px; max-width: 100%; padding: 10px 14px; border: 1px solid rgba(255, 255, 255, .14); border-radius: 10px; background: #0e0920; color: #fff; font: 14px Inter, sans-serif; }
.live-search::placeholder { color: #8e88a8; }
.live-list { overflow: hidden; border: 1px solid rgba(45, 212, 191, .25); border-radius: 18px; background: #0e0920; }
.live-row { display: grid; grid-template-columns: 10px minmax(0, 1fr) auto; gap: 14px; padding: 18px 20px; border-top: 1px solid rgba(255, 255, 255, .06); }
.live-row:first-child { border-top: 0; }
.live-row.is-target { background: rgba(45, 212, 191, .1); box-shadow: inset 3px 0 #2dd4bf; }
.live-sev { width: 10px; height: 10px; margin-top: 6px; border-radius: 50%; }
.live-text { overflow-wrap: anywhere; }
.live-text h2 { margin: 0; color: #fff; font-size: 16px; font-weight: 600; line-height: 1.4; }
.live-meta { margin-top: 4px; color: #b9b3d1; font-size: 13px; }
.live-meta span { color: #5eead4; font-family: 'JetBrains Mono', monospace; }
.live-text p { display: -webkit-box; overflow: hidden; margin: 8px 0; color: #b9b3d1; font-size: 14px; line-height: 1.55; -webkit-box-orient: vertical; -webkit-line-clamp: 3; line-clamp: 3; }
.live-row.is-target p { display: block; }
.live-text a { display: inline-block; margin-top: 4px; font-size: 13px; }
.live-row time { color: #8e88a8; font-size: 13px; white-space: nowrap; }
.live-note { margin: 0; padding: 50px 20px; border: 1px solid rgba(45, 212, 191, .16); border-radius: 18px; color: #b9b3d1; text-align: center; }
.live-retry { margin-left: 10px; padding: 8px 14px; border: 1px solid rgba(45, 212, 191, .5); border-radius: 8px; background: transparent; color: #5eead4; cursor: pointer; }
.live-source { margin: 18px 0 0; color: #8e88a8; font-size: 13px; line-height: 1.5; }
.live-cta { padding: 80px 24px; border-top: 1px solid rgba(45, 212, 191, .12); text-align: center; }
.live-cta h2 { margin: 0 0 26px; color: #fff; font-family: 'Space Grotesk', sans-serif; font-size: clamp(30px, 4vw, 46px); }
.vfx .live-cta .vf-btn { padding: 16px 28px; border-radius: 12px; background: #2dd4bf; color: #07040f; font-weight: 700; font-size: 16px; }

@media (max-width: 575px) {
  .live-search { width: 100%; }
  .live-row { gap: 10px; padding: 16px 14px; }
}
</style>

<style>
/* Light theme (src/utils/vfTheme.js): text that sits on the page background.
   The disclosure list and search box keep their dark surface. */
html.vf-light .live-eyebrow { color: #dc2626; }
html.vf-light .live-hero h1 { color: #0f172a; }
html.vf-light .live-hero h1 span { color: #0d9488; text-shadow: none; }
html.vf-light .live-hero p,
html.vf-light .live-stats { color: #475569; }
html.vf-light .live-stats b { color: #0f172a; }
html.vf-light .live-stats .hot { color: #dc2626; }
html.vf-light .live-tab { border-color: rgba(15, 23, 42, .16); color: #334155; }
html.vf-light .live-tab.is-on { border-color: #2dd4bf; color: #07040f; }
html.vf-light .live-note { border-color: rgba(13, 148, 136, .3); color: #475569; }
html.vf-light .live-retry { color: #0d9488; border-color: rgba(13, 148, 136, .5); }
html.vf-light .live-source { color: #64748b; }
html.vf-light .live-cta h2 { color: #0f172a; }
</style>
