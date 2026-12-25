<template>
  <div>
    <div class="lc" role="tablist" aria-label="Choose the app" style="margin: 0 auto 22px; width: fit-content; display: flex; gap: 6px; padding: 5px; border-radius: 14px; background: #0E0920; border: 1px solid rgba(255,255,255,.12)">
      <button
        v-for="t in appTabs"
        :key="t.id"
        type="button"
        role="tab"
        :aria-selected="t.on ? 'true' : 'false'"
        style="cursor: pointer; display: flex; align-items: center; gap: 8px; border: 0; border-radius: 10px; padding: 11px 18px; font: 600 15px Inter, sans-serif"
        :style="{ background: t.on ? '#2DD4BF' : 'transparent', color: t.on ? '#07040F' : '#D6D1E8' }"
        @click="pickApp(t.id)"
      >
        <img :src="t.img" alt="" style="width: 20px; height: 20px; border-radius: 5px; background: #FFFFFF; padding: 2px; box-sizing: border-box" />{{ t.label }} demo
      </button>
    </div>

    <div style="display: flex; flex-wrap: wrap; gap: 24px; align-items: flex-start">
      <div style="flex: 3 1 760px; min-width: 0">
        <div class="dz" style="position: relative; border-radius: 16px; overflow: hidden; border: 1px solid rgba(45,212,191,.35); background: #0B0718; box-shadow: 0 20px 60px rgba(0,0,0,.45)">
          <!-- App title bar -->
          <div style="display: flex; align-items: center; gap: 10px; padding: 9px 12px" :style="{ background: app.top }">
            <span style="width: 9px; height: 9px; border-radius: 50%; background: #EF4444"></span>
            <span style="width: 9px; height: 9px; border-radius: 50%; background: #FBBF24"></span>
            <span style="width: 9px; height: 9px; border-radius: 50%; background: #22C55E"></span>
            <img :src="appLogo" alt="" style="margin-left: 8px; width: 18px; height: 18px; border-radius: 4px; background: #FFFFFF; padding: 2px; box-sizing: border-box" />
            <span style="font-size: 13px; font-weight: 600; color: #FFFFFF">{{ app.appName }}</span>
            <span style="margin-left: auto; font-family: 'JetBrains Mono', monospace; font-size: 11px; color: rgba(255,255,255,.7)">STEP {{ sceneIndex + 1 }} / {{ sceneCount }}</span>
          </div>

          <div class="dm-screen" style="height: 470px">
            <!-- SCREENSHOT -->
            <div v-if="shot" :key="sceneIndex" class="dm-light" style="height: 100%; display: flex; flex-direction: column; background: #F5F5F5">
              <div style="flex: none; display: flex; align-items: center; gap: 10px; height: 42px; box-sizing: border-box; padding: 0 14px; border-bottom: 1px solid #E1E1E1; background: #FFFFFF">
                <span style="flex: none; width: 24px; height: 24px; border-radius: 50%; color: #FFFFFF; display: flex; align-items: center; justify-content: center; font-size: 12px; font-weight: 700" :style="{ background: shot.avBg }">{{ shot.role[0] }}</span>
                <span style="font-size: 13px; font-weight: 700; color: #242424">{{ shot.role }}</span>
                <span style="min-width: 0; margin-left: auto; font-size: 12.5px; color: #616161; white-space: nowrap; overflow: hidden; text-overflow: ellipsis">{{ shot.chan }}</span>
              </div>
              <div style="flex: 1; min-height: 0; overflow: hidden; padding: 0 12px">
                <div style="position: relative; width: 100%; margin: 0 auto; transition: transform .12s linear" :style="{ maxWidth: shot.maxWidth, transform: `translateY(min(0px, calc((428px - 100%) * ${shot.pan})))` }">
                  <img :src="shot.src" :alt="shot.alt" style="display: block; width: 100%; height: auto" :style="{ aspectRatio: shot.ratio }" />
                  <span v-if="shot.cursor" aria-hidden="true" style="position: absolute; width: 0; height: 0" :style="{ left: `${shot.x}%`, top: `${shot.y}%` }"><span :class="cursorClass" style="left: 0; top: 0"><svg width="30" height="34" viewBox="0 0 30 34"><path :d="CURSOR" fill="#FFFFFF" stroke="#07040F" stroke-width="2" stroke-linejoin="round" /></svg></span></span>
                </div>
              </div>
            </div>

            <!-- CHAT -->
            <div v-else-if="scene.view === 'chat'" class="dm-chat" style="display: grid; grid-template-columns: 210px minmax(0, 1fr); height: 100%">
              <div class="dm-side" style="padding: 12px 8px; overflow: hidden" :style="{ background: app.side }">
                <div style="padding: 4px 8px 10px; font-size: 13.5px; font-weight: 700; color: #FFFFFF">{{ app.space }}</div>
                <div
                  v-for="c in app.chans"
                  :key="c"
                  style="padding: 7px 9px; border-radius: 6px; font-size: 12.5px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis"
                  :style="{ background: c === scene.chan ? 'rgba(255,255,255,.14)' : 'transparent', color: c === scene.chan ? '#FFFFFF' : 'rgba(255,255,255,.62)', fontWeight: c === scene.chan ? 700 : 400 }"
                >{{ c }}</div>
              </div>
              <div style="display: flex; flex-direction: column; min-width: 0" :style="{ background: app.pane }">
                <div style="padding: 11px 16px; border-bottom: 1px solid rgba(255,255,255,.08); font-size: 14px; font-weight: 700; color: #FFFFFF">{{ scene.chan }}</div>
                <div style="flex: 1; min-height: 0; overflow: hidden; display: flex; flex-direction: column; justify-content: flex-end; gap: 12px; padding: 14px 16px">
                  <div v-for="m in messages" :key="m.key" class="dm-msg" style="display: flex; gap: 10px; align-items: flex-start">
                    <span style="flex: none; width: 32px; height: 32px; border-radius: 8px; color: #FFFFFF; display: flex; align-items: center; justify-content: center; font-size: 13px; font-weight: 700" :style="{ background: m.avBg }">
                      {{ m.av }}
                      <svg v-if="m.bot" viewBox="0 0 579 558" aria-hidden="true" style="display: block; width: 18px; height: 17px">
                        <polygon points="208.4,0.0 393.7,279.0 208.4,558.0 0.0,558.0 185.3,279.0 0.0,0.0 208.4,0.0" fill="#45B4A3" />
                        <polygon points="370.6,0.0 579.0,0.0 414.1,248.3 309.9,91.3 370.6,0.0" fill="#FBBF24" />
                        <polygon points="579.0,558.0 370.6,558.0 309.9,466.7 414.1,309.7 579.0,558.0" fill="#EF4444" />
                      </svg>
                    </span>
                    <div style="min-width: 0; flex: 1">
                      <div style="font-size: 13px"><b style="color: #FFFFFF">{{ m.who }}</b> <span style="font-size: 11px; color: rgba(255,255,255,.45)">{{ m.time }}</span></div>
                      <div v-if="m.text" style="margin-top: 2px; font-size: 14px; line-height: 1.45; color: #E9E5F5">{{ m.text }}</div>
                      <div v-if="m.title" style="margin-top: 6px; max-width: 520px; border-radius: 10px; border: 1px solid rgba(255,255,255,.12); background: rgba(255,255,255,.04); padding: 11px 13px" :style="{ borderLeft: `3px solid ${m.accent}` }">
                        <div style="font-size: 14px; font-weight: 700; color: #FFFFFF">{{ m.title }}</div>
                        <div v-for="(r, ri) in m.rows" :key="ri" style="margin-top: 5px; display: flex; gap: 12px; font-size: 13px">
                          <span style="flex: none; width: 150px; font-family: 'JetBrains Mono', monospace; font-size: 11px; color: #8E88A8">{{ r[0] }}</span>
                          <span style="color: #E9E5F5">{{ r[1] }}</span>
                        </div>
                        <div v-if="m.btns.length" style="margin-top: 9px; display: flex; gap: 6px; flex-wrap: wrap">
                          <span
                            v-for="b in m.btns"
                            :key="b.t"
                            :class="b.cls"
                            style="position: relative; font-size: 12px; font-weight: 600; padding: 6px 11px; border-radius: 6px"
                            :style="{ background: b.primary ? '#2DD4BF' : 'transparent', color: b.primary ? '#07040F' : '#E9E5F5', border: `1px solid ${b.primary ? '#2DD4BF' : 'rgba(255,255,255,.25)'}` }"
                          >
                            {{ b.t }}
                            <span v-if="b.cursor" :class="cursorClass" aria-hidden="true"><svg width="30" height="34" viewBox="0 0 30 34"><path :d="CURSOR" fill="#FFFFFF" stroke="#07040F" stroke-width="2" stroke-linejoin="round" /></svg></span>
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <!-- WEB -->
            <div v-else-if="scene.view === 'web'" class="dm-light" style="height: 100%; display: flex; flex-direction: column; background: #F4F6FA">
              <div style="display: flex; align-items: center; gap: 8px; padding: 8px 12px; background: #E2E8F0">
                <span style="font-size: 12px; color: #64748B">◀ ▶ ↻</span>
                <div style="flex: 1; padding: 6px 12px; border-radius: 999px; background: #FFFFFF; font-family: 'JetBrains Mono', monospace; font-size: 12px; color: #334155">🔒 {{ scene.url }}</div>
              </div>
              <div style="flex: 1; display: flex; align-items: center; justify-content: center; padding: 18px">
                <div :key="sceneIndex" class="dm-msg" style="width: 460px; max-width: 100%; border-radius: 14px; background: #FFFFFF; border: 1px solid #E2E8F0; box-shadow: 0 10px 30px rgba(15,23,42,.08); padding: 22px">
                  <div style="font-family: 'Space Grotesk', sans-serif; font-size: 21px; font-weight: 700; color: #0F172A">{{ scene.head }}</div>
                  <div style="margin-top: 4px; font-size: 13.5px; color: #475569">{{ scene.sub }}</div>
                  <div style="margin-top: 14px; display: flex; flex-direction: column; gap: 8px">
                    <div
                      v-for="(r, j) in scene.rows"
                      :key="j"
                      class="dm-msg"
                      style="display: flex; justify-content: space-between; gap: 12px; padding: 10px 12px; border-radius: 9px; font-size: 13.5px"
                      :style="{ border: `1px solid ${r[0].includes('✓') ? '#0D9488' : '#E2E8F0'}`, background: r[0].includes('✓') ? '#F0FDFA' : '#FFFFFF', animationDelay: `${j * 0.35}s` }"
                    >
                      <span style="font-weight: 600; color: #0F172A">{{ r[0] }}</span><span style="color: #475569; text-align: right">{{ r[1] }}</span>
                    </div>
                  </div>
                  <div v-if="scene.prog" style="margin-top: 14px; height: 8px; border-radius: 4px; background: #E2E8F0; overflow: hidden">
                    <div style="height: 100%; background: #0D9488" :style="{ width: `${progress}%` }"></div>
                  </div>
                  <div v-if="scene.btn" :class="pressedClass" style="position: relative; margin-top: 16px; text-align: center; padding: 12px; border-radius: 10px; background: #0D9488; color: #FFFFFF; font-weight: 700; font-size: 14px">
                    {{ scene.btn }}
                    <span v-if="cursorOn" :class="cursorClass" aria-hidden="true"><svg width="30" height="34" viewBox="0 0 30 34"><path :d="CURSOR" fill="#FFFFFF" stroke="#07040F" stroke-width="2" stroke-linejoin="round" /></svg></span>
                  </div>
                  <div v-if="scene.alt" style="margin-top: 10px; text-align: center; padding: 10px; border-radius: 10px; border: 1px solid #CBD5E1; color: #334155; font-weight: 600; font-size: 13px">{{ scene.alt }}</div>
                  <div v-if="scene.note" style="margin-top: 10px; font-size: 12px; color: #64748B; text-align: center">{{ scene.note }}</div>
                </div>
              </div>
            </div>

            <!-- MAIL -->
            <div v-else class="dm-light" style="height: 100%; display: grid; grid-template-columns: 230px minmax(0, 1fr); background: #FFFFFF">
              <div style="border-right: 1px solid #E2E8F0; background: #F8FAFC">
                <div style="padding: 12px 14px; font-weight: 700; font-size: 14px; color: #0F172A">Inbox · {{ scene.to }}</div>
                <div style="padding: 10px 14px; background: #CCFBF1; border-left: 3px solid #0D9488">
                  <div style="font-size: 13px; font-weight: 700; color: #0F172A">{{ scene.from }}</div>
                  <div style="font-size: 12px; color: #334155; white-space: nowrap; overflow: hidden; text-overflow: ellipsis">{{ scene.subj }}</div>
                </div>
                <div style="padding: 10px 14px; opacity: .5">
                  <div style="font-size: 13px; color: #0F172A">Team updates</div>
                  <div style="font-size: 12px; color: #64748B">Weekly digest</div>
                </div>
              </div>
              <div :key="sceneIndex" class="dm-msg" style="padding: 24px 28px">
                <div style="font-family: 'Space Grotesk', sans-serif; font-size: 22px; font-weight: 700; color: #0F172A">{{ scene.subj }}</div>
                <div style="margin-top: 6px; font-size: 12.5px; color: #64748B">From <b>{{ scene.from }}</b> · to {{ scene.to }}</div>
                <p style="margin: 18px 0 0; font-size: 15px; line-height: 1.6; color: #1E293B">{{ scene.body }}</p>
                <div :class="pressedClass" style="position: relative; display: inline-block; margin-top: 18px; padding: 12px 20px; border-radius: 10px; background: #0D9488; color: #FFFFFF; font-weight: 700; font-size: 14px">
                  {{ scene.btn }}
                  <span v-if="cursorOn" :class="cursorClass" aria-hidden="true"><svg width="30" height="34" viewBox="0 0 30 34"><path :d="CURSOR" fill="#FFFFFF" stroke="#07040F" stroke-width="2" stroke-linejoin="round" /></svg></span>
                </div>
              </div>
            </div>
          </div>

          <!-- Caption -->
          <div style="display: flex; align-items: center; gap: 12px; padding: 12px 16px; border-top: 1px solid rgba(45,212,191,.25); background: #110A26">
            <svg width="36" height="37" viewBox="18 0 84 86" aria-hidden="true" style="flex: none">
              <line x1="60" y1="22" x2="60" y2="9" stroke="#2DD4BF" stroke-width="3" stroke-linecap="round" />
              <circle cx="60" cy="7" r="5" fill="#2DD4BF" />
              <rect x="22" y="22" width="76" height="60" rx="22" fill="#241447" stroke="#2DD4BF" stroke-width="2" />
              <rect x="31" y="34" width="58" height="30" rx="15" fill="#07040F" />
              <ellipse cx="48" cy="49" rx="6" ry="7" fill="#5EEAD4" />
              <ellipse cx="72" cy="49" rx="6" ry="7" fill="#5EEAD4" />
              <path d="M50 70 Q60 78 70 70" fill="none" stroke="#5EEAD4" stroke-width="3" stroke-linecap="round" />
            </svg>
            <div style="min-width: 0">
              <div style="font-family: 'JetBrains Mono', monospace; font-size: 11px; letter-spacing: .08em; color: #5EEAD4">{{ app.chapters[scene.chap].t.toUpperCase() }} · {{ scene.title }}</div>
              <div aria-live="polite" style="margin-top: 2px; font-size: 15px; line-height: 1.45; color: #FFFFFF">{{ scene.cap }}</div>
            </div>
          </div>

          <!-- Controls -->
          <div style="display: flex; align-items: center; gap: 10px; padding: 10px 14px; background: #0B0718; flex-wrap: wrap">
            <button type="button" aria-label="Previous step" class="dm-ctl" style="width: 34px" @click="jump(sceneIndex - 1)">⏮</button>
            <button type="button" :aria-label="playing ? 'Pause' : 'Play'" class="dm-play" style="cursor: pointer; flex: none; width: 42px; height: 42px; border-radius: 50%; border: 0; background: #2DD4BF; color: #07040F; font: 700 15px Inter, sans-serif" @click="toggle">{{ playing ? '❚❚' : '▶' }}</button>
            <button type="button" aria-label="Next step" class="dm-ctl" style="width: 34px" @click="jump(sceneIndex + 1)">⏭</button>
            <div style="flex: 1 1 200px; position: relative; height: 8px; border-radius: 4px; background: rgba(255,255,255,.12)">
              <div style="height: 100%; background: #2DD4BF; border-radius: 4px" :style="{ width: `${percent}%` }"></div>
              <span v-for="t in ticks" :key="t" style="position: absolute; top: -3px; width: 2px; height: 14px; background: rgba(255,255,255,.45)" :style="{ left: `${t}%` }"></span>
              <input class="dm-seek" type="range" min="0" :max="total" :step="sceneMs / 4" :value="seekValue" aria-label="Move through the video" :aria-valuetext="`${fmt(time)} of ${fmt(total)}, step ${sceneIndex + 1}`" @input="seek" />
              <span class="dm-knob" :style="{ left: `${percent}%` }"></span>
            </div>
            <span style="flex: none; font-family: 'JetBrains Mono', monospace; font-size: 12px; color: #B9B3D1">{{ fmt(time) }} / {{ fmt(total) }}</span>
            <button type="button" aria-label="Playback speed" class="dm-ctl" style="padding: 0 10px; font: 700 12px 'JetBrains Mono', monospace" @click="cycleSpeed">{{ speed }}×</button>
            <button type="button" class="dm-ctl" style="padding: 0 12px; font: 600 12px Inter, sans-serif" @click="restart">↺ Restart</button>
            <button type="button" :aria-pressed="clicks ? 'true' : 'false'" aria-label="Click sounds" class="dm-ctl" style="padding: 0 12px; font: 600 12px Inter, sans-serif" :style="onStyle(clicks)" @click="clicks = !clicks">🖱 Clicks {{ clicks ? 'on' : 'off' }}</button>
            <button type="button" :aria-pressed="music ? 'true' : 'false'" aria-label="Background music" class="dm-ctl" style="padding: 0 12px; font: 600 12px Inter, sans-serif" :style="onStyle(music)" @click="toggleMusic">🎵 Music {{ music ? 'on' : 'off' }}</button>
          </div>

          <!-- Play overlay -->
          <button
            v-if="time === 0 && !playing"
            type="button"
            :aria-label="`Play the ${app.appName} demo`"
            style="cursor: pointer; position: absolute; inset: 0; border: 0; background: rgba(7,4,15,.66); backdrop-filter: blur(2px); display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 14px; color: #FFFFFF; font: 600 17px Inter, sans-serif"
            @click="toggle"
          >
            <span class="dm-play" style="width: 84px; height: 84px; border-radius: 50%; background: #2DD4BF; color: #07040F; display: flex; align-items: center; justify-content: center; font-size: 30px; box-shadow: 0 0 40px rgba(45,212,191,.5)">▶</span>
            Play the full {{ app.appName }} demo · {{ fmt(total) }}
            <span style="font-size: 13px; font-weight: 400; color: #B9B3D1">{{ sceneCount }} steps · Admin and User · Fixy explains each step · with music</span>
          </button>
        </div>
      </div>

      <!-- Chapters -->
      <div class="lc" style="flex: 1 1 280px; min-width: 0; border: 1px solid rgba(255,255,255,.1); border-radius: 16px; background: #0E0920; padding: 14px">
        <div style="font-family: 'JetBrains Mono', monospace; font-size: 11px; letter-spacing: .1em; color: #8E88A8; padding: 4px 6px 10px">CHAPTERS · CLICK TO JUMP</div>
        <div style="display: flex; flex-direction: column; gap: 4px">
          <button
            v-for="c in chapterList"
            :key="c.t"
            type="button"
            style="cursor: pointer; text-align: left; display: flex; gap: 10px; align-items: baseline; padding: 9px 10px; border-radius: 9px; font: inherit; color: inherit"
            :style="{ border: `1px solid ${c.on ? '#2DD4BF' : 'transparent'}`, background: c.on ? 'rgba(45,212,191,.12)' : 'transparent' }"
            @click="jump(c.start)"
          >
            <span style="flex: none; font-family: 'JetBrains Mono', monospace; font-size: 11px" :style="{ color: c.on ? '#2DD4BF' : '#8E88A8' }">{{ fmt(c.start * sceneMs) }}</span>
            <span style="font-size: 13.5px" :style="{ color: c.on ? '#FFFFFF' : '#C9C3DE' }">{{ c.t }}</span>
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import DEMO from '@/data/marketing/experienceDemo.json';
import TEAMS_SHOTS from '@/data/marketing/experienceDemoShots.json';
import teamsIcon from '@/assets/images/teams.png';
import slackIcon from '@/assets/images/slack.png';

