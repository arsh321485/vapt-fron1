<template>
  <div>
    <!-- HEAD: title, platform and role pickers -->
    <div class="xw-head" :class="{ 'xw-head--closable': closable }" style="border-bottom: 1px solid rgba(45,212,191,.18)">
      <div class="xw-titles">
        <div style="font-family: 'JetBrains Mono', monospace; font-size: 12px; letter-spacing: .1em; color: #2DD4BF">EXPERIENCE AS_</div>
        <h3 style="margin: 6px 0 0; font-family: 'Space Grotesk', sans-serif; font-size: 26px; color: #FFFFFF" class="xw-stack">
          <span>{{ title }}</span>
          <!-- Invisible copies of every title keep the height the same, so the pickers never move. -->
          <span v-for="t in allTitles" :key="t" class="xw-ghost" aria-hidden="true">{{ t }}</span>
        </h3>
        <p style="margin: 6px 0 0; font-size: 14px; color: #B9B3D1" class="xw-stack">
          <span>{{ roleData.sub }}</span>
          <span v-for="t in allSubs" :key="t" class="xw-ghost" aria-hidden="true">{{ t }}</span>
        </p>
      </div>
      <div class="xw-pickers">
        <div class="lc2 xw-tabs" role="tablist" aria-label="Choose where you work" style="display: flex; gap: 4px; padding: 4px; border-radius: 12px; border: 1px solid rgba(255,255,255,.12); background: #07040F">
          <button
            v-for="p in platforms"
            :key="p.id"
            type="button"
            role="tab"
            :aria-selected="p.on ? 'true' : 'false'"
            style="cursor: pointer; display: flex; align-items: center; gap: 8px; border-radius: 9px; padding: 8px 14px; font: 600 14px Inter, sans-serif"
            :style="{ border: `1px solid ${p.on ? '#2DD4BF' : 'transparent'}`, background: p.on ? 'rgba(45,212,191,.16)' : 'transparent', color: p.on ? '#FFFFFF' : '#B9B3D1' }"
            @click="pickPlatform(p.id)"
          >
            <img :src="p.img" alt="" style="width: 20px; height: 20px; border-radius: 5px; background: #FFFFFF; padding: 2px; box-sizing: border-box" />{{ p.label }}
          </button>
        </div>
        <div class="lc2 xw-tabs" role="tablist" aria-label="Choose a role" style="display: flex; gap: 4px; padding: 4px; border-radius: 12px; border: 1px solid rgba(255,255,255,.12); background: #07040F">
          <button
            v-for="r in roles"
            :key="r.id"
            type="button"
            role="tab"
            :aria-selected="r.on ? 'true' : 'false'"
            style="cursor: pointer; border: 0; border-radius: 9px; padding: 10px 20px; font: 600 14px Inter, sans-serif"
            :style="{ background: r.on ? '#2DD4BF' : 'transparent', color: r.on ? '#07040F' : '#D6D1E8' }"
            @click="pickRole(r.id)"
          >
            {{ r.label }}
          </button>
        </div>
        <button v-if="closable" type="button" class="xw-close" aria-label="Close" style="cursor: pointer; flex: none; width: 44px; height: 44px; border-radius: 10px; border: 0; background: rgba(255,255,255,.08); color: #FFFFFF; display: flex; align-items: center; justify-content: center" @click="$emit('close')">
          <svg class="si" width="16" height="16" viewBox="0 0 14 14" aria-hidden="true"><path d="M2 2l10 10M12 2L2 12" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" /></svg>
        </button>
      </div>
    </div>

    <!-- INTRO -->
    <div v-if="intro && !done" class="tb" style="display: flex; flex-wrap: wrap; align-items: center; gap: 30px; padding: 34px 30px 38px">
      <div style="flex: 0 0 auto; margin: 0 auto"><FixyBot mood="wave" :width="170" say-class="say0" /></div>
      <div style="flex: 1 1 420px; min-width: 0">
        <div style="display: flex"><FixySay :font-size="17" say-class="say0">{{ roleData.intro[platform] }}</FixySay></div>
        <div style="margin-top: 20px; font-family: 'JetBrains Mono', monospace; font-size: 11px; letter-spacing: .1em; color: #8E88A8">THE STORY IN {{ stories.length }} CHAPTERS</div>
        <div style="margin-top: 10px; display: flex; flex-direction: column; gap: 8px">
          <div v-for="c in chapters" :key="c.n" class="lc2 tb" style="display: flex; gap: 12px; align-items: baseline; padding: 10px 14px; border-radius: 12px; border: 1px solid rgba(255,255,255,.08); background: #0E0920" :style="{ animationDelay: c.d }">
            <span style="font-family: 'JetBrains Mono', monospace; font-size: 12px; font-weight: 700; color: #2DD4BF">{{ c.n }}</span>
            <span style="font-size: 14px; color: #E9E5F5">{{ c.t }}</span>
          </div>
        </div>
        <button type="button" class="nb" style="margin-top: 22px; cursor: pointer; font: 700 16px Inter, sans-serif; padding: 15px 26px; border-radius: 12px; border: 0; background: #2DD4BF; color: #07040F" @click="start">Start the story →</button>
      </div>
    </div>

    <!-- STEPS -->
    <div v-if="!intro && !done" style="display: flex; flex-wrap: wrap; gap: 22px; padding: 24px 26px 28px">
      <div style="flex: 1 1 300px; min-width: 0">
        <div style="font-family: 'JetBrains Mono', monospace; font-size: 11px; letter-spacing: .1em; color: #8E88A8; margin-bottom: 10px">USER STORIES</div>
        <div style="display: flex; flex-direction: column; gap: 10px">
          <button
            v-for="(s, i) in stories"
            :key="i"
            type="button"
            :aria-current="i === storyIndex ? 'step' : 'false'"
            style="cursor: pointer; text-align: left; display: flex; gap: 12px; padding: 14px; border-radius: 14px; font: inherit; color: inherit"
            :style="{ border: `1px solid ${i === storyIndex ? '#2DD4BF' : 'rgba(255,255,255,.1)'}`, background: i === storyIndex ? 'rgba(45,212,191,.1)' : '#0E0920', boxShadow: i === storyIndex ? '0 0 24px rgba(45,212,191,.2)' : 'none' }"
            @click="pickStory(i)"
          >
            <span style="flex: none; font-family: 'JetBrains Mono', monospace; font-weight: 700; font-size: 13px" :style="{ color: i === storyIndex ? '#2DD4BF' : '#6E6890' }">{{ pad(i + 1) }}</span>
            <span>
              <span style="display: block; font-size: 14px; line-height: 1.5; color: #FFFFFF">{{ s.story }}</span>
              <span style="display: block; margin-top: 6px; font-family: 'JetBrains Mono', monospace; font-size: 11px; color: #8E88A8">{{ s.steps.length }} steps</span>
            </span>
          </button>
        </div>
      </div>
      <div style="flex: 2 1 560px; min-width: 0">
        <div style="display: flex; justify-content: space-between; align-items: baseline; gap: 12px; flex-wrap: wrap">
          <div style="font-family: 'JetBrains Mono', monospace; font-size: 12px; color: #5EEAD4">USER STORY {{ pad(storyIndex + 1) }} · {{ roleData.name.toUpperCase() }}</div>
          <div style="font-family: 'JetBrains Mono', monospace; font-size: 12px; color: #8E88A8">STEP {{ stepIndex + 1 }} OF {{ story.steps.length }}</div>
        </div>
        <div style="margin-top: 10px; display: flex; gap: 6px">
          <span v-for="(_, i) in story.steps" :key="i" style="flex: 1; height: 4px; border-radius: 2px" :style="{ background: i <= stepIndex ? '#2DD4BF' : 'rgba(255,255,255,.12)' }"></span>
        </div>
        <div style="margin-top: 16px; display: flex; gap: 14px; align-items: center">
          <FixyBot :mood="step.mood || 'point'" :width="78" :say-class="sayClass" />
          <FixySay :key="talk" :say-class="sayClass">{{ step.say }}</FixySay>
        </div>
        <div class="dz" style="margin-top: 16px; border: 1px solid rgba(45,212,191,.3); border-radius: 16px; overflow: hidden; background: #0A0618">
          <div style="display: flex; align-items: center; gap: 8px; padding: 10px 14px; border-bottom: 1px solid rgba(255,255,255,.08); background: #0E0920">
            <span style="width: 10px; height: 10px; border-radius: 50%; background: #EF4444"></span>
            <span style="width: 10px; height: 10px; border-radius: 50%; background: #FBBF24"></span>
            <span style="width: 10px; height: 10px; border-radius: 50%; background: #22C55E"></span>
            <span style="margin-left: 8px; flex: none; font-family: 'JetBrains Mono', monospace; font-size: 11px; font-weight: 700; padding: 3px 8px; border-radius: 6px" :style="{ border: `1px solid ${channelColour}`, color: channelColour }">{{ step.ch }}</span>
            <span style="min-width: 0; font-family: 'JetBrains Mono', monospace; font-size: 12px; color: #8E88A8; white-space: nowrap; overflow: hidden; text-overflow: ellipsis">{{ step.path }}</span>
          </div>
          <div :key="talk" style="position: relative; overflow: hidden; padding: 18px; display: flex; flex-direction: column; gap: 8px; min-height: 210px">
            <div class="scan"></div>
            <div v-for="(r, i) in step.rows" :key="i" class="tb" style="position: relative; display: flex; flex-wrap: wrap; gap: 6px 14px; align-items: baseline; padding: 11px 14px; border-radius: 10px; border: 1px solid rgba(255,255,255,.07); background: rgba(14,9,32,.85)">
              <span style="flex: none; min-width: 130px; font-family: 'JetBrains Mono', monospace; font-size: 12px; font-weight: 700" :style="{ color: r[2] }">{{ r[0] }}</span>
              <span style="font-size: 14px; color: #E9E5F5">{{ r[1] }}</span>
            </div>
          </div>
        </div>
        <h4 style="margin: 18px 0 0; font-family: 'Space Grotesk', sans-serif; font-size: 21px; color: #FFFFFF">{{ step.t }}</h4>
        <p style="margin: 8px 0 0; font-size: 15px; line-height: 1.65; color: #C9C3DE">{{ step.d }}</p>
        <div style="margin-top: 20px; display: flex; justify-content: space-between; gap: 12px; flex-wrap: wrap">
          <button type="button" style="cursor: pointer; font: 600 15px Inter, sans-serif; padding: 13px 20px; border-radius: 12px; border: 1px solid rgba(255,255,255,.2); background: transparent; color: #FFFFFF" :style="{ opacity: storyIndex === 0 && stepIndex === 0 ? 0.35 : 1 }" @click="back">← Back</button>
          <button type="button" class="nb" style="cursor: pointer; font: 700 15px Inter, sans-serif; padding: 13px 24px; border-radius: 12px; border: 0; background: #2DD4BF; color: #07040F" @click="next">{{ nextLabel }}</button>
        </div>
      </div>
    </div>

    <!-- DONE -->
    <div v-if="done" class="tb" style="position: relative; overflow: hidden; padding: 40px 26px 60px; text-align: center">
      <span v-for="c in confetti" :key="c.left" class="fx-conf" aria-hidden="true" :style="{ left: c.left, top: 0, background: c.bg, animationDelay: c.delay }"></span>
      <div style="display: flex; justify-content: center; align-items: center; gap: 16px; flex-wrap: wrap; max-width: 640px; margin: 0 auto 22px">
        <FixyBot mood="cheer" :width="110" say-class="say1" />
        <FixySay say-class="say1" flex="1 1 300px" align="left">{{ roleData.outro[platform] }}</FixySay>
      </div>
      <div style="font-family: 'JetBrains Mono', monospace; font-size: 13px; color: #86EFAC">✓ ALL {{ roleData.name.toUpperCase() }} STORIES COMPLETE</div>
      <h3 style="margin: 14px 0 0; font-family: 'Space Grotesk', sans-serif; font-size: clamp(28px, 3.4vw, 40px); color: #FFFFFF">That’s the {{ roleData.name }} experience.</h3>
      <p style="margin: 12px auto 0; max-width: 560px; font-size: 16px; line-height: 1.6; color: #C9C3DE">{{ roleData.done }}</p>
      <div style="margin-top: 26px; display: flex; flex-wrap: wrap; gap: 12px; justify-content: center">
        <router-link to="/pricingplan" class="nb" style="background: #2DD4BF; color: #07040F; font-weight: 700; font-size: 16px; padding: 15px 26px; border-radius: 12px">Start free for 30 days →</router-link>
        <button type="button" style="cursor: pointer; font: 600 16px Inter, sans-serif; padding: 15px 24px; border-radius: 12px; border: 1px solid rgba(45,212,191,.5); background: rgba(45,212,191,.08); color: #FFFFFF" @click="pickRole(otherRole)">Experience as {{ experience[otherRole].name }}</button>
        <button type="button" style="cursor: pointer; font: 500 16px Inter, sans-serif; padding: 15px 24px; border-radius: 12px; border: 1px solid rgba(255,255,255,.2); background: transparent; color: #FFFFFF" @click="pickRole(role)">Replay</button>
      </div>
    </div>
  </div>
