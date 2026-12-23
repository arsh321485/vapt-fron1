<template>
  <div v-if="shown" class="fx-greet" role="dialog" aria-label="Meet Fixy" style="position: fixed; left: 24px; bottom: 24px; z-index: 1040; display: flex; align-items: flex-end; gap: 10px; max-width: calc(100vw - 48px)">
    <FixyBot mood="wave" :width="86" />
    <div style="position: relative; width: 300px; max-width: calc(100vw - 150px); padding: 16px 18px; border-radius: 16px; border: 1px solid rgba(45,212,191,.5); background: #1A1038; box-shadow: 0 18px 50px rgba(0,0,0,.45), 0 0 30px rgba(45,212,191,.18)">
      <button type="button" aria-label="Close" style="position: absolute; right: 6px; top: 6px; cursor: pointer; width: 32px; height: 32px; border: 0; border-radius: 8px; background: transparent; color: #B9B3D1; font: 600 18px Inter, sans-serif" @click="close">×</button>
      <div style="font-family: 'JetBrains Mono', monospace; font-size: 11px; letter-spacing: .1em; color: #5EEAD4">FIXY</div>
      <div style="margin-top: 4px; padding-right: 20px; font-size: 15px; line-height: 1.5; color: #FFFFFF">Hi, I'm Fixy! 👋 New here? Let me show you how a vulnerability goes from a report to fixed, in 2 minutes.</div>
      <div style="margin-top: 12px; display: flex; gap: 8px; flex-wrap: wrap">
        <router-link to="/experience#admin" style="border-radius: 10px; padding: 10px 14px; background: #2DD4BF; color: #07040F; font: 700 13.5px Inter, sans-serif; text-decoration: none" @click="close">Show me as an Admin</router-link>
        <router-link to="/experience#user" style="border-radius: 10px; padding: 10px 14px; border: 1px solid rgba(45,212,191,.5); color: #FFFFFF; font: 600 13.5px Inter, sans-serif; text-decoration: none" @click="close">As a User</router-link>
      </div>
    </div>
  </div>
</template>

<script>
import FixyBot from './FixyBot.vue';

const DISMISSED_KEY = 'vf-greet-closed';

/** Fixy says hello a few seconds after the homepage opens, once per browser session. */
export default {
  name: 'FixyGreeter',
  components: { FixyBot },
  props: {
    delay: { type: Number, default: 6500 },
    // Hide while another dialog (the walkthrough, a sign-up form) is open.
    suppressed: { type: Boolean, default: false },
  },
  data() {
    return { ready: false, dismissed: false };
  },
  computed: {
    shown() {
      return this.ready && !this.dismissed && !this.suppressed;
    },
  },
  mounted() {
    try {
      this.dismissed = sessionStorage.getItem(DISMISSED_KEY) === '1';
    } catch { /* ignore */ }
    if (!this.dismissed) this.timer = setTimeout(() => { this.ready = true; }, this.delay);
  },
  beforeUnmount() {
    clearTimeout(this.timer);
  },
  methods: {
    close() {
      this.dismissed = true;
      try {
        sessionStorage.setItem(DISMISSED_KEY, '1');
      } catch { /* ignore */ }
    },
  },
};
</script>
