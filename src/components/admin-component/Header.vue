<template>
  <main>
    <nav class="navbar navbar-expand-xl fixed-top" :class="{ 'is-solid': !isMarketingPage }">
      <div class="container-fluid nav-inner" :class="{ 'has-live': isHomePage }">
        <router-link :to="appHomePath" class="nav-brand">
          <img v-if="lightTheme && isMarketingPage" src="@/assets/images/vaptfix-ai-logo-black.svg" alt="VAPTFIX home" width="176" height="40">
          <img v-else src="@/assets/images/vaptfix-ai-logo.svg" alt="VAPTFIX home" width="176" height="40">
        </router-link>
        <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav"
          aria-controls="navbarNav" aria-expanded="false" aria-label="Toggle navigation">
          <span class="navbar-toggler-icon"></span>
        </button>

        <div class="collapse navbar-collapse" id="navbarNav">
          <ul class="navbar-nav mx-auto">
            <li v-for="link in navLinks" :key="link.label" class="nav-item">
              <router-link
                :to="link.to"
                class="nav-link"
                :class="{ 'nav-link-current': link.current }"
                :aria-current="link.current ? 'page' : undefined"
              >
                {{ link.label }}
              </router-link>
            </li>
            <li class="nav-item dropdown">
              <a
                class="nav-link dropdown-toggle"
                :class="{ 'nav-link-current': isPartnerPage }"
                href="#"
                role="button"
                data-bs-toggle="dropdown"
                aria-expanded="false"
              >
                Partners
              </a>
              <ul class="dropdown-menu dropdown-menu-dark">
                <li>
                  <router-link class="dropdown-item" to="/partner">
                    Partner Registration
                  </router-link>
                </li>
                <li>
                  <router-link class="dropdown-item" to="/partner-lead-portal">
                    Lead Registration
                  </router-link>
                </li>
              </ul>
            </li>
            <!-- The design shows Live Threats in the header on the home page only. -->
            <li v-if="isHomePage" class="nav-item">
              <router-link to="/live" class="nav-link nav-live">● Live Threats</router-link>
            </li>
          </ul>

          <div class="header-cta d-flex align-items-center gap-3">
            <ExperienceAsMenu v-if="isMarketingPage" />
            <button
              v-if="isMarketingPage"
              type="button"
              class="thbtn nav-theme"
              :aria-label="lightTheme ? 'Switch to dark mode' : 'Switch to light mode'"
              :title="lightTheme ? 'Dark mode' : 'Light mode'"
              @click="toggleTheme"
            >
              <svg class="ic-sun" width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="4.2" /><path d="M12 2.5v2.2M12 19.3v2.2M2.5 12h2.2M19.3 12h2.2M5.3 5.3l1.6 1.6M17.1 17.1l1.6 1.6M5.3 18.7l1.6-1.6M17.1 6.9l1.6-1.6" /></svg>
              <svg class="ic-moon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20.5 14.2A8.5 8.5 0 0 1 9.8 3.5a8.5 8.5 0 1 0 10.7 10.7z" /></svg>
            </button>
            <template v-if="showProfileInHeader">
              <NotificationPanel :recipient-type="isTeamMember ? 'user' : 'admin'" />
              <div class="position-relative d-inline-block">
                <div
                  class="circle-bottom header-profile-circle d-flex align-items-center justify-content-center fw-bold"
                  style="cursor:pointer;"
                  @click="toggleDropdown"
                >
                  {{ userInitial }}
                </div>
                <div
                  v-if="showDropdown"
                  class="dropdown-box shadow-lg p-3 rounded"
                >
                  <div class="mb-2 text-muted text-center header-profile-email">
                    {{ userEmail }}
                  </div>

                  <template v-if="isTeamMember">
                    <router-link
                      :to="{ path: '/manage-account', query: { returnTo: $route.fullPath } }"
                      class="btn btn-sm btn-outline-secondary w-100 mb-2"
                      @click="showDropdown = false"
                    >
                      Manage Account
                    </router-link>
                  </template>
                  <template v-else>
                    <button
                      v-if="uploadScopeLocked"
                      type="button"
                      class="btn btn-sm w-100 mb-2 header-upload-scope--disabled"
                      disabled
                      :title="uploadScopeLockedReason"
                    >
                      Upload Scope
                    </button>
                    <router-link
                      v-else
                      :to="{ path: '/admin-upload-report', query: { returnTo: $route.fullPath } }"
                      class="btn btn-sm btn-outline-primary w-100 mb-2"
                      @click="showDropdown = false"
                    >
                      Upload Scope
                    </router-link>
                    <router-link
                      :to="{ path: '/riskcriteria', query: { returnTo: $route.fullPath } }"
                      class="btn btn-sm btn-outline-primary w-100 mb-2"
                      @click="showDropdown = false"
                    >
                      Update Risk Criteria
                    </router-link>
                  </template>

                  <!-- Upgrade Plan is an admin-only concept: never shown to team members,
                       and magic-link admins already have unlimited access, nothing to upgrade. -->
                  <router-link
                    v-if="!isTeamMember && !isMagicLinkAdmin"
                    :to="{ path: '/pricingplan', query: { returnTo: $route.fullPath } }"
                    class="btn btn-sm btn-outline-dark w-100 mb-2"
                    @click="showDropdown = false"
                  >
                    Upgrade Plan
                  </router-link>
                  <button class="btn btn-sm btn-danger w-100" @click="handleLogout">
                    Logout
                  </button>
                </div>
              </div>
            </template>
            <template v-else>
              <button type="button" class="nav-signin" @click="openSignUpModal">Sign In</button>
              <button type="button" class="nav-start" @click="openAdminSignUpModal">Get Started</button>
            </template>
          </div>
        </div>
      </div>
    </nav>

    <!-- Sign In Modal -->
    <SignUpModal
      v-if="showSignUpModal"
      :show="showSignUpModal"
      :preSelectedType="signUpPreSelectedType"
      :userInitialTab="signUpUserInitialTab"
      :adminInitialTab="signUpAdminInitialTab"
      :setPasswordUidb64="setPasswordUidb64"
      :setPasswordToken="setPasswordToken"
      :setPasswordEmail="setPasswordEmail"
      @close="closeSignUpModal"
      @open-signin="handleOpenSignInFromSignUp"
      @open-admin-signup="handleOpenAdminSignUpFromSignIn"
      @user-password-set="handleUserPasswordSet"
    />

    <!-- Admin Sign Up Modal -->
    <AdminSignUpModal
      v-if="showAdminSignUpModal"
      :show="showAdminSignUpModal"
      @close="closeAdminSignUpModal"
      @open-signin="handleOpenSignInFromAdminSignUp"
    />

  </main>
