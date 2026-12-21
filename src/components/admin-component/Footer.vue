<template>
  <footer class="site-footer">
    <div class="footer-inner">
      <div>
        <router-link :to="appHomePath" class="footer-logo">
          <img src="@/assets/images/vaptfix-ai-logo.svg" alt="VAPTFIX.ai" width="132" height="30">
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
  padding: 44px 24px;
  display: flex;
  flex-wrap: wrap;
  gap: 24px;
  justify-content: space-between;
  align-items: flex-end;
}

.footer-logo {
  display: inline-block;
  margin-bottom: 16px;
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
