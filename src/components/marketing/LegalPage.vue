<template>
  <div>
    <Header ref="pageHeader" />

    <main class="vfx" style="position: relative; isolation: isolate">
      <PageRain />
      <section id="top" class="g lgl-hero" :class="{ 'is-roomy': roomy }">
        <div class="scan"></div>
        <div class="lgl-hero-inner">
          <div class="lgl-eyebrow">{{ eyebrow }}</div>
          <h1><slot name="title">{{ title }}</slot></h1>
          <p v-if="lead" class="lgl-lead">{{ lead }}</p>
          <div class="lgl-chips"><span v-for="chip in chips" :key="chip">{{ chip }}</span></div>
          <nav class="lgl-pills" aria-label="Legal and support pages">
            <router-link
              v-for="page in pages"
              :key="page.to"
              :to="page.to"
              class="lgl-pill"
              :aria-current="$route.path === page.to ? 'page' : null"
            >{{ page.label }}</router-link>
          </nav>
        </div>
      </section>
      <slot />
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
import '@/assets/vfx.css';
import '@/assets/legal-doc.css';

/** Shell of the five pages linked from the site footer. */
export default {
  name: 'LegalPage',
  components: { Header, Footer, PageRain, ThreatRadar },
  props: {
    eyebrow: { type: String, required: true },
    title: { type: String, default: '' },
    lead: { type: String, default: '' },
    chips: { type: Array, default: () => [] },
    roomy: { type: Boolean, default: false },
  },
  data() {
    return {
      pages: [
        { label: 'Privacy Policy', to: '/privacy' },
        { label: 'Terms & Conditions', to: '/terms' },
        { label: 'Support', to: '/support' },
        { label: 'DPA', to: '/dpa' },
        { label: 'Sub-processors', to: '/sub-processors' },
      ],
    };
  },
};
</script>
