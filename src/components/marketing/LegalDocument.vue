<template>
  <section id="doc" ref="doc" class="lgl-body">
    <aside class="lgl-side">
      <div class="lgl-side-title">TOPICS</div>
      <nav class="lgl-topics" aria-label="Topics">
        <template v-for="item in topics" :key="item.id || item.group">
          <div v-if="item.group" class="lgl-group">{{ item.group }}</div>
          <button
            v-else
            type="button"
            class="lgl-topic"
            :class="{ 'is-on': item.id === active }"
            :aria-current="item.id === active ? 'true' : null"
            @click="open(item.id)"
          >{{ item.label }}</button>
        </template>
      </nav>
    </aside>
    <article class="lc lgl-doc">
      <slot :active="active" />
      <div class="lgl-pager">
        <button v-if="previous" type="button" @click="open(previous.id)"><span>← PREVIOUS</span>{{ previous.label }}</button>
        <button v-if="next" type="button" class="is-next" @click="open(next.id)"><span>NEXT →</span>{{ next.label }}</button>
      </div>
    </article>
  </section>
</template>

<script>
/**
 * A long document shown one topic at a time. The open topic is kept in the URL hash,
 * so a link such as /privacy#cookies opens that topic.
 */
export default {
  name: 'LegalDocument',
  props: {
    /** [{ id, label }], with { group } entries as headings in the list. */
    topics: { type: Array, required: true },
  },
  computed: {
    sections() {
      return this.topics.filter((item) => item.id);
    },
    index() {
      const id = this.$route.hash.slice(1);
      return Math.max(0, this.sections.findIndex((item) => item.id === id));
    },
    active() {
      return this.sections[this.index].id;
    },
    previous() {
      return this.sections[this.index - 1];
    },
    next() {
      return this.sections[this.index + 1];
    },
  },
  mounted() {
    // A link straight to a topic: start at the document, once the router has done its own scroll.
    if (this.index > 0) requestAnimationFrame(() => this.scrollToDoc());
  },
  methods: {
    scrollToDoc() {
      this.$refs.doc?.scrollIntoView({ block: 'start', behavior: 'instant' });
    },
    async open(id) {
      await this.$router.replace({ hash: `#${id}`, query: this.$route.query });
      await this.$nextTick();
      this.scrollToDoc();
    },
  },
};
</script>
