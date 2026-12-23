<template>
  <div>
    <Header ref="pageHeader" />

    <main class="vfx" style="position: relative; isolation: isolate">
      <PageRain />
      <section id="top" class="g" style="position: relative; overflow: hidden; border-bottom: 1px solid rgba(45,212,191,.12)">
        <MatrixRain aria-hidden="true" style="position: absolute; inset: 0; width: 100%; height: 100%; opacity: .45" />
        <div class="scan"></div>
        <div style="position: relative; max-width: 1260px; margin: 0 auto; padding: 88px 24px 70px; text-align: center">
          <h1 class="gl" data-t="Meet the people behind VAPTFIX" style="margin: 24px 0 0; font-family: 'Space Grotesk', sans-serif; font-size: clamp(44px, 5.6vw, 74px); line-height: 1.03; letter-spacing: -.03em; color: #FFFFFF">Meet the people behind <span style="color: #2DD4BF; text-shadow: 0 0 30px rgba(45,212,191,.45)">VAPTFIX</span></h1>
          <p style="margin: 20px auto 0; font-size: 18px; line-height: 1.65; color: #B9B3D1; max-width: 640px">The team turning vulnerabilities into verified remediation.</p>
        </div>
      </section>
      <section style="max-width: 1260px; margin: 0 auto; padding: 80px 24px 100px">
        <div style="display: grid; grid-template-columns: repeat(auto-fill, minmax(min(100%, 220px), 1fr)); gap: 18px">
          <div v-for="(member, index) in members" :key="member.name" class="lift tcard up" style="position: relative; background: #0E0920; border-radius: 18px; padding: 18px; overflow: hidden" :style="{ border: '1px solid rgba(255,255,255,.09)', animationDelay: `${index * 0.04}s` }">
            <div class="shim" style="position: absolute; left: 0; right: 0; top: 0; height: 2px"></div>
            <div style="position: relative; width: 150px; height: 150px; margin: 6px auto 0">
              <span class="spin" style="position: absolute; inset: -8px; border-radius: 50%; opacity: .7" :style="{ border: `1px dashed ${member.color}` }"></span>
              <span class="spinr" style="position: absolute; inset: -2px; border-radius: 50%; border: 2px solid transparent" :style="{ borderTopColor: member.color, borderRightColor: member.color }"></span>
              <img :src="member.photo" :alt="`Portrait of ${member.name}`" style="position: absolute; inset: 6px; width: 138px; height: 138px; border-radius: 50%; object-fit: cover" />
              <span class="tscan" style="position: absolute; inset: 6px; border-radius: 50%; overflow: hidden"></span>
              <span style="position: absolute; right: 2px; bottom: 6px; width: 30px; height: 30px; box-sizing: border-box; border-radius: 50%; background: #241447; border: 2px solid #0E0920; box-shadow: 0 0 12px rgba(45,212,191,.35); display: flex; align-items: center; justify-content: center"><img :src="markIcon" alt="" style="width: 16px; height: 15px" /></span>
            </div>
            <div style="margin-top: 16px; text-align: center">
              <div style="font-family: 'Space Grotesk', sans-serif; font-size: 19px; font-weight: 700; color: #FFFFFF">{{ member.name }}</div>
              <div style="margin-top: 4px; font-size: 14px" :style="{ color: member.color }">{{ member.role }}</div>
            </div>
          </div>
        </div>
      </section>
      <section class="g" style="border-top: 1px solid rgba(45,212,191,.12)">
        <div style="max-width: 900px; margin: 0 auto; padding: 90px 24px; text-align: center">
          <div style="font-family: 'JetBrains Mono', monospace; font-size: 13px; letter-spacing: .14em; color: #2DD4BF">// JOIN THE MISSION</div>
          <h2 style="margin: 12px 0 0; font-family: 'Space Grotesk', sans-serif; font-size: clamp(32px, 4vw, 50px); line-height: 1.08; letter-spacing: -.02em; color: #FFFFFF">Work with the team that closes the loop.</h2>
          <p style="margin: 16px auto 0; max-width: 600px; font-size: 17px; line-height: 1.6; color: #B9B3D1">Talk to us about your remediation program, or become a VAPTFIX partner.</p>
          <div style="margin-top: 28px; display: flex; flex-wrap: wrap; justify-content: center; gap: 12px">
            <a :href="demoUrl" target="_blank" rel="noopener" class="nb" style="background: #2DD4BF; color: #07040F; font-weight: 700; font-size: 16px; padding: 16px 28px; border-radius: 12px">Book a demo</a>
            <router-link to="/partner" style="border: 1px solid rgba(255,255,255,.22); color: #FFFFFF; font-weight: 500; font-size: 16px; padding: 16px 28px; border-radius: 12px">Become a partner →</router-link>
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
import markIcon from '@/assets/images/vaptfix-mark.svg';
import PageRain from '@/components/marketing/PageRain.vue';
import '@/assets/vfx.css';
import ashish from '@/assets/images/team/ashish.jpg';
import subeer from '@/assets/images/team/subeer.jpg';
import abdu from '@/assets/images/team/abdu.jpg';
import rohit from '@/assets/images/team/rohit.jpg';
import arsh from '@/assets/images/team/arsh.jpg';
import yash from '@/assets/images/team/yash.jpg';
import asha from '@/assets/images/team/asha.jpg';
import priyanshi from '@/assets/images/team/priyanshi.jpg';
import khushi from '@/assets/images/team/khushi.jpg';
import anshul from '@/assets/images/team/anshul.jpg';
import shivraj from '@/assets/images/team/shivraj.jpg';
import sakshi from '@/assets/images/team/sakshi.jpg';
import bharti from '@/assets/images/team/bharti.jpg';
import ritika from '@/assets/images/team/ritika.jpg';
import dikshika from '@/assets/images/team/dikshika.jpg';
import neha from '@/assets/images/team/neha.jpg';
import anmol from '@/assets/images/team/anmol.jpg';
import miriam from '@/assets/images/team/miriam.jpg';
import khder from '@/assets/images/team/khder.jpg';

