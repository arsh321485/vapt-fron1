<template>
  <div>
    <Header ref="pageHeader" />

    <main class="vfx" style="position: relative; isolation: isolate">
      <PageRain />
      <section id="top" class="g" style="position: relative; overflow: hidden; border-bottom: 1px solid rgba(45,212,191,.12)">
        <div class="scan">
        </div>
        <div style="position: relative; max-width: 1260px; margin: 0 auto; padding: 84px 24px 80px; display: flex; flex-wrap: wrap; gap: 56px; align-items: center">
          <div class="up" style="flex: 1 1 540px; min-width: 0">
            <router-link to="/" style="display: inline-flex; align-items: center; min-height: 44px; font-size: 15px; font-weight: 600; color: #B9B3D1">← Back to home</router-link>
            <h1 style="margin: 12px 0 0; font-family: 'Space Grotesk', sans-serif; font-size: clamp(42px, 5.4vw, 70px); line-height: 1.05; letter-spacing: -.03em; color: #FFFFFF"><span style="color: #9BD34A">NVIDIA</span> Inception Program Member</h1>
            <p style="margin: 22px 0 0; max-width: 660px; font-size: 18px; line-height: 1.65; color: #B9B3D1">VAPTFIX is a member of the NVIDIA Inception program, which helps startups move faster with technology, expert guidance, and a network around AI. For VAPTFIX, that work is finding vulnerabilities, assigning them to the right team, and getting them fixed.</p>
          </div>
          <div class="dz g" style="position: relative; flex: 1 1 380px; min-width: 0; height: 340px; overflow: hidden; border-radius: 24px; border: 1px solid rgba(118,185,0,.4); background-color: #0A0618; box-shadow: 0 0 60px rgba(118,185,0,.12); display: flex; align-items: center; justify-content: center">
            <svg viewBox="0 0 480 340" preserveAspectRatio="xMidYMid slice" aria-hidden="true" style="position: absolute; inset: 0; width: 100%; height: 100%">
              <g fill="none" stroke="#76B900">
                <circle cx="240" cy="170" r="150" stroke-opacity=".35" />
                <circle cx="240" cy="170" r="205" stroke-opacity=".22" />
                <circle cx="240" cy="170" r="260" stroke-opacity=".12" />
              </g>
              <circle class="pl" cx="134" cy="64" r="5" fill="#76B900" />
              <circle class="pl" cx="385" cy="315" r="5" fill="#2DD4BF" style="animation-delay: .5s" />
              <circle class="pl" cx="390" cy="170" r="4" fill="#9BD34A" style="animation-delay: 1s" /></svg>
            <div style="position: relative; width: min(78%, 320px); box-sizing: border-box; padding: 18px; border-radius: 18px; background: #FFFFFF">
              <img :src="badge" alt="NVIDIA Inception Program badge" style="display: block; width: 100%; height: auto" />
            </div>
          </div>
        </div>
      </section>
      <section style="max-width: 1260px; margin: 0 auto; padding: 96px 24px 0; display: flex; flex-wrap: wrap; gap: 56px; align-items: flex-start">
        <div style="flex: 1 1 480px; min-width: 0">
          <div style="font-family: 'JetBrains Mono', monospace; font-size: 13px; letter-spacing: .14em; color: #2DD4BF">
            // ABOUT THE PROGRAM
          </div>
          <h2 style="margin: 12px 0 0; font-family: 'Space Grotesk', sans-serif; font-size: clamp(32px, 4vw, 50px); line-height: 1.08; letter-spacing: -.02em; color: #FFFFFF">What is NVIDIA Inception?</h2>
          <p style="margin: 18px 0 0; font-size: 17px; line-height: 1.7; color: #B9B3D1">NVIDIA Inception is a program for startups working in AI and data. Members can get access to technology, training, co-marketing, and introductions to investors and industry teams. Preferred pricing on NVIDIA hardware and software, and support taking a product from early build to production, are part of why members join.</p>
        </div>
        <div class="lc" style="flex: 1 1 480px; min-width: 0; box-sizing: border-box; border: 1px solid rgba(45,212,191,.22); background: #0E0920; border-radius: 20px; padding: 28px 30px 14px">
          <h3 style="margin: 0 0 10px; font-family: 'Space Grotesk', sans-serif; font-size: 22px; line-height: 1.3; color: #FFFFFF">Program benefits</h3>
          <ul style="margin: 0; padding: 0; list-style: none">
            <li v-for="(benefit, index) in benefits" :key="benefit" :style="index ? { borderTop: '1px solid rgba(255,255,255,.08)' } : null" style="display: flex; gap: 14px; align-items: flex-start; padding: 14px 0; font-size: 16px; font-weight: 500; line-height: 1.45; color: #E9E5F5">
              <svg class="si" width="18" height="18" viewBox="0 0 16 16" style="flex: none; margin-top: 2px" aria-hidden="true"><path d="M3 8.5l3 3 7-7" fill="none" stroke="#2DD4BF" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" /></svg><span>{{ benefit }}</span>
            </li>
          </ul>
        </div>
      </section>
      <section style="max-width: 1260px; margin: 0 auto; padding: 104px 24px 0">
        <div style="max-width: 760px">
          <div style="font-family: 'JetBrains Mono', monospace; font-size: 13px; letter-spacing: .14em; color: #2DD4BF">
            // AI IN VULNERABILITY OPERATIONS
          </div>
          <h2 style="margin: 12px 0 0; font-family: 'Space Grotesk', sans-serif; font-size: clamp(32px, 4vw, 50px); line-height: 1.08; letter-spacing: -.02em; color: #FFFFFF">How VAPTFIX uses AI</h2>
          <p style="margin: 16px 0 0; font-size: 17px; line-height: 1.65; color: #B9B3D1">A vulnerability program is full of repeated classification, assignment, and follow-up. VAPTFIX uses that work to keep findings moving from the report into a fix.</p>
        </div>
        <div style="margin-top: 40px; display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 340px), 1fr)); gap: 18px">
          <article v-for="card in cards" :key="card.title" class="lc lift" style="border: 1px solid rgba(45,212,191,.2); background: #0E0920; border-radius: 18px; padding: 26px">
            <svg class="si" width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="#2DD4BF" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path :d="card.icon" /></svg>
            <h3 style="margin: 18px 0 8px; font-size: 19px; line-height: 1.3; color: #FFFFFF">{{ card.title }}</h3>
            <p style="margin: 0; font-size: 15px; line-height: 1.65; color: #B9B3D1">{{ card.text }}</p>
          </article>
        </div>
      </section>
      <section style="max-width: 1260px; margin: 0 auto; padding: 96px 24px 0">
        <div class="dz" style="position: relative; overflow: hidden; border-radius: 28px; padding: 68px clamp(24px, 4vw, 48px); background: radial-gradient(ellipse at 50% 0%, #3A2270 0%, #241447 55%, #160C30 100%); border: 1px solid rgba(45,212,191,.45); box-shadow: 0 0 80px rgba(45,212,191,.18); text-align: center">
          <div class="g" style="position: absolute; inset: 0; opacity: .7">
          </div>
          <div style="position: relative">
            <h2 style="margin: 0 auto; max-width: 820px; font-family: 'Space Grotesk', sans-serif; font-size: clamp(34px, 4.4vw, 56px); line-height: 1.08; letter-spacing: -.02em; color: #FFFFFF">Vulnerability remediation, <span style="color: #2DD4BF; text-shadow: 0 0 30px rgba(45,212,191,.5)">in one place.</span></h2>
            <p style="margin: 18px auto 0; max-width: 560px; font-size: 18px; line-height: 1.6; color: #E2DDF2">See how VAPTFIX turns assessment findings into assigned work, deadlines, and fixes.</p>
            <div style="margin-top: 32px; display: flex; flex-wrap: wrap; gap: 14px; justify-content: center">
              <button type="button" class="nb vf-btn" @click="$refs.pageHeader.openAdminSignUpModal()" style="display: inline-block; background: #2DD4BF; color: #07040F; font-weight: 700; font-size: 17px; padding: 17px 30px; border-radius: 12px">Get Started</button>
              <router-link to="/how-vaptfix-works" style="display: inline-block; border: 1px solid rgba(255,255,255,.4); background: rgba(255,255,255,.06); color: #FFFFFF; font-weight: 600; font-size: 17px; padding: 17px 30px; border-radius: 12px">How VAPTFIX Works</router-link>
            </div>
          </div>
        </div>
      </section>
      <section style="max-width: 1260px; margin: 0 auto; padding: 56px 24px 80px">
        <h2 style="margin: 0; font-family: 'Space Grotesk', sans-serif; font-size: 20px; line-height: 1.3; color: #FFFFFF">Trademark and brand usage</h2>
        <div style="max-width: 900px">
          <p style="margin: 12px 0 0; font-size: 14px; line-height: 1.7; color: #B9B3D1">NVIDIA, the NVIDIA logo, and NVIDIA Inception are trademarks and/or registered trademarks of NVIDIA Corporation in the United States and other countries. The NVIDIA Inception program badge is used in line with <a href="https://www.nvidia.com/en-us/startups/" target="_blank" rel="noopener noreferrer" style="color: #5EEAD4; text-decoration: underline; text-underline-offset: 3px">NVIDIA’s brand guidelines</a>.</p>
          <p style="margin: 12px 0 0; font-size: 14px; line-height: 1.7; color: #B9B3D1">VAPTFIX’s membership in NVIDIA Inception does not constitute an endorsement by NVIDIA of any products or services.</p>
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
import PageRain from '@/components/marketing/PageRain.vue';
import ThreatRadar from '@/components/marketing/ThreatRadar.vue';
import badge from '@/assets/images/nvidia-inception-badge.png';
import '@/assets/vfx.css';

