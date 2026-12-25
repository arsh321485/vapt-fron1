<template>
  <main class="vfx" style="position: relative; isolation: isolate">
    <PageRain />
    <section id="top" class="g" style="position: relative; overflow: hidden; border-bottom: 1px solid rgba(45,212,191,.12)">
      <div class="scan"></div>
      <div style="position: relative; max-width: 1260px; margin: 0 auto; padding: 88px 24px 80px; display: flex; flex-wrap: wrap; gap: 48px; align-items: center">
        <div v-if="notice || error || overCeiling" class="notices">
          <p v-if="notice" class="notice">{{ notice }}</p>
          <p v-if="error" class="notice is-error" role="alert">{{ error }}</p>
          <p v-if="overCeiling" class="notice">
            This report has more than 250 assets. Custom checkout is still required for this account.
            <button type="button" class="vf-btn notice-link" @click="$emit('custom')">Continue with Custom</button>
          </p>
        </div>
        <div class="up" style="flex: 1 1 560px; min-width: 0">
          <div style="display: inline-flex; align-items: center; gap: 8px; border: 1px solid rgba(45,212,191,.4); background: rgba(45,212,191,.06); color: #5EEAD4; font-size: 13px; padding: 7px 14px; border-radius: 999px; font-family: 'JetBrains Mono', monospace"><span class="pl" style="width: 7px; height: 7px; border-radius: 50%; background: #22C55E"></span>SIMPLE, TRANSPARENT PRICING</div>
          <h1 style="margin: 26px 0 0; font-family: 'Space Grotesk', sans-serif; font-size: clamp(44px, 5.6vw, 74px); line-height: 1.03; letter-spacing: -.03em; color: #FFFFFF">Every <span class="gl" data-t="vulnerability">vulnerability</span> fixed.<br><span style="color: #2DD4BF; text-shadow: 0 0 30px rgba(45,212,191,.45)">Every risk closed.</span></h1>
          <p style="margin: 24px 0 0; font-size: 18px; line-height: 1.65; color: #B9B3D1; max-width: 620px">Start free for 30 days. Already have reports? Management Only is $300 per block for 3 months. One block covers 100 assets and 1,000 vulnerabilities. Need VAPTFIX to test for you? Choose Management + Testing.</p>
          <div style="display: flex; flex-wrap: wrap; gap: 14px; margin-top: 32px">
            <a href="#calc" style="background: #2DD4BF; color: #07040F; font-weight: 600; font-size: 16px; padding: 16px 26px; border-radius: 12px; box-shadow: 0 0 30px rgba(45,212,191,.35)">Calculate my price →</a>
            <a href="#plans" style="border: 1px solid rgba(255,255,255,.22); background: rgba(255,255,255,.03); color: #FFFFFF; font-weight: 500; font-size: 16px; padding: 16px 26px; border-radius: 12px">See plans</a>
          </div>
          <div style="display: flex; flex-wrap: wrap; gap: 10px; margin-top: 30px; font-family: 'JetBrains Mono', monospace; font-size: 12px; color: #B9B3D1">
            <span style="display: inline-flex; align-items: center; gap: 6px; border: 1px solid rgba(255,255,255,.12); padding: 7px 12px; border-radius: 8px"><img :src="slackIcon" alt="" style="width: 14px; height: 14px; border-radius: 3px" /><img :src="teamsIcon" alt="" style="width: 14px; height: 14px" /><img :src="googleWorkspaceIcon" alt="" style="width: 14px; height: 14px; object-fit: contain; flex: none" />Slack &amp; Teams native · Google Workspace coming soon</span>
            <span style="border: 1px solid rgba(255,255,255,.12); padding: 7px 12px; border-radius: 8px">✓ Multiple report uploads</span>
          </div>
        </div>
        <div class="up" style="flex: 1 1 380px; min-width: 0; position: relative; height: 380px">
          <div class="lc float" style="position: absolute; left: 0; top: 140px; width: 220px; border: 1px solid rgba(255,255,255,.14); background: rgba(14,9,32,.92); border-radius: 16px; padding: 18px">
            <div style="font-family: 'JetBrains Mono', monospace; font-size: 11px; color: #8E88A8">FREEMIUM</div>
            <div style="font-family: 'Space Grotesk', sans-serif; font-size: 40px; font-weight: 700; color: #FFFFFF">$0</div>
            <div style="font-size: 13px; color: #B9B3D1">free for 30 days · 5 IPs</div>
          </div>
          <div class="lc float nb" style="position: absolute; right: 0; top: 0; width: 240px; border: 1px solid #2DD4BF; background: rgba(36,20,71,.95); border-radius: 16px; padding: 18px; animation-delay: 1.2s">
            <div style="font-family: 'JetBrains Mono', monospace; font-size: 11px; color: #5EEAD4">MANAGEMENT ONLY</div>
            <div style="font-family: 'Space Grotesk', sans-serif; font-size: 40px; font-weight: 700; color: #FFFFFF">$300</div>
            <div style="font-size: 13px; color: #D6D1E8">per block · 3 months</div>
            <div style="margin-top: 10px; height: 6px; border-radius: 3px; background: rgba(255,255,255,.1)">
              <div class="grw" style="height: 6px; width: 60%; border-radius: 3px; background: #2DD4BF"></div>
            </div>
            <div style="margin-top: 6px; font-family: 'JetBrains Mono', monospace; font-size: 10px; color: #8E88A8">100 assets · 1,000 vulns</div>
          </div>
          <div class="lc float" style="position: absolute; right: 20px; bottom: 0; width: 260px; border: 1px solid rgba(123,131,235,.5); background: rgba(14,9,32,.92); border-radius: 16px; padding: 18px; animation-delay: 2.4s">
            <div style="font-family: 'JetBrains Mono', monospace; font-size: 11px; color: #C3C7F5">MANAGEMENT + TESTING</div>
            <div style="font-family: 'Space Grotesk', sans-serif; font-size: 30px; font-weight: 700; color: #FFFFFF">$300 <span style="font-size: 15px; color: #B9B3D1">+ per asset</span></div>
            <div style="font-size: 13px; color: #B9B3D1">platform fee · 6 months</div>
            <div style="margin-top: 8px; display: flex; gap: 6px; font-family: 'JetBrains Mono', monospace; font-size: 10px">
              <span style="padding: 3px 6px; border-radius: 4px; background: rgba(45,212,191,.12); color: #5EEAD4">$25/IP</span>
              <span style="padding: 3px 6px; border-radius: 4px; background: rgba(123,131,235,.15); color: #C3C7F5">$1,250/app</span>
            </div>
          </div>
        </div>
      </div>
    </section>
    <section id="plans" style="max-width: 1260px; margin: 0 auto; padding: 96px 24px">
      <div style="text-align: center">
        <div style="font-family: 'JetBrains Mono', monospace; font-size: 13px; letter-spacing: .14em; color: #2DD4BF">// PLANS</div>
        <h2 style="margin: 12px 0 0; font-family: 'Space Grotesk', sans-serif; font-size: clamp(32px, 4vw, 50px); line-height: 1.08; letter-spacing: -.02em; color: #FFFFFF">Start free. Scale when you're ready.</h2>
      </div>
      <div style="margin-top: 44px; display: flex; flex-wrap: wrap; gap: 20px; align-items: flex-start">
        <div class="lc lift" style="position: relative; overflow: hidden; flex: 1 1 340px; min-width: 0; border: 1px solid rgba(255,255,255,.14); background: #0E0920; border-radius: 22px; padding: 30px">
          <div style="font-family: 'JetBrains Mono', monospace; font-size: 12px; color: #8E88A8; letter-spacing: .1em">FREEMIUM</div>
          <div style="margin-top: 6px; font-size: 16px; color: #D6D1E8">Try VAPTFIX with your team</div>
          <div style="margin-top: 18px; display: flex; align-items: baseline; gap: 8px">
            <span style="font-family: 'Space Grotesk', sans-serif; font-size: 64px; font-weight: 700; color: #FFFFFF; line-height: 1">$0</span>
            <span style="font-size: 15px; color: #B9B3D1">free for 30 days</span>
          </div>
          <div style="margin-top: 18px; display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 10px">
            <div style="border: 1px solid rgba(255,255,255,.1); border-radius: 12px; padding: 12px">
              <div style="font-family: 'Space Grotesk', sans-serif; font-size: 22px; font-weight: 700; color: #FFFFFF">5 IPs</div>
              <div style="font-size: 12px; color: #8E88A8">only</div>
            </div>
            <div style="border: 1px solid rgba(255,255,255,.1); border-radius: 12px; padding: 12px">
              <div style="font-family: 'Space Grotesk', sans-serif; font-size: 22px; font-weight: 700; color: #FFFFFF">&lt; 1 MB</div>
              <div style="font-size: 12px; color: #8E88A8">per report upload</div>
            </div>
          </div>
          <button type="button" :disabled="freemiumLocked || checkoutLoading" @click="$emit('freemium')" class="vf-btn vf-block" style="display: block; text-align: center; margin-top: 20px; border: 1px solid rgba(255,255,255,.3); color: #FFFFFF; font-weight: 600; padding: 15px; border-radius: 12px">{{ freemiumLocked ? 'Premium required' : 'Get started free' }} →</button>
          <div style="margin-top: 24px; font-family: 'JetBrains Mono', monospace; font-size: 11px; letter-spacing: .12em; color: #8E88A8">WHAT'S INCLUDED</div>
          <ul style="margin: 16px 0 0; padding: 0; list-style: none; display: flex; flex-direction: column; gap: 9px; font-size: 14px; line-height: 1.45; color: #D6D1E8">
            <li style="display: flex; gap: 10px">
              <TickIcon />
              <span>5 IPs only</span>
            </li>
            <li style="display: flex; gap: 10px">
              <TickIcon />
              <span>Report upload, each file less than 1 MB</span>
            </li>
            <li style="display: flex; gap: 10px">
              <TickIcon />
              <span>Straight to Slack or Teams, no web client needed (Google Workspace coming soon)</span>
            </li>
            <li style="display: flex; gap: 10px">
              <TickIcon />
              <span>Up to 3 team members</span>
            </li>
            <li style="display: flex; gap: 10px">
              <TickIcon />
              <span>All 4 teams enabled</span>
            </li>
            <li style="display: flex; gap: 10px">
              <TickIcon />
              <span>Upgrade any time, no re-upload needed</span>
            </li>
            <li style="display: flex; gap: 10px; color: #8E88A8">
              <TickIcon cross />
              <span>No testing / rescanning</span>
            </li>
            <li style="display: flex; gap: 10px; color: #8E88A8">
              <TickIcon cross />
              <span>No automation scripts</span>
            </li>
          </ul>
        </div>
        <div class="dz lift nb" style="position: relative; overflow: hidden; flex: 1.4 1 480px; min-width: 0; border: 1px solid #2DD4BF; background: linear-gradient(180deg, #241447, #0E0920 70%); border-radius: 22px; padding: 30px">
          <div class="shim" style="position: absolute; left: 0; right: 0; top: 0; height: 3px"></div>
          <div style="display: flex; justify-content: space-between; align-items: center; gap: 12px; flex-wrap: wrap">
            <div style="font-family: 'JetBrains Mono', monospace; font-size: 12px; color: #5EEAD4; letter-spacing: .1em">PREMIUM</div>
            <span style="font-family: 'JetBrains Mono', monospace; font-size: 11px; font-weight: 700; padding: 5px 10px; border-radius: 999px; background: #2DD4BF; color: #07040F">MOST POPULAR</span>
          </div>
          <div style="margin-top: 6px; font-size: 16px; color: #D6D1E8">Choose how you want to use VAPTFIX</div>
          <div role="tablist" aria-label="Premium mode" style="margin-top: 16px; display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 6px; padding: 5px; border-radius: 12px; background: rgba(7,4,15,.6); border: 1px solid rgba(255,255,255,.1)">
            <button type="button" role="tab" :aria-selected="premiumTab === 'mgmt'" :disabled="managementLocked" @click="premiumTab = 'mgmt'" style="cursor: pointer; border: 0; border-radius: 9px; padding: 11px; font: 600 14px Inter, sans-serif" :style="premiumTab === 'mgmt' ? { background: '#2DD4BF', color: '#07040F' } : { background: 'transparent', color: '#D6D1E8' }">Management Only</button>
            <button type="button" role="tab" :aria-selected="premiumTab === 'test'" :disabled="testingLocked" @click="premiumTab = 'test'" style="cursor: pointer; border: 0; border-radius: 9px; padding: 11px; font: 600 14px Inter, sans-serif" :style="premiumTab === 'test' ? { background: '#7B83EB', color: '#07040F' } : { background: 'transparent', color: '#D6D1E8' }">Management + Testing</button>
          </div>
          <div v-if="premiumTab === 'mgmt'" class="tb">
            <div style="margin-top: 20px; font-family: 'JetBrains Mono', monospace; font-size: 11px; color: #5EEAD4">MANAGEMENT ONLY</div>
            <div style="margin-top: 4px; font-size: 20px; font-weight: 700; color: #FFFFFF">I Already Have an Assessment Report</div>
            <p style="margin: 8px 0 0; font-size: 14px; line-height: 1.6; color: #B9B3D1">Upload multiple existing assessment reports. VAPTFIX manages the rest, providing centralized dashboard visibility, vulnerability tracking, remediation management, and reporting.</p>
            <div style="margin-top: 16px; display: flex; align-items: baseline; gap: 8px; flex-wrap: wrap">
              <span style="font-family: 'Space Grotesk', sans-serif; font-size: 64px; font-weight: 700; color: #FFFFFF; line-height: 1; text-shadow: 0 0 30px rgba(45,212,191,.35)">$300</span>
              <span style="font-size: 15px; color: #D6D1E8">per block · for 3 months</span>
            </div>
            <div class="plan-stats" style="margin-top: 16px; display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 10px">
              <div style="border: 1px solid rgba(45,212,191,.25); border-radius: 12px; padding: 12px">
                <div style="font-family: 'Space Grotesk', sans-serif; font-size: 22px; font-weight: 700; color: #FFFFFF">3 months</div>
                <div style="font-size: 12px; color: #8E88A8">one billing period</div>
              </div>
              <div style="border: 1px solid rgba(45,212,191,.25); border-radius: 12px; padding: 12px">
                <div style="font-family: 'Space Grotesk', sans-serif; font-size: 22px; font-weight: 700; color: #FFFFFF">100</div>
                <div style="font-size: 12px; color: #8E88A8">assets per block</div>
              </div>
              <div style="border: 1px solid rgba(45,212,191,.25); border-radius: 12px; padding: 12px">
                <div style="font-family: 'Space Grotesk', sans-serif; font-size: 22px; font-weight: 700; color: #FFFFFF">1,000</div>
                <div style="font-size: 12px; color: #8E88A8">vulnerabilities per block</div>
              </div>
            </div>
            <div style="margin-top: 14px; display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 10px; font-size: 13px; line-height: 1.5; color: #C9C3DE">
              <div style="border-left: 2px solid #2DD4BF; padding-left: 10px"><b style="color: #FFFFFF">Within one block?</b> Keep uploading reports until you reach 100 assets or 1,000 vulnerabilities.</div>
              <div style="border-left: 2px solid #FBBF24; padding-left: 10px"><b style="color: #FFFFFF">Need more than one block?</b> Every extra block is another $300, charged in the same 3-month period. 101 assets is 2 blocks: $600 for 3 months.</div>
            </div>
            <p v-if="managementLocked" style="margin: 14px 0 0; font-size: 13px; color: #FDE68A">Not available — you uploaded a scope file for testing.</p>
            <button type="button" class="vf-btn vf-block" :disabled="managementLocked" @click="choosePlan('mgmt')" style="display: block; text-align: center; margin-top: 18px; background: #2DD4BF; color: #07040F; font-weight: 700; padding: 15px; border-radius: 12px">Choose Management Only →</button>
            <div style="margin-top: 20px; font-family: 'JetBrains Mono', monospace; font-size: 11px; letter-spacing: .12em; color: #8E88A8">WHAT'S INCLUDED</div>
            <div style="display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); column-gap: 16px">
              <ul style="margin: 16px 0 0; padding: 0; list-style: none; display: flex; flex-direction: column; gap: 9px; font-size: 14px; line-height: 1.45; color: #D6D1E8">
                <li style="display: flex; gap: 10px">
                  <TickIcon />
                  <span>Multiple report uploads within limits</span>
                </li>
                <li style="display: flex; gap: 10px">
                  <TickIcon />
                  <span>Centralized dashboard visibility</span>
                </li>
                <li style="display: flex; gap: 10px">
                  <TickIcon />
                  <span>Vulnerability tracking</span>
                </li>
                <li style="display: flex; gap: 10px">
                  <TickIcon />
                  <span>Remediation management</span>
                </li>
                <li style="display: flex; gap: 10px">
                  <TickIcon />
                  <span>Severity &amp; risk prioritization</span>
                </li>
              </ul>
              <ul style="margin: 16px 0 0; padding: 0; list-style: none; display: flex; flex-direction: column; gap: 9px; font-size: 14px; line-height: 1.45; color: #D6D1E8">
                <li style="display: flex; gap: 10px">
                  <TickIcon />
                  <span>Team / user assignment</span>
                </li>
                <li style="display: flex; gap: 10px">
                  <TickIcon />
                  <span>Timeline extensions &amp; support requests</span>
                </li>
                <li style="display: flex; gap: 10px">
                  <TickIcon />
                  <span>Reporting &amp; admin visibility</span>
                </li>
                <li style="display: flex; gap: 10px; color: #8E88A8">
                  <TickIcon cross />
                  <span>No testing by VAPTFIX</span>
                </li>
              </ul>
            </div>
          </div>
          <div v-else class="tb">
            <div style="margin-top: 20px; font-family: 'JetBrains Mono', monospace; font-size: 11px; color: #C3C7F5">MANAGEMENT + TESTING</div>
            <div style="margin-top: 4px; font-size: 20px; font-weight: 700; color: #FFFFFF">VAPTFIX Testing &amp; Retesting</div>
            <p style="margin: 8px 0 0; font-size: 14px; line-height: 1.6; color: #B9B3D1">Provide the required scope for VAPTFIX to conduct the security assessment. The plan includes two testing cycles per year, with each cycle consisting of a test and one rescan of the mitigated vulnerabilities.</p>
            <div style="margin-top: 16px; display: flex; align-items: baseline; gap: 8px; flex-wrap: wrap">
              <span style="font-family: 'Space Grotesk', sans-serif; font-size: 64px; font-weight: 700; color: #FFFFFF; line-height: 1; text-shadow: 0 0 30px rgba(123,131,235,.45)">$300</span>
              <span style="font-size: 15px; color: #D6D1E8">platform fee / 6 months + per-asset pricing</span>
            </div>
            <div class="plan-stats" style="margin-top: 16px; display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 10px">
              <div style="border: 1px solid rgba(123,131,235,.35); border-radius: 12px; padding: 12px">
                <div style="font-size: 12px; color: #8E88A8">IP</div>
                <div style="font-family: 'Space Grotesk', sans-serif; font-size: 22px; font-weight: 700; color: #FFFFFF">$25 <span style="font-size: 13px; color: #8E88A8">/IP</span></div>
              </div>
              <div style="border: 1px solid rgba(123,131,235,.35); border-radius: 12px; padding: 12px">
                <div style="font-size: 12px; color: #8E88A8">Web app</div>
                <div style="font-family: 'Space Grotesk', sans-serif; font-size: 22px; font-weight: 700; color: #FFFFFF">$1,250 <span style="font-size: 13px; color: #8E88A8">/app</span></div>
              </div>
              <div style="border: 1px solid rgba(123,131,235,.35); border-radius: 12px; padding: 12px">
                <div style="font-size: 12px; color: #8E88A8">Mobile app</div>
                <div style="font-family: 'Space Grotesk', sans-serif; font-size: 22px; font-weight: 700; color: #FFFFFF">$1,250 <span style="font-size: 13px; color: #8E88A8">/app</span></div>
              </div>
            </div>
            <div style="margin-top: 14px; font-size: 13px; color: #C3C7F5; border-left: 2px solid #7B83EB; padding-left: 10px">Each cycle = 1 test + 1 rescan of the mitigated vulnerabilities. 2 cycles per year.</div>
            <p v-if="testingLocked" style="margin: 14px 0 0; font-size: 13px; color: #FDE68A">Not available — you already uploaded a report.</p>
            <button type="button" class="vf-btn vf-block" :disabled="testingLocked" @click="choosePlan('test')" style="display: block; text-align: center; margin-top: 18px; background: #7B83EB; color: #07040F; font-weight: 700; padding: 15px; border-radius: 12px">Choose Management + Testing →</button>
            <div style="margin-top: 20px; font-family: 'JetBrains Mono', monospace; font-size: 11px; letter-spacing: .12em; color: #8E88A8">WHAT'S INCLUDED</div>
            <div style="display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); column-gap: 16px">
              <ul style="margin: 16px 0 0; padding: 0; list-style: none; display: flex; flex-direction: column; gap: 9px; font-size: 14px; line-height: 1.45; color: #D6D1E8">
                <li style="display: flex; gap: 10px">
                  <TickIcon />
                  <span>Everything in Management Only</span>
                </li>
                <li style="display: flex; gap: 10px">
                  <TickIcon />
                  <span>VAPTFIX conducts the assessment</span>
                </li>
                <li style="display: flex; gap: 10px">
                  <TickIcon />
                  <span>You just provide the scope</span>
                </li>
              </ul>
              <ul style="margin: 16px 0 0; padding: 0; list-style: none; display: flex; flex-direction: column; gap: 9px; font-size: 14px; line-height: 1.45; color: #D6D1E8">
                <li style="display: flex; gap: 10px">
                  <TickIcon />
                  <span>2 testing cycles per year</span>
                </li>
                <li style="display: flex; gap: 10px">
                  <TickIcon />
                  <span>Test + 1 rescan in each cycle</span>
                </li>
                <li style="display: flex; gap: 10px">
                  <TickIcon />
                  <span>Findings flow straight into the dashboard</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
    <section class="g" style="border-top: 1px solid rgba(45,212,191,.12); border-bottom: 1px solid rgba(45,212,191,.12)">
      <div style="max-width: 1260px; margin: 0 auto; padding: 96px 24px">
        <div style="font-family: 'JetBrains Mono', monospace; font-size: 13px; letter-spacing: .14em; color: #2DD4BF">// COMPARE PLANS</div>
        <h2 style="margin: 12px 0 0; font-family: 'Space Grotesk', sans-serif; font-size: clamp(32px, 4vw, 50px); line-height: 1.08; letter-spacing: -.02em; color: #FFFFFF">Everything side by side</h2>
        <p style="margin: 10px 0 0; font-size: 15px; color: #8E88A8">All prices in USD.</p>
        <div style="margin-top: 32px; overflow-x: auto">
          <table class="t" style="min-width: 760px">
            <thead>
              <tr>
                <th scope="col" style="width: 22%">
                  <br>
                </th>
                <th scope="col" style="width: 22%; color: #FFFFFF"><div style="font-family: 'JetBrains Mono', monospace; font-size: 12px; color: #8E88A8">FREE</div>Freemium</th>
                <th scope="col" style="width: 28%; background: rgba(45,212,191,.1); color: #FFFFFF; border-top: 3px solid #2DD4BF"><div style="font-family: 'JetBrains Mono', monospace; font-size: 12px; color: #5EEAD4">FLAT FEE</div>Management Only</th>
                <th scope="col" style="width: 28%; color: #FFFFFF"><div style="font-family: 'JetBrains Mono', monospace; font-size: 12px; color: #C3C7F5">PER ASSET</div>Management + Testing</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <th scope="row" style="color: #B9B3D1; font-weight: 600">Price</th>
                <td style="color: #E9E5F5">$0</td>
                <td style="background: rgba(45,212,191,.05); color: #FFFFFF">$300 per block</td>
                <td style="color: #FFFFFF">$300 platform fee + per asset</td>
              </tr>
              <tr>
                <th scope="row" style="color: #B9B3D1; font-weight: 600">Period</th>
                <td style="color: #E9E5F5">30 days</td>
                <td style="background: rgba(45,212,191,.05); color: #FFFFFF">3 months</td>
                <td style="color: #FFFFFF">6 months</td>
              </tr>
              <tr>
                <th scope="row" style="color: #B9B3D1; font-weight: 600">IP</th>
                <td style="color: #E9E5F5">5 IPs only</td>
                <td style="background: rgba(45,212,191,.05); color: #FFFFFF">Included</td>
                <td style="color: #FFFFFF">$25 per IP</td>
              </tr>
              <tr>
                <th scope="row" style="color: #B9B3D1; font-weight: 600">Web application</th>
                <td style="color: #8E88A8">Not included</td>
                <td style="background: rgba(45,212,191,.05); color: #FFFFFF">Included</td>
                <td style="color: #FFFFFF">$1,250 per app</td>
              </tr>
              <tr>
                <th scope="row" style="color: #B9B3D1; font-weight: 600">Mobile application</th>
                <td style="color: #8E88A8">Not included</td>
                <td style="background: rgba(45,212,191,.05); color: #FFFFFF">Included</td>
                <td style="color: #FFFFFF">$1,250 per app</td>
              </tr>
              <tr>
                <th scope="row" style="color: #B9B3D1; font-weight: 600">Limits</th>
                <td style="color: #E9E5F5">5 IPs</td>
                <td style="background: rgba(45,212,191,.05); color: #FFFFFF">100 assets and 1,000 vulnerabilities per block</td>
                <td style="color: #FFFFFF">Based on the scope you buy</td>
              </tr>
              <tr>
                <th scope="row" style="color: #B9B3D1; font-weight: 600">Report uploads</th>
                <td style="color: #E9E5F5">Less than 1 MB</td>
                <td style="background: rgba(45,212,191,.05); color: #FFFFFF">Multiple, until a limit is reached</td>
                <td style="color: #FFFFFF">VAPTFIX produces the findings</td>
              </tr>
              <tr>
                <th scope="row" style="color: #B9B3D1; font-weight: 600">Over the limit</th>
                <td style="color: #E9E5F5">Upgrade to Premium</td>
                <td style="background: rgba(45,212,191,.05); color: #FFFFFF">More blocks in the same 3-month bill</td>
                <td style="color: #FFFFFF">Add more assets</td>
              </tr>
              <tr>
                <th scope="row" style="color: #B9B3D1; font-weight: 600">Testing</th>
                <td style="color: #8E88A8">No</td>
                <td style="background: rgba(45,212,191,.05); color: #8E88A8">No</td>
                <td style="color: #FFFFFF">Test + 1 rescan of mitigated vulnerabilities, 2 cycles per year</td>
              </tr>
              <tr>
                <th scope="row" style="color: #B9B3D1; font-weight: 600">Access</th>
                <td style="color: #E9E5F5">Slack / Teams only (Google Workspace coming soon)</td>
                <td style="background: rgba(45,212,191,.05); color: #FFFFFF">Web dashboard + Slack / Teams (Google Workspace coming soon)</td>
                <td style="color: #FFFFFF">Web dashboard + Slack / Teams (Google Workspace coming soon)</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </section>
    <section id="calc" style="max-width: 1260px; margin: 0 auto; padding: 96px 24px">
      <div style="text-align: center; max-width: 720px; margin: 0 auto">
        <div style="font-family: 'JetBrains Mono', monospace; font-size: 13px; letter-spacing: .14em; color: #2DD4BF">// PRICING CALCULATOR</div>
        <h2 style="margin: 12px 0 0; font-family: 'Space Grotesk', sans-serif; font-size: clamp(32px, 4vw, 50px); line-height: 1.08; letter-spacing: -.02em; color: #FFFFFF">Know your price. Instantly.</h2>
        <p style="margin: 14px 0 0; font-size: 17px; line-height: 1.6; color: #B9B3D1">Choose a plan, add your assets and see exactly what you'll pay. No hidden fees, no surprises.</p>
      </div>
      <div style="margin-top: 40px; display: flex; flex-wrap: wrap; gap: 22px; align-items: flex-start">
        <div class="lc" style="flex: 1.3 1 520px; min-width: 0; border: 1px solid rgba(45,212,191,.22); background: #0E0920; border-radius: 22px; padding: 28px">
          <div style="display: flex; align-items: center; gap: 10px; font-size: 16px; font-weight: 700; color: #FFFFFF"><span style="width: 28px; height: 28px; border-radius: 8px; background: #2DD4BF; color: #07040F; display: flex; align-items: center; justify-content: center; font-family: 'JetBrains Mono', monospace; font-size: 13px">1</span>Choose your plan</div>
          <div role="radiogroup" aria-label="Plan" class="plan-options" style="margin-top: 14px; display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 10px">
            <button v-for="(p, pIndex) in plansList" :key="pIndex" type="button" role="radio" :aria-checked="p.on" :disabled="p.locked" @click="p.pick" class="plan-option" style="text-align: left; border-radius: 14px; padding: 14px" :style="{ border: `1px solid ${p.border}`, background: p.bg, boxShadow: p.glow }">
              <div style="font: 700 15px Inter, sans-serif; color: #FFFFFF">{{ p.name }}</div>
              <div style="margin-top: 3px; font: 12px Inter, sans-serif; color: #B9B3D1">{{ p.sub }}</div>
            </button>
          </div>
          <div style="margin-top: 14px; display: flex; flex-wrap: wrap; gap: 8px; align-items: center">
            <span style="font-size: 12px; color: #8E88A8">Try an example:</span>
            <button v-for="(e, eIndex) in examples" :key="eIndex" type="button" class="chip" @click="e.pick">{{ e.label }}</button>
          </div>
          <div style="margin-top: 26px; display: flex; align-items: center; gap: 10px; font-size: 16px; font-weight: 700; color: #FFFFFF"><span style="width: 28px; height: 28px; border-radius: 8px; background: #2DD4BF; color: #07040F; display: flex; align-items: center; justify-content: center; font-family: 'JetBrains Mono', monospace; font-size: 13px">2</span>Tick your assets and set quantities</div>
          <div class="qty-row" style="display: flex; align-items: center; gap: 14px; padding: 14px 0; border-bottom: 1px solid rgba(255,255,255,.07)">
            <span style="flex: none; width: 42px; height: 42px; border-radius: 11px; background: rgba(45,212,191,.1); display: flex; align-items: center; justify-content: center">
              <svg class="si" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#2DD4BF" stroke-width="1.8" aria-hidden="true">
                <rect x="3" y="4" width="18" height="6" rx="1.5" />
                <rect x="3" y="14" width="18" height="6" rx="1.5" />
                <circle cx="7" cy="7" r=".8" fill="#2DD4BF" />
                <circle cx="7" cy="17" r=".8" fill="#2DD4BF" />
              </svg>
            </span>
            <div class="qty-label" style="flex: 1; min-width: 0">
              <div style="font-size: 15px; font-weight: 600; color: #FFFFFF">IP addresses</div>
              <div style="font-size: 12px; color: #8E88A8">Internal &amp; external IPs · <span style="color: #5EEAD4">{{ ipPrice }}</span></div>
            </div>
            <button type="button" class="qbtn" @click="step('ips', -1)" aria-label="Fewer IP addresses">−</button>
            <input class="qty" type="text" inputmode="numeric" aria-label="IP addresses" :value="formatNumber(qty.ips)" @change="setQty('ips', $event)" style="width: 56px; text-align: center; font-family: 'JetBrains Mono', monospace; font-size: 18px; font-weight: 700; color: #FFFFFF" />
            <button type="button" class="qbtn" @click="step('ips', 1)" aria-label="More IP addresses">+</button>
          </div>
          <div class="qty-row" style="display: flex; align-items: center; gap: 14px; padding: 14px 0; border-bottom: 1px solid rgba(255,255,255,.07)">
            <span style="flex: none; width: 42px; height: 42px; border-radius: 11px; background: rgba(45,212,191,.1); display: flex; align-items: center; justify-content: center">
              <svg class="si" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#2DD4BF" stroke-width="1.8" aria-hidden="true">
                <circle cx="12" cy="12" r="9" />
                <path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18" />
              </svg>
            </span>
            <div class="qty-label" style="flex: 1; min-width: 0">
              <div style="font-size: 15px; font-weight: 600; color: #FFFFFF">Web applications</div>
              <div style="font-size: 12px; color: #8E88A8">Sites, portals &amp; APIs · <span style="color: #5EEAD4">{{ appPrice }}</span></div>
            </div>
            <button type="button" class="qbtn" @click="step('web', -1)" aria-label="Fewer Web applications">−</button>
            <input class="qty" type="text" inputmode="numeric" aria-label="Web applications" :value="formatNumber(qty.web)" @change="setQty('web', $event)" style="width: 56px; text-align: center; font-family: 'JetBrains Mono', monospace; font-size: 18px; font-weight: 700; color: #FFFFFF" />
            <button type="button" class="qbtn" @click="step('web', 1)" aria-label="More Web applications">+</button>
          </div>
          <div class="qty-row" style="display: flex; align-items: center; gap: 14px; padding: 14px 0; border-bottom: 1px solid rgba(255,255,255,.07)">
            <span style="flex: none; width: 42px; height: 42px; border-radius: 11px; background: rgba(45,212,191,.1); display: flex; align-items: center; justify-content: center">
              <svg class="si" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#2DD4BF" stroke-width="1.8" aria-hidden="true">
                <rect x="7" y="2" width="10" height="20" rx="2" />
                <path d="M11 18h2" />
              </svg>
            </span>
            <div class="qty-label" style="flex: 1; min-width: 0">
              <div style="font-size: 15px; font-weight: 600; color: #FFFFFF">Mobile apps</div>
              <div style="font-size: 12px; color: #8E88A8">iOS &amp; Android apps · <span style="color: #5EEAD4">{{ appPrice }}</span></div>
            </div>
            <button type="button" class="qbtn" @click="step('mob', -1)" aria-label="Fewer Mobile apps">−</button>
            <input class="qty" type="text" inputmode="numeric" aria-label="Mobile apps" :value="formatNumber(qty.mob)" @change="setQty('mob', $event)" style="width: 56px; text-align: center; font-family: 'JetBrains Mono', monospace; font-size: 18px; font-weight: 700; color: #FFFFFF" />
            <button type="button" class="qbtn" @click="step('mob', 1)" aria-label="More Mobile apps">+</button>
          </div>
          <template v-if="plan !== 'test'">
            <div style="margin-top: 26px; display: flex; align-items: center; gap: 10px; font-size: 16px; font-weight: 700; color: #FFFFFF"><span style="width: 28px; height: 28px; border-radius: 8px; background: #2DD4BF; color: #07040F; display: flex; align-items: center; justify-content: center; font-family: 'JetBrains Mono', monospace; font-size: 13px">3</span>How many vulnerabilities are in your reports?</div>
            <div class="qty-row" style="display: flex; align-items: center; gap: 14px; padding: 14px 0; border-bottom: 1px solid rgba(255,255,255,.07)">
              <span style="flex: none; width: 42px; height: 42px; border-radius: 11px; background: rgba(45,212,191,.1); display: flex; align-items: center; justify-content: center">
                <svg class="si" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#EF4444" stroke-width="1.8" aria-hidden="true">
                  <rect x="8" y="7" width="8" height="12" rx="4" />
                  <path d="M12 7V5M8 11H4M16 11h4M8 15H4M16 15h4M9 4l1.5 2M15 4l-1.5 2" />
                </svg>
              </span>
              <div class="qty-label" style="flex: 1; min-width: 0">
                <div style="font-size: 15px; font-weight: 600; color: #FFFFFF">Vulnerabilities</div>
                <div style="font-size: 12px; color: #8E88A8">Total across all reports, all severities · <span style="color: #5EEAD4">Limit {{ formatNumber(vulnLimit) }} per block</span></div>
              </div>
              <button type="button" class="qbtn" @click="step('vulns', -1)" aria-label="Fewer Vulnerabilities">−</button>
              <input class="qty" type="text" inputmode="numeric" aria-label="Vulnerabilities" :value="formatNumber(qty.vulns)" @change="setQty('vulns', $event)" style="width: 56px; text-align: center; font-family: 'JetBrains Mono', monospace; font-size: 18px; font-weight: 700; color: #FFFFFF" />
              <button type="button" class="qbtn" @click="step('vulns', 1)" aria-label="More Vulnerabilities">+</button>
            </div>
          </template>
        </div>
        <div class="dz nb" style="flex: 1 1 380px; min-width: 0; position: relative; overflow: hidden; border: 1px solid #2DD4BF; background: linear-gradient(180deg, #241447, #0E0920 80%); border-radius: 22px; padding: 28px">
          <div class="scan"></div>
          <div style="position: relative">
            <div style="font-family: 'JetBrains Mono', monospace; font-size: 12px; letter-spacing: .1em; color: #5EEAD4">{{ q.title }}</div>
            <div class="cnt" style="margin-top: 8px; display: flex; align-items: baseline; gap: 8px; flex-wrap: wrap">
              <span style="font-family: 'Space Grotesk', sans-serif; font-size: 68px; font-weight: 700; color: #FFFFFF; line-height: 1; text-shadow: 0 0 30px rgba(45,212,191,.4)">{{ q.total }}</span>
              <span style="font-size: 16px; color: #D6D1E8">{{ q.period }}</span>
            </div>
            <div style="margin-top: 6px; font-size: 14px; color: #B9B3D1">{{ q.monthly }}</div>
            <div style="margin-top: 20px; display: flex; flex-direction: column; gap: 12px">
              <div v-for="(m, mIndex) in q.meters" :key="mIndex">
                <div style="display: flex; justify-content: space-between; font-size: 13px; color: #D6D1E8">
                  <span>{{ m.label }}</span>
                  <span style="font-family: 'JetBrains Mono', monospace">{{ m.text }}</span>
                </div>
                <div style="margin-top: 6px; height: 8px; border-radius: 4px; background: rgba(255,255,255,.08); overflow: hidden">
                  <div style="height: 8px; border-radius: 4px; transition: width .4s" :style="{ width: m.pct, background: m.color, boxShadow: `0 0 12px ${m.color}` }"></div>
                </div>
              </div>
            </div>
            <div style="margin-top: 16px; padding: 12px 14px; border-radius: 12px; font-size: 13px; line-height: 1.5; color: #E9E5F5" :style="{ border: `1px solid ${q.noteBorder}`, background: q.noteBg }">{{ q.note }}</div>
            <div style="margin-top: 16px; border-top: 1px dashed rgba(255,255,255,.15); padding-top: 14px; display: flex; flex-direction: column; gap: 8px">
              <div v-for="(l, lIndex) in q.lines" :key="lIndex" style="display: flex; justify-content: space-between; gap: 12px; font-size: 13px; color: #C9C3DE">
                <span>{{ l.k }}</span>
                <span style="font-family: 'JetBrains Mono', monospace; color: #FFFFFF">{{ l.v }}</span>
              </div>
            </div>
            <div v-if="q.upsell" style="margin-top: 14px; display: flex; justify-content: space-between; align-items: center; gap: 10px; padding: 12px 14px; border-radius: 12px; background: rgba(123,131,235,.12); border: 1px solid rgba(123,131,235,.4); font-size: 13px; color: #E9E5F5">
              <span>{{ q.upsell }}</span>
              <button type="button" @click="setPlan(q.upsellPlan)" style="cursor: pointer; border: 1px solid #7B83EB; background: transparent; color: #C3C7F5; font: 600 13px Inter, sans-serif; padding: 8px 12px; border-radius: 8px">Switch</button>
            </div>
            <button type="button" :disabled="checkoutLoading || !q.canPay" @click="q.pay" class="vf-btn vf-block" style="display: block; text-align: center; margin-top: 18px; background: #2DD4BF; color: #07040F; font-weight: 700; font-size: 16px; padding: 16px; border-radius: 12px">{{ checkoutLoading ? 'Redirecting to payment…' : `${q.cta} →` }}</button>
            <button type="button" @click="copyQuote" style="cursor: pointer; display: block; width: 100%; margin-top: 10px; border: 1px solid rgba(255,255,255,.2); background: transparent; color: #FFFFFF; font: 500 14px Inter, sans-serif; padding: 13px; border-radius: 12px">{{ copied ? '✓ Quote copied' : 'Copy this quote' }}</button>
            <div style="margin-top: 10px; text-align: center; font-size: 12px; color: #8E88A8">Prices in USD. Taxes may apply.</div>
          </div>
        </div>
      </div>
    </section>
    <section class="dz" style="background: #241447; border-top: 1px solid rgba(45,212,191,.2); border-bottom: 1px solid rgba(45,212,191,.2)">
      <div style="max-width: 1260px; margin: 0 auto; padding: 96px 24px">
        <div style="max-width: 760px">
          <div style="font-family: 'JetBrains Mono', monospace; font-size: 13px; letter-spacing: .14em; color: #2DD4BF">// MANAGEMENT + TESTING</div>
          <h2 style="margin: 12px 0 0; font-family: 'Space Grotesk', sans-serif; font-size: clamp(32px, 4vw, 50px); line-height: 1.08; letter-spacing: -.02em; color: #FFFFFF">How testing works</h2>
          <p style="margin: 14px 0 0; font-size: 17px; line-height: 1.6; color: #D6D1E8">Two cycles per year. Each cycle is one test plus one rescan of the vulnerabilities you've mitigated.</p>
        </div>
        <div style="margin-top: 36px; display: grid; grid-template-columns: 1fr; gap: 18px">
          <div style="position: relative; overflow: hidden; border: 1px solid rgba(45,212,191,.25); border-radius: 20px; padding: 22px; background: rgba(14,9,32,.6)">
            <div style="display: flex; justify-content: space-between; align-items: baseline; gap: 12px; flex-wrap: wrap">
              <div style="font-family: 'Space Grotesk', sans-serif; font-size: 22px; font-weight: 700; color: #FFFFFF">Every testing cycle</div>
              <div style="font-family: 'JetBrains Mono', monospace; font-size: 12px; color: #5EEAD4">RUNS TWICE A YEAR</div>
            </div>
            <div style="margin-top: 16px; display: flex; flex-wrap: wrap; align-items: center; gap: 8px">
              <div class="lit" style="flex: 1 1 220px; min-width: 0; position: relative; overflow: hidden; border: 1px solid rgba(45,212,191,.25); background: #0E0920; border-radius: 16px; padding: 0 0 16px; color: #8E88A8; animation-delay: 0.0s">
                <div class="g" style="position: relative; height: 112px; display: flex; align-items: center; justify-content: center; background-color: #0A0618; border-bottom: 1px solid rgba(45,212,191,.18)">
                  <svg width="190" height="100" viewBox="0 0 190 100" aria-hidden="true">
                    <rect x="20" y="10" width="150" height="16" rx="3" fill="rgba(255,255,255,.04)" stroke="rgba(45,212,191,.35)" />
                    <circle cx="30" cy="18" r="2" fill="#22C55E" />
                    <rect x="20" y="32" width="150" height="16" rx="3" fill="rgba(255,255,255,.04)" stroke="rgba(45,212,191,.35)" />
                    <circle cx="30" cy="40" r="2" fill="#22C55E" />
                    <rect x="20" y="54" width="150" height="16" rx="3" fill="rgba(255,255,255,.04)" stroke="rgba(45,212,191,.35)" />
                    <circle cx="30" cy="62" r="2" fill="#22C55E" />
                    <rect x="20" y="76" width="150" height="16" rx="3" fill="rgba(255,255,255,.04)" stroke="rgba(45,212,191,.35)" />
                    <circle cx="30" cy="84" r="2" fill="#22C55E" />
                    <circle class="pop" cx="70" cy="18" r="4" fill="#EF4444" style="transform-box:fill-box;transform-origin:center;animation-delay:0s" />
                    <circle class="pop" cx="118" cy="40" r="4" fill="#EF4444" style="transform-box:fill-box;transform-origin:center;animation-delay:0.3s" />
                    <circle class="pop" cx="92" cy="62" r="4" fill="#EF4444" style="transform-box:fill-box;transform-origin:center;animation-delay:0.6s" />
                    <circle class="pop" cx="140" cy="84" r="4" fill="#EF4444" style="transform-box:fill-box;transform-origin:center;animation-delay:0.9s" />
                    <g class="sx">
                      <rect x="20" y="4" width="3" height="92" fill="#2DD4BF" opacity=".9" />
                      <rect x="10" y="4" width="13" height="92" fill="rgba(45,212,191,.15)" />
                    </g>
                  </svg>
                  <div class="scan"></div>
                </div>
                <div style="padding: 14px 18px 0; display: flex; align-items: center; gap: 10px">
                  <span style="font-family: 'JetBrains Mono', monospace; font-size: 12px; font-weight: 700; color: #2DD4BF">01</span>
                  <span style="font-size: 18px; font-weight: 700; color: #FFFFFF">Test</span>
                </div>
                <div style="padding: 2px 18px 0; font-size: 13px; color: #B9B3D1">VAPTFIX tests your scope</div>
              </div>
              <svg width="44" height="14" viewBox="0 0 44 14" style="flex: none" aria-hidden="true">
                <path class="flow" d="M0 7h44" stroke="#2DD4BF" stroke-width="2" />
                <circle class="mv" cx="0" cy="7" r="4" fill="#2DD4BF" style="filter: drop-shadow(0 0 4px #2DD4BF)" />
              </svg>
              <div class="lit" style="flex: 1 1 220px; min-width: 0; position: relative; overflow: hidden; border: 1px solid rgba(45,212,191,.25); background: #0E0920; border-radius: 16px; padding: 0 0 16px; color: #8E88A8; animation-delay: 0.6s">
                <div class="g" style="position: relative; height: 112px; display: flex; align-items: center; justify-content: center; background-color: #0A0618; border-bottom: 1px solid rgba(45,212,191,.18)">
                  <svg width="190" height="100" viewBox="0 0 190 100" aria-hidden="true">
                    <g class="wr">
                      <path d="M70 20a16 16 0 0 0-20 20L24 66l10 10 26-26a16 16 0 0 0 20-20l-10 10-10-10z" fill="rgba(251,191,36,.15)" stroke="#FBBF24" stroke-width="2.5" stroke-linejoin="round" />
                    </g>
                    <g font-family="JetBrains Mono, monospace" font-size="9">
                      <text x="104" y="34" fill="#B9B3D1">PATCHING</text>
                    </g>
                    <rect x="104" y="42" width="72" height="8" rx="4" fill="rgba(255,255,255,.08)" />
                    <rect class="fillg" x="104" y="42" width="72" height="8" rx="4" fill="#FBBF24" />
                    <g font-family="JetBrains Mono, monospace" font-size="9" fill="#8E88A8">
                      <text x="104" y="68">SMBv1 · TLS · KB</text>
                      <text class="pl" x="104" y="84" fill="#FDE68A">applying fixes…</text>
                    </g>
                  </svg>
                  <div class="scan"></div>
                </div>
                <div style="padding: 14px 18px 0; display: flex; align-items: center; gap: 10px">
                  <span style="font-family: 'JetBrains Mono', monospace; font-size: 12px; font-weight: 700; color: #FBBF24">02</span>
                  <span style="font-size: 18px; font-weight: 700; color: #FFFFFF">Fix</span>
                </div>
                <div style="padding: 2px 18px 0; font-size: 13px; color: #B9B3D1">Your team mitigates</div>
              </div>
              <svg width="44" height="14" viewBox="0 0 44 14" style="flex: none" aria-hidden="true">
                <path class="flow" d="M0 7h44" stroke="#2DD4BF" stroke-width="2" />
                <circle class="mv" cx="0" cy="7" r="4" fill="#2DD4BF" style="filter: drop-shadow(0 0 4px #2DD4BF)" />
              </svg>
              <div class="lit" style="flex: 1 1 220px; min-width: 0; position: relative; overflow: hidden; border: 1px solid rgba(45,212,191,.25); background: #0E0920; border-radius: 16px; padding: 0 0 16px; color: #8E88A8; animation-delay: 1.2s">
                <div class="g" style="position: relative; height: 112px; display: flex; align-items: center; justify-content: center; background-color: #0A0618; border-bottom: 1px solid rgba(45,212,191,.18)">
                  <svg width="190" height="100" viewBox="0 0 190 100" aria-hidden="true">
                    <circle class="ring" cx="50" cy="50" r="28" fill="none" stroke="#22C55E" style="transform-box:fill-box;transform-origin:center" />
                    <circle cx="50" cy="50" r="28" fill="rgba(34,197,94,.08)" stroke="#22C55E" stroke-width="2" />
                    <path class="draw" d="M38 50l8 8 16-17" fill="none" stroke="#22C55E" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" />
                    <circle class="flip" cx="104" cy="40" r="6" style="animation-delay:0.0s" />
                    <circle class="flip" cx="122" cy="40" r="6" style="animation-delay:0.25s" />
                    <circle class="flip" cx="140" cy="40" r="6" style="animation-delay:0.5s" />
                    <circle class="flip" cx="158" cy="40" r="6" style="animation-delay:0.75s" />
                    <g font-family="JetBrains Mono, monospace" font-size="9">
                      <text x="102" y="68" fill="#86EFAC">4/4 VERIFIED</text>
                      <text x="102" y="84" fill="#8E88A8">with evidence</text>
                    </g>
                  </svg>
                  <div class="scan"></div>
                </div>
                <div style="padding: 14px 18px 0; display: flex; align-items: center; gap: 10px">
                  <span style="font-family: 'JetBrains Mono', monospace; font-size: 12px; font-weight: 700; color: #22C55E">03</span>
                  <span style="font-size: 18px; font-weight: 700; color: #FFFFFF">1 rescan</span>
                </div>
                <div style="padding: 2px 18px 0; font-size: 13px; color: #B9B3D1">Mitigated vulns verified</div>
              </div>
            </div>
            <div style="margin-top: 18px; height: 4px; border-radius: 2px; background: rgba(255,255,255,.08); overflow: hidden">
              <div class="cyc" style="height: 4px; background: linear-gradient(90deg,#2DD4BF,#FBBF24,#22C55E); animation-delay: 0s"></div>
            </div>
          </div>
          <div style="border: 1px solid rgba(45,212,191,.25); border-radius: 20px; padding: 22px; background: rgba(14,9,32,.6)">
            <div style="display: flex; justify-content: space-between; align-items: baseline; flex-wrap: wrap; gap: 10px">
              <div style="font-family: 'Space Grotesk', sans-serif; font-size: 20px; font-weight: 700; color: #FFFFFF">Your year with VAPTFIX</div>
              <div style="font-family: 'JetBrains Mono', monospace; font-size: 12px; color: #5EEAD4">2 CYCLES · 2 TESTS · 2 RESCANS</div>
            </div>
            <div style="position: relative; margin-top: 18px; height: 56px; display: flex; gap: 8px">
              <div style="flex: 1; border-radius: 12px; border: 1px solid #2DD4BF; background: rgba(45,212,191,.1); display: flex; align-items: center; justify-content: center; gap: 10px; font-weight: 700; color: #FFFFFF"><span style="font-family: 'JetBrains Mono', monospace; font-size: 12px; color: #2DD4BF">CYCLE 1</span>Test → Fix → Rescan</div>
              <div style="flex: 1; border-radius: 12px; border: 1px solid #7B83EB; background: rgba(123,131,235,.12); display: flex; align-items: center; justify-content: center; gap: 10px; font-weight: 700; color: #FFFFFF"><span style="font-family: 'JetBrains Mono', monospace; font-size: 12px; color: #C3C7F5">CYCLE 2</span>Test → Fix → Rescan</div>
              <span class="trav" style="position: absolute; top: -6px; bottom: -6px; width: 3px; margin-left: -1.5px; border-radius: 2px; background: #FFFFFF; box-shadow: 0 0 14px #2DD4BF; animation-duration: 8s"></span>
            </div>
            <div style="margin-top: 8px; display: flex">
              <span style="flex: 1; text-align: center; font-family: 'JetBrains Mono', monospace; font-size: 11px; color: #8E88A8">JAN</span>
              <span style="flex: 1; text-align: center; font-family: 'JetBrains Mono', monospace; font-size: 11px; color: #8E88A8">FEB</span>
              <span style="flex: 1; text-align: center; font-family: 'JetBrains Mono', monospace; font-size: 11px; color: #8E88A8">MAR</span>
              <span style="flex: 1; text-align: center; font-family: 'JetBrains Mono', monospace; font-size: 11px; color: #8E88A8">APR</span>
              <span style="flex: 1; text-align: center; font-family: 'JetBrains Mono', monospace; font-size: 11px; color: #8E88A8">MAY</span>
              <span style="flex: 1; text-align: center; font-family: 'JetBrains Mono', monospace; font-size: 11px; color: #8E88A8">JUN</span>
              <span style="flex: 1; text-align: center; font-family: 'JetBrains Mono', monospace; font-size: 11px; color: #8E88A8">JUL</span>
              <span style="flex: 1; text-align: center; font-family: 'JetBrains Mono', monospace; font-size: 11px; color: #8E88A8">AUG</span>
              <span style="flex: 1; text-align: center; font-family: 'JetBrains Mono', monospace; font-size: 11px; color: #8E88A8">SEP</span>
              <span style="flex: 1; text-align: center; font-family: 'JetBrains Mono', monospace; font-size: 11px; color: #8E88A8">OCT</span>
              <span style="flex: 1; text-align: center; font-family: 'JetBrains Mono', monospace; font-size: 11px; color: #8E88A8">NOV</span>
              <span style="flex: 1; text-align: center; font-family: 'JetBrains Mono', monospace; font-size: 11px; color: #8E88A8">DEC</span>
            </div>
          </div>
        </div>
      </div>
    </section>
    <section style="max-width: 920px; margin: 0 auto; padding: 96px 24px">
      <div style="text-align: center">
        <div style="font-family: 'JetBrains Mono', monospace; font-size: 13px; letter-spacing: .14em; color: #2DD4BF">// FAQ</div>
        <h2 style="margin: 12px 0 0; font-family: 'Space Grotesk', sans-serif; font-size: clamp(32px, 4vw, 50px); line-height: 1.08; letter-spacing: -.02em; color: #FFFFFF">Questions, answered</h2>
      </div>
      <div style="margin-top: 36px; display: flex; flex-direction: column; gap: 12px">
        <div class="lc" v-for="(item, index) in faqs" :key="item.q" style="background: #0E0920; border-radius: 16px; overflow: hidden" :style="{ border: openFaq === index ? '1px solid rgba(45,212,191,.5)' : '1px solid rgba(255,255,255,.1)' }">
          <button type="button" :aria-expanded="openFaq === index" @click="openFaq = openFaq === index ? -1 : index" style="cursor: pointer; width: 100%; display: flex; justify-content: space-between; align-items: center; gap: 16px; text-align: left; border: 0; background: transparent; padding: 20px 22px; font: 600 16px Inter, sans-serif; color: #FFFFFF">
            <span>{{ item.q }}</span>
            <span style="flex: none; width: 30px; height: 30px; border-radius: 8px; background: rgba(45,212,191,.12); color: #2DD4BF; display: flex; align-items: center; justify-content: center; font-family: 'JetBrains Mono', monospace; font-size: 18px">{{ openFaq === index ? '−' : '+' }}</span>
          </button>
          <div v-if="openFaq === index" class="tb" style="padding: 0 22px 20px; font-size: 15px; line-height: 1.65; color: #C9C3DE">{{ item.a }}</div>
        </div>
      </div>
    </section>
    <section style="max-width: 1260px; margin: 0 auto; padding: 0 24px 104px">
      <div class="dz" style="position: relative; overflow: hidden; border-radius: 28px; padding: 72px 48px; background: radial-gradient(ellipse at 50% 0%, #3A2270 0%, #241447 55%, #160C30 100%); border: 1px solid rgba(45,212,191,.45); box-shadow: 0 0 80px rgba(45,212,191,.18); text-align: center">
        <div class="g" style="position: absolute; inset: 0; opacity: .7"></div>
        <div class="scan"></div>
        <div style="position: relative">
          <div style="display: inline-flex; align-items: center; gap: 8px; font-family: 'JetBrains Mono', monospace; font-size: 14px; color: #5EEAD4; border: 1px solid rgba(45,212,191,.4); background: rgba(7,4,15,.5); padding: 8px 14px; border-radius: 8px">$ vaptfix start --free<span class="cur" style="display: inline-block; width: 8px; height: 15px; background: #2DD4BF"></span></div>
          <h2 style="margin: 22px auto 0; font-family: 'Space Grotesk', sans-serif; font-size: clamp(36px, 4.6vw, 60px); line-height: 1.05; letter-spacing: -.02em; color: #FFFFFF">Ready to close <span style="color: #2DD4BF; text-shadow: 0 0 30px rgba(45,212,191,.5)">every risk?</span></h2>
          <p style="margin: 18px auto 0; max-width: 560px; font-size: 18px; line-height: 1.6; color: #E2DDF2">Start free today, or build your Premium plan in under a minute.</p>
          <div style="margin-top: 32px; display: flex; flex-wrap: wrap; gap: 14px; justify-content: center">
            <button type="button" :disabled="freemiumLocked || checkoutLoading" @click="$emit('freemium')" class="nb vf-btn" style="background: #2DD4BF; color: #07040F; font-weight: 700; font-size: 17px; padding: 17px 32px; border-radius: 12px">Start free for 30 days →</button>
            <a href="mailto:support@vaptfix.ai" style="border: 1px solid rgba(255,255,255,.4); background: rgba(255,255,255,.06); color: #FFFFFF; font-weight: 600; font-size: 17px; padding: 17px 32px; border-radius: 12px">Talk to sales</a>
          </div>
        </div>
      </div>
    </section>
  </main>