</template>

<script>
import FixyBot from './FixyBot.vue';
import FixySay from './FixySay.vue';
import EXPERIENCE from '@/data/marketing/experienceStories.json';
import teamsIcon from '@/assets/images/teams.png';
import slackIcon from '@/assets/images/slack.png';

const CHANNEL_COLOURS = { WEB: '#2DD4BF', SLACK: '#F472B6', TEAMS: '#A5ABF5', GOOGLE: '#8AB4F8', EMAIL: '#FDE68A' };
const PLATFORM_SUFFIX = { teams: ' in Microsoft Teams', slack: ' in Slack' };
const CONFETTI = [
  ['12%', '#2DD4BF', '0s'], ['24%', '#FBBF24', '0.4s'], ['38%', '#EF4444', '0.9s'], ['52%', '#5EEAD4', '0.2s'],
  ['66%', '#F472B6', '1.1s'], ['78%', '#22C55E', '0.6s'], ['88%', '#FBBF24', '1.4s'], ['6%', '#A5ABF5', '1.8s'],
].map(([left, bg, delay]) => ({ left, bg, delay }));

/**
 * The "Experience VAPTFIX as an Admin / a User" story, told by Fixy step by step,
 * in Microsoft Teams or Slack. Used in the homepage modal and on /experience.
 */