export default {
  name: 'NvidiaInceptionView',
  components: { Header, Footer, PageRain, ThreatRadar },
  data() {
    return {
      badge,
      benefits: [
        'Access to NVIDIA DGX Cloud credits',
        'Technical guidance from NVIDIA engineers',
        'Co-marketing and brand exposure',
        'Venture capital introductions',
        'Preferred pricing on GPU hardware',
        'Access to the NVIDIA AI Enterprise suite',
      ],
      cards: [
        {
          title: 'Report intake',
          text: 'Uploaded assessment results become a register of assets, findings, and status, so the team works from one list instead of a static report.',
          icon: 'M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9zM14 3v6h6M12 18v-6M9.500 14.500 12 12l2.500 2.500',
        },
        {
          title: 'Finding classification',
          text: 'Findings are grouped by severity and by the team that should own the fix: Network Security, Patch Management, Configuration Management, or Architectural Flaws.',
          icon: 'M3 5h18l-7 8v6l-4 2v-8z',
        },
        {
          title: 'Shared team ownership',
          text: 'A vulnerability can belong to more than one team. VAPTFIX keeps every owning team on the finding instead of hiding all but the first.',
          icon: 'M5.5 8a3.5 3.5 0 1 0 7 0a3.5 3.5 0 1 0 -7 0M2.500 20a6.500 6.500 0 0 1 13 0M16 4.800a3.500 3.500 0 0 1 0 6.400M18.500 14.200a6.500 6.500 0 0 1 3 5.800',
        },
        {
          title: 'Remediation guidance',
          text: 'Each open item can carry automation-script steps or a manual fix path, so the assigned team knows how to remediate it.',
          icon: 'M14.5 6.5a4.5 4.5 0 0 1 5.6-1.2l-3 3 .8 2.1 2.1.8 1.6-1.6a4.5 4.5 0 0 1-6.200 4.700L8.500 21.200a2.100 2.100 0 0 1-3-3l7-7a4.500 4.500 0 0 1 2-4.700z',
        },
        {
          title: 'Deadline tracking',
          text: 'The calendar shows each finding’s due date, any extension, and the teams that still own the item.',
          icon: 'M5.5 5h13a2.5 2.5 0 0 1 2.5 2.5v11a2.5 2.5 0 0 1-2.5 2.5h-13a2.5 2.5 0 0 1-2.5-2.5v-11a2.5 2.5 0 0 1 2.5-2.5zM3 10h18M8 3v4M16 3v4M9 15l2 2 4-4',
        },
        {
          title: 'Exception review',
          text: 'Support requests and exceptions stay attached to the finding and the teams that own it, so a delay is visible before the deadline passes.',
          icon: 'M5 21V4M5 4h13l-2.500 4.500L18 13H5',
        },
      ],
    };
  },
  mounted() {
    window.scrollTo(0, 0);
  },
};
</script>
