<template>
  <svg :width="size" :height="size" viewBox="0 0 16 16" class="tick-icon" aria-hidden="true">
    <path v-if="cross" d="M4 4l8 8M12 4l-8 8" stroke="#EF4444" stroke-width="2" stroke-linecap="round" />
    <path v-else d="M3 8.5l3 3 7-7" fill="none" stroke="#2DD4BF" stroke-width="2" stroke-linecap="round" />
  </svg>
</template>

<script>
export default {
  name: 'TickIcon',
  props: {
    size: { type: Number, default: 16 },
    cross: { type: Boolean, default: false },
  },
};
</script>

<style scoped>
.tick-icon {
  flex: none;
  margin-top: 3px;
}
</style>
