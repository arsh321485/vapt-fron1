<template>
  <section class="lgl-body is-cards">
    <aside class="lgl-side">
      <div class="lgl-side-title">{{ heading }}</div>
      <nav class="lgl-links" aria-label="On this page">
        <a v-for="(title, i) in titles" :key="title" :href="`#s${i + 1}`" class="lgl-link" @click.prevent="jump(i)"><span>{{ number(i) }}</span>{{ title }}</a>
      </nav>
    </aside>
    <div class="lgl-cards">
      <section v-for="(title, i) in titles" :id="`s${i + 1}`" :key="title" class="lc lgl-card">
        <div class="lgl-no">{{ number(i) }}</div>
        <h2>{{ title }}</h2>
        <slot :name="`s${i + 1}`" />
      </section>
    </div>
  </section>
</template>

<script>
/** Numbered cards with a list of links beside them. Slot s1 is the text of the first card, and so on. */
export default {
  name: 'LegalCards',
  props: {
    heading: { type: String, required: true },
    titles: { type: Array, required: true },
  },
  methods: {
    number(i) {
      return String(i + 1).padStart(2, '0');
    },
    async jump(i) {
      const id = `s${i + 1}`;
      await this.$router.replace({ hash: `#${id}`, query: this.$route.query });
      document.getElementById(id)?.scrollIntoView({ block: 'start' });
    },
  },
};
</script>