</template>

<script>
import TickIcon from '@/components/marketing/TickIcon.vue';
import markIcon from '@/assets/images/vaptfix-mark.svg';
import slackIcon from '@/assets/images/slack.png';
import teamsIcon from '@/assets/images/teams.png';
import googleWorkspaceIcon from '@/assets/images/google-workspace.svg';
import PageRain from '@/components/marketing/PageRain.vue';
import '@/assets/vfx.css';

const BLOCK_FEE = 300;
const BLOCK_ASSETS = 100;
const BLOCK_VULNS = 1000;
const FREE_IPS = 5;
const PLATFORM_FEE = 300;
const IP_RATE = 25;
const APP_RATE = 1250;

const QTY_LIMITS = {
  ips: { step: 5, max: 300 },
  web: { step: 1, max: 30 },
  mob: { step: 1, max: 30 },
  vulns: { step: 100, max: 5000 },
};

const PLANS = [
  { id: 'free', name: 'Freemium', sub: 'Free for 30 days' },
  { id: 'mgmt', name: 'Management Only', sub: 'I already have reports' },
  { id: 'test', name: 'Mgmt + Testing', sub: 'VAPTFIX tests for me' },
];

const REPORT_EXAMPLES = [
  { label: '40 IPs, 600 vulns', ips: 40, web: 0, mob: 0, vulns: 600 },
  { label: '80 IPs + 2 web apps', ips: 80, web: 2, mob: 0, vulns: 500 },
  { label: '130 IPs (over limit)', ips: 130, web: 0, mob: 0, vulns: 800 },
  { label: '2,500 vulns (over limit)', ips: 60, web: 0, mob: 0, vulns: 2500 },
];
const TESTING_EXAMPLES = [
  { label: '50 IPs', ips: 50, web: 0, mob: 0 },
  { label: '80 IPs + 2 web apps', ips: 80, web: 2, mob: 0 },
  { label: '20 IPs + 1 mobile', ips: 20, web: 0, mob: 1 },
  { label: '100 IPs + 3 web + 2 mobile', ips: 100, web: 3, mob: 2 },
];