/** Accent colour per department. */
const COLORS = { lead: '#2DD4BF', product: '#FBBF24', eng: '#A5ABF5', sales: '#F472B6' };

export default {
  name: 'OurTeamView',
  components: { PageRain, Header, Footer, MatrixRain },
  data() {
    return {
      markIcon,
      demoUrl: 'https://bookings.cloud.microsoft/book/Bookyourdemo@secureitlabservices.com/?ismsaljsauthenabled=true',
      members: [
        { name: 'Ashish Sharma', role: 'Founder', color: COLORS.lead, photo: ashish },
        { name: 'Subeer Mishra', role: 'Head Compliance', color: COLORS.lead, photo: subeer },
        { name: 'Abdu Nafih', role: 'Consultant', color: COLORS.lead, photo: abdu },
        { name: 'Rohit Sehrawat', role: 'Assurance Service Lead', color: COLORS.lead, photo: rohit },
        { name: 'Arsh Mittal', role: 'AI Engineer Lead', color: COLORS.lead, photo: arsh },
        { name: 'Yash Rohatgi', role: 'CX Products Lead', color: COLORS.lead, photo: yash },
        { name: 'Asha Singh', role: 'GTM Lead', color: COLORS.lead, photo: asha },
        { name: 'Priyanshi Arora', role: 'Product specialist', color: COLORS.product, photo: priyanshi },
        { name: 'Khushi', role: 'Product specialist', color: COLORS.product, photo: khushi },
        { name: 'Anshul Chutani', role: 'AI Engineer', color: COLORS.eng, photo: anshul },
        { name: 'Shivraj Choudhary', role: 'AI Engineer', color: COLORS.eng, photo: shivraj },
        { name: 'Sakshi Vanjare', role: 'System Engineer', color: COLORS.eng, photo: sakshi },
        { name: 'Bharti Mali', role: 'Software Engineer', color: COLORS.eng, photo: bharti },
        { name: 'Ritika Bhikonde', role: 'System Engineer', color: COLORS.eng, photo: ritika },
        { name: 'Dikshika Manker', role: 'System Engineer', color: COLORS.eng, photo: dikshika },
        { name: 'Neha Alapati', role: 'AI Developer', color: COLORS.eng, photo: neha },
        { name: 'Anmol Gupta', role: 'VAPT Engineer', color: COLORS.eng, photo: anmol },
        { name: 'Miriam', role: 'Sales', color: COLORS.sales, photo: miriam },
        { name: 'Khder', role: 'Sales', color: COLORS.sales, photo: khder },
      ],
    };
  },
};
</script>

<style scoped>
/* Scan line that sweeps a portrait on hover. */
.vfx .tscan::after {
  content: '';
  position: absolute;
  left: 0;
  right: 0;
  top: -30%;
  height: 30%;
  background: linear-gradient(180deg, transparent, rgba(45, 212, 191, .35), transparent);
  opacity: 0;
  transition: opacity .3s;
  animation: tscan 3.2s linear infinite;
}

.vfx .tcard:hover .tscan::after { opacity: 1; }

@keyframes tscan { to { top: 100%; } }

@media (prefers-reduced-motion: reduce) {
  .vfx .tscan::after { animation: none; }
}
</style>
