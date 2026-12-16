<template>
  <div class="team-root">
    <Header />

    <main class="team-main">
      <section class="team-hero">
        <span class="team-eyebrow">Our team</span>
        <h1>Meet the people behind <span class="team-accent">VAPTFIX.</span></h1>
        <p>The team turning vulnerabilities into verified remediation.</p>
      </section>

      <ul class="team-grid" aria-label="Team members">
        <li v-for="member in members" :key="member.name" class="team-card">
          <img class="team-photo" :src="member.photo" :alt="member.name" width="168" height="168" />
          <div class="team-text">
            <span class="team-name">{{ member.name }}</span>
            <span class="team-role">{{ member.role }}</span>
          </div>
        </li>
      </ul>
    </main>

    <Footer />
  </div>
</template>

<script>
import Header from '@/components/admin-component/Header.vue';
import Footer from '@/components/admin-component/Footer.vue';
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

export default {
  name: 'OurTeamView',
  components: { Header, Footer },
  data() {
    return {
      members: [
        { name: 'Ashish Sharma', role: 'Founder', photo: ashish },
        { name: 'Subeer Mishra', role: 'Head Compliance', photo: subeer },
        { name: 'Abdu Nafih', role: 'Consultant', photo: abdu },
        { name: 'Rohit Sehrawat', role: 'Lead assurance services', photo: rohit },
        { name: 'Arsh Mittal', role: 'AI Engineer Lead', photo: arsh },
        { name: 'Yash Rohatgi', role: 'CX Products Lead', photo: yash },
        { name: 'Asha Singh', role: 'GTM Lead', photo: asha },
        { name: 'Priyanshi Arora', role: 'Product specialist', photo: priyanshi },
        { name: 'Khushi', role: 'Product specialist', photo: khushi },
        { name: 'Anshul Chutani', role: 'AI Engineer', photo: anshul },
        { name: 'Shivraj Choudhary', role: 'AI Engineer', photo: shivraj },
        { name: 'Sakshi Vanjare', role: 'System Engineer', photo: sakshi },
        { name: 'Bharti Mali', role: 'Software Engineer', photo: bharti },
        { name: 'Ritika Bhikonde', role: 'System Engineer', photo: ritika },
        { name: 'Dikshika Manker', role: 'System Engineer', photo: dikshika },
        { name: 'Neha Alapati', role: 'AI Developer', photo: neha },
        { name: 'Anmol Gupta', role: 'VAPT Engineer', photo: anmol },
        { name: 'Miriam', role: 'Sales', photo: miriam },
        { name: 'Khder', role: 'Sales', photo: khder },
      ],
    };
  },
};
</script>

<style scoped>
.team-root {
  font-family: Inter, sans-serif;
  background: #fff;
  color: #241447;
  min-height: 100vh;
}
.team-main {
  /* Clears the fixed navbar. */
  padding: 64px 0 96px;
}
.team-hero {
  max-width: 1200px;
  margin: 0 auto;
  padding: 88px 32px 64px;
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  gap: 20px;
}
.team-eyebrow {
  background: #f5f1fb;
  border: 1px solid #bcaed7;
  color: #241447;
  font-size: 14px;
  font-weight: 500;
  padding: 6px 14px;
  border-radius: 999px;
}
.team-hero h1 {
  margin: 0;
  font-size: clamp(38px, 5vw, 60px);
  font-weight: 800;
  line-height: 1.1;
  letter-spacing: -0.02em;
  color: #241447;
}
.team-accent { color: #0f696e; }
.team-hero p {
  margin: 0;
  max-width: 640px;
  font-size: 18px;
  line-height: 1.55;
  color: #475569;
}
.team-grid {
  list-style: none;
  max-width: 1304px;
  margin: 0 auto;
  padding: 0 32px;
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 48px;
}
.team-card {
  width: 200px;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 16px;
  text-align: center;
}
.team-photo {
  width: 168px;
  height: 168px;
  border-radius: 50%;
  object-fit: cover;
  background: #e8edf3;
  border: 4px solid #fff;
  box-shadow: 0 0 0 3px #0f696e;
}
.team-text {
  display: flex;
  flex-direction: column;
  gap: 4px;
}
.team-name {
  font-size: 18px;
  font-weight: 700;
  line-height: 1.3;
  color: #241447;
}
.team-role {
  font-size: 14px;
  line-height: 1.4;
  color: #64748b;
}
@media (max-width: 640px) {
  .team-hero { padding: 56px 20px 40px; }
  .team-grid { gap: 36px 16px; padding: 0 12px; }
  .team-card { width: 156px; }
  .team-photo { width: 132px; height: 132px; }
}
</style>
