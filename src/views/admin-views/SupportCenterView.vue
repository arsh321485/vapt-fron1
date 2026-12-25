<template>
  <LegalPage roomy eyebrow="HELP CENTER" :lead="lead" :chips="chips">
    <template #title>How can we <span class="lgl-glow">help?</span></template>
    <section class="lgl-channels">
      <div class="lgl-channel-grid">
        <div v-for="item in channels" :key="item.title" class="lc lift lgl-channel">
          <div class="lgl-channel-tag">{{ item.tag }}</div>
          <h2>{{ item.title }}</h2>
          <p>{{ item.text }}</p>
          <router-link v-if="item.to" :to="item.to">{{ item.link }} →</router-link>
          <a v-else :href="`mailto:${item.link}`">{{ item.link }} →</a>
        </div>
      </div>
    </section>
    <LegalCards heading="FREQUENTLY ASKED QUESTIONS" :titles="titles">
      <template #s1>
        <p>We support web application scanning (DAST), network/port scanning, API security testing, SSL/TLS analysis, and OWASP Top 10 assessments. Advanced modules include authenticated scanning and CI/CD pipeline integration.</p>
      </template>
      <template #s2>
        <p>All scan data is encrypted at rest (AES-256) and in transit (TLS 1.3), logically isolated per customer, and hosted on AWS in SOC 2 certified infrastructure.</p>
      </template>
      <template #s3>
        <p>Yes. Our Free plan includes up to 3 scan targets and 5 scans per month with no credit card required. Paid plans offer a 14-day free trial with full feature access.</p>
      </template>
      <template #s4>
        <p>Yes. Our standard <router-link to="/dpa">Data Processing Agreement (DPA)</router-link> is available for all paid plans. Enterprise customers can request a countersigned DPA from <a href="mailto:legal@vaptfix.ai">legal@vaptfix.ai</a>.</p>
      </template>
      <template #s5>
        <p>You can cancel anytime from Account → Subscription → Cancel Plan. Your access continues until the end of the billing period. No cancellation fees apply.</p>
      </template>
      <template #s6>
        <p>Live uptime, incident history, and maintenance windows are published at <a href="https://status.vaptfix.ai">status.vaptfix.ai</a>. Subscribe for email or Slack notifications.</p>
      </template>
    </LegalCards>
  </LegalPage>
</template>

<script>
import LegalPage from '@/components/marketing/LegalPage.vue';
import LegalCards from '@/components/marketing/LegalCards.vue';

export default {
  name: 'SupportCenterView',
  components: { LegalPage, LegalCards },
  data() {
    return {
      lead: 'Find answers, documentation, and connect with our security engineering team.',
      chips: ['5 support channels', '6 FAQs'],
      channels: [
        { tag: 'GENERAL', title: 'Email Support', text: 'General questions, account issues, billing, and non-urgent technical inquiries.', link: 'support@vaptfix.ai' },
        { tag: 'SECURITY', title: 'Security Issues', text: 'Report vulnerabilities, potential breaches, or suspicious activity on the platform.', link: 'security@vaptfix.ai' },
        { tag: 'PRIORITY', title: 'Custom Support', text: 'Priority support, dedicated CSM, SLA-backed response times for Business & Enterprise plans.', link: 'enterprise@vaptfix.ai' },
        { tag: 'BILLING', title: 'Billing & Invoices', text: 'Subscription changes, invoices, refund requests, and payment method updates.', link: 'billing@vaptfix.ai' },
        { tag: 'PARTNERS', title: 'Partnerships', text: 'Reseller and technology partnership inquiries.', link: 'partners@vaptfix.ai' },
        { tag: 'LEARN', title: 'Knowledge Base', text: 'Read how VAPTFIX handles reports, encryption, access control and audit logs.', link: 'Open the Knowledge Base', to: '/knowledge-base' },
      ],
      titles: [
        'What scan types does VAPTFIX.ai support?',
        'How is my scan data stored and protected?',
        'Do you offer a free trial?',
        'Can I get a DPA for GDPR compliance?',
        'How do I cancel my subscription?',
        'Where can I find your uptime and status?',
      ],
    };
  },
};
</script>
