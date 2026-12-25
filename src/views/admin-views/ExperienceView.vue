<template>
  <div>
    <Header />

    <main class="vfx" style="position: relative; isolation: isolate; overflow-x: hidden">
      <PageRain />

      <!-- THE FULL DEMO -->
      <section id="demos" class="g" style="position: relative; border-bottom: 1px solid rgba(45,212,191,.12)">
        <div style="max-width: 1260px; margin: 0 auto; padding: 48px 24px 64px">
          <div style="text-align: center; margin-bottom: 22px">
            <div style="font-family: 'JetBrains Mono', monospace; font-size: 13px; letter-spacing: .14em; color: #2DD4BF">// WATCH THE FULL DEMO</div>
            <h1 style="margin: 12px 0 0; font-family: 'Space Grotesk', sans-serif; font-size: clamp(30px, 3.8vw, 46px); line-height: 1.1; color: #FFFFFF">Every step, from sign-up to a closed finding</h1>
            <p style="margin: 12px auto 0; max-width: 680px; font-size: 16px; line-height: 1.6; color: #B9B3D1">{{ demo.length }} minutes: the admin signs up with {{ demo.appName }} and sets up the teams, then an engineer fixes and closes a vulnerability, asking for help and more time on the way. Pause, skip, speed up or jump to any chapter.</p>
          </div>
          <DemoPlayer @summary="demo = $event" />
        </div>
      </section>

      <!-- INTRO -->
      <section id="top" class="g" style="position: relative; overflow: hidden; border-bottom: 1px solid rgba(45,212,191,.12)">
        <div class="scan"></div>
        <div style="position: relative; max-width: 1260px; margin: 0 auto; padding: 76px 24px 70px; display: flex; flex-wrap: wrap; gap: 40px; align-items: center">
          <div class="up" style="flex: 1 1 560px; min-width: 0">
            <div style="display: inline-flex; align-items: center; gap: 8px; border: 1px solid rgba(45,212,191,.4); background: rgba(45,212,191,.06); color: #5EEAD4; font-size: 13px; padding: 7px 14px; border-radius: 999px; font-family: 'JetBrains Mono', monospace">
              <span class="pl" style="width: 7px; height: 7px; border-radius: 50%; background: #22C55E"></span>EXPERIENCE VAPTFIX
            </div>
            <h2 style="margin: 22px 0 0; font-family: 'Space Grotesk', sans-serif; font-size: clamp(40px, 5vw, 66px); line-height: 1.05; letter-spacing: -.03em; color: #FFFFFF">See a vulnerability go from <span style="color: #2DD4BF; text-shadow: 0 0 30px rgba(45,212,191,.45)">found to fixed</span>, right inside Teams or Slack.</h2>
            <p style="margin: 20px 0 0; font-size: 18px; line-height: 1.65; color: #B9B3D1; max-width: 600px">Watched the demo? Now walk through it yourself as an Admin or a User, with Fixy as your guide.</p>
            <div style="margin-top: 28px; display: flex; flex-wrap: wrap; gap: 12px">
              <a href="#walk" class="nb" style="background: #2DD4BF; color: #07040F; font-weight: 700; font-size: 16px; padding: 16px 26px; border-radius: 12px; text-decoration: none" @click.prevent="scrollTo('walk')">Start the walkthrough ↓</a>
              <a href="#demos" style="border: 1px solid rgba(255,255,255,.22); color: #FFFFFF; font-weight: 500; font-size: 16px; padding: 16px 26px; border-radius: 12px; text-decoration: none" @click.prevent="scrollTo('demos')">▲ Back to the demo</a>
            </div>
          </div>
          <div class="up" style="flex: 1 1 380px; min-width: 0; display: flex; align-items: center; gap: 16px; justify-content: center">
            <FixyBot mood="wave" :width="170" />
            <FixySay flex="0 1 240px">Hi, I'm Fixy! 👋 Pick where your team works and who you are. I'll show you the rest.</FixySay>
          </div>
        </div>
      </section>

      <!-- THE WALKTHROUGH -->
      <section id="walk" style="position: relative; max-width: 1260px; margin: 0 auto; padding: 80px 24px 40px; scroll-margin-top: 80px">
        <div style="text-align: center; margin-bottom: 30px">
          <div style="font-family: 'JetBrains Mono', monospace; font-size: 13px; letter-spacing: .14em; color: #2DD4BF">// THE WALKTHROUGH</div>
          <h2 style="margin: 12px 0 0; font-family: 'Space Grotesk', sans-serif; font-size: clamp(30px, 3.8vw, 46px); line-height: 1.1; color: #FFFFFF">Try it step by step</h2>
          <p style="margin: 12px auto 0; max-width: 620px; font-size: 16px; line-height: 1.6; color: #B9B3D1">Choose Microsoft Teams or Slack and Admin or User at the top of the panel. Fixy tells the story as you go.</p>
        </div>
        <div class="lc" style="border: 1px solid rgba(45,212,191,.35); border-radius: 22px; background: #110A26; overflow: hidden; box-shadow: 0 0 60px rgba(45,212,191,.1)">
          <ExperienceWalkthrough v-model:role="role" :restart-key="restartKey" />
        </div>
      </section>

      <!-- THE TEAMS -->
      <section style="position: relative; max-width: 1260px; margin: 0 auto; padding: 50px 24px 30px">
        <div style="text-align: center; margin-bottom: 26px">
          <div style="font-family: 'JetBrains Mono', monospace; font-size: 13px; letter-spacing: .14em; color: #2DD4BF">// THE TEAMS</div>
          <h2 style="margin: 12px 0 0; font-family: 'Space Grotesk', sans-serif; font-size: clamp(28px, 3.4vw, 42px); color: #FFFFFF">Who fixes what</h2>
          <p style="margin: 10px auto 0; max-width: 640px; font-size: 16px; line-height: 1.6; color: #B9B3D1">VAPTFIX creates one channel per team in Teams or Slack, plus a private channel for admins. Use the four ready-made teams or create your own, and every finding goes to the team built to fix it.</p>
        </div>
        <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: 14px">
          <div v-for="team in teams" :key="team.name" class="lc lift" style="position: relative; overflow: hidden; border: 1px solid rgba(255,255,255,.1); background: #0E0920; border-radius: 16px; padding: 18px">
            <div class="shim" style="position: absolute; left: 0; right: 0; top: 0; height: 2px"></div>
            <div style="font-size: 26px">{{ team.icon }}</div>
            <h3 style="margin: 10px 0 4px; font-size: 17px; color: #FFFFFF">{{ team.name }}</h3>
            <div style="font-family: 'JetBrains Mono', monospace; font-size: 11px" :style="{ color: team.colour }">{{ team.tag }}</div>
            <p style="margin: 10px 0 0; font-size: 13.5px; line-height: 1.55; color: #C9C3DE">{{ team.body }}</p>
            <div style="margin-top: 10px; font-family: 'JetBrains Mono', monospace; font-size: 11px; color: #8E88A8">{{ team.example }}</div>
          </div>
        </div>
      </section>
    </main>

    <Footer />
    <ThreatRadar @check="scrollTo('walk')" />
  </div>
