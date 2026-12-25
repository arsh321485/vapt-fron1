<template>
  <div>
    <Header ref="pageHeader" />

    <main class="vfx" style="position: relative; isolation: isolate">
      <PageRain />

      <!-- HERO -->
      <section class="g" style="position: relative; overflow: hidden; border-bottom: 1px solid rgba(45,212,191,.12)">
        <div class="scan"></div>
        <div style="position: relative; max-width: 1260px; margin: 0 auto; padding: 84px 24px 70px; display: flex; flex-wrap: wrap; gap: 40px; align-items: center">
          <div class="up" style="flex: 1 1 560px; min-width: 0">
            <div style="display: inline-flex; align-items: center; gap: 8px; border: 1px solid rgba(45,212,191,.4); background: rgba(45,212,191,.06); color: #5EEAD4; font-size: 13px; padding: 7px 14px; border-radius: 999px; font-family: 'JetBrains Mono', monospace"><span class="pl" style="width: 7px; height: 7px; border-radius: 50%; background: #22C55E"></span>STRATEGIC EXPANSION</div>
            <h1 style="margin: 24px 0 0; font-family: 'Space Grotesk', sans-serif; font-size: clamp(40px, 5vw, 66px); line-height: 1.05; letter-spacing: -.03em; color: #FFFFFF">Lead <span style="color: #2DD4BF; text-shadow: 0 0 30px rgba(45,212,191,.45)">Registration</span></h1>
            <p style="margin: 22px 0 0; font-size: 18px; line-height: 1.65; color: #B9B3D1; max-width: 600px">Submit your high-intent prospects into our Intelligence Framework. Accelerated validation and specialist support await.</p>
            <div style="margin-top: 26px; display: flex; flex-wrap: wrap; gap: 8px; font-family: 'JetBrains Mono', monospace; font-size: 12px">
              <span v-for="s in journey" :key="s.t" style="padding: 7px 11px; border-radius: 8px" :style="{ border: `1px solid ${s.on ? 'rgba(45,212,191,.45)' : 'rgba(255,255,255,.15)'}`, color: s.on ? '#5EEAD4' : '#B9B3D1' }">{{ s.t }}</span>
            </div>
          </div>
          <div class="up" style="flex: 1 1 360px; min-width: 0; display: flex; justify-content: center">
            <div style="position: relative; width: 220px; height: 220px">
              <span class="spin" style="position: absolute; inset: 0; border-radius: 50%; border: 1px dashed rgba(45,212,191,.5)"></span>
              <span class="spinr" style="position: absolute; inset: 18px; border-radius: 50%; border: 2px solid transparent; border-top-color: #2DD4BF; border-right-color: #2DD4BF"></span>
              <div style="position: absolute; inset: 50px; border-radius: 50%; background: #241447; border: 1px solid #2DD4BF; box-shadow: 0 0 50px rgba(45,212,191,.4); display: flex; align-items: center; justify-content: center">
                <img :src="markIcon" alt="" style="width: 54px; height: 52px" />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section style="position: relative; max-width: 980px; margin: 0 auto; padding: 70px 24px 100px; display: flex; flex-direction: column; gap: 24px">
        <!-- PARTNER VERIFICATION -->
        <div class="lc" style="position: relative; border: 1px solid rgba(45,212,191,.3); background: #0E0920; border-radius: 22px; padding: 30px; overflow: hidden">
          <div class="scan"></div>
          <div style="position: relative; display: flex; align-items: center; gap: 14px">
            <div style="position: relative; width: 52px; height: 52px; flex: none">
              <span class="spin" style="position: absolute; inset: 0; border-radius: 14px; border: 1px dashed #2DD4BF"></span>
              <div class="dz" style="position: absolute; inset: 6px; border-radius: 10px; background: #241447; display: flex; align-items: center; justify-content: center">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#5EEAD4" stroke-width="1.8" aria-hidden="true">
                  <rect x="5" y="10" width="14" height="10" rx="2" />
                  <path d="M8 10V7a4 4 0 018 0v3" />
                </svg>
              </div>
            </div>
            <div>
              <h2 style="margin: 0; font-family: 'Space Grotesk', sans-serif; font-size: 20px; font-weight: 700; color: #FFFFFF">Partner Verification</h2>
              <div style="font-size: 14px; color: #8E88A8">Verification required to access lead registration.</div>
            </div>
          </div>

          <template v-if="!isVerified">
            <label style="position: relative; margin-top: 24px; display: flex; flex-direction: column; gap: 8px">
              <span style="font-family: 'JetBrains Mono', monospace; font-size: 12px; letter-spacing: .1em; color: #8E88A8">PARTNER EMAIL</span>
              <span style="display: flex; gap: 10px; flex-wrap: wrap">
                <input
                  v-model="verifyEmailInput"
                  type="email"
                  placeholder="you@partnercompany.com"
                  class="lc2 fi"
                  :aria-invalid="!!verifyError"
                  style="flex: 1 1 220px; min-width: 0; font: 15px Inter, sans-serif; color: #FFFFFF; background: #0B0718; border: 1px solid rgba(255,255,255,.14); border-radius: 10px; padding: 14px"
                  @input="verifyError = ''"
                  @keyup.enter="verifyEmail"
                />
                <button type="button" class="nb" style="cursor: pointer; font: 700 15px Inter, sans-serif; padding: 14px 22px; border-radius: 10px; border: 0; background: #2DD4BF; color: #07040F" @click="verifyEmail">Verify Email</button>
              </span>
            </label>
            <div v-if="verifyError" role="alert" style="position: relative; margin-top: 10px; font-size: 13px; color: #FCA5A5">{{ verifyError }}</div>
            <div style="position: relative; margin-top: 20px; font-size: 14px; color: #B9B3D1">Not a partner yet? <router-link to="/partner" style="color: #5EEAD4; font-weight: 600">Register as a Partner →</router-link></div>
          </template>

          <div v-else role="status" class="tb" style="position: relative; margin-top: 22px; display: flex; align-items: center; gap: 10px; padding: 12px 14px; border-radius: 12px; border: 1px solid rgba(34,197,94,.4); background: rgba(34,197,94,.08); font-size: 14px; color: #E9E5F5">
            <span style="flex: none; width: 24px; height: 24px; border-radius: 50%; background: #22C55E; color: #07040F; display: flex; align-items: center; justify-content: center; font-weight: 700">✓</span>
            <span>Verified as <b style="color: #FFFFFF">{{ verifyEmailInput }}</b></span>
          </div>
        </div>

        <!-- LEAD FORM (after verification) -->
        <div v-if="isVerified" class="lc tb" style="position: relative; border: 1px solid rgba(45,212,191,.3); background: linear-gradient(180deg, #0E0920, #0B0718); border-radius: 22px; padding: 30px; box-shadow: 0 0 60px rgba(45,212,191,.08)">
          <div class="shim" style="position: absolute; left: 0; right: 0; top: 0; height: 2px; border-radius: 22px 22px 0 0"></div>
          <form novalidate @submit.prevent="submitLead">
            <div class="steps-row" style="display: grid; gap: 8px">
              <button v-for="(s, sIndex) in steps" :key="sIndex" type="button" :aria-current="s.cur" style="cursor: pointer; text-align: left; border: 0; background: transparent; padding: 0; font: inherit; color: inherit" @click="activeTab = sIndex">
                <div style="height: 4px; border-radius: 4px" :style="{ background: s.bar, boxShadow: s.glow }"></div>
                <div style="margin-top: 10px; display: flex; align-items: center; gap: 8px">
                  <span style="width: 26px; height: 26px; flex: none; border-radius: 8px; display: flex; align-items: center; justify-content: center; font-family: 'JetBrains Mono', monospace; font-size: 12px; font-weight: 700" :style="{ background: s.dotBg, color: s.dotFg }">{{ s.mark }}</span>
                  <span style="font-size: 13px; font-weight: 600" :style="{ color: s.fg }">{{ s.t }}</span>
                </div>
              </button>
            </div>

            <div style="margin-top: 30px">
              <!-- Step 1: Lead information -->
              <div v-show="activeTab === 0" class="tb">
                <div style="display: flex; align-items: center; gap: 12px">
                  <span style="font-family: 'JetBrains Mono', monospace; font-size: 13px; font-weight: 700; padding: 5px 9px; border-radius: 7px; background: #2DD4BF; color: #07040F">01</span>
                  <h3 style="margin: 0; font-family: 'Space Grotesk', sans-serif; font-size: 24px; color: #FFFFFF">Lead Information</h3>
                </div>
                <div style="margin-top: 22px; display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 240px), 1fr)); gap: 16px">
                  <label class="lf" style="grid-column: 1 / -1">
                    <span class="ll">Lead Company Name</span>
                    <input v-model="lead.companyName" type="text" placeholder="Enterprise Logic Corp" class="lc2 fi" />
                  </label>
                  <label class="lf">
                    <span class="ll">Lead Contact Name</span>
                    <input v-model="lead.contactName" type="text" placeholder="Robert Smith" class="lc2 fi" />
                  </label>
                  <label class="lf">
                    <span class="ll">Lead Job Title</span>
                    <input v-model="lead.jobTitle" type="text" placeholder="Chief Information Security Officer" class="lc2 fi" />
                  </label>
                  <label class="lf">
                    <span class="ll">Lead Email</span>
                    <input v-model="lead.email" type="email" placeholder="r.smith@enterprise.com" class="lc2 fi" />
                  </label>
                  <label class="lf">
                    <span class="ll">Lead Phone</span>
                    <input v-model="lead.phone" type="tel" placeholder="+44 20 7946 0000" class="lc2 fi" />
                  </label>
                  <label class="lf">
                    <span class="ll">Lead Website</span>
                    <input v-model="lead.website" type="url" placeholder="https://www.enterprise-logic.com" class="lc2 fi" />
                  </label>
                  <label class="lf">
                    <span class="ll">Country</span>
                    <select v-model="lead.country" class="lc2 fi">
                      <option v-for="c in countries" :key="c" :value="c" style="background: #0E0920">{{ c }}</option>
                    </select>
                  </label>
                </div>
              </div>

              <!-- Step 2: Opportunity details -->
              <div v-show="activeTab === 1" class="tb">
                <div style="display: flex; align-items: center; gap: 12px">
                  <span style="font-family: 'JetBrains Mono', monospace; font-size: 13px; font-weight: 700; padding: 5px 9px; border-radius: 7px; background: #2DD4BF; color: #07040F">02</span>
                  <h3 style="margin: 0; font-family: 'Space Grotesk', sans-serif; font-size: 24px; color: #FFFFFF">Opportunity Details</h3>
                </div>
                <div style="margin-top: 22px; display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 240px), 1fr)); gap: 16px">
                  <label class="lf">
                    <span class="ll">Product or Service of Interest</span>
                    <select v-model="lead.product" class="lc2 fi">
                      <option v-for="p in products" :key="p" :value="p" style="background: #0E0920">{{ p }}</option>
                    </select>
                  </label>
                  <label class="lf">
                    <span class="ll">Lead Status</span>
                    <select v-model="lead.status" class="lc2 fi">
                      <option v-for="s in statuses" :key="s" :value="s" style="background: #0E0920">{{ s }}</option>
                    </select>
                  </label>
                  <label class="lf" style="grid-column: 1 / -1">
                    <span class="ll">Use Case / Need</span>
                    <textarea v-model="lead.useCase" rows="3" placeholder="Describe the specific problem or regulatory requirement driving this interest..." class="lc2 fi" style="resize: vertical"></textarea>
                  </label>
                  <label class="lf">
                    <span class="ll">Estimated Deal Value ($)</span>
                    <input v-model="lead.dealValue" type="number" min="0" placeholder="50000" class="lc2 fi" />
                  </label>
                  <label class="lf">
                    <span class="ll">Expected Close Date</span>
                    <input v-model="lead.closeDate" type="date" class="lc2 fi"  />
                  </label>
                  <label class="lf" style="grid-column: 1 / -1">
                    <span class="ll">Notes</span>
                    <textarea v-model="lead.notes" rows="2" placeholder="Any additional context for the sales team..." class="lc2 fi" style="resize: vertical"></textarea>
                  </label>
                  <label style="grid-column: 1 / -1; display: flex; gap: 10px; align-items: flex-start; font-size: 14px; line-height: 1.5; color: #C9C3DE; cursor: pointer">
                    <input v-model="consent1" type="checkbox" style="margin-top: 3px; width: 18px; height: 18px; flex: none; accent-color: #2DD4BF" />
                    <span>I confirm this lead information is accurate to the best of my knowledge and represents a genuine interest.</span>
                  </label>
                  <label style="grid-column: 1 / -1; display: flex; gap: 10px; align-items: flex-start; font-size: 14px; line-height: 1.5; color: #C9C3DE; cursor: pointer">
                    <input v-model="consent2" type="checkbox" style="margin-top: 3px; width: 18px; height: 18px; flex: none; accent-color: #2DD4BF" />
                    <span>I agree to the VAPTFIX Pro registration terms, including lead protection periods and revenue sharing agreements.</span>
                  </label>
                </div>
              </div>
            </div>

            <div style="margin-top: 30px; display: flex; justify-content: space-between; gap: 12px; flex-wrap: wrap">
              <button type="button" :disabled="activeTab === 0" style="cursor: pointer; font: 600 15px Inter, sans-serif; padding: 14px 22px; border-radius: 12px; border: 1px solid rgba(255,255,255,.2); background: transparent" :style="{ color: activeTab === 0 ? '#5B5575' : '#FFFFFF' }" @click="activeTab = 0">← Back</button>
              <button v-if="activeTab === 0" type="button" class="nb" style="cursor: pointer; font: 700 15px Inter, sans-serif; padding: 14px 26px; border-radius: 12px; border: 0; background: #2DD4BF; color: #07040F" @click="activeTab = 1">Next: Opportunity Details →</button>
              <button v-else type="submit" :disabled="!consent1 || !consent2" class="nb" style="font: 700 15px Inter, sans-serif; padding: 14px 26px; border-radius: 12px; border: 0; background: #2DD4BF; color: #07040F" :style="{ cursor: consent1 && consent2 ? 'pointer' : 'not-allowed', opacity: consent1 && consent2 ? 1 : 0.5 }">Register Lead</button>
            </div>
          </form>
        </div>
      </section>
    </main>

    <Footer />
    <ThreatRadar @check="$refs.pageHeader.openAdminSignUpModal()" />
  </div>
