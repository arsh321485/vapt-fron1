<template>
  <svg
    :class="['fx', `fx-${mood}`, sayClass]"
    :width="width"
    :height="Math.round(width * 140 / 120)"
    viewBox="0 0 120 140"
    role="img"
    aria-label="Fixy, the VAPTFIX guide"
    style="flex: none; overflow: visible"
  >
    <ellipse class="fx-shadow" cx="60" cy="134" rx="26" ry="4" fill="rgba(45,212,191,.25)" />
    <g class="fx-body">
      <line x1="60" y1="22" x2="60" y2="9" stroke="#2DD4BF" stroke-width="3" stroke-linecap="round" />
      <circle class="fx-ant" cx="60" cy="7" r="5" fill="#2DD4BF" />
      <g class="fx-arml">
        <rect x="22" y="88" width="12" height="30" rx="6" fill="#2A1A55" stroke="#2DD4BF" stroke-width="1.5" />
        <circle cx="28" cy="120" r="6" fill="#5EEAD4" />
      </g>
      <g class="fx-armr">
        <rect x="86" y="88" width="12" height="30" rx="6" fill="#2A1A55" stroke="#2DD4BF" stroke-width="1.5" />
        <circle cx="92" cy="120" r="6" fill="#5EEAD4" />
      </g>
      <rect x="36" y="84" width="48" height="42" rx="14" fill="#1A1038" stroke="#2DD4BF" stroke-width="2" />
      <svg x="47" y="95" width="26" height="25" viewBox="0 0 579 558" aria-hidden="true">
        <polygon points="208.4,0.0 393.7,279.0 208.4,558.0 0.0,558.0 185.3,279.0 0.0,0.0 208.4,0.0" fill="#45B4A3" />
        <polygon points="370.6,0.0 579.0,0.0 414.1,248.3 309.9,91.3 370.6,0.0" fill="#FBBF24" />
        <polygon points="579.0,558.0 370.6,558.0 309.9,466.7 414.1,309.7 579.0,558.0" fill="#EF4444" />
      </svg>
      <rect x="22" y="22" width="76" height="60" rx="22" fill="#241447" stroke="#2DD4BF" stroke-width="2" />
      <rect x="31" y="34" width="58" height="30" rx="15" fill="#07040F" />
      <ellipse class="fx-eye" cx="48" cy="49" rx="6" ry="7" fill="#5EEAD4" />
      <ellipse class="fx-eye" cx="72" cy="49" rx="6" ry="7" fill="#5EEAD4" />
      <circle cx="50" cy="46" r="2" fill="#FFFFFF" />
      <circle cx="74" cy="46" r="2" fill="#FFFFFF" />
      <circle cx="33" cy="70" r="4" fill="#F472B6" opacity=".45" />
      <circle cx="87" cy="70" r="4" fill="#F472B6" opacity=".45" />
      <path class="fx-mouth" d="M50 70 Q60 78 70 70" fill="none" stroke="#5EEAD4" stroke-width="3" stroke-linecap="round" />
    </g>
  </svg>
</template>

<script>
/** Fixy, the robot guide. Mood: wave, point, cheer or alert. */
export default {
  name: 'FixyBot',
  props: {
    mood: { type: String, default: 'wave' },
    width: { type: Number, default: 120 },
    // 'say0' / 'say1': alternate to replay the talking animation.
    sayClass: { type: String, default: 'say0' },
  },
};
</script>
