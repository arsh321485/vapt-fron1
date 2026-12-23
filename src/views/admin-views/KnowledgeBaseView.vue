<template>
  <div>
    <Header ref="pageHeader" />

    <main class="vfx" style="position: relative; isolation: isolate">
      <PageRain />
      <section id="top" class="g" style="position: relative; overflow: hidden; border-bottom: 1px solid rgba(45,212,191,.12)">
        <MatrixRain aria-hidden="true" style="position: absolute; inset: 0; width: 100%; height: 100%; opacity: .45" />
        <div class="scan"></div>
        <div style="position: relative; max-width: 1260px; margin: 0 auto; padding: 80px 24px 72px; display: flex; flex-wrap: wrap; gap: 40px; align-items: center">
          <div class="up" style="flex: 1 1 560px; min-width: 0">
            <div style="display: inline-flex; align-items: center; gap: 8px; border: 1px solid rgba(45,212,191,.4); background: rgba(45,212,191,.06); color: #5EEAD4; font-size: 13px; padding: 7px 14px; border-radius: 999px; font-family: 'JetBrains Mono', monospace"><span class="pl" style="width: 7px; height: 7px; border-radius: 50%; background: #22C55E"></span>TRUST CENTER · 14 TOPICS</div>
            <h1 style="margin: 24px 0 0; font-family: 'Space Grotesk', sans-serif; font-size: clamp(44px, 5.6vw, 74px); line-height: 1.03; letter-spacing: -.03em; color: #FFFFFF">Knowledge <span style="color: #2DD4BF; text-shadow: 0 0 30px rgba(45,212,191,.45)">Base</span></h1>
            <p style="margin: 20px 0 0; font-size: 18px; line-height: 1.65; color: #B9B3D1; max-width: 600px">How VAPTFIX works, how it protects your data, and how it aligns with the frameworks your auditors ask about.</p>
            <div style="margin-top: 26px; display: flex; align-items: center; gap: 10px; max-width: 560px; border: 1px solid rgba(45,212,191,.45); background: rgba(7,4,15,.8); border-radius: 14px; padding: 6px 6px 6px 16px; box-shadow: 0 0 30px rgba(45,212,191,.12)">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#2DD4BF" stroke-width="2" aria-hidden="true">
                <circle cx="11" cy="11" r="7" />
                <path d="M20 20l-4-4" />
              </svg>
              <label for="kbq" style="position: absolute; width: 1px; height: 1px; overflow: hidden; clip: rect(0 0 0 0)">Search the Knowledge Base</label>
              <input id="kbq" type="search" v-model="query" placeholder="Search topics, e.g. encryption, MFA, ISO 27001" style="flex: 1; min-width: 0; border: 0; outline: 0; background: transparent; color: #FFFFFF; font: 15px Inter, sans-serif; padding: 10px 0" />
              <span style="font-family: 'JetBrains Mono', monospace; font-size: 11px; color: #8E88A8; padding: 6px 10px; border: 1px solid rgba(255,255,255,.12); border-radius: 8px">{{ matchText }}</span>
            </div>
            <div style="margin-top: 22px; display: flex; flex-wrap: wrap; gap: 8px; font-family: 'JetBrains Mono', monospace; font-size: 12px; color: #D6D1E8">
              <span style="padding: 7px 12px; border-radius: 8px; border: 1px solid rgba(45,212,191,.3); background: rgba(45,212,191,.06)">AES-256-GCM</span>
              <span style="padding: 7px 12px; border-radius: 8px; border: 1px solid rgba(45,212,191,.3); background: rgba(45,212,191,.06)">TLS 1.2+</span>
              <span style="padding: 7px 12px; border-radius: 8px; border: 1px solid rgba(45,212,191,.3); background: rgba(45,212,191,.06)">Azure Key Vault / AWS KMS</span>
              <span style="padding: 7px 12px; border-radius: 8px; border: 1px solid rgba(123,131,235,.4); background: rgba(123,131,235,.08)">ISO 27001 · 22301 · 27017 · 27701</span>
            </div>
            <div style="margin-top: 16px; font-family: 'JetBrains Mono', monospace; font-size: 12px; color: #8E88A8">Updated: May 12, 2026 · Cycle: Annual · v1.0</div>
          </div>
          <div class="up" style="flex: 1 1 380px; min-width: 0; display: flex; justify-content: center">
            <div class="vf-art" style="position: relative; width: 380px; height: 360px; --vf-art-zoom: 0.8">
              <div class="fan1" style="position: absolute; left: 80px; top: 40px; width: 220px; height: 280px; border-radius: 14px; border: 1px solid rgba(45,212,191,.4); background: #0E0920; box-shadow: 0 20px 60px rgba(0,0,0,.5); transform: rotate(-6deg); z-index: 1; padding: 20px; box-sizing: border-box; transform-origin: 50% 100%"></div>
              <div class="fan3" style="position: absolute; left: 80px; top: 40px; width: 220px; height: 280px; border-radius: 14px; border: 1px solid rgba(45,212,191,.4); background: #0E0920; box-shadow: 0 20px 60px rgba(0,0,0,.5); transform: rotate(6deg); z-index: 2; padding: 20px; box-sizing: border-box; transform-origin: 50% 100%"></div>
              <div style="position: absolute; left: 80px; top: 40px; width: 220px; height: 280px; border-radius: 14px; border: 1px solid rgba(45,212,191,.4); background: #0E0920; box-shadow: 0 20px 60px rgba(0,0,0,.5); transform: rotate(0deg); z-index: 3; padding: 20px; box-sizing: border-box; transform-origin: 50% 100%">
                <div style="display: flex; align-items: center; gap: 8px">
                  <img :src="markIcon" alt="" style="width: 26px; height: 26px" />
                  <span style="font-family: 'JetBrains Mono', monospace; font-size: 11px; color: #5EEAD4">SECURITY WHITEPAPER</span>
                </div>
                <div style="height: 6px; border-radius: 3px; background: rgba(255,255,255,0.3); margin-top: 12px; width: 90%"></div>
                <div style="height: 6px; border-radius: 3px; background: rgba(255,255,255,0.18); margin-top: 12px; width: 70%"></div>
                <div style="height: 6px; border-radius: 3px; background: rgba(255,255,255,0.18); margin-top: 12px; width: 82%"></div>
                <div style="height: 6px; border-radius: 3px; background: rgba(255,255,255,0.3); margin-top: 12px; width: 60%"></div>
                <div style="height: 6px; border-radius: 3px; background: rgba(255,255,255,0.18); margin-top: 12px; width: 88%"></div>
                <div style="height: 6px; border-radius: 3px; background: rgba(255,255,255,0.18); margin-top: 12px; width: 74%"></div>
                <div style="height: 6px; border-radius: 3px; background: rgba(255,255,255,0.3); margin-top: 12px; width: 50%"></div>
                <div style="position: absolute; right: 16px; bottom: 16px; display: flex; align-items: center; gap: 6px; padding: 6px 10px; border-radius: 8px; border: 1px solid #22C55E; background: rgba(34,197,94,.12); font-family: 'JetBrains Mono', monospace; font-size: 11px; color: #86EFAC"><span class="pl" style="width: 7px; height: 7px; border-radius: 50%; background: #22C55E"></span>v1.0 VERIFIED</div>
                <div class="scan"></div>
              </div>
              <div class="g" style="position: absolute; inset: 0; z-index: 0; opacity: .6; border-radius: 20px"></div>
            </div>
          </div>
        </div>
      </section>
      <section id="topics" style="max-width: 1260px; margin: 0 auto; padding: 72px 24px 96px; display: flex; flex-wrap: wrap; gap: 28px; align-items: flex-start">
        <aside style="flex: 1 1 280px; max-width: 340px; min-width: 0">
          <div style="font-family: 'JetBrains Mono', monospace; font-size: 12px; letter-spacing: .14em; color: #8E88A8; margin: 0 0 12px 6px">TOPICS</div>
          <nav aria-label="Knowledge Base topics" style="display: flex; flex-direction: column; gap: 4px">
            <button v-for="(t, tIndex) in topics" :key="tIndex" type="button" class="topic" @click="t.pick" :aria-current="t.current" style="cursor: pointer; position: relative; display: flex; align-items: center; gap: 12px; width: 100%; text-align: left; border-radius: 12px; padding: 11px 14px" :style="{ border: `1px solid ${t.border}`, background: t.bg, boxShadow: t.glow, opacity: t.op }">
              <span style="font-family: 'JetBrains Mono', monospace; font-size: 12px; font-weight: 700" :style="{ color: t.numColor }">{{ t.n }}</span>
              <span style="font: 500 14px Inter, sans-serif" :style="{ color: t.color }">{{ t.name }}</span>
            </button>
          </nav>
          <div style="margin-top: 18px; border: 1px dashed rgba(45,212,191,.4); border-radius: 14px; padding: 16px; font-size: 13px; line-height: 1.55; color: #B9B3D1">Need something that isn't covered here? <router-link to="/support" style="font-weight: 600">Contact support →</router-link></div>
        </aside>
        <article ref="article" style="flex: 999 1 560px; min-width: 0; position: relative; border: 1px solid rgba(45,212,191,.25); background: #0B0718; border-radius: 22px; overflow: hidden">
          <div style="height: 3px; background: rgba(255,255,255,.06)">
            <div :key="`bar-${a.n}`" class="cyc" style="height: 3px; width: 100%; background: linear-gradient(90deg,#2DD4BF,#7B83EB); animation-duration: 3s; animation-iteration-count: 1"></div>
          </div>
          <div class="g" style="position: relative; overflow: hidden; padding: 34px 38px 28px; border-bottom: 1px solid rgba(45,212,191,.15); background-color: #0E0920">
            <div class="scan"></div>
            <div style="position: relative; display: flex; align-items: center; gap: 12px; flex-wrap: wrap">
              <span style="font-family: 'JetBrains Mono', monospace; font-size: 13px; font-weight: 700; color: #07040F; background: #2DD4BF; padding: 4px 9px; border-radius: 6px">{{ a.n }}</span>
              <span style="font-family: 'JetBrains Mono', monospace; font-size: 12px; letter-spacing: .12em; color: #5EEAD4">{{ a.kick }}</span>
              <span style="margin-left: auto; font-family: 'JetBrains Mono', monospace; font-size: 12px; color: #8E88A8">{{ a.mins }} min read · v1.0</span>
            </div>
            <h2 style="position: relative; margin: 14px 0 0; font-family: 'Space Grotesk', sans-serif; font-size: clamp(30px, 3.4vw, 44px); line-height: 1.1; letter-spacing: -.02em; color: #FFFFFF">{{ a.name }}</h2>
            <p v-if="a.lead" style="position: relative; margin: 14px 0 0; font-size: 17px; line-height: 1.65; color: #D6D1E8">{{ a.lead }}</p>
          </div>
          <div :key="a.n" class="tb" style="padding: 10px 38px 36px">
            <template v-for="(b, bIndex) in a.blocks" :key="bIndex">
              <h3 v-if="b.isH" style="margin: 28px 0 10px; display: flex; align-items: center; gap: 10px; font-size: 20px; color: #FFFFFF"><span style="width: 8px; height: 8px; border-radius: 2px; background: #2DD4BF; box-shadow: 0 0 10px #2DD4BF"></span>{{ b.x }}</h3>
              <p v-if="b.isP" style="margin: 0 0 12px; font-size: 15px; line-height: 1.75; color: #C9C3DE">{{ b.x }}</p>
              <div v-if="b.isLi" style="display: flex; gap: 12px; padding: 10px 14px; margin-bottom: 8px; border-radius: 12px; border: 1px solid rgba(255,255,255,.07); background: rgba(14,9,32,.7)">
                <TickIcon :size="18" />
                <div style="font-size: 15px; line-height: 1.6; color: #C9C3DE"><b style="color: #FFFFFF">{{ b.k }}</b>{{ b.sep }}{{ b.x }}</div>
              </div>
              <div v-if="b.isStep" style="display: flex; gap: 14px; padding: 12px 0">
                <span class="lit" style="flex: none; width: 40px; height: 40px; box-sizing: border-box; border-radius: 12px; border: 1px solid rgba(45,212,191,.25); background: #0E0920; display: flex; align-items: center; justify-content: center; font-family: 'JetBrains Mono', monospace; font-weight: 700" :style="{ animationDelay: b.delay }">{{ b.no }}</span>
                <div style="font-size: 15px; line-height: 1.6; color: #C9C3DE"><b style="color: #FFFFFF">{{ b.k }}</b> — {{ b.x }}</div>
              </div>
              <div v-if="b.isTbl" style="overflow-x: auto; margin: 6px 0 14px">
                <table class="kbt" style="min-width: 560px">
                  <thead>
                    <tr>
                      <th v-for="(hc, hcIndex) in b.head" :key="hcIndex" scope="col" style="font-family: 'JetBrains Mono', monospace; font-size: 11px; letter-spacing: .08em; color: #5EEAD4; background: rgba(45,212,191,.07)" :style="{ width: hc.w }">{{ hc.x }}</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr v-for="(r, rIndex) in b.rows" :key="rIndex">
                      <td v-for="(c, cIndex) in r.cells" :key="cIndex" :style="{ color: c.color, fontWeight: c.weight }">{{ c.x }}</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </template>
            <div style="margin-top: 30px; padding-top: 22px; border-top: 1px dashed rgba(255,255,255,.12); display: flex; justify-content: space-between; gap: 12px; flex-wrap: wrap">
              <button type="button" @click="prev.pick" style="cursor: pointer; text-align: left; border: 1px solid rgba(255,255,255,.14); background: transparent; border-radius: 12px; padding: 12px 16px; color: #FFFFFF; font: 14px Inter, sans-serif" :style="{ opacity: prev.op }"><div style="font-family: 'JetBrains Mono', monospace; font-size: 11px; color: #8E88A8">← PREVIOUS</div>{{ prev.name }}</button>
              <button type="button" @click="next.pick" style="cursor: pointer; text-align: right; border: 1px solid rgba(45,212,191,.4); background: rgba(45,212,191,.06); border-radius: 12px; padding: 12px 16px; color: #FFFFFF; font: 14px Inter, sans-serif" :style="{ opacity: next.op }"><div style="font-family: 'JetBrains Mono', monospace; font-size: 11px; color: #5EEAD4">NEXT →</div>{{ next.name }}</button>
            </div>
          </div>
        </article>
      </section>
      <section style="max-width: 1260px; margin: 0 auto; padding: 0 24px 96px">
        <div style="position: relative; overflow: hidden; border-radius: 28px; padding: 60px 48px; background: radial-gradient(ellipse at 50% 0%, #3A2270 0%, #241447 55%, #160C30 100%); border: 1px solid rgba(45,212,191,.45); box-shadow: 0 0 80px rgba(45,212,191,.18); text-align: center">
          <div class="g" style="position: absolute; inset: 0; opacity: .7"></div>
          <div class="scan"></div>
          <div style="position: relative">
            <div style="display: inline-flex; align-items: center; gap: 8px; font-family: 'JetBrains Mono', monospace; font-size: 14px; color: #5EEAD4; border: 1px solid rgba(45,212,191,.4); background: rgba(7,4,15,.5); padding: 8px 14px; border-radius: 8px">$ vaptfix security-review --request<span class="cur" style="display: inline-block; width: 8px; height: 15px; background: #2DD4BF"></span></div>
            <h2 style="margin: 20px auto 0; max-width: 760px; font-family: 'Space Grotesk', sans-serif; font-size: clamp(30px, 4vw, 50px); line-height: 1.08; letter-spacing: -.02em; color: #FFFFFF">Running a vendor security review? <span style="color: #2DD4BF">We'll help.</span></h2>
            <p style="margin: 14px auto 0; max-width: 560px; font-size: 17px; line-height: 1.6; color: #E2DDF2">Talk to our security specialists about your questionnaire, or book a guided walkthrough of the platform.</p>
            <div style="margin-top: 28px; display: flex; flex-wrap: wrap; gap: 14px; justify-content: center">
              <a :href="demoUrl" target="_blank" rel="noopener" class="nb" style="background: #2DD4BF; color: #07040F; font-weight: 700; font-size: 16px; padding: 16px 30px; border-radius: 12px">Book a Demo →</a>
              <router-link to="/support" style="border: 1px solid rgba(255,255,255,.4); background: rgba(255,255,255,.06); color: #FFFFFF; font-weight: 600; font-size: 16px; padding: 16px 30px; border-radius: 12px">Contact support</router-link>
            </div>
          </div>
        </div>
      </section>
    </main>

    <Footer />
  </div>