export default {
  name: 'ExperienceWalkthrough',
  components: { FixyBot, FixySay },
  props: {
    role: { type: String, default: 'admin' },
    // Bump to restart the story even when the role has not changed.
    restartKey: { type: Number, default: 0 },
    closable: { type: Boolean, default: false },
  },
  emits: ['close', 'update:role'],
  data() {
    return {
      experience: EXPERIENCE,
      currentRole: this.role === 'user' ? 'user' : 'admin',
      platform: 'teams',
      storyIndex: 0,
      stepIndex: 0,
      intro: true,
      done: false,
      talk: 0,
      confetti: CONFETTI,
    };
  },
  computed: {
    roleData() {
      return EXPERIENCE[this.currentRole];
    },
    stories() {
      return this.roleData.sc[this.platform];
    },
    story() {
      return this.stories[Math.min(this.storyIndex, this.stories.length - 1)];
    },
    step() {
      return this.story.steps[Math.min(this.stepIndex, this.story.steps.length - 1)];
    },
    otherRole() {
      return this.currentRole === 'admin' ? 'user' : 'admin';
    },
    title() {
      return this.roleData.title + PLATFORM_SUFFIX[this.platform];
    },
    allTitles() {
      return Object.values(EXPERIENCE).flatMap((r) => Object.values(PLATFORM_SUFFIX).map((suffix) => r.title + suffix));
    },
    allSubs() {
      return Object.values(EXPERIENCE).map((r) => r.sub);
    },
    platforms() {
      return [
        { id: 'teams', label: 'Microsoft Teams', img: teamsIcon },
        { id: 'slack', label: 'Slack', img: slackIcon },
      ].map((p) => ({ ...p, on: p.id === this.platform }));
    },
    roles() {
      return [
        { id: 'admin', label: 'Admin' },
        { id: 'user', label: 'User' },
      ].map((r) => ({ ...r, on: r.id === this.currentRole }));
    },
    chapters() {
      return this.stories.map((c, i) => ({
        n: this.pad(i + 1),
        t: c.story.replace(/^As an? [^,]+, /, '').replace(/^I want /, ''),
        d: `${i * 0.12}s`,
      }));
    },
    sayClass() {
      return `say${this.talk % 2}`;
    },
    channelColour() {
      return CHANNEL_COLOURS[this.step.ch] || '#2DD4BF';
    },
    isLastStep() {
      return this.stepIndex === this.story.steps.length - 1;
    },
    isLastStory() {
      return this.storyIndex === this.stories.length - 1;
    },
    nextLabel() {
      if (!this.isLastStep) return 'Next step →';
      if (!this.isLastStory) return 'Next user story →';
      return 'Finish';
    },
  },
  watch: {
    role(value) {
      this.pickRole(value === 'user' ? 'user' : 'admin');
    },
    restartKey() {
      this.pickRole(this.role === 'user' ? 'user' : 'admin');
    },
  },
  methods: {
    pad(n) {
      return String(n).padStart(2, '0');
    },
    reset() {
      this.storyIndex = 0;
      this.stepIndex = 0;
      this.done = false;
      this.intro = true;
      this.talk += 1;
    },
    pickRole(role) {
      this.currentRole = role;
      this.reset();
      if (role !== this.role) this.$emit('update:role', role);
    },
    pickPlatform(platform) {
      this.platform = platform;
      this.reset();
    },
    pickStory(index) {
      this.storyIndex = index;
      this.stepIndex = 0;
      this.done = false;
      this.talk += 1;
    },
    start() {
      this.intro = false;
      this.talk += 1;
    },
    back() {
      if (this.stepIndex > 0) {
        this.stepIndex -= 1;
      } else if (this.storyIndex > 0) {
        this.storyIndex -= 1;
        this.stepIndex = this.stories[this.storyIndex].steps.length - 1;
      } else {
        return;
      }
      this.talk += 1;
    },
    next() {
      if (!this.isLastStep) {
        this.stepIndex += 1;
      } else if (!this.isLastStory) {
        this.storyIndex += 1;
        this.stepIndex = 0;
      } else {
        this.done = true;
        return;
      }
      this.talk += 1;
    },
  },
};
</script>

<style scoped>
/* The pickers have their own column, so the title length can never push them to a new line. */
.xw-head {
  position: relative;
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto;
  align-items: center;
  gap: 16px 24px;
  padding: 22px 26px;
}
.xw-titles { min-width: 0; }
.xw-stack { display: grid; }
.xw-stack > span { grid-area: 1 / 1; min-width: 0; }
.xw-ghost { visibility: hidden; pointer-events: none; user-select: none; }
.xw-pickers { display: flex; align-items: center; gap: 12px; }
.xw-tabs { flex: none; }
.xw-tabs > button { flex: 1 1 auto; justify-content: center; white-space: nowrap; }

/* Tablets and phones: the pickers always sit under the title, whichever one is chosen. */
@media (max-width: 960px) {
  .xw-head { grid-template-columns: minmax(0, 1fr); }
  .xw-head--closable .xw-titles { padding-right: 56px; }
  .xw-close { position: absolute; top: 18px; right: 18px; }
}
@media (max-width: 560px) {
  .xw-head { padding: 20px 16px; }
  .xw-pickers { flex-direction: column; align-items: stretch; }
}
</style>