const SCENE_MS = 3200;
const TICK_MS = 100;
// The click lands this far into each scene.
const PRESS_AT = 0.72;
// The screenshots of the Teams demo, by file name without extension. Until every picture of
// experienceDemoShots.json is in this folder, the Teams demo plays its chat version instead.
const SHOT_FILES = import.meta.glob('@/assets/images/experience/*.{png,jpg,jpeg,webp}', { eager: true, query: '?url', import: 'default' });
const SHOTS = Object.fromEntries(Object.entries(SHOT_FILES).map(([path, url]) => [path.split('/').pop().replace(/\.\w+$/, ''), url]));
const HAS_SHOTS = TEAMS_SHOTS.scenes.every((s) => !s.img || SHOTS[s.img]);
const APPS = { ...DEMO, teams: HAS_SHOTS ? TEAMS_SHOTS : DEMO.teams };
const LOGOS = { teams: teamsIcon, slack: slackIcon };
const PEOPLE = { bot: ['VAPTFIX', '#241447'], priya: ['Priya · Admin', '#0D9488'], karan: ['Karan · Patch Management', '#4F46E5'] };
const CURSOR = 'M3 2 L3 26 L9.5 20 L14 31 L18.5 29 L14 18.5 L23 18.5 Z';

/**
 * Scripted walkthrough of VAPTFIX in Microsoft Teams or Slack: a fake app window that
 * plays scene by scene, with Fixy's captions, chapters, speed, click sounds and music.
 */
