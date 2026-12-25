<template>
  <footer class="site-footer">
    <div class="footer-inner">
      <div>
        <router-link :to="appHomePath" class="footer-logo">
          <img class="logo-dark" src="@/assets/images/vaptfix-ai-logo.svg" alt="VAPTFIX.ai" width="158" height="36">
          <img class="logo-light" src="@/assets/images/vaptfix-ai-logo-black.svg" alt="VAPTFIX.ai" width="158" height="36">
        </router-link>
        <p class="footer-tagline">Eliminate Vulnerabilities Before They Become Threats.</p>
        <p class="footer-copy">VAPTFIX.ai is a product of Secureitabservices Inc, a Delaware corporation. © 2026 VAPTFIX.ai. All rights reserved.</p>
      </div>
      <nav class="footer-links" aria-label="Legal and support">
        <router-link to="/privacy">Privacy</router-link>
        <router-link to="/terms">Terms</router-link>
        <router-link to="/support">Support</router-link>
        <router-link to="/dpa">DPA</router-link>
        <router-link to="/sub-processors">Sub-processors</router-link>
      </nav>
    </div>
  </footer>
</template>

<script>
import { getAuthenticatedAppHome } from "@/utils/authenticatedHome";

export default {
  name: 'Footer',
  computed: {
    appHomePath() {
      return getAuthenticatedAppHome(this.$route?.path || '/home');
    },
  },
};
</script>

<style scoped>
.site-footer {
  border-top: 1px solid rgba(45, 212, 191, 0.12);
  background: #07040f;
  font-family: Inter, system-ui, sans-serif;
  text-align: left;
}

.footer-inner {
  max-width: 1308px;
  margin: 0 auto;
  padding: 44px 24px 124px; /* room for the threat radar pill */
  display: flex;
  flex-wrap: wrap;
  gap: 24px;
  justify-content: space-between;
  align-items: flex-end;
}

.footer-logo {
  display: inline-block;
  margin-bottom: 14px;
}

.footer-logo img {
  display: block;
}

.footer-tagline {
  max-width: 460px;
  margin: 0;
  color: #ffffff;
  font-family: 'Space Grotesk', sans-serif;
  font-size: 22px;
  font-weight: 600;
  line-height: 1.28;
}

.footer-copy {
  margin: 12px 0 0;
  color: #8e88a8;
  font-size: 13px;
  line-height: 1.4;
}

.footer-links {
  display: flex;
  flex-wrap: wrap;
  gap: 20px;
  font-size: 14px;
}

.footer-links a {
  color: #b9b3d1;
  text-decoration: none;
}

.footer-links a:hover {
  color: #5eead4;
}
</style>

<style>
/* Light theme of the marketing pages; not scoped, see Header.vue. */
.site-footer .footer-logo .logo-light,
html.vf-light .site-footer .footer-logo .logo-dark {
  display: none;
}

html.vf-light .site-footer .footer-logo .logo-light {
  display: block;
}

html.vf-light .site-footer {
  background: #f4f6fa;
}

html.vf-light .site-footer .footer-tagline {
  color: #0f172a;
}

html.vf-light .site-footer .footer-copy {
  color: #56637a;
}

html.vf-light .site-footer .footer-links a {
  color: #475569;
}

html.vf-light .site-footer .footer-links a:hover {
  color: #0f766e;
}
</style>