const FAQS = [
  {
    q: 'What do I get for $300 on Management Only?',
    a: 'One block: 3 months of platform access for up to 100 assets and 1,000 vulnerabilities. IPs, web apps and mobile apps all count towards the 100-asset limit. A bigger report is priced for every block it needs, still as one 3-month bill.',
  },
  {
    q: 'Can I upload more than one report?',
    a: 'Yes. On Management Only, keep uploading reports during your 3 months. Everything in those reports counts toward the blocks on that same bill.',
  },
  {
    q: 'What if I have more than 100 assets or 1,000 vulnerabilities?',
    a: 'You are billed for every block the report needs, in one 3-month payment. 101 assets is 2 blocks, $600 for 3 months. 2,500 vulnerabilities is 3 blocks, $900 for 3 months.',
  },
  {
    q: 'How is Management + Testing priced?',
    a: 'A $300 platform fee every 6 months, plus $25 per IP, $1,250 per web application and $1,250 per mobile application. For example, 80 IPs and 2 web apps is $300 + $2,000 + $2,500 = $4,800 for 6 months.',
  },
  {
    q: 'What does a testing cycle include?',
    a: "One test of your scope by VAPTFIX, then one rescan of the vulnerabilities you've mitigated to confirm they're closed. You get two cycles per year.",
  },
  {
    q: 'What are the Freemium limits?',
    a: 'Freemium is free for 30 days and covers 5 IPs only. Each uploaded report must be less than 1 MB. It works straight in Slack or Microsoft Teams, with no web client. Google Workspace is coming soon.',
  },
  {
    q: 'Can I mix Management Only and Management + Testing?',
    a: 'Not on the same subscription. The mode depends on whether you upload your own reports or give VAPTFIX the scope to test.',
  },
];