</template>

<script>
import Header from '@/components/admin-component/Header.vue';
import Footer from '@/components/admin-component/Footer.vue';
import ThreatRadar from '@/components/marketing/ThreatRadar.vue';
import PageRain from '@/components/marketing/PageRain.vue';
import DemoPlayer from '@/components/marketing/DemoPlayer.vue';
import ExperienceWalkthrough from '@/components/marketing/ExperienceWalkthrough.vue';
import FixyBot from '@/components/marketing/FixyBot.vue';
import FixySay from '@/components/marketing/FixySay.vue';
import '@/assets/vfx.css';

const TEAMS = [
  { icon: '🌐', name: 'Network Security', tag: '# network security', colour: '#2DD4BF', body: 'Open ports, firewall rules, TLS settings and services exposed to the internet.', example: 'e.g. #422 TLS 1.0 enabled' },
  { icon: '🩹', name: 'Patch Management', tag: '# patch management', colour: '#FBBF24', body: 'Missing patches and outdated software on servers and endpoints.', example: 'e.g. #417 SMBv1 enabled' },
  { icon: '⚙️', name: 'Configuration Management', tag: '# configuration management', colour: '#A5ABF5', body: 'Misconfigurations, default credentials and weak settings.', example: 'e.g. #431 Default admin credentials' },
  { icon: '🏛️', name: 'Architectural Flaws', tag: '# architectural flaws', colour: '#F472B6', body: 'Design-level issues such as broken access control or poor segmentation.', example: 'e.g. #440 Broken access control' },
  { icon: '➕', name: 'Create your own team', tag: 'custom · your structure', colour: '#86EFAC', body: 'Need a team the four don’t cover? Create your own, add its members and route findings to it.', example: 'e.g. Cloud Security · Vendor team' },
];

/** /experience: the scripted demo, then the guided walkthrough as an Admin or a User. */
export default {
  name: 'ExperienceView',
  components: { Header, Footer, ThreatRadar, PageRain, DemoPlayer, ExperienceWalkthrough, FixyBot, FixySay },
  data() {
    return {
      role: 'admin',
      restartKey: 0,
      teams: TEAMS,
      demo: { appName: 'Microsoft Teams', length: '' },
    };
  },
  watch: {
    '$route.hash'() {
      this.fromHash();
    },
  },
  mounted() {
    window.addEventListener('vf-experience', this.onExperience);
    this.fromHash();
  },
  beforeUnmount() {
    window.removeEventListener('vf-experience', this.onExperience);
  },
  methods: {
    /** /experience#admin or #user opens that role's walkthrough. */
    fromHash() {
      const m = /^#(?:experience-)?(admin|user)$/.exec(this.$route.hash || '');
      if (m) this.open(m[1]);
    },
    onExperience(e) {
      const role = e.detail && e.detail.role;
      if (role === 'admin' || role === 'user') this.open(role);
    },
    open(role) {
      this.role = role;
      this.restartKey += 1;
      this.$nextTick(() => this.scrollTo('walk'));
    },
    scrollTo(id) {
      const el = document.getElementById(id);
      if (!el) return;
      const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      el.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
    },
  },
};
</script>
