<template>
  <div :class="['lc2 fx-say', sayClass]" :style="bubbleStyle">
    <span class="lc ar" aria-hidden="true" style="position: absolute; left: -8px; top: 26px; width: 14px; height: 14px; background: #1A1038; border-left: 1px solid rgba(45,212,191,.45); border-bottom: 1px solid rgba(45,212,191,.45); transform: rotate(45deg)"></span>
    <span style="display: block; font-family: 'JetBrains Mono', monospace; font-size: 11px; letter-spacing: .1em; color: #5EEAD4; margin-bottom: 4px">FIXY</span>
    <slot />
  </div>
</template>

<script>
/** Fixy's speech bubble, pointing left at Fixy. */
export default {
  name: 'FixySay',
  props: {
    sayClass: { type: String, default: 'say0' },
    fontSize: { type: Number, default: 15 },
    flex: { type: String, default: '1 1 260px' },
    align: { type: String, default: 'inherit' },
  },
  computed: {
    bubbleStyle() {
      return {
        position: 'relative',
        flex: this.flex,
        minWidth: 0,
        textAlign: this.align,
        padding: '14px 18px',
        borderRadius: '16px',
        border: '1px solid rgba(45,212,191,.45)',
        background: '#1A1038',
        color: '#FFFFFF',
        fontSize: `${this.fontSize}px`,
        lineHeight: 1.55,
        boxShadow: '0 0 24px rgba(45,212,191,.12)',
      };
    },
  },
};
</script>