const formatNumber = (n) => Math.round(Number(n) || 0).toLocaleString('en-US');
const money = (n) => `$${formatNumber(n)}`;
const percent = (used, limit) => `${Math.min(100, (used / limit) * 100)}%`;

export default {
  name: 'PricingShowcase',
  components: { PageRain, TickIcon },
  props: {
    freemiumLocked: { type: Boolean, default: false },
    managementLocked: { type: Boolean, default: false },
    testingLocked: { type: Boolean, default: false },
    assetCount: { type: Number, default: 0 },
    vulnerabilityCount: { default: null },
    vulnerabilityCap: { default: null },
    checkoutLoading: { type: Boolean, default: false },
    notice: { type: String, default: '' },
    error: { type: String, default: '' },
    overCeiling: { type: Boolean, default: false },
    initialMode: { type: String, default: 'mgmt' },
  },
  emits: ['freemium', 'pay', 'custom'],
  data() {
    return {
      markIcon,
      slackIcon,
      teamsIcon,
      googleWorkspaceIcon,
      faqs: FAQS,
      openFaq: 0,
      plan: 'mgmt',
      premiumTab: 'mgmt',
      qty: { ips: 40, web: 0, mob: 0, vulns: 600 },
      assetsTouched: false,
      vulnsTouched: false,
      copied: false,
    };
  },
  computed: {
    assets() {
      return this.qty.ips + this.qty.web + this.qty.mob;
    },
    vulnLimit() {
      const cap = Number(this.vulnerabilityCap);
      return Number.isFinite(cap) && cap > 0 ? cap : BLOCK_VULNS;
    },
    blocks() {
      return Math.max(1, Math.ceil(this.assets / BLOCK_ASSETS), Math.ceil(this.qty.vulns / this.vulnLimit));
    },
    managementTotal() {
      return BLOCK_FEE * this.blocks;
    },
    testingTotal() {
      return PLATFORM_FEE + IP_RATE * this.qty.ips + APP_RATE * (this.qty.web + this.qty.mob);
    },
    ipPrice() {
      return { free: '5 IPs only', mgmt: 'Included', test: '$25 / IP' }[this.plan];
    },
    appPrice() {
      return { free: 'Not included', mgmt: 'Included', test: '$1,250 / app' }[this.plan];
    },
    plansList() {
      return PLANS.map(({ id, name, sub }) => {
        const on = this.plan === id;
        return {
          name,
          sub,
          on,
          locked: this.isLocked(id),
          pick: () => this.setPlan(id),
          border: on ? '#2DD4BF' : 'rgba(255,255,255,.14)',
          bg: on ? 'rgba(45,212,191,.12)' : 'transparent',
          glow: on ? '0 0 24px rgba(45,212,191,.25)' : 'none',
        };
      });
    },
    examples() {
      return (this.plan === 'test' ? TESTING_EXAMPLES : REPORT_EXAMPLES).map(({ label, ...qty }) => ({
        label,
        pick: () => {
          this.assetsTouched = true;
          if (qty.vulns) this.vulnsTouched = true;
          Object.assign(this.qty, qty);
        },
      }));
    },
    /** Everything the quote card shows for the selected plan. */
    q() {
      if (this.plan === 'free') return this.freeQuote();
      return this.plan === 'mgmt' ? this.managementQuote() : this.testingQuote();
    },
  },
  watch: {
    // Counts read from the uploaded report, until the visitor edits them.
    assetCount: {
      immediate: true,
      handler(count) {
        const n = Number(count) || 0;
        if (this.assetsTouched || n <= 0) return;
        this.qty.ips = Math.min(QTY_LIMITS.ips.max, n);
      },
    },
    vulnerabilityCount: {
      immediate: true,
      handler(count) {
        if (this.vulnsTouched || count === null || count === undefined || count === '') return;
        const n = Number(count);
        if (!Number.isFinite(n) || n < 0) return;
        this.qty.vulns = Math.min(QTY_LIMITS.vulns.max, Math.round(n));
      },
    },
    initialMode: {
      immediate: true,
      handler(mode) {
        if (PLANS.some((plan) => plan.id === mode)) this.setPlan(mode);
      },
    },
    q() {
      this.copied = false;
    },
  },
  methods: {
    formatNumber,
    isLocked(plan) {
      return { free: this.freemiumLocked, mgmt: this.managementLocked, test: this.testingLocked }[plan];
    },
    setPlan(plan) {
      if (this.isLocked(plan)) return;
      this.plan = plan;
      if (plan !== 'free') this.premiumTab = plan;
    },
    choosePlan(plan) {
      this.setPlan(plan);
      document.getElementById('calc')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    },
    updateQty(key, value) {
      if (key === 'vulns') this.vulnsTouched = true;
      else this.assetsTouched = true;
      this.qty[key] = Math.max(0, Math.min(QTY_LIMITS[key].max, value));
    },
    step(key, direction) {
      this.updateQty(key, this.qty[key] + direction * QTY_LIMITS[key].step);
    },
    setQty(key, event) {
      this.updateQty(key, parseInt(event.target.value.replace(/\D/g, ''), 10) || 0);
      // Shows the clamped number even when the stored value did not change.
      event.target.value = formatNumber(this.qty[key]);
    },
    freeQuote() {
      const { ips, web, mob } = this.qty;
      const over = ips > FREE_IPS || web > 0 || mob > 0;
      const canUpgrade = over && !this.managementLocked;
      return {
        title: 'FREEMIUM',
        total: '$0',
        period: 'free for 30 days',
        monthly: '5 IPs · reports under 1 MB · Slack / Teams only',
        meters: [{
          label: 'IP addresses',
          text: `${ips} / ${FREE_IPS}`,
          pct: percent(ips, FREE_IPS),
          color: ips > FREE_IPS ? '#EF4444' : '#2DD4BF',
        }],
        note: over
          ? '✕ Freemium covers 5 IPs only, with no web or mobile apps. Upgrade to Premium for this scope.'
          : '✓ Fits Freemium. No credit card needed.',
        noteBorder: over ? 'rgba(239,68,68,.5)' : 'rgba(34,197,94,.45)',
        noteBg: over ? 'rgba(239,68,68,.1)' : 'rgba(34,197,94,.08)',
        lines: [{ k: 'Freemium · 30 days', v: '$0' }],
        cta: canUpgrade ? 'Upgrade to Premium' : 'Get started free',
        canPay: canUpgrade || !this.freemiumLocked,
        pay: () => (canUpgrade ? this.setPlan('mgmt') : this.$emit('pay', 'free')),
        upsell: canUpgrade ? `Management Only covers this for ${money(this.managementTotal)} / 3 months` : '',
        upsellPlan: 'mgmt',
      };
    },
    managementQuote() {
      const { blocks, assets, vulnLimit } = this;
      const { vulns } = this.qty;
      const total = this.managementTotal;
      const single = blocks === 1;
      let note = `⚠ Over one block: ${blocks} blocks of 100 assets and ${formatNumber(vulnLimit)} vulnerabilities, billed together as one 3-month payment.`;
      if (!assets) note = 'Add at least one asset to continue.';
      else if (single) note = `✓ Within one block. You can still add ${formatNumber(BLOCK_ASSETS - assets)} assets and ${formatNumber(vulnLimit - vulns)} vulnerabilities by uploading more reports.`;
      const ok = single && assets > 0;
      return {
        title: 'MANAGEMENT ONLY',
        total: money(total),
        period: '/ 3 months',
        monthly: `≈ ${money(total / 3)} per month`,
        meters: [
          { label: 'Assets', text: `${formatNumber(assets)} / ${formatNumber(blocks * BLOCK_ASSETS)}`, pct: percent(assets, blocks * BLOCK_ASSETS), color: '#2DD4BF' },
          { label: 'Vulnerabilities', text: `${formatNumber(vulns)} / ${formatNumber(blocks * vulnLimit)}`, pct: percent(vulns, blocks * vulnLimit), color: '#FBBF24' },
        ],
        note,
        noteBorder: ok ? 'rgba(34,197,94,.45)' : 'rgba(251,191,36,.5)',
        noteBg: ok ? 'rgba(34,197,94,.08)' : 'rgba(251,191,36,.08)',
        lines: [
          { k: `Management Only · ${blocks} ${single ? 'block' : 'blocks'} × ${money(BLOCK_FEE)}`, v: money(total) },
          { k: 'Billing period', v: '3 months' },
        ],
        cta: 'Continue to payment',
        canPay: assets > 0 && !this.managementLocked,
        pay: () => this.$emit('pay', 'mgmt'),
        upsell: this.testingLocked || !assets ? '' : `Want VAPTFIX to test too? ${money(this.testingTotal)} / 6 months`,
        upsellPlan: 'test',
      };
    },
    testingQuote() {
      const { ips, web, mob } = this.qty;
      const total = this.testingTotal;
      const hasAssets = this.assets > 0;
      return {
        title: 'MANAGEMENT + TESTING',
        total: money(total),
        period: '/ 6 months',
        monthly: `≈ ${money(total / 6)} per month · 2 testing cycles per year`,
        meters: [{ label: 'Scope', text: `${formatNumber(ips)} IPs · ${web} web · ${mob} mobile`, pct: hasAssets ? '100%' : '0%', color: '#7B83EB' }],
        note: hasAssets
          ? '🛡 Each cycle = 1 test + 1 rescan of the mitigated vulnerabilities. Findings flow straight into the dashboard.'
          : 'Add at least one asset to continue.',
        noteBorder: 'rgba(123,131,235,.5)',
        noteBg: 'rgba(123,131,235,.1)',
        lines: [
          { k: 'Platform fee', v: money(PLATFORM_FEE) },
          { k: `${ips} IPs × ${money(IP_RATE)}`, v: money(IP_RATE * ips) },
          { k: `${web} web apps × ${money(APP_RATE)}`, v: money(APP_RATE * web) },
          { k: `${mob} mobile apps × ${money(APP_RATE)}`, v: money(APP_RATE * mob) },
        ],
        cta: 'Continue to payment',
        canPay: hasAssets && !this.testingLocked,
        pay: () => this.$emit('pay', 'test'),
        upsell: '',
        upsellPlan: 'mgmt',
      };
    },
    async copyQuote() {
      const { ips, web, mob, vulns } = this.qty;
      const vulnText = this.plan === 'test' ? '' : `, ${vulns} vulnerabilities`;
      const text = `${this.q.title}: ${this.q.total} ${this.q.period} (${ips} IPs, ${web} web apps, ${mob} mobile apps${vulnText})`;
      try {
        await navigator.clipboard.writeText(text);
        this.copied = true;
      } catch {
        this.copied = false;
      }
    },
  },
};
</script>

