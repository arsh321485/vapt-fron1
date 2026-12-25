<template>
  <LegalPage roomy eyebrow="Legal" title="Sub-processors" :lead="lead" :chips="chips">
    <LegalCards heading="ON THIS PAGE" :titles="titles">
      <template #s1>
        <div class="lgl-table is-sub" tabindex="0" role="region" aria-label="Table">
          <table>
            <thead>
              <tr>
                <th scope="col">SUB-PROCESSOR</th>
                <th scope="col">DATA PROCESSED</th>
                <th scope="col">LOCATION</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Contabo GmbH</td>
                <td>All data stored on the VAPTFIX platform, including account data, assessment data, and logs</td>
                <td>France</td>
              </tr>
              <tr>
                <td>MongoDB Inc. (MongoDB Atlas)</td>
                <td>Account data, operational metadata, and assessment data</td>
                <td>Frankfurt (eu-central-1)</td>
              </tr>
              <tr>
                <td>Twilio Inc. (SendGrid)</td>
                <td>Name, email address, and the content of emails sent by VAPTFIX, such as notifications and password resets</td>
                <td>EU</td>
              </tr>
              <tr>
                <td>Stripe, Inc.</td>
                <td>Billing name, email address, and payment details. VAPTFIX does not store full card numbers.</td>
                <td>Global (including the United States and other applicable jurisdictions)</td>
              </tr>
              <tr>
                <td>OpenAI, L.L.C.</td>
                <td>Vulnerability findings from uploaded assessment reports</td>
                <td>Global</td>
              </tr>
            </tbody>
          </table>
        </div>
      </template>
      <template #s2>
        <p>When VAPTFIX adds or replaces a sub-processor, this page is updated and the date above is changed. Customers receive at least 14 days’ email notice before a new sub-processor is added or an existing one is replaced. The same commitment is in the <router-link to="/dpa">Data Processing Agreement</router-link>.</p>
      </template>
      <template #s3>
        <p>Questions about sub-processors can be sent to <a href="mailto:security@vaptfix.ai">security@vaptfix.ai</a>.</p>
      </template>
    </LegalCards>
  </LegalPage>
</template>

<script>
import LegalPage from '@/components/marketing/LegalPage.vue';
import LegalCards from '@/components/marketing/LegalCards.vue';

export default {
  name: 'SubProcessorsView',
  components: { LegalPage, LegalCards },
  data() {
    return {
      lead: 'VAPTFIX uses the third-party service providers listed below (sub-processors) to deliver its services. Each sub-processor processes customer data only as needed to provide its service to VAPTFIX.',
      chips: ['Last updated: September 30, 2026'],
      titles: [
        'Current sub-processors',
        'Changes to sub-processors',
        'Contact',
      ],
    };
  },
  mounted() {
    document.title = 'Sub-processors | VAPTFIX';
  },
};
</script>