export default {
  name: 'DemoPlayer',
  emits: ['summary'],
  data() {
    return {
      appId: 'teams',
      time: 0,
      playing: false,
      speed: 1,
      clicks: true,
      music: true,
      CURSOR,
    };
  },
  computed: {
    app() {
      return APPS[this.appId];
    },
    sceneMs() {
      return this.app.scn || SCENE_MS;
    },
    /** What the page's intro line says about this demo. */
    summary() {
      return { appName: this.app.appName, length: this.fmt(this.total) };
    },
    /** The screenshot of this scene: it pans down, and back up when the click lands near the top. */
    shot() {
      const s = this.scene;
      if (s.view !== 'shot') return null;
      const f = this.sceneTime / this.sceneMs;
      const seg = (a, b) => Math.max(0, Math.min(1, (f - a) / (b - a)));
      let pan = 0;
      if (this.time > 0) pan = s.x && s.y < 45 ? seg(0.12, 0.38) - seg(0.46, 0.62) : seg(0.15, 0.55);
      return {
        src: SHOTS[s.img],
        alt: `${s.title} in Microsoft Teams`,
        role: s.role,
        avBg: s.role.startsWith('P') ? '#0D9488' : '#4F46E5',
        chan: s.chan,
        maxWidth: `${Math.round(s.w * 1.08)}px`,
        ratio: `${s.w} / ${s.h}`,
        pan: Math.round(pan * 1000) / 1000,
        x: s.x,
        y: s.y,
        cursor: !!s.x && f > 0.5,
      };
    },
    seekValue() {
      const step = this.sceneMs / 4;
      return Math.min(this.total, Math.round(this.time / step) * step);
    },
    appLogo() {
      return LOGOS[this.app.logo];
    },
    appTabs() {
      return [
        { id: 'teams', label: 'Microsoft Teams', img: teamsIcon },
        { id: 'slack', label: 'Slack', img: slackIcon },
      ].map((t) => ({ ...t, on: t.id === this.appId }));
    },
    sceneCount() {
      return this.app.scenes.length;
    },
    total() {
      return this.sceneCount * this.sceneMs;
    },
    sceneIndex() {
      return Math.min(this.sceneCount - 1, Math.floor(this.time / this.sceneMs));
    },
    scene() {
      return this.app.scenes[this.sceneIndex];
    },
    sceneTime() {
      return this.time - this.sceneIndex * this.sceneMs;
    },
    pressed() {
      return this.sceneTime > this.sceneMs * PRESS_AT;
    },
    pressedClass() {
      return this.pressed ? 'dm-press' : '';
    },
    cursorOn() {
      return this.sceneTime > this.sceneMs * 0.36 || (this.time > 0 && !this.playing && this.sceneTime > 0);
    },
    cursorClass() {
      return `dm-cur${this.pressed ? ' dm-click' : ''}`;
    },
    progress() {
      return Math.min(100, Math.round((this.sceneTime / (this.sceneMs * 0.8)) * 100));
    },
    percent() {
      return Math.round((this.time / this.total) * 1000) / 10;
    },
    ticks() {
      return this.app.chapters.slice(1).map((c) => Math.round((c.start / this.sceneCount) * 1000) / 10);
    },
    chapterList() {
      const list = this.app.chapters;
      return list.map((c, i) => {
        const end = i + 1 < list.length ? list[i + 1].start : this.sceneCount;
        return { ...c, on: this.sceneIndex >= c.start && this.sceneIndex < end };
      });
    },
    /** The last three messages of the current channel, earlier scenes included. */
    messages() {
      if (this.scene.view !== 'chat') return [];
      const list = [];
      for (let i = 0; i < this.sceneIndex; i += 1) {
        const sc = this.app.scenes[i];
        if (sc.view === 'chat' && sc.chan === this.scene.chan) sc.msgs.forEach((m, j) => list.push({ m, i, j }));
      }
      this.scene.msgs.forEach((m, j) => {
        if (this.sceneTime >= j * 700 || this.time === 0) list.push({ m, i: this.sceneIndex, j });
      });
      return list.slice(-3).map(({ m, i, j }) => {
        const [who, avBg] = PEOPLE[m.who];
        const current = i === this.sceneIndex;
        return {
          key: `${i}-${j}`,
          who,
          avBg,
          bot: m.who === 'bot',
          av: m.who === 'bot' ? '' : who[0],
          time: `09:${String(5 + i * 2).padStart(2, '0')}`,
          text: m.text || '',
          title: m.title || '',
          accent: m.accent || '#2DD4BF',
          rows: m.rows || [],
          btns: (m.btns || []).map((t, bi) => ({
            t,
            primary: bi === 0,
            cls: bi === 0 && current ? this.pressedClass : '',
            cursor: bi === 0 && current && this.cursorOn,
          })),
        };
      });
    },
  },
  watch: {
    summary: {
      immediate: true,
      handler(value) {
        this.$emit('summary', value);
      },
    },
  },
  beforeUnmount() {
    this.stopTimer();
    this.stopMusic();
    try { this.audio?.close(); } catch { /* ignore */ }
  },
  methods: {
    fmt(ms) {
      const s = Math.floor(ms / 1000);
      return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
    },
    onStyle(on) {
      return { background: on ? 'rgba(45,212,191,.16)' : 'transparent', border: `1px solid ${on ? '#2DD4BF' : 'rgba(255,255,255,.18)'}` };
    },
    startTimer() {
      if (this.timer) return;
      this.timer = setInterval(this.tick, TICK_MS);
    },
    stopTimer() {
      clearInterval(this.timer);
      this.timer = null;
    },
    tick() {
      if (!this.playing) {
        this.stopTimer();
        this.stopMusic();
        return;
      }
      const before = this.time;
      const after = Math.min(this.total, before + TICK_MS * this.speed);
      if (after >= this.total) {
        this.stopTimer();
        this.stopMusic();
        this.time = this.total;
        this.playing = false;
        return;
      }
      this.time = after;
      // Click sound when the cursor presses this scene's button.
      const index = Math.floor(after / this.sceneMs);
      const sc = this.app.scenes[index];
      const pressAt = this.sceneMs * PRESS_AT;
      const t0 = before - index * this.sceneMs;
      const t1 = after - index * this.sceneMs;
      const hasTarget = sc.view === 'chat' ? sc.msgs.some((m) => m.btns && m.btns.length) : !!(sc.btn || sc.x);
      if (this.clicks && hasTarget && t0 < pressAt && t1 >= pressAt) this.clickSound();
    },
    toggle() {
      if (this.playing) {
        this.playing = false;
        this.stopMusic();
        return;
      }
      if (this.time >= this.total) this.time = 0;
      this.playing = true;
      this.startMusic();
      this.startTimer();
    },
    jump(index) {
      this.time = Math.max(0, Math.min(this.sceneCount - 1, index)) * this.sceneMs + 1;
      this.playing = true;
      this.startMusic();
      this.startTimer();
    },
    seek(e) {
      this.time = Math.max(1, Math.min(this.total, Number(e.target.value)));
    },
    restart() {
      this.time = 0;
      this.playing = true;
      this.startMusic();
      this.startTimer();
    },
    pickApp(id) {
      this.stopMusic();
      this.appId = id;
      this.time = 0;
      this.playing = false;
    },
    cycleSpeed() {
      this.speed = this.speed === 1 ? 1.5 : this.speed === 1.5 ? 2 : 1;
    },
    toggleMusic() {
      this.music = !this.music;
      if (this.music && this.playing) this.startMusic();
      else this.stopMusic();
    },
    context() {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return null;
      if (!this.audio) this.audio = new AC();
      if (this.audio.state === 'suspended') this.audio.resume();
      return this.audio;
    },
    /** A short mouse-click sound made from filtered noise. */
    clickSound() {
      try {
        const c = this.context();
        if (!c) return;
        [0, 0.09].forEach((delay, i) => {
          const n = Math.floor(c.sampleRate * 0.025);
          const buf = c.createBuffer(1, n, c.sampleRate);
          const ch = buf.getChannelData(0);
          for (let j = 0; j < n; j += 1) ch[j] = (Math.random() * 2 - 1) * Math.pow(1 - j / n, 6);
          const src = c.createBufferSource();
          const bp = c.createBiquadFilter();
          const g = c.createGain();
          bp.type = 'bandpass';
          bp.frequency.value = i ? 2600 : 3400;
          bp.Q.value = 1.4;
          g.gain.value = i ? 0.35 : 0.55;
          src.buffer = buf;
          src.connect(bp);
          bp.connect(g);
          g.connect(c.destination);
          src.start(c.currentTime + delay);
        });
      } catch { /* audio is optional */ }
    },
    /** Soft looping chord pad played while the demo runs. */
    startMusic() {
      try {
        if (!this.music || this.musicTimer) return;
        const c = this.context();
        if (!c) return;
        const out = c.createGain();
        out.gain.setValueAtTime(0, c.currentTime);
        out.gain.linearRampToValueAtTime(0.05, c.currentTime + 2);
        const lp = c.createBiquadFilter();
        lp.type = 'lowpass';
        lp.frequency.value = 1400;
        lp.connect(out);
        out.connect(c.destination);
        this.musicOut = out;
        const chords = [[220, 261.63, 329.63, 392], [174.61, 220, 261.63, 329.63], [196, 246.94, 293.66, 392], [164.81, 196, 246.94, 329.63]];
        const bar = 4;
        let k = 0;
        const play = () => {
          const t0 = c.currentTime + 0.05;
          const chord = chords[k % 4];
          k += 1;
          chord.forEach((f, j) => {
            const o = c.createOscillator();
            const g = c.createGain();
            o.type = j ? 'sine' : 'triangle';
            o.frequency.value = j ? f : f / 2;
            g.gain.setValueAtTime(0, t0);
            g.gain.linearRampToValueAtTime(0.22, t0 + 1.2);
            g.gain.linearRampToValueAtTime(0, t0 + bar + 0.6);
            o.connect(g);
            g.connect(lp);
            o.start(t0);
            o.stop(t0 + bar + 0.7);
          });
          [0, 1, 2, 3].forEach((b) => {
            const o = c.createOscillator();
            const g = c.createGain();
            const ts = t0 + b + 0.5;
            o.type = 'sine';
            o.frequency.value = chord[(b + k) % 4] * 2;
            g.gain.setValueAtTime(0, ts);
            g.gain.linearRampToValueAtTime(0.07, ts + 0.03);
            g.gain.exponentialRampToValueAtTime(0.0001, ts + 0.9);
            o.connect(g);
            g.connect(lp);
            o.start(ts);
            o.stop(ts + 1);
          });
        };
        play();
        this.musicTimer = setInterval(play, bar * 1000);
      } catch { /* audio is optional */ }
    },
    stopMusic() {
      clearInterval(this.musicTimer);
      this.musicTimer = null;
      try {
        const g = this.musicOut;
        const c = this.audio;
        if (g && c) {
          g.gain.cancelScheduledValues(c.currentTime);
          g.gain.setValueAtTime(g.gain.value, c.currentTime);
          g.gain.linearRampToValueAtTime(0, c.currentTime + 0.6);
          setTimeout(() => { try { g.disconnect(); } catch { /* ignore */ } }, 800);
        }
      } catch { /* ignore */ }
      this.musicOut = null;
    },
  },
};
</script>

<style scoped>
.dm-ctl {
  cursor: pointer;
  flex: none;
  height: 34px;
  border-radius: 8px;
  border: 1px solid rgba(255, 255, 255, 0.18);
  background: transparent;
  color: #ffffff;
}

/* Invisible range input over the progress bar; the knob shows the position. */
.dm-seek {
  position: absolute;
  left: -9px;
  top: -14px;
  width: calc(100% + 18px);
  height: 36px;
  margin: 0;
  opacity: 0;
  cursor: pointer;
  z-index: 2;
  touch-action: pan-y;
}

.dm-knob {
  position: absolute;
  top: 50%;
  width: 18px;
  height: 18px;
  margin: -9px 0 0 -9px;
  border-radius: 50%;
  background: #ffffff;
  border: 3px solid #2dd4bf;
  box-sizing: border-box;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.45);
  pointer-events: none;
  z-index: 1;
  transition: transform 0.15s;
}

.dm-seek:hover ~ .dm-knob,
.dm-seek:active ~ .dm-knob {
  transform: scale(1.25);
}

.dm-seek:focus-visible ~ .dm-knob {
  outline: 3px solid #ffffff;
  outline-offset: 2px;
}
</style>