<style scoped>
.vfx .sx {animation:sx 2.6s ease-in-out infinite alternate}
@keyframes sx{from{transform:translateX(0)}to{transform:translateX(150px)}}
.vfx .pop {animation:pop2 2.6s ease-in-out infinite}
@keyframes pop2{0%,30%{opacity:0;transform:scale(.3)}45%,100%{opacity:1;transform:scale(1)}}
.vfx .wr {transform-box:fill-box;transform-origin:20% 80%;animation:wr 1.2s ease-in-out infinite alternate}
@keyframes wr{from{transform:rotate(-25deg)}to{transform:rotate(20deg)}}
.vfx .fillg {transform-box:fill-box;transform-origin:left;animation:fillg 3s ease-in-out infinite}
@keyframes fillg{from{transform:scaleX(0)}80%,to{transform:scaleX(1)}}
.vfx .flip {animation:flip 3s steps(1) infinite}
@keyframes flip{0%,45%{fill:#EF4444}46%,100%{fill:#22C55E}}
.vfx .mv {animation:mv 1.4s linear infinite}
@keyframes mv{from{transform:translateX(-4px)}to{transform:translateX(44px)}}
.vfx .cyc {transform-origin:left;animation:cycf 5.4s linear infinite}
@keyframes cycf{from{transform:scaleX(0)}to{transform:scaleX(1)}}
.vfx .t {width:100%;border-collapse:separate;border-spacing:0;overflow:clip;border:1px solid rgba(45,212,191,.25);border-radius:18px;background:#0E0920}
.vfx .t th, .vfx .t td {padding:16px 18px;border-bottom:1px solid rgba(255,255,255,.07);text-align:left;vertical-align:top;font-size:14px;line-height:1.5}
.vfx .t tbody tr:last-child th, .vfx .t tbody tr:last-child td {border-bottom:0}
.vfx .t tbody tr:hover td, .vfx .t tbody tr:hover th {background:rgba(45,212,191,.04)}
.vfx .qbtn {cursor:pointer;width:40px;height:40px;border-radius:10px;border:1px solid rgba(45,212,191,.35);background:#0A0618;color:#2DD4BF;font:700 18px Inter,sans-serif}
.vfx .qbtn:hover {background:rgba(45,212,191,.12)}
.vfx .chip {cursor:pointer;font:500 13px Inter,sans-serif;padding:8px 12px;border-radius:999px;border:1px dashed rgba(45,212,191,.45);background:transparent;color:var(--vfc9c3de,#C9C3DE)}
.vfx .chip:hover {border-style:solid;color:var(--vfffffff,#FFFFFF)}
.vfx .cnt {animation:cnt .4s cubic-bezier(.2,.8,.2,1.2)}
@keyframes cnt{from{transform:translateY(8px);opacity:.3}}
.vfx .float {animation:float 5s ease-in-out infinite}
@keyframes float{50%{transform:translateY(-10px)}}

.vfx .qty { padding: 0; border: 0; background: transparent; }
.vfx .plan-option { cursor: pointer; }
.vfx .plan-option:disabled,
.vfx .qbtn:disabled,
.vfx [role='tab']:disabled { opacity: .45; cursor: not-allowed !important; }

.vfx .notices { flex: 1 0 100%; display: flex; flex-direction: column; gap: 10px; }
.vfx .notice { margin: 0; padding: 12px 16px; border: 1px solid rgba(45, 212, 191, .4); border-radius: 12px; background: rgba(14, 9, 32, .92); font-size: 14px; line-height: 1.5; }
.vfx .notice.is-error { border-color: rgba(239, 68, 68, .6); color: #FCA5A5; }
.vfx .notice-link { color: #5EEAD4; font-weight: 600; text-decoration: underline; }

@media (max-width: 575px) {
  .vfx .plan-options,
  .vfx .plan-stats { grid-template-columns: 1fr !important; }
  .vfx .qty-row { flex-wrap: wrap; }
  .vfx .qty-label { flex: 1 1 calc(100% - 56px) !important; }
}

@media (prefers-reduced-motion: reduce) {
  .vfx .sx, .vfx .pop, .vfx .wr, .vfx .fillg, .vfx .flip, .vfx .mv, .vfx .cyc, .vfx .cnt, .vfx .float { animation: none; }
}
</style>