</template>

<script>
import Header from '@/components/admin-component/Header.vue';
import Footer from '@/components/admin-component/Footer.vue';
import ThreatRadar from '@/components/marketing/ThreatRadar.vue';
import PageRain from '@/components/marketing/PageRain.vue';
import markIcon from '@/assets/images/vaptfix-mark.svg';
import '@/assets/vfx.css';

const STEP_TITLES = ['Lead Information', 'Opportunity Details'];

export default {
  name: 'PartnerLeadPortalView',
  components: { ThreatRadar, Header, Footer, PageRain },
  data() {
    return {
      markIcon,
      isVerified: false,
      verifyEmailInput: '',
      verifyError: '',
      activeTab: 0,
      consent1: false,
      consent2: false,
      countries: ['United States', 'United Kingdom', 'Germany', 'Singapore'],
      products: ['Continuous Pentesting', 'Compliance Automation', 'Vulnerability Intelligence', 'Full Suite Pro'],
      statuses: ['New', 'Contacted', 'Qualified', 'Proposal Sent'],
      lead: {
        companyName: '',
        contactName: '',
        jobTitle: '',
        email: '',
        phone: '',
        website: '',
        country: 'United States',
        product: 'Continuous Pentesting',
        status: 'New',
        useCase: '',
        dealValue: '',
        closeDate: '',
        notes: '',
      },
    };
  },
  computed: {
    journey() {
      return [
        { t: '01 VERIFY PARTNER EMAIL', on: !this.isVerified },
        { t: '02 REGISTER LEAD', on: this.isVerified },
        { t: '03 SPECIALIST FOLLOW-UP', on: false },
      ];
    },
    steps() {
      return STEP_TITLES.map((t, index) => {
        const on = index === this.activeTab;
        const past = index < this.activeTab;
        return {
          t,
          mark: past ? '✓' : String(index + 1),
          cur: on ? 'step' : undefined,
          bar: on || past ? '#2DD4BF' : 'rgba(255,255,255,.12)',
          glow: on ? '0 0 12px rgba(45,212,191,.6)' : 'none',
          dotBg: on ? '#2DD4BF' : past ? 'rgba(45,212,191,.2)' : 'rgba(255,255,255,.08)',
          dotFg: on ? '#07040F' : past ? '#5EEAD4' : '#8E88A8',
          fg: on ? '#FFFFFF' : '#8E88A8',
        };
      });
    },
  },
  mounted() {
    // Verified a moment ago on /partner: no need to type the email again.
    const email = window.history.state && window.history.state.partnerEmail;
    if (email) {
      this.verifyEmailInput = email;
      this.verifyEmail();
    }
  },
  methods: {
    verifyEmail() {
      this.verifyError = '';
      const stored = localStorage.getItem('partnerEmail') || '';
      const email = this.verifyEmailInput.trim();
      if (!email) {
        this.verifyError = 'Please enter your email address.';
        return;
      }
      if (stored && email.toLowerCase() === stored.toLowerCase()) {
        this.isVerified = true;
      } else {
        this.verifyError = 'Email not recognized as a registered partner. Please check your email or register as a partner.';
      }
    },
    submitLead() {
      if (!this.consent1 || !this.consent2) return;
      this.$router.push('/partner-lead-thankyou');
    },
  },
};
</script>

<style scoped>
.vfx .lf { display: flex; flex-direction: column; gap: 7px; }
.vfx .ll { font-size: 13px; font-weight: 600; color: var(--vfe9e5f5, #E9E5F5); }
.vfx .fi {
  box-sizing: border-box;
  width: 100%;
  font: 15px Inter, sans-serif;
  color: var(--vfffffff, #FFFFFF);
  background: #0B0718;
  border: 1px solid rgba(255, 255, 255, .14);
  border-radius: 10px;
  padding: 13px 14px;
}
.vfx .fi:focus { outline: none; border-color: #2DD4BF !important; box-shadow: 0 0 0 3px rgba(45, 212, 191, .2); }
.vfx .fi::placeholder { color: #6B6585; }
.vfx .fi[aria-invalid='true'] { border-color: #EF4444 !important; }
html.vf-light .vfx .fi { border-color: rgba(15, 23, 42, .16); }
.vfx .steps-row { grid-template-columns: repeat(2, minmax(0, 1fr)); }
</style>