</template>

<script>
import { defineAsyncComponent } from 'vue';
import NotificationPanel from '@/components/admin-component/NotificationPanel.vue';
import { useAuthStore } from '@/stores/authStore';
import Swal from 'sweetalert2';
import {
  applyAdminSetPasswordModalState,
  applySetPasswordModalState,
  clearStoredAdminSetPasswordDeepLink,
  clearStoredSetPasswordDeepLink,
  extractAdminSetPasswordFromRoute,
  isAdminSetPasswordDeepLink,
  isAdminSetPasswordPath,
  isUserSetPasswordDeepLink,
  readStoredSetPasswordDeepLink,
  storeAdminSetPasswordDeepLink,
} from '@/utils/userSetPasswordDeepLink';
import { getAuthenticatedAppHome } from '@/utils/authenticatedHome';
import { getMySubscription } from '@/services/billingApi';
import { freemiumLocksUploadScope, isMagicLinkUnlimited } from '@/utils/planLimits';
import ExperienceAsMenu from '@/components/marketing/ExperienceAsMenu.vue';
import { MARKETING_PATHS, toggleTheme as flipTheme } from '@/utils/vfTheme';

function readStoredUser() {
  try {
    const raw = sessionStorage.getItem('user') || localStorage.getItem('user');
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

function hasAuthToken() {
  const token = sessionStorage.getItem('authorization') || localStorage.getItem('authorization');
  return !!(token && token !== 'null' && token !== 'undefined');
}

export default {
  name: 'Header',
  components: {
    SignUpModal: defineAsyncComponent(() => import('./SignUpModal.vue')),
    AdminSignUpModal: defineAsyncComponent(() => import('./AdminSignUpModal.vue')),
    NotificationPanel,
    ExperienceAsMenu,
  },
  data() {
    return {
      user: null,
      hasSession: false,
      showDropdown: false,
      userEmail: '',
      userInitial: '',
      showSignUpModal: false,
      signUpPreSelectedType: '',
      signUpUserInitialTab: '',
      signUpAdminInitialTab: '',
      setPasswordUidb64: '',
      setPasswordToken: '',
      setPasswordEmail: '',
      showAdminSignUpModal: false,
      billingSubscription: null,
      lightTheme: false,
    };
  },
  computed: {
    isHomePage() {
      return this.$route.path === '/' || this.$route.path === '/home';
    },
    isMarketingPage() {
      return this.isPublicHomePage || MARKETING_PATHS.includes(this.$route.path);
    },
    isPartnerPage() {
      return ['/partner', '/partner-lead-portal'].includes(this.$route.path);
    },
    navLinks() {
      const page = (label, to) => ({ label, to, current: this.$route.path === to });
      return [
        { label: 'Home', to: this.appHomePath, current: this.isPublicHomePage },
        page('Features', '/features'),
        page('Pricing', '/pricingplan'),
        page('Knowledge Base', '/knowledge-base'),
        page('How VAPTFIX Works', '/how-vaptfix-works'),
        page('Our Team', '/our-team'),
      ];
    },
    isTeamMember() {
      return !!(this.user && (Array.isArray(this.user.Member_role) || Array.isArray(this.user.Member_role)));
    },
    isPublicHomePage() {
      const path = this.$route?.path || '';
      return path === '/' || path === '/home';
    },
    isSetPasswordSurface() {
      const path = this.$route?.path || '';
      if (isAdminSetPasswordPath(path)) return true;
      if (this.showSignUpModal && (this.signUpAdminInitialTab === 'setPassword' || this.signUpUserInitialTab === 'setPassword')) {
        return true;
      }
      try {
        return sessionStorage.getItem('isNewUser') === 'true' || localStorage.getItem('isNewUser') === 'true';
      } catch {
        return false;
      }
    },
    showProfileInHeader() {
      if (!this.hasSession || this.isPublicHomePage || this.isSetPasswordSurface) return false;
      return true;
    },
    appHomePath() {
      if (this.isPublicHomePage) return '/home';
      return getAuthenticatedAppHome(this.$route?.path || '/home');
    },
    isMagicLinkAdmin() {
      return !this.isTeamMember && isMagicLinkUnlimited();
    },
    uploadScopeLocked() {
      if (this.isTeamMember) return false;
      // Magic-link admin: the Super Admin already handled scope/report for
      // them — Upload Scope from here has nothing to do.
      if (isMagicLinkUnlimited()) return true;
      if (freemiumLocksUploadScope(this.billingSubscription)) return true;
      return !!useAuthStore().automationPremiumRequired && !this.billingSubscription;
    },
    uploadScopeLockedReason() {
      if (isMagicLinkUnlimited()) return "Not available for magic-link accounts";
      return "Upgrade to Premium to upload a new scope";
    },
  },
  watch: {
    $route: {
      handler() {
        this.applyUserSetPasswordDeepLink();
      },
      immediate: true
    }
  },
  methods: {
    toggleTheme() {
      flipTheme();
    },
    onThemeChange() {
      this.lightTheme = document.documentElement.classList.contains('vf-light');
    },
    /**
     * Set password deep-link → User Sign In modal → Set Password tab.
     * Canonical: /home?signin=user&tab=setPassword&uidb64=...&token=...
     * Also: email action=set-password, Slack/Teams ?platform=slack|teams, uid+token only.
     */
    applyUserSetPasswordDeepLink() {
      const path = String(this.$route.path || '').replace(/\/+$/, '') || '/';
      const q = this.$route.query || {};
      const pick = (v) => {
        if (v === undefined || v === null) return '';
        return (Array.isArray(v) ? v[0] : v).toString().trim();
      };

      // Magic link (?invite= / ?invite_token=) is HomeView Get Started — do not open User/Admin set-password.
      if (pick(q.invite) || pick(q.invite_token) || pick(q.inviteToken)) return;

      // Admin-only: /set-password/{uid}/{token} or /reset-password/{uid}/{token}
      const fromAdminPath = extractAdminSetPasswordFromRoute(this.$route);
      if (isAdminSetPasswordPath(path) && fromAdminPath?.uidb64 && fromAdminPath?.token) {
        storeAdminSetPasswordDeepLink(fromAdminPath);
        this.signUpPreSelectedType = 'admin';
        this.signUpAdminInitialTab = 'setPassword';
        this.setPasswordUidb64 = fromAdminPath.uidb64;
        this.setPasswordToken = fromAdminPath.token;
        this.setPasswordEmail = fromAdminPath.email || '';
        this.showAdminSignUpModal = false;
        this.showSignUpModal = true;
        return;
      }

      if (path !== '/' && path !== '/home') return;

      const signin = pick(q.signin);
      const tabVal = pick(q.tab);
      const tabRaw = tabVal.toLowerCase();

      if (signin === 'admin' && (tabRaw === 'signin' || tabRaw === 'sign-in' || tabVal === 'signIn')) {
        this.signUpPreSelectedType = 'admin';
        this.signUpAdminInitialTab = 'signIn';
        this.showAdminSignUpModal = false;
        this.showSignUpModal = true;
        return;
      }

      if (isAdminSetPasswordDeepLink(q)) {
        applyAdminSetPasswordModalState(this, q);
        this.showAdminSignUpModal = false;
        return;
      }

      const isSignInTab =
        signin === 'user' && (tabRaw === 'signin' || tabRaw === 'sign-in' || tabVal === 'signIn');
      if (isSignInTab && !pick(q.uidb64) && !pick(q.uid) && !pick(q.token)) {
        this.signUpPreSelectedType = 'user';
        this.signUpUserInitialTab = 'signIn';
        this.showAdminSignUpModal = false;
        this.showSignUpModal = true;
        return;
      }

      if (!isUserSetPasswordDeepLink(q)) {
        if (readStoredSetPasswordDeepLink()) {
          applySetPasswordModalState(this, q);
          this.showAdminSignUpModal = false;
        }
        return;
      }

      applySetPasswordModalState(this, q);
      this.signUpPreSelectedType = 'user';
      this.signUpUserInitialTab = 'setPassword';
      this.showAdminSignUpModal = false;
      this.showSignUpModal = true;
    },
    openSignUpModal() {
      this.signUpPreSelectedType = '';
      this.signUpUserInitialTab = '';
      this.signUpAdminInitialTab = '';
      this.setPasswordUidb64 = '';
      this.setPasswordToken = '';
      this.setPasswordEmail = '';
      this.showSignUpModal = true;
    },
    closeSignUpModal() {
      this.showSignUpModal = false;
      this.signUpPreSelectedType = '';
      this.signUpUserInitialTab = '';
      this.signUpAdminInitialTab = '';
      this.setPasswordUidb64 = '';
      this.setPasswordToken = '';
      this.setPasswordEmail = '';
      clearStoredSetPasswordDeepLink();
      clearStoredAdminSetPasswordDeepLink();
    },
    handleUserPasswordSet() {
      this.signUpUserInitialTab = 'signIn';
      this.setPasswordUidb64 = '';
      this.setPasswordToken = '';
      this.setPasswordEmail = '';
      clearStoredSetPasswordDeepLink();
    },
    openAdminSignUpModal() {
      this.showAdminSignUpModal = true;
    },
    closeAdminSignUpModal() {
      this.showAdminSignUpModal = false;
      if (readStoredSetPasswordDeepLink() || isUserSetPasswordDeepLink(this.$route?.query || {})) {
        this.$nextTick(() => this.applyUserSetPasswordDeepLink());
      }
    },
    handleOpenSignInFromSignUp() {
      this.closeSignUpModal();
      this.signUpPreSelectedType = '';
      this.signUpUserInitialTab = '';
      this.setPasswordUidb64 = '';
      this.setPasswordToken = '';
      this.setPasswordEmail = '';
      this.showSignUpModal = true;
    },
    handleOpenSignInFromAdminSignUp() {
      this.closeAdminSignUpModal();
      this.signUpPreSelectedType = 'admin';
      this.signUpUserInitialTab = '';
      this.signUpAdminInitialTab = 'signIn';
      this.setPasswordUidb64 = '';
      this.setPasswordToken = '';
      this.setPasswordEmail = '';
      this.showSignUpModal = true;
    },
    handleOpenAdminSignUpFromSignIn() {
      this.closeSignUpModal();
      this.showAdminSignUpModal = true;
    },
    toggleDropdown() {
      this.showDropdown = !this.showDropdown;
    },
    setUserData(user) {
      if (!user) return;
      this.user = user;
      this.userEmail = user.email || '';
      const nameSource =
        user.first_name ||
        user.firstname ||
        user.full_name ||
        user.name ||
        user.email ||
        '';
      this.userInitial = nameSource.trim().charAt(0).toUpperCase() || 'U';
    },
    async loadUserData() {
      this.hasSession = hasAuthToken();
      if (!this.hasSession) {
        this.user = null;
        this.userEmail = '';
        this.userInitial = '';
        this.showDropdown = false;
        return;
      }

      const authStore = useAuthStore();
      const storedUser = authStore.user || readStoredUser();
      if (storedUser) this.setUserData(storedUser);

      // Marketing home hides the profile chip — skip profile/billing APIs so a
      // leftover/invalid token does not 401 the public /home Lighthouse run.
      if (this.isPublicHomePage) return;

      const isMember = !!(storedUser && Array.isArray(storedUser.Member_role));
      if (isMember) {
        const response = await authStore.getMemberProfile();
        if (response.status && response.data?.user) {
          this.setUserData(response.data.user);
        }
        return;
      }

      const response = await authStore.getUserProfile();
      if (response.httpStatus === 401 || response.httpStatus === 403) {
        this.hasSession = false;
        return;
      }
      if (response.status && response.data?.user) {
        this.setUserData(response.data.user);
      }
      try {
        const billing = await getMySubscription();
        this.billingSubscription = billing?.subscription || null;
      } catch {
        this.billingSubscription = null;
      }
    },
    async handleLogout() {
      const authStore = useAuthStore();
      const response = await authStore.logout();
      sessionStorage.removeItem('authenticatedTabId');
      this.hasSession = false;
      this.user = null;
      this.userEmail = '';
      this.userInitial = '';
      this.showDropdown = false;

      if (response.status) {
        Swal.fire({
          icon: 'success',
          title: 'Logged out',
          text: 'You have been logged out successfully.',
          timer: 2000,
          showConfirmButton: false,
        });
        this.$router.replace('/home');
      } else {
        Swal.fire({
          icon: 'error',
          title: 'Logout Failed',
          text: response.message || 'Something went wrong!',
          timer: 3000,
          showConfirmButton: false,
        });
      }
    },
    handleClickOutside(e) {
      if (
        !e.target.closest('.header-profile-circle') &&
        !e.target.closest('.dropdown-box')
      ) {
        this.showDropdown = false;
      }
    },
  },
  mounted() {
    document.addEventListener('click', this.handleClickOutside);
    window.addEventListener('vf-theme-change', this.onThemeChange);
    this.onThemeChange();
    this.loadUserData();
    this.applyUserSetPasswordDeepLink();
  },
  beforeUnmount() {
    document.removeEventListener('click', this.handleClickOutside);
    window.removeEventListener('vf-theme-change', this.onThemeChange);
  },
};
</script>

<style scoped>
.navbar {
  min-height: 72px;
  padding: 0 !important;
  background-color: rgba(7, 4, 15, 0.82) !important;
  -webkit-backdrop-filter: blur(14px);
  backdrop-filter: blur(14px);
  border-bottom: 1px solid rgba(45, 212, 191, 0.14);
  font-family: Inter, system-ui, sans-serif;
}

/* Over light pages the see-through bar would turn grey. */
.navbar.is-solid {
  background-color: #07040f !important;
}

.nav-inner {
  max-width: 1308px;
  margin: 0 auto;
  padding: 0 24px !important;
  gap: 22px;
}

.nav-brand img {
  display: block;
  width: 176px;
  height: 40px;
  margin-top: 6px;
}

.navbar-nav {
  gap: 20px;
}

.navbar .navbar-nav .nav-link {
  padding: 4px 0;
  border-bottom: 2px solid transparent;
  color: #b9b3d1;
  font-size: 14px;
  white-space: nowrap;
  transition: color 0.2s;
}

.navbar .navbar-nav .nav-link:hover,
.navbar .navbar-nav .nav-link:focus-visible,
.navbar .navbar-nav .nav-link.show {
  color: #ffffff;
}

.navbar .navbar-nav .nav-link-current {
  color: #ffffff;
  border-bottom-color: #2dd4bf;
}

.navbar .navbar-nav .nav-live {
  color: #fca5a5;
}

/* Room between the last link (Partners) and the Experience As button. */
@media (min-width: 1200px) {
  .header-cta { margin-left: 28px; }
}

/* The home page has one more link (Live Threats), so its header row is wider. */
.nav-inner.has-live { max-width: 1440px; }

@media (min-width: 1200px) and (max-width: 1499.98px) {
  .nav-inner.has-live { gap: 12px; }
  .nav-inner.has-live .nav-brand img { width: 140px; height: 32px; }
  .nav-inner.has-live .navbar-nav { gap: 14px; }
  .nav-inner.has-live .navbar .navbar-nav .nav-link,
  .nav-inner.has-live .navbar-nav .nav-link { font-size: 13px; }
  .nav-inner.has-live .header-cta { margin-left: 14px; gap: 10px !important; }
}

/* ── Partners dropdown to match website theme ── */
.dropdown-menu {
  background: #0e0920;
  border: 1px solid rgba(45, 212, 191, 0.25);
  border-radius: 14px;
  padding: 8px;
  box-shadow: 0 18px 50px rgba(0, 0, 0, 0.35);
}

.dropdown-item {
  color: rgba(255, 255, 255, 0.9);
  border-radius: 10px;
  padding: 10px 12px;
}

.dropdown-item:hover,
.dropdown-item:focus {
  background: rgba(45, 212, 191, 0.12);
  color: #ffffff;
}

.dropdown-item:active {
  background: rgba(45, 212, 191, 0.22);
  color: #ffffff;
}

.nav-signin {
  padding: 12px 6px;
  border: 0;
  background: transparent;
  color: #e9e5f5;
  font-size: 14px;
  white-space: nowrap;
}

.nav-signin:hover {
  color: #5eead4;
}

.nav-start {
  padding: 12px 18px;
  border: 0;
  border-radius: 10px;
  background: #2dd4bf;
  color: #07040f;
  font-size: 14px;
  font-weight: 600;
  white-space: nowrap;
  animation: nav-glow 4s ease-in-out infinite;
}

.nav-start:hover {
  background: #5eead4;
}

@keyframes nav-glow {
  50% { box-shadow: 0 0 40px rgba(45, 212, 191, 0.35); }
}

@media (prefers-reduced-motion: reduce) {
  .nav-start { animation: none; }
}

/* The full link row only just fits here. */
@media (min-width: 1200px) and (max-width: 1299.98px) {
  .nav-inner { gap: 14px; }
  .header-cta { margin-left: 16px; }
  .nav-brand img { width: 154px; height: 35px; }
  .navbar-nav { gap: 16px; }
}

@media (max-width: 1199.98px) {
  .nav-inner { min-height: 72px; }

  .navbar-collapse {
    max-height: calc(100vh - 72px);
    padding: 8px 0 20px;
    overflow-y: auto;
  }

  .navbar-nav {
    gap: 4px;
    margin-bottom: 14px;
  }

  .navbar .navbar-nav .nav-link {
    display: inline-block;
    padding: 9px 0;
  }
}

.header-cta .dropdown-box {
  position: absolute;
  right: 0;
  top: calc(100% + 10px);
  background: #fff;
  min-width: 220px;
  z-index: 1050;
}

.header-profile-email {
  font-size: 0.8rem;
  word-break: break-all;
}

.header-upload-scope--disabled {
  background: #e2e8f0 !important;
  border: 1px solid #cbd5e1 !important;
  color: #94a3b8 !important;
  cursor: not-allowed;
  pointer-events: none;
  box-shadow: none;
}

.header-cta :deep(.nav-menu) {
  color: #ffffff;
}

.nav-theme {
  flex: none;
  width: 40px;
  height: 40px;
  border-radius: 10px;
  border: 1px solid rgba(255, 255, 255, 0.18);
  background: rgba(255, 255, 255, 0.04);
  color: #e9e5f5;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 0;
  cursor: pointer;
}

</style>

<style>
/* Light theme of the marketing pages (src/utils/vfTheme.js). Not scoped: Vue would
   compile ":global(html.vf-light) .x" to just "html.vf-light" and style the whole page. */
html.vf-light .navbar {
  background-color: rgba(255, 255, 255, 0.86) !important;
  border-bottom-color: rgba(15, 23, 42, 0.1);
}

html.vf-light .navbar .navbar-nav .nav-link {
  color: #475569;
}

html.vf-light .navbar .navbar-nav .nav-link:hover,
html.vf-light .navbar .navbar-nav .nav-link:focus-visible,
html.vf-light .navbar .navbar-nav .nav-link.show,
html.vf-light .navbar .navbar-nav .nav-link-current {
  color: #0f172a;
}

html.vf-light .navbar .navbar-nav .nav-link-current {
  border-bottom-color: #0d9488;
}

html.vf-light .nav-signin {
  color: #1e293b;
}

html.vf-light .nav-signin:hover {
  color: #0d9488;
}

html.vf-light .nav-theme {
  color: #0f172a;
  border-color: rgba(15, 23, 42, 0.16);
  background: rgba(15, 23, 42, 0.04);
}

html.vf-light .navbar-toggler {
  filter: invert(1);
}

html.vf-light .navbar .navbar-nav .nav-live {
  color: #dc2626;
}
</style>