</template>

<script>
import Header from '@/components/admin-component/Header.vue';
import Footer from '@/components/admin-component/Footer.vue';
import MatrixRain from '@/components/marketing/MatrixRain.vue';
import TickIcon from '@/components/marketing/TickIcon.vue';
import markIcon from '@/assets/images/vaptfix-mark.svg';
import TOPICS from '@/data/marketing/knowledgeBaseTopics.json';
import PageRain from '@/components/marketing/PageRain.vue';
import '@/assets/vfx.css';

// Same order as the topics file. These hashes are the page's public deep links.
const TOPIC_HASHES = [
  '#executive-summary',
  '#how-vaptfix-works',
  '#certifications-compliance',
  '#platform-architecture',
  '#data-protection',
  '#identity-access',
  '#network-security',
  '#audit-logging',
  '#application-security',
  '#business-continuity',
  '#incident-response',
  '#assessment-report',
  '#business-value',
  '#security-capabilities',
];

const SEARCH_INDEX = TOPICS.map((topic) => {
  const body = topic.blocks.map((block) => [block.k, block.x, ...(block.rows || []).flat()].join(' '));
  return [topic.name, topic.kick, topic.lead, ...body].join(' ').toLowerCase();
});

export default {
  name: 'KnowledgeBaseView',
  components: { PageRain, Header, Footer, MatrixRain, TickIcon },
  data() {
    return {
      demoUrl: 'https://bookings.cloud.microsoft/book/Bookyourdemo@secureitlabservices.com/?ismsaljsauthenabled=true',
      markIcon,
      current: 0,
      query: '',
    };
  },
  computed: {
    hits() {
      const query = this.query.trim().toLowerCase();
      return SEARCH_INDEX.map((text) => text.includes(query));
    },
    matchText() {
      if (!this.query.trim()) return `${TOPICS.length} topics`;
      return `${this.hits.filter(Boolean).length} of ${TOPICS.length}`;
    },
    topics() {
      return TOPICS.map((topic, index) => {
        const on = index === this.current;
        return {
          n: topic.n,
          name: topic.name,
          pick: () => this.selectTopic(index),
          current: on ? 'page' : undefined,
          border: on ? 'rgba(45,212,191,.6)' : 'transparent',
          bg: on ? 'rgba(45,212,191,.1)' : 'transparent',
          glow: on ? '0 0 22px rgba(45,212,191,.2)' : 'none',
          numColor: on ? '#2DD4BF' : '#6E6890',
          color: on ? '#FFFFFF' : '#C9C3DE',
          op: this.hits[index] ? 1 : 0.3,
        };
      });
    },
    a() {
      const topic = TOPICS[this.current];
      let step = 0;
      const blocks = topic.blocks.map((block) => {
        const isStep = block.t === 'li' && block.step;
        if (isStep) step += 1;
        const columns = block.head ? block.head.length : 1;
        return {
          x: block.x,
          k: block.k || '',
          sep: block.k ? ' — ' : '',
          isH: block.t === 'h',
          isP: block.t === 'p',
          isLi: block.t === 'li' && !block.step,
          isStep,
          isTbl: block.t === 'tbl',
          no: String(step).padStart(2, '0'),
          delay: `${step * 0.4}s`,
          head: (block.head || []).map((x, index) => ({
            x,
            w: `${index === columns - 1 ? 100 - (columns - 1) * 22 : 22}%`,
          })),
          rows: (block.rows || []).map((row) => ({
            cells: row.map((x, index) => ({
              x,
              color: index === 0 ? '#FFFFFF' : '#C9C3DE',
              weight: index === 0 ? 600 : 400,
            })),
          })),
        };
      });
      return { ...topic, blocks };
    },
    prev() {
      return this.neighbour(this.current - 1);
    },
    next() {
      return this.neighbour(this.current + 1);
    },
  },
  watch: {
    '$route.hash'() {
      this.syncTopicFromRoute();
    },
  },
  created() {
    this.syncTopicFromRoute();
  },
  methods: {
    neighbour(index) {
      const topic = TOPICS[index];
      return {
        name: topic ? topic.name : '—',
        pick: () => topic && this.selectTopic(index),
        op: topic ? 1 : 0.35,
      };
    },
    syncTopicFromRoute() {
      const index = TOPIC_HASHES.indexOf(this.$route.hash);
      if (index >= 0) this.current = index;
    },
    selectTopic(index) {
      this.current = index;
      const url = `${window.location.pathname}${window.location.search}${TOPIC_HASHES[index]}`;
      window.history.replaceState(window.history.state, '', url);
      this.$nextTick(() => {
        this.$refs.article?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    },
  },
};
</script>

<style scoped>
.vfx .kbt {width:100%;border-collapse:separate;border-spacing:0;overflow:clip;border:1px solid rgba(45,212,191,.25);border-radius:14px}
.vfx .kbt th, .vfx .kbt td {padding:12px 14px;border-bottom:1px solid rgba(255,255,255,.07);text-align:left;vertical-align:top;font-size:14px;line-height:1.5}
.vfx .kbt tbody tr:last-child td {border-bottom:0}
.vfx .topic:hover {background:rgba(45,212,191,.07)!important}
.vfx .fan1 {animation:fan1 5s ease-in-out infinite}
@keyframes fan1{50%{transform:rotate(-8deg) translate(-18px,4px)}}
.vfx .fan3 {animation:fan3 5s ease-in-out infinite}
@keyframes fan3{50%{transform:rotate(8deg) translate(18px,4px)}}
.vfx .cyc {transform-origin:left;animation:cycf 3s linear 1 both}
@keyframes cycf{from{transform:scaleX(0)}}
.vfx article { scroll-margin-top: 92px; }

@media (prefers-reduced-motion: reduce) {
  .vfx .fan1, .vfx .fan3, .vfx .cyc { animation: none; }
}

@media (max-width: 575px) {
  .vfx article > .g,
  .vfx article > .tb { padding-left: 20px !important; padding-right: 20px !important; }
}
</style>
