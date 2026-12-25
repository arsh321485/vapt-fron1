<template>
  <div>
    <Header ref="pageHeader" />

    <main class="vfx" style="position: relative; isolation: isolate">
      <PageRain />
      <section id="top" class="g" style="position: relative; overflow: hidden; border-bottom: 1px solid rgba(45,212,191,.12)">
        <div class="scan"></div>
        <div style="position: relative; max-width: 1260px; margin: 0 auto; padding: 88px 24px 96px; display: flex; flex-wrap: wrap; gap: 48px; align-items: center">
          <div class="up" style="flex: 1 1 520px; min-width: 0">
            <div style="display: inline-flex; align-items: center; gap: 8px; border: 1px solid rgba(45,212,191,.4); background: rgba(45,212,191,.06); color: #5EEAD4; font-size: 13px; padding: 7px 14px; border-radius: 999px; font-family: 'JetBrains Mono', monospace"><span class="pl" style="width: 7px; height: 7px; border-radius: 50%; background: #22C55E"></span>PLATFORM CAPABILITIES</div>
            <h1 style="margin: 26px 0 0; font-family: 'Space Grotesk', sans-serif; font-size: clamp(42px, 5.4vw, 70px); line-height: 1.04; letter-spacing: -.03em; color: #FFFFFF">From <span class="gl" data-t="vulnerability discovery">vulnerability discovery</span> to <span style="color: #2DD4BF; text-shadow: 0 0 30px rgba(45,212,191,.45)">verified remediation.</span></h1>
            <p style="margin: 24px 0 0; font-size: 18px; line-height: 1.65; color: #B9B3D1; max-width: 600px">VAPTFIX is a Vulnerability Management Program as a service. Import your existing vulnerability assessment reports or engage our team to conduct the testing. Each finding is mapped to its asset, routed to the appropriate specialist team, remediated, and independently verified within your defined service levels.</p>
            <div style="display: flex; flex-wrap: wrap; gap: 14px; margin-top: 32px">
              <router-link to="/experience#admin" style="background: #2DD4BF; color: #07040F; font-weight: 600; font-size: 16px; padding: 16px 26px; border-radius: 12px; box-shadow: 0 0 30px rgba(45,212,191,.35)">Experience VAPTFIX →</router-link>
              <a href="#lifecycle" style="border: 1px solid rgba(255,255,255,.22); background: rgba(255,255,255,.03); color: #FFFFFF; font-weight: 500; font-size: 16px; padding: 16px 26px; border-radius: 12px">Explore the Workflow</a>
            </div>
            <div style="margin-top: 36px; font-family: 'JetBrains Mono', monospace; font-size: 12px; letter-spacing: .12em; color: #5EEAD4">AVAILABLE ON</div>
            <div style="margin-top: 12px; display: flex; flex-wrap: wrap; gap: 10px">
              <span class="lc avail"><img :src="markIcon" alt="" style="width: 22px; height: 22px" />Web Platform</span>
              <button type="button" @click="startSlackSignup" class="lc vf-btn avail"><img :src="slackIcon" alt="" style="width: 22px; height: 22px; border-radius: 4px" />Sign up with Slack</button>
              <button type="button" @click="startTeamsSignup" class="lc vf-btn avail"><img :src="teamsIcon" alt="" style="width: 22px; height: 22px" />Sign up with Microsoft Teams</button>
              <span class="lc avail"><img :src="googleWorkspaceIcon" alt="" style="width: 22px; height: 22px; object-fit: contain; flex: none" />Google Workspace · Coming soon</span>
            </div>
            <p style="margin: 12px 0 0; font-size: 14px; color: #8E88A8">Assign vulnerabilities and track remediation without leaving Slack or Microsoft Teams. Google Workspace is coming soon.</p>
          </div>
          <div class="up" style="flex: 1 1 460px; min-width: 0; display: flex; justify-content: center">
            <div class="vf-art" style="position: relative; width: 460px; height: 460px; --vf-art-zoom: 0.67">
              <svg class="si" width="460" height="460" viewBox="0 0 460 460" style="position: absolute; inset: 0" aria-hidden="true">
                <circle cx="230" cy="230" r="178" fill="none" stroke="rgba(45,212,191,.25)" stroke-width="1.5" />
                <g class="spin">
                  <circle cx="230" cy="230" r="212" fill="none" stroke="rgba(45,212,191,.18)" stroke-dasharray="2 9" />
                </g>
                <g class="spinr">
                  <circle cx="230" cy="230" r="128" fill="none" stroke="rgba(123,131,235,.3)" stroke-dasharray="30 12 4 12" />
                </g>
                <circle cx="230" cy="230" r="90" fill="rgba(36,20,71,.6)" stroke="rgba(45,212,191,.4)" />
              </svg>
              <div class="orbit" style="position: absolute; inset: 0">
                <span style="position: absolute; left: 225px; top: 47px; width: 10px; height: 10px; border-radius: 50%; background: #2DD4BF; box-shadow: 0 0 18px #2DD4BF"></span>
              </div>
              <!-- vf-dark-surface: the text sits on the dark disc, so it keeps its light colours in the light theme. -->
              <div class="vf-dark-surface" style="position: absolute; left: 160px; top: 160px; width: 140px; height: 140px; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 4px">
                <span class="ring" style="position: absolute; inset: 20px; border-radius: 50%; border: 2px solid #2DD4BF"></span>
                <img :src="markIcon" alt="" style="width: 54px; height: 54px; position: relative" />
                <span style="position: relative; font-family: 'Space Grotesk', sans-serif; font-weight: 700; color: #FFFFFF; letter-spacing: .05em">VAPTFIX</span>
                <span style="position: relative; font-family: 'JetBrains Mono', monospace; font-size: 10px; color: #5EEAD4">VMP AS A SERVICE</span>
              </div>
              <div class="lc lit" style="position: absolute; left: 178px; top: 35px; width: 104px; height: 34px; box-sizing: border-box; border-radius: 999px; border: 1px solid rgba(45,212,191,.25); background: rgba(10,6,24,.92); display: flex; align-items: center; justify-content: center; gap: 6px; font-family: 'JetBrains Mono', monospace; font-size: 12px; font-weight: 700; animation-delay: 0.0s"><span style="color: #2DD4BF">01</span>INGEST</div>
              <div class="lc lit" style="position: absolute; left: 317px; top: 102px; width: 104px; height: 34px; box-sizing: border-box; border-radius: 999px; border: 1px solid rgba(45,212,191,.25); background: rgba(10,6,24,.92); display: flex; align-items: center; justify-content: center; gap: 6px; font-family: 'JetBrains Mono', monospace; font-size: 12px; font-weight: 700; animation-delay: 0.5s"><span style="color: #2DD4BF">02</span>TRACK</div>
              <div class="lc lit" style="position: absolute; left: 352px; top: 253px; width: 104px; height: 34px; box-sizing: border-box; border-radius: 999px; border: 1px solid rgba(45,212,191,.25); background: rgba(10,6,24,.92); display: flex; align-items: center; justify-content: center; gap: 6px; font-family: 'JetBrains Mono', monospace; font-size: 12px; font-weight: 700; animation-delay: 1.0s"><span style="color: #2DD4BF">03</span>PRIORITIZE</div>
              <div class="lc lit" style="position: absolute; left: 255px; top: 373px; width: 104px; height: 34px; box-sizing: border-box; border-radius: 999px; border: 1px solid rgba(45,212,191,.25); background: rgba(10,6,24,.92); display: flex; align-items: center; justify-content: center; gap: 6px; font-family: 'JetBrains Mono', monospace; font-size: 12px; font-weight: 700; animation-delay: 1.5s"><span style="color: #2DD4BF">04</span>ASSIGN</div>
              <div class="lc lit" style="position: absolute; left: 101px; top: 373px; width: 104px; height: 34px; box-sizing: border-box; border-radius: 999px; border: 1px solid rgba(45,212,191,.25); background: rgba(10,6,24,.92); display: flex; align-items: center; justify-content: center; gap: 6px; font-family: 'JetBrains Mono', monospace; font-size: 12px; font-weight: 700; animation-delay: 2.0s"><span style="color: #2DD4BF">05</span>REMEDIATE</div>
              <div class="lc lit" style="position: absolute; left: 4px; top: 253px; width: 104px; height: 34px; box-sizing: border-box; border-radius: 999px; border: 1px solid rgba(45,212,191,.25); background: rgba(10,6,24,.92); display: flex; align-items: center; justify-content: center; gap: 6px; font-family: 'JetBrains Mono', monospace; font-size: 12px; font-weight: 700; animation-delay: 2.5s"><span style="color: #2DD4BF">06</span>VALIDATE</div>
              <div class="lc lit" style="position: absolute; left: 39px; top: 102px; width: 104px; height: 34px; box-sizing: border-box; border-radius: 999px; border: 1px solid rgba(45,212,191,.25); background: rgba(10,6,24,.92); display: flex; align-items: center; justify-content: center; gap: 6px; font-family: 'JetBrains Mono', monospace; font-size: 12px; font-weight: 700; animation-delay: 3.0s"><span style="color: #2DD4BF">07</span>GOVERN</div>
            </div>
          </div>
        </div>
      </section>
      <section id="lifecycle" style="max-width: 1260px; margin: 0 auto; padding: 104px 24px">
        <div style="text-align: center; max-width: 800px; margin: 0 auto">
          <div style="font-family: 'JetBrains Mono', monospace; font-size: 13px; letter-spacing: .14em; color: #2DD4BF">// END-TO-END LIFECYCLE</div>
          <h2 style="margin: 12px 0 0; font-family: 'Space Grotesk', sans-serif; font-size: clamp(32px, 4vw, 50px); line-height: 1.08; letter-spacing: -.02em; color: #FFFFFF">Ownership, a deadline, a fix and a paper trail for every vulnerability.</h2>
        </div>
        <div style="position: relative; margin-top: 56px">
          <div style="position: absolute; left: 7%; right: 7%; top: 31px; height: 2px; background: rgba(45,212,191,.2)">
            <span class="trav" style="position: absolute; top: -5px; width: 12px; height: 12px; margin-left: -6px; border-radius: 50%; background: #2DD4BF; box-shadow: 0 0 18px #2DD4BF"></span>
          </div>
          <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 140px), 1fr)); gap: 20px; position: relative">
            <div style="display: flex; flex-direction: column; align-items: center; text-align: center; gap: 12px">
              <div class="lc lit" style="width: 64px; height: 64px; box-sizing: border-box; border-radius: 18px; border: 1px solid rgba(45,212,191,.25); background: #0E0920; display: flex; align-items: center; justify-content: center; font-family: 'JetBrains Mono', monospace; font-size: 20px; font-weight: 700; animation-delay: 0.0s; position: relative; z-index: 1">01</div>
              <div style="font-size: 17px; font-weight: 700; color: #FFFFFF">Ingest</div>
              <div style="font-size: 13px; line-height: 1.5; color: #B9B3D1; max-width: 150px">Import VA/VAPT reports or commission testing</div>
            </div>
            <div style="display: flex; flex-direction: column; align-items: center; text-align: center; gap: 12px">
              <div class="lc lit" style="width: 64px; height: 64px; box-sizing: border-box; border-radius: 18px; border: 1px solid rgba(45,212,191,.25); background: #0E0920; display: flex; align-items: center; justify-content: center; font-family: 'JetBrains Mono', monospace; font-size: 20px; font-weight: 700; animation-delay: 0.5s; position: relative; z-index: 1">02</div>
              <div style="font-size: 17px; font-weight: 700; color: #FFFFFF">Track</div>
              <div style="font-size: 13px; line-height: 1.5; color: #B9B3D1; max-width: 150px">Centralized register mapped to assets</div>
            </div>
            <div style="display: flex; flex-direction: column; align-items: center; text-align: center; gap: 12px">
              <div class="lc lit" style="width: 64px; height: 64px; box-sizing: border-box; border-radius: 18px; border: 1px solid rgba(45,212,191,.25); background: #0E0920; display: flex; align-items: center; justify-content: center; font-family: 'JetBrains Mono', monospace; font-size: 20px; font-weight: 700; animation-delay: 1.0s; position: relative; z-index: 1">03</div>
              <div style="font-size: 17px; font-weight: 700; color: #FFFFFF">Prioritize</div>
              <div style="font-size: 13px; line-height: 1.5; color: #B9B3D1; max-width: 150px">Ranked by severity and mitigation timeline</div>
            </div>
            <div style="display: flex; flex-direction: column; align-items: center; text-align: center; gap: 12px">
              <div class="lc lit" style="width: 64px; height: 64px; box-sizing: border-box; border-radius: 18px; border: 1px solid rgba(45,212,191,.25); background: #0E0920; display: flex; align-items: center; justify-content: center; font-family: 'JetBrains Mono', monospace; font-size: 20px; font-weight: 700; animation-delay: 1.5s; position: relative; z-index: 1">04</div>
              <div style="font-size: 17px; font-weight: 700; color: #FFFFFF">Assign</div>
              <div style="font-size: 13px; line-height: 1.5; color: #B9B3D1; max-width: 150px">Automatically routed to a specialist team</div>
            </div>
            <div style="display: flex; flex-direction: column; align-items: center; text-align: center; gap: 12px">
              <div class="lc lit" style="width: 64px; height: 64px; box-sizing: border-box; border-radius: 18px; border: 1px solid rgba(45,212,191,.25); background: #0E0920; display: flex; align-items: center; justify-content: center; font-family: 'JetBrains Mono', monospace; font-size: 20px; font-weight: 700; animation-delay: 2.0s; position: relative; z-index: 1">05</div>
              <div style="font-size: 17px; font-weight: 700; color: #FFFFFF">Remediate</div>
              <div style="font-size: 13px; line-height: 1.5; color: #B9B3D1; max-width: 150px">Automated or guided manual remediation</div>
            </div>
            <div style="display: flex; flex-direction: column; align-items: center; text-align: center; gap: 12px">
              <div class="lc lit" style="width: 64px; height: 64px; box-sizing: border-box; border-radius: 18px; border: 1px solid rgba(45,212,191,.25); background: #0E0920; display: flex; align-items: center; justify-content: center; font-family: 'JetBrains Mono', monospace; font-size: 20px; font-weight: 700; animation-delay: 2.5s; position: relative; z-index: 1">06</div>
              <div style="font-size: 17px; font-weight: 700; color: #FFFFFF">Validate</div>
              <div style="font-size: 13px; line-height: 1.5; color: #B9B3D1; max-width: 150px">Expert-verified closure</div>
            </div>
            <div style="display: flex; flex-direction: column; align-items: center; text-align: center; gap: 12px">
              <div class="lc lit" style="width: 64px; height: 64px; box-sizing: border-box; border-radius: 18px; border: 1px solid rgba(45,212,191,.25); background: #0E0920; display: flex; align-items: center; justify-content: center; font-family: 'JetBrains Mono', monospace; font-size: 20px; font-weight: 700; animation-delay: 3.0s; position: relative; z-index: 1">07</div>
              <div style="font-size: 17px; font-weight: 700; color: #FFFFFF">Govern</div>
              <div style="font-size: 13px; line-height: 1.5; color: #B9B3D1; max-width: 150px">SLA compliance, extensions and audit trail</div>
            </div>
          </div>
        </div>
      </section>
      <section class="g" style="border-top: 1px solid rgba(45,212,191,.12); border-bottom: 1px solid rgba(45,212,191,.12)">
        <div style="max-width: 1260px; margin: 0 auto; padding: 104px 24px">
          <div style="font-family: 'JetBrains Mono', monospace; font-size: 13px; letter-spacing: .14em; color: #2DD4BF">// CORE CAPABILITIES</div>
          <h2 style="margin: 12px 0 0; font-family: 'Space Grotesk', sans-serif; font-size: clamp(32px, 4vw, 50px); line-height: 1.08; letter-spacing: -.02em; color: #FFFFFF">Capabilities that drive every finding to closure</h2>
          <div style="margin-top: 44px; display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 340px), 1fr)); gap: 18px">
            <div class="lc lift" style="position: relative; overflow: hidden; border: 1px solid rgba(45,212,191,.2); background: #0E0920; border-radius: 18px; padding: 26px">
              <div class="shim" style="position: absolute; left: 0; right: 0; top: 0; height: 2px; z-index: 2"></div>
              <div class="dz g" style="position: relative; margin: -26px -26px 20px; height: 150px; overflow: hidden; border-bottom: 1px solid rgba(45,212,191,.2); background-color: #0A0618; display: flex; align-items: center; justify-content: center; box-shadow: inset 0 0 60px rgba(45,212,191,.1)">
                <svg width="220" height="110" viewBox="0 0 220 110" aria-hidden="true">
                  <rect class="grw" x="30" y="18" width="130" height="12" rx="3" fill="#b42318" style="animation-delay:0.0s" />
                  <text x="170" y="28" font-family="JetBrains Mono, monospace" font-size="9" fill="#B9B3D1">CRITICAL</text>
                  <rect class="grw" x="30" y="40" width="100" height="12" rx="3" fill="#dc2626" style="animation-delay:0.3s" />
                  <text x="140" y="50" font-family="JetBrains Mono, monospace" font-size="9" fill="#B9B3D1">HIGH</text>
                  <rect class="grw" x="30" y="62" width="120" height="12" rx="3" fill="#f59e0b" style="animation-delay:0.6s" />
                  <text x="160" y="72" font-family="JetBrains Mono, monospace" font-size="9" fill="#B9B3D1">MEDIUM</text>
                  <rect class="grw" x="30" y="84" width="50" height="12" rx="3" fill="#10b981" style="animation-delay:0.8999999999999999s" />
                  <text x="90" y="94" font-family="JetBrains Mono, monospace" font-size="9" fill="#B9B3D1">LOW</text>
                </svg>
                <div class="scan"></div>
              </div>
              <div style="font-family: 'JetBrains Mono', monospace; font-size: 12px; color: #2DD4BF">01 · TRACK</div>
              <h3 style="margin: 10px 0 8px; font-size: 21px; color: #FFFFFF">Vulnerability Management</h3>
              <p style="margin: 0; font-size: 15px; line-height: 1.6; color: #B9B3D1">A single, authoritative register of every open risk, with clear prioritization and defined ownership.</p>
              <ul style="margin: 18px 0 0; padding: 0; list-style: none; display: flex; flex-direction: column; gap: 9px; font-size: 14px; line-height: 1.5; color: #D6D1E8">
                <li style="display: flex; gap: 10px; align-items: flex-start">
                  <TickIcon />
                  <span>Centralized vulnerability register</span>
                </li>
                <li style="display: flex; gap: 10px; align-items: flex-start">
                  <TickIcon />
                  <span>Severity-based prioritization</span>
                </li>
                <li style="display: flex; gap: 10px; align-items: flex-start">
                  <TickIcon />
                  <span>Consolidated view of open and closed findings</span>
                </li>
                <li style="display: flex; gap: 10px; align-items: flex-start">
                  <TickIcon />
                  <span>Asset-level mapping by exposure: External, Internal and DMZ</span>
                </li>
                <li style="display: flex; gap: 10px; align-items: flex-start">
                  <TickIcon />
                  <span>Real-time dashboards and MTTR reporting</span>
                </li>
              </ul>
            </div>
            <div class="lc lift" style="position: relative; overflow: hidden; border: 1px solid rgba(45,212,191,.2); background: #0E0920; border-radius: 18px; padding: 26px">
              <div class="shim" style="position: absolute; left: 0; right: 0; top: 0; height: 2px; z-index: 2"></div>
              <div class="dz g" style="position: relative; margin: -26px -26px 20px; height: 150px; overflow: hidden; border-bottom: 1px solid rgba(45,212,191,.2); background-color: #0A0618; display: flex; align-items: center; justify-content: center; box-shadow: inset 0 0 60px rgba(45,212,191,.1)">
                <svg width="230" height="110" viewBox="0 0 230 110" aria-hidden="true">
                  <rect x="20" y="12" width="190" height="86" rx="8" fill="rgba(7,4,15,.8)" stroke="rgba(45,212,191,.4)" />
                  <g font-family="JetBrains Mono, monospace" font-size="10">
                    <text x="32" y="34" fill="#FFFFFF">$ python fix_smbv1.py</text>
                    <text class="ln" x="32" y="52" fill="#86EFAC" style="animation-delay:1s">✓ 12/12 hosts patched</text>
                    <text class="ln" x="32" y="70" fill="#5EEAD4" style="animation-delay:2s">→ queued for validation</text>
                  </g>
                  <rect x="32" y="80" width="140" height="6" rx="3" fill="rgba(255,255,255,.08)" />
                  <rect class="grw" x="32" y="80" width="140" height="6" rx="3" fill="#2DD4BF" />
                </svg>
                <div class="scan"></div>
              </div>
              <div style="font-family: 'JetBrains Mono', monospace; font-size: 12px; color: #2DD4BF">02 · REMEDIATE</div>
              <h3 style="margin: 10px 0 8px; font-size: 21px; color: #FFFFFF">Remediation Management</h3>
              <p style="margin: 0; font-size: 15px; line-height: 1.6; color: #B9B3D1">Manage every finding from identification through verified resolution, without reliance on spreadsheets or email.</p>
              <ul style="margin: 18px 0 0; padding: 0; list-style: none; display: flex; flex-direction: column; gap: 9px; font-size: 14px; line-height: 1.5; color: #D6D1E8">
                <li style="display: flex; gap: 10px; align-items: flex-start">
                  <TickIcon />
                  <span>Structured, step-by-step remediation workflows</span>
                </li>
                <li style="display: flex; gap: 10px; align-items: flex-start">
                  <TickIcon />
                  <span>Downloadable Python scripts for automated remediation</span>
                </li>
                <li style="display: flex; gap: 10px; align-items: flex-start">
                  <TickIcon />
                  <span>Manual remediation guidance where automation is not appropriate</span>
                </li>
                <li style="display: flex; gap: 10px; align-items: flex-start">
                  <TickIcon />
                  <span>Validation of resolution prior to closure</span>
                </li>
                <li style="display: flex; gap: 10px; align-items: flex-start">
                  <TickIcon />
                  <span>Progress tracking by vulnerability and asset</span>
                </li>
              </ul>
            </div>
            <div class="lc lift" style="position: relative; overflow: hidden; border: 1px solid rgba(45,212,191,.2); background: #0E0920; border-radius: 18px; padding: 26px">
              <div class="shim" style="position: absolute; left: 0; right: 0; top: 0; height: 2px; z-index: 2"></div>
              <div class="dz g" style="position: relative; margin: -26px -26px 20px; height: 150px; overflow: hidden; border-bottom: 1px solid rgba(45,212,191,.2); background-color: #0A0618; display: flex; align-items: center; justify-content: center; box-shadow: inset 0 0 60px rgba(45,212,191,.1)">
                <svg width="220" height="110" viewBox="0 0 220 110" aria-hidden="true">
                  <path d="M40 84 A44 44 0 0 1 128 84" fill="none" stroke="rgba(255,255,255,.12)" stroke-width="10" stroke-linecap="round" />
                  <path class="gauge" d="M40 84 A44 44 0 0 1 128 84" fill="none" stroke="#2DD4BF" stroke-width="10" stroke-linecap="round" />
                  <text x="84" y="80" font-family="JetBrains Mono, monospace" font-size="11" fill="#FFFFFF" text-anchor="middle">SLA</text>
                  <g font-family="JetBrains Mono, monospace" font-size="9">
                    <rect x="142" y="24" width="64" height="18" rx="4" fill="rgba(34,197,94,.15)" stroke="#22C55E" />
                    <text x="174" y="37" fill="#86EFAC" text-anchor="middle">ON TRACK</text>
                    <g class="pl">
                      <rect x="142" y="50" width="64" height="18" rx="4" fill="rgba(239,68,68,.15)" stroke="#EF4444" />
                      <text x="174" y="63" fill="#FCA5A5" text-anchor="middle">BREACH!</text>
                    </g>
                    <rect x="142" y="76" width="64" height="18" rx="4" fill="rgba(251,191,36,.12)" stroke="#FBBF24" />
                    <text x="174" y="89" fill="#FDE68A" text-anchor="middle">EXTENSION</text>
                  </g>
                </svg>
                <div class="scan"></div>
              </div>
              <div style="font-family: 'JetBrains Mono', monospace; font-size: 12px; color: #2DD4BF">03 · GOVERN</div>
              <h3 style="margin: 10px 0 8px; font-size: 21px; color: #FFFFFF">Governance &amp; SLA Oversight</h3>
              <p style="margin: 0; font-size: 15px; line-height: 1.6; color: #B9B3D1">Maintain control over deadlines, exceptions and accountability, with audit-ready evidence at every stage.</p>
              <ul style="margin: 18px 0 0; padding: 0; list-style: none; display: flex; flex-direction: column; gap: 9px; font-size: 14px; line-height: 1.5; color: #D6D1E8">
                <li style="display: flex; gap: 10px; align-items: flex-start">
                  <TickIcon />
                  <span>SLA compliance monitoring with breach notifications</span>
                </li>
                <li style="display: flex; gap: 10px; align-items: flex-start">
                  <TickIcon />
                  <span>Approval workflows for Mitigation Timeline Extensions</span>
                </li>
                <li style="display: flex; gap: 10px; align-items: flex-start">
                  <TickIcon />
                  <span>Immutable, append-only audit trail</span>
                </li>
                <li style="display: flex; gap: 10px; align-items: flex-start">
                  <TickIcon />
                  <span>Support Request management</span>
                </li>
                <li style="display: flex; gap: 10px; align-items: flex-start">
                  <TickIcon />
                  <span>Operational Reality Mapping — compare actual exposure windows against committed SLA timelines</span>
                </li>
              </ul>
            </div>
            <div class="lc lift" style="position: relative; overflow: hidden; border: 1px solid rgba(45,212,191,.2); background: #0E0920; border-radius: 18px; padding: 26px">
              <div class="shim" style="position: absolute; left: 0; right: 0; top: 0; height: 2px; z-index: 2"></div>
              <div class="dz g" style="position: relative; margin: -26px -26px 20px; height: 150px; overflow: hidden; border-bottom: 1px solid rgba(45,212,191,.2); background-color: #0A0618; display: flex; align-items: center; justify-content: center; box-shadow: inset 0 0 60px rgba(45,212,191,.1)">
                <svg width="200" height="110" viewBox="0 0 200 110" aria-hidden="true">
                  <circle cx="100" cy="55" r="48" fill="none" stroke="rgba(45,212,191,.35)" />
                  <circle cx="100" cy="55" r="30" fill="none" stroke="rgba(45,212,191,.25)" />
                  <circle cx="100" cy="55" r="12" fill="none" stroke="rgba(45,212,191,.2)" />
                  <path class="sw" d="M100 55 L100 7 A48 48 0 0 1 142 31 Z" fill="rgba(45,212,191,.3)" />
                  <circle class="pl" cx="122" cy="30" r="3.5" fill="#EF4444" />
                  <circle class="pl" cx="76" cy="74" r="3" fill="#FBBF24" style="animation-delay:.6s" />
                  <circle class="pl" cx="128" cy="80" r="2.5" fill="#22C55E" style="animation-delay:1.1s" />
                  <g font-family="JetBrains Mono, monospace" font-size="8" fill="#8E88A8">
                    <text x="4" y="20">CLOUD</text>
                    <text x="160" y="20">ON-PREM</text>
                    <text x="4" y="104">ENDPOINT</text>
                  </g>
                </svg>
                <div class="scan"></div>
              </div>
              <div style="font-family: 'JetBrains Mono', monospace; font-size: 12px; color: #2DD4BF">04 · ASSESS</div>
              <h3 style="margin: 10px 0 8px; font-size: 21px; color: #FFFFFF">Continuous Vulnerability Assessment</h3>
              <p style="margin: 0; font-size: 15px; line-height: 1.6; color: #B9B3D1">Ongoing assessment that identifies new exposures as they emerge, rather than relying on periodic point-in-time testing.</p>
              <ul style="margin: 18px 0 0; padding: 0; list-style: none; display: flex; flex-direction: column; gap: 9px; font-size: 14px; line-height: 1.5; color: #D6D1E8">
                <li style="display: flex; gap: 10px; align-items: flex-start">
                  <TickIcon />
                  <span>Continuous assessment cycles</span>
                </li>
                <li style="display: flex; gap: 10px; align-items: flex-start">
                  <TickIcon />
                  <span>Hybrid cloud environments</span>
                </li>
                <li style="display: flex; gap: 10px; align-items: flex-start">
                  <TickIcon />
                  <span>On-premises infrastructure</span>
                </li>
                <li style="display: flex; gap: 10px; align-items: flex-start">
                  <TickIcon />
                  <span>Endpoint coverage</span>
                </li>
              </ul>
            </div>
            <div class="lc lift" style="position: relative; overflow: hidden; border: 1px solid rgba(45,212,191,.2); background: #0E0920; border-radius: 18px; padding: 26px">
              <div class="shim" style="position: absolute; left: 0; right: 0; top: 0; height: 2px; z-index: 2"></div>
              <div class="dz g" style="position: relative; margin: -26px -26px 20px; height: 150px; overflow: hidden; border-bottom: 1px solid rgba(45,212,191,.2); background-color: #0A0618; display: flex; align-items: center; justify-content: center; box-shadow: inset 0 0 60px rgba(45,212,191,.1)">
                <svg width="220" height="110" viewBox="0 0 220 110" aria-hidden="true">
                  <circle class="ring" cx="80" cy="55" r="36" fill="none" stroke="#2DD4BF" style="transform-box:fill-box;transform-origin:center" />
                  <path d="M80 18l30 12v22c0 20-13 32-30 38-17-6-30-18-30-38V30z" fill="rgba(45,212,191,.1)" stroke="#2DD4BF" stroke-width="2" />
                  <path class="draw" d="M66 54l10 10 18-20" fill="none" stroke="#22C55E" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round" />
                  <g font-family="JetBrains Mono, monospace" font-size="9">
                    <text x="130" y="40" fill="#5EEAD4">AI DRAFT</text>
                    <text x="130" y="58" fill="#FDE68A">EXPERT ✓</text>
                    <text x="130" y="76" fill="#FCA5A5" text-decoration="line-through">FALSE+</text>
                  </g>
                </svg>
                <div class="scan"></div>
              </div>
              <div style="font-family: 'JetBrains Mono', monospace; font-size: 12px; color: #2DD4BF">05 · VALIDATE</div>
              <h3 style="margin: 10px 0 8px; font-size: 21px; color: #FFFFFF">Expert-Validated Mitigation</h3>
              <p style="margin: 0; font-size: 15px; line-height: 1.6; color: #B9B3D1">Automation delivers speed; security specialists ensure accuracy. Every AI-generated recommendation undergoes expert review.</p>
              <ul style="margin: 18px 0 0; padding: 0; list-style: none; display: flex; flex-direction: column; gap: 9px; font-size: 14px; line-height: 1.5; color: #D6D1E8">
                <li style="display: flex; gap: 10px; align-items: flex-start">
                  <TickIcon />
                  <span>Expert validation of AI-generated recommendations</span>
                </li>
                <li style="display: flex; gap: 10px; align-items: flex-start">
                  <TickIcon />
                  <span>Reduced false positives reaching operational teams</span>
                </li>
                <li style="display: flex; gap: 10px; align-items: flex-start">
                  <TickIcon />
                  <span>Compensating controls where vendor patches are not yet available</span>
                </li>
              </ul>
            </div>
            <div class="lc lift" style="position: relative; overflow: hidden; border: 1px solid rgba(45,212,191,.2); background: #0E0920; border-radius: 18px; padding: 26px">
              <div class="shim" style="position: absolute; left: 0; right: 0; top: 0; height: 2px; z-index: 2"></div>
              <div class="dz g" style="position: relative; margin: -26px -26px 20px; height: 150px; overflow: hidden; border-bottom: 1px solid rgba(45,212,191,.2); background-color: #0A0618; display: flex; align-items: center; justify-content: center; box-shadow: inset 0 0 60px rgba(45,212,191,.1)">
                <svg width="220" height="110" viewBox="0 0 220 110" aria-hidden="true">
                  <path class="flow" d="M110 55L40 25M110 55L180 25M110 55L50 96M110 55L170 96" stroke="#2DD4BF" stroke-width="2" fill="none" />
                  <circle cx="110" cy="55" r="16" fill="#241447" stroke="#2DD4BF" stroke-width="2" />
                  <svg x="100" y="45.5" width="20" height="19" viewBox="0 0 579 558"><polygon points="208.4,0.0 393.7,279.0 208.4,558.0 0.0,558.0 185.3,279.0 0.0,0.0 208.4,0.0" fill="#45B4A3" /><polygon points="370.6,0.0 579.0,0.0 414.1,248.3 309.9,91.3 370.6,0.0" fill="#FBBF24" /><polygon points="579.0,558.0 370.6,558.0 309.9,466.7 414.1,309.7 579.0,558.0" fill="#EF4444" /></svg>
                  <g font-family="JetBrains Mono, monospace" font-size="8" text-anchor="middle">
                    <rect x="12" y="12" width="56" height="20" rx="5" fill="#0E0920" stroke="#E01E5A" />
                    <text x="40" y="25" fill="#F9A8C0">SLACK</text>
                    <rect x="152" y="12" width="56" height="20" rx="5" fill="#0E0920" stroke="#7B83EB" />
                    <text x="180" y="25" fill="#C3C7F5">TEAMS</text>
                    <rect x="22" y="88" width="56" height="18" rx="5" fill="#0E0920" stroke="#2DD4BF" />
                    <text x="50" y="100" fill="#5EEAD4">WEB</text>
                    <rect x="138" y="88" width="64" height="18" rx="5" fill="#0E0920" stroke="#4285F4" />
                    <text x="170" y="100" fill="#8AB4F8">WORKSPACE</text>
                  </g>
                </svg>
                <div class="scan"></div>
              </div>
              <div style="font-family: 'JetBrains Mono', monospace; font-size: 12px; color: #2DD4BF">06 · CONNECT</div>
              <h3 style="margin: 10px 0 8px; font-size: 21px; color: #FFFFFF">Integrations &amp; Alerts</h3>
              <p style="margin: 0; font-size: 15px; line-height: 1.6; color: #B9B3D1">Operate within the VAPTFIX web platform or within Slack and Microsoft Teams, the tools your teams already rely on. Google Workspace is coming soon.</p>
              <ul style="margin: 18px 0 0; padding: 0; list-style: none; display: flex; flex-direction: column; gap: 9px; font-size: 14px; line-height: 1.5; color: #D6D1E8">
                <li style="display: flex; gap: 10px; align-items: flex-start">
                  <TickIcon />
                  <span>Vulnerability workflows in Slack and Microsoft Teams (Google Workspace coming soon)</span>
                </li>
                <li style="display: flex; gap: 10px; align-items: flex-start">
                  <TickIcon />
                  <span>Web platform with real-time dashboards</span>
                </li>
                <li style="display: flex; gap: 10px; align-items: flex-start">
                  <TickIcon />
                  <span>Automated escalation alerts</span>
                </li>
                <li style="display: flex; gap: 10px; align-items: flex-start">
                  <TickIcon />
                  <span>Import of VA/VAPT reports, or testing conducted by our team</span>
                </li>
                <li style="display: flex; gap: 10px; align-items: flex-start">
                  <TickIcon />
                  <span>Asset Register synchronization</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>
      <section style="max-width: 1260px; margin: 0 auto; padding: 104px 24px">
        <div style="display: flex; flex-wrap: wrap; gap: 48px; align-items: center">
          <div style="flex: 1 1 480px; min-width: 0">
            <div style="font-family: 'JetBrains Mono', monospace; font-size: 13px; letter-spacing: .14em; color: #2DD4BF">// PRODUCT ACCESS</div>
            <h2 style="margin: 12px 0 0; font-family: 'Space Grotesk', sans-serif; font-size: clamp(32px, 4vw, 50px); line-height: 1.08; letter-spacing: -.02em; color: #FFFFFF">Works inside Slack and Microsoft Teams</h2>
            <p style="margin: 16px 0 0; max-width: 760px; font-size: 17px; line-height: 1.65; color: #B9B3D1">The web platform is the home of your Vulnerability Management Program. Slack and Microsoft Teams carry its workflows into the conversations where your engineers and third-party vendors already work, so every assignment reaches its owner without delay. Google Workspace is coming soon.</p>
            <div style="margin-top: 18px; font-size: 17px; font-weight: 600; color: #5EEAD4">Assign it in Slack or Teams. Track it to done.</div>
            <div style="margin-top: 20px; display: flex; flex-wrap: wrap; gap: 10px">
              <button type="button" @click="startSlackSignup" class="vf-btn" style="display: inline-flex; align-items: center; gap: 8px; background: #FFFFFF; color: #241447; font-weight: 600; font-size: 14px; padding: 11px 16px; border-radius: 10px"><img :src="slackIcon" alt="" style="width: 22px; height: 22px" />Sign up with Slack</button>
              <button type="button" @click="startTeamsSignup" class="vf-btn" style="display: inline-flex; align-items: center; gap: 8px; background: #FFFFFF; color: #241447; font-weight: 600; font-size: 14px; padding: 11px 16px; border-radius: 10px"><img :src="teamsIcon" alt="" style="width: 22px; height: 22px" />Sign up with Microsoft Teams</button>
              <span style="display: inline-flex; align-items: center; gap: 8px; background: #FFFFFF; color: #241447; font-weight: 600; font-size: 14px; padding: 11px 16px; border-radius: 10px"><img :src="googleWorkspaceIcon" alt="" style="width: 22px; height: 22px; object-fit: contain; flex: none" />Google Workspace · Coming soon</span>
            </div>
            <div style="margin-top: 30px; display: flex; flex-direction: column; gap: 18px">
              <div style="display: flex; gap: 16px">
                <span style="flex: none; width: 40px; height: 40px; border-radius: 10px; background: rgba(45,212,191,.12); color: #2DD4BF; display: flex; align-items: center; justify-content: center; font-family: 'JetBrains Mono', monospace; font-weight: 700">01</span>
                <div>
                  <div style="font-size: 16px; font-weight: 600; color: #FFFFFF">Assign vulnerabilities</div>
                  <div style="margin-top: 4px; font-size: 14px; line-height: 1.55; color: #B9B3D1">Allocate findings to the responsible team directly from your collaboration channel.</div>
                </div>
              </div>
              <div style="display: flex; gap: 16px">
                <span style="flex: none; width: 40px; height: 40px; border-radius: 10px; background: rgba(45,212,191,.12); color: #2DD4BF; display: flex; align-items: center; justify-content: center; font-family: 'JetBrains Mono', monospace; font-weight: 700">02</span>
                <div>
                  <div style="font-size: 16px; font-weight: 600; color: #FFFFFF">Real-time notifications</div>
                  <div style="margin-top: 4px; font-size: 14px; line-height: 1.55; color: #B9B3D1">Assignments, status changes and SLA alerts are delivered the moment they occur.</div>
                </div>
              </div>
              <div style="display: flex; gap: 16px">
                <span style="flex: none; width: 40px; height: 40px; border-radius: 10px; background: rgba(45,212,191,.12); color: #2DD4BF; display: flex; align-items: center; justify-content: center; font-family: 'JetBrains Mono', monospace; font-weight: 700">03</span>
                <div>
                  <div style="font-size: 16px; font-weight: 600; color: #FFFFFF">Task management</div>
                  <div style="margin-top: 4px; font-size: 14px; line-height: 1.55; color: #B9B3D1">Manage remediation tasks alongside day-to-day work, for internal teams and external vendors alike.</div>
                </div>
              </div>
              <div style="display: flex; gap: 16px">
                <span style="flex: none; width: 40px; height: 40px; border-radius: 10px; background: rgba(45,212,191,.12); color: #2DD4BF; display: flex; align-items: center; justify-content: center; font-family: 'JetBrains Mono', monospace; font-weight: 700">04</span>
                <div>
                  <div style="font-size: 16px; font-weight: 600; color: #FFFFFF">Track every fix to closure</div>
                  <div style="margin-top: 4px; font-size: 14px; line-height: 1.55; color: #B9B3D1">Follow each vulnerability from assignment to verified closure, with evidence logged in VAPTFIX.</div>
                </div>
              </div>
            </div>
          </div>
          <div class="dz" style="flex: 1 1 460px; min-width: 0; border: 1px solid rgba(45,212,191,.25); border-radius: 18px; background: #0B0718; overflow: hidden; box-shadow: 0 0 60px rgba(45,212,191,.08)">
            <div style="display: flex; align-items: center; gap: 10px; padding: 12px 18px; border-bottom: 1px solid rgba(255,255,255,.08); font-size: 13px; color: #B9B3D1"><img :src="slackIcon" alt="" style="width: 20px; height: 20px; border-radius: 4px" /># sec-remediation<span style="margin-left: auto; display: flex; align-items: center; gap: 6px"><img :src="teamsIcon" alt="" style="width: 20px; height: 20px" />Security channel</span></div>
            <div style="padding: 20px; display: flex; flex-direction: column; gap: 14px">
              <div class="ln" style="display: flex; gap: 12px">
                <img :src="markIcon" alt="" style="flex: none; width: 36px; height: 36px; border-radius: 8px; background: #241447; padding: 4px; box-sizing: border-box" />
                <div style="flex: 1; min-width: 0">
                  <div style="font-size: 13px; color: #FFFFFF; font-weight: 600">VAPTFIX <span style="font-weight: 400; color: #8E88A8">APP</span></div>
                  <div style="margin-top: 6px; padding: 12px 14px; border-left: 3px solid #EF4444; background: #141029; border-radius: 6px; font-size: 14px; line-height: 1.5; color: #D6D1E8">Assigned to <b style="color: #5EEAD4">Network Security</b>: weak TLS ciphers on 4 external hosts. SLA: 3 days.<div style="display: flex; gap: 8px; margin-top: 10px; flex-wrap: wrap"><span style="font-size: 12px; padding: 6px 10px; border-radius: 6px; background: #2DD4BF; color: #07040F; font-weight: 600">Accept</span><span style="font-size: 12px; padding: 6px 10px; border-radius: 6px; border: 1px solid rgba(255,255,255,.2)">Fix steps</span><span style="font-size: 12px; padding: 6px 10px; border-radius: 6px; border: 1px solid rgba(255,255,255,.2)">Request extension</span></div></div>
                </div>
              </div>
              <div class="ln" style="display: flex; gap: 12px; animation-delay: 1.5s">
                <span style="flex: none; width: 36px; height: 36px; border-radius: 8px; background: #0F696E; color: #FFFFFF; display: flex; align-items: center; justify-content: center; font-weight: 700">R</span>
                <div>
                  <div style="font-size: 13px; color: #FFFFFF; font-weight: 600">Ravi <span style="font-weight: 400; color: #8E88A8">· Vendor</span></div>
                  <div style="margin-top: 4px; font-size: 14px; color: #D6D1E8">Accepted. Rolling out the cipher policy tonight.</div>
                </div>
              </div>
              <div class="ln" style="display: flex; gap: 12px; animation-delay: 3s">
                <img :src="markIcon" alt="" style="flex: none; width: 36px; height: 36px; border-radius: 8px; background: #241447; padding: 4px; box-sizing: border-box" />
                <div style="padding: 10px 14px; border-left: 3px solid #22C55E; background: #141029; border-radius: 6px; font-size: 14px; color: #86EFAC">✓ Re-scan verified · finding closed · evidence logged</div>
              </div>
              <div style="display: flex; gap: 5px; padding-left: 48px">
                <span class="dot3" style="width: 7px; height: 7px; border-radius: 50%; background: #8E88A8"></span>
                <span class="dot3" style="width: 7px; height: 7px; border-radius: 50%; background: #8E88A8; animation-delay: .15s"></span>
                <span class="dot3" style="width: 7px; height: 7px; border-radius: 50%; background: #8E88A8; animation-delay: .3s"></span>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section class="g" style="border-top: 1px solid rgba(45,212,191,.12); border-bottom: 1px solid rgba(45,212,191,.12)">
        <div style="max-width: 1260px; margin: 0 auto; padding: 104px 24px">
          <div style="max-width: 860px">
            <div style="font-family: 'JetBrains Mono', monospace; font-size: 13px; letter-spacing: .14em; color: #2DD4BF">// TEAMS &amp; OWNERSHIP</div>
            <h2 style="margin: 12px 0 0; font-family: 'Space Grotesk', sans-serif; font-size: clamp(32px, 4vw, 50px); line-height: 1.08; letter-spacing: -.02em; color: #FFFFFF">Every finding reaches the team built to fix it</h2>
            <p style="margin: 16px 0 0; max-width: 860px; font-size: 17px; line-height: 1.65; color: #B9B3D1">Findings are automatically distributed team-wise across four specialized teams, with no manual triage. A TLS misconfiguration and an authorization flaw are handled in parallel, never in the same queue. Internal engineers and external vendors work from the same register, with role-based access enforced server-side.</p>
          </div>
          <div style="margin-top: 48px; display: flex; flex-wrap: wrap; align-items: center; gap: 24px">
            <div style="flex: 1 1 220px; min-width: 0; max-width: 260px; display: flex; flex-direction: column; gap: 10px">
              <div style="font-family: 'JetBrains Mono', monospace; font-size: 12px; color: #8E88A8; letter-spacing: .1em">INCOMING FINDINGS</div>
              <div class="lc ln" style="display: flex; align-items: center; gap: 8px; padding: 10px 12px; border-radius: 10px; border: 1px solid rgba(255,255,255,.1); background: #0E0920; font-family: 'JetBrains Mono', monospace; font-size: 12px; color: #E9E5F5; animation-delay: 0.0s"><span class="pl" style="width: 8px; height: 8px; border-radius: 50%; background: #2DD4BF"></span>TLS 1.0 enabled</div>
              <div class="lc ln" style="display: flex; align-items: center; gap: 8px; padding: 10px 12px; border-radius: 10px; border: 1px solid rgba(255,255,255,.1); background: #0E0920; font-family: 'JetBrains Mono', monospace; font-size: 12px; color: #E9E5F5; animation-delay: 0.8s"><span class="pl" style="width: 8px; height: 8px; border-radius: 50%; background: #FBBF24"></span>Missing KB5034441</div>
              <div class="lc ln" style="display: flex; align-items: center; gap: 8px; padding: 10px 12px; border-radius: 10px; border: 1px solid rgba(255,255,255,.1); background: #0E0920; font-family: 'JetBrains Mono', monospace; font-size: 12px; color: #E9E5F5; animation-delay: 1.6s"><span class="pl" style="width: 8px; height: 8px; border-radius: 50%; background: #7B83EB"></span>Default admin creds</div>
              <div class="lc ln" style="display: flex; align-items: center; gap: 8px; padding: 10px 12px; border-radius: 10px; border: 1px solid rgba(255,255,255,.1); background: #0E0920; font-family: 'JetBrains Mono', monospace; font-size: 12px; color: #E9E5F5; animation-delay: 2.4000000000000004s"><span class="pl" style="width: 8px; height: 8px; border-radius: 50%; background: #EF4444"></span>Broken access control</div>
            </div>
            <div class="route-map" style="flex: none; display: flex; align-items: center">
              <div style="position: relative; width: 120px; height: 120px; display: flex; align-items: center; justify-content: center">
                <span class="ring" style="position: absolute; inset: 10px; border-radius: 50%; border: 2px solid #2DD4BF"></span>
                <div class="dz" style="width: 96px; height: 96px; border-radius: 50%; background: #241447; border: 1px solid #2DD4BF; box-shadow: 0 0 40px rgba(45,212,191,.35); display: flex; flex-direction: column; align-items: center; justify-content: center">
                  <img :src="markIcon" alt="" style="width: 34px; height: 34px" />
                  <span style="font-family: 'JetBrains Mono', monospace; font-size: 10px; color: #5EEAD4">AUTO-ROUTE</span>
                </div>
              </div>
              <div class="route-lines" style="position: relative; width: 180px; height: 526px">
                <svg class="si" width="180" height="526" viewBox="0 0 180 526" style="position: absolute; inset: 0" aria-hidden="true">
                  <path class="flow" d="M0 263 C90 263 90 59 180 59" fill="none" stroke="#2DD4BF" stroke-width="2" />
                  <path class="flow" d="M0 263 C90 263 90 195 180 195" fill="none" stroke="#FBBF24" stroke-width="2" />
                  <path class="flow" d="M0 263 C90 263 90 331 180 331" fill="none" stroke="#7B83EB" stroke-width="2" />
                  <path class="flow" d="M0 263 C90 263 90 467 180 467" fill="none" stroke="#EF4444" stroke-width="2" />
                </svg>
                <span class="pk" style="position: absolute; left: 0; top: 0; width: 9px; height: 9px; margin: -4.5px 0 0 -4.5px; border-radius: 50%; background: #2DD4BF; box-shadow: 0 0 12px #2DD4BF; offset-path: path('M0 263 C90 263 90 59 180 59'); animation-delay: 0.0s"></span>
                <span class="pk" style="position: absolute; left: 0; top: 0; width: 9px; height: 9px; margin: -4.5px 0 0 -4.5px; border-radius: 50%; background: #FBBF24; box-shadow: 0 0 12px #FBBF24; offset-path: path('M0 263 C90 263 90 195 180 195'); animation-delay: 0.6s"></span>
                <span class="pk" style="position: absolute; left: 0; top: 0; width: 9px; height: 9px; margin: -4.5px 0 0 -4.5px; border-radius: 50%; background: #7B83EB; box-shadow: 0 0 12px #7B83EB; offset-path: path('M0 263 C90 263 90 331 180 331'); animation-delay: 1.2s"></span>
                <span class="pk" style="position: absolute; left: 0; top: 0; width: 9px; height: 9px; margin: -4.5px 0 0 -4.5px; border-radius: 50%; background: #EF4444; box-shadow: 0 0 12px #EF4444; offset-path: path('M0 263 C90 263 90 467 180 467'); animation-delay: 1.7999999999999998s"></span>
              </div>
            </div>
            <div class="route-cards" style="flex: 1 1 380px; min-width: 0; display: grid; grid-template-rows: repeat(4, 118px); gap: 18px">
              <div class="lc lift" style="border: 1px solid rgba(255,255,255,.1); border-left: 3px solid #2DD4BF; background: #0E0920; border-radius: 14px; padding: 16px 18px; min-height: 118px; box-sizing: border-box">
                <div style="font-family: 'JetBrains Mono', monospace; font-size: 11px; color: #2DD4BF">INFRASTRUCTURE FOCUS</div>
                <div style="margin-top: 4px; font-size: 17px; font-weight: 700; color: #FFFFFF">Network Security</div>
                <div style="margin-top: 4px; font-size: 13px; line-height: 1.5; color: #B9B3D1">SSL/TLS weaknesses, exposed ports, insecure protocols, firewall rules and perimeter controls.</div>
                <div style="margin-top: 6px; font-family: 'JetBrains Mono', monospace; font-size: 10px; color: #8E88A8">SSL/TLS · FIREWALL · OPEN PORTS</div>
              </div>
              <div class="lc lift" style="border: 1px solid rgba(255,255,255,.1); border-left: 3px solid #FBBF24; background: #0E0920; border-radius: 14px; padding: 16px 18px; min-height: 118px; box-sizing: border-box">
                <div style="font-family: 'JetBrains Mono', monospace; font-size: 11px; color: #FBBF24">LIFECYCLE MANAGEMENT</div>
                <div style="margin-top: 4px; font-size: 17px; font-weight: 700; color: #FFFFFF">Patch Management</div>
                <div style="margin-top: 4px; font-size: 13px; line-height: 1.5; color: #B9B3D1">Missing security patches, outdated software and CVEs for which vendor fixes are available.</div>
                <div style="margin-top: 6px; font-family: 'JetBrains Mono', monospace; font-size: 10px; color: #8E88A8">CVE REMEDIATION · SOFTWARE UPDATES · OS PATCHES</div>
              </div>
              <div class="lc lift" style="border: 1px solid rgba(255,255,255,.1); border-left: 3px solid #7B83EB; background: #0E0920; border-radius: 14px; padding: 16px 18px; min-height: 118px; box-sizing: border-box">
                <div style="font-family: 'JetBrains Mono', monospace; font-size: 11px; color: #7B83EB">SYSTEM CONFIGURATION</div>
                <div style="margin-top: 4px; font-size: 17px; font-weight: 700; color: #FFFFFF">Configuration Management</div>
                <div style="margin-top: 4px; font-size: 13px; line-height: 1.5; color: #B9B3D1">Misconfigurations, weak settings, insecure defaults and system and service hardening.</div>
                <div style="margin-top: 6px; font-family: 'JetBrains Mono', monospace; font-size: 10px; color: #8E88A8">HARDENING · MISCONFIGURATIONS · DEFAULTS</div>
              </div>
              <div class="lc lift" style="border: 1px solid rgba(255,255,255,.1); border-left: 3px solid #EF4444; background: #0E0920; border-radius: 14px; padding: 16px 18px; min-height: 118px; box-sizing: border-box">
                <div style="font-family: 'JetBrains Mono', monospace; font-size: 11px; color: #EF4444">DESIGN &amp; ARCHITECTURE</div>
                <div style="margin-top: 4px; font-size: 17px; font-weight: 700; color: #FFFFFF">Architectural Flaw</div>
                <div style="margin-top: 4px; font-size: 13px; line-height: 1.5; color: #B9B3D1">Design-level weaknesses, authentication and authorization flaws, and structural risks.</div>
                <div style="margin-top: 6px; font-family: 'JetBrains Mono', monospace; font-size: 10px; color: #8E88A8">AUTHENTICATION · DESIGN REVIEW · RBAC</div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section style="max-width: 1260px; margin: 0 auto; padding: 104px 24px">
        <div style="display: flex; flex-wrap: wrap; gap: 48px; align-items: center">
          <div style="flex: 1 1 420px; min-width: 0">
            <div style="font-family: 'JetBrains Mono', monospace; font-size: 13px; letter-spacing: .14em; color: #2DD4BF">// CUSTOM TEAM CONFIGURATION</div>
            <h2 style="margin: 12px 0 0; font-family: 'Space Grotesk', sans-serif; font-size: clamp(32px, 4vw, 50px); line-height: 1.08; letter-spacing: -.02em; color: #FFFFFF">Align remediation teams with your organizational structure</h2>
            <p style="margin: 16px 0 0; max-width: 760px; font-size: 17px; line-height: 1.65; color: #B9B3D1">Retain the specialized teams, replace them, or supplement them with your own, structured by business unit, location, application or vendor.</p>
            <div style="margin-top: 26px; display: flex; flex-direction: column; gap: 14px">
              <div style="display: flex; align-items: center; gap: 12px; font-size: 16px; color: #FFFFFF"><span style="flex: none; width: 40px; height: 40px; border-radius: 10px; background: rgba(45,212,191,.12); color: #2DD4BF; display: flex; align-items: center; justify-content: center; font-family: 'JetBrains Mono', monospace; font-weight: 700">01</span>Define the team</div>
              <div style="display: flex; align-items: center; gap: 12px; font-size: 16px; color: #FFFFFF"><span style="flex: none; width: 40px; height: 40px; border-radius: 10px; background: rgba(45,212,191,.12); color: #2DD4BF; display: flex; align-items: center; justify-content: center; font-family: 'JetBrains Mono', monospace; font-weight: 700">02</span>Add internal and external members</div>
              <div style="display: flex; align-items: center; gap: 12px; font-size: 16px; color: #FFFFFF"><span style="flex: none; width: 40px; height: 40px; border-radius: 10px; background: rgba(45,212,191,.12); color: #2DD4BF; display: flex; align-items: center; justify-content: center; font-family: 'JetBrains Mono', monospace; font-weight: 700">03</span><span>Allocate vulnerability ownership<span style="display: block; margin-top: 3px; font-size: 13px; font-weight: 400; line-height: 1.5; color: #B9B3D1">Map the assets and vulnerabilities accordingly.</span></span></div>
            </div>
          </div>
          <div style="flex: 1 1 460px; min-width: 0">
            <div style="font-family: 'JetBrains Mono', monospace; font-size: 12px; color: #8E88A8; letter-spacing: .1em; margin-bottom: 12px">EXAMPLE TEAMS</div>
            <div style="display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 14px">
              <div class="lc lift" style="border: 1px solid rgba(45,212,191,.25); background: #0E0920; border-radius: 14px; padding: 18px">
                <div style="display: flex">
                  <span style="width: 26px; height: 26px; border-radius: 50%; background: #2DD4BF; border: 2px solid #0E0920; margin-left: 0px"></span>
                  <span style="width: 26px; height: 26px; border-radius: 50%; background: #7B83EB; border: 2px solid #0E0920; margin-left: -8px"></span>
                  <span style="width: 26px; height: 26px; border-radius: 50%; background: #FBBF24; border: 2px solid #0E0920; margin-left: -8px"></span>
                </div>
                <div style="margin-top: 12px; font-size: 16px; font-weight: 700; color: #FFFFFF">Finance Applications</div>
                <div style="margin-top: 2px; font-family: 'JetBrains Mono', monospace; font-size: 11px; color: #5EEAD4">BY APPLICATION</div>
              </div>
              <div class="lc lift" style="border: 1px solid rgba(45,212,191,.25); background: #0E0920; border-radius: 14px; padding: 18px">
                <div style="display: flex; gap: -6px">
                  <span style="width: 26px; height: 26px; border-radius: 50%; background: #2DD4BF; border: 2px solid #0E0920; margin-left: 0px"></span>
                  <span style="width: 26px; height: 26px; border-radius: 50%; background: #7B83EB; border: 2px solid #0E0920; margin-left: -8px"></span>
                  <span style="width: 26px; height: 26px; border-radius: 50%; background: #FBBF24; border: 2px solid #0E0920; margin-left: -8px"></span>
                </div>
                <div style="margin-top: 12px; font-size: 16px; font-weight: 700; color: #FFFFFF">Regional Data Centre</div>
                <div style="margin-top: 2px; font-family: 'JetBrains Mono', monospace; font-size: 11px; color: #5EEAD4">BY LOCATION</div>
              </div>
              <div class="lc lift" style="border: 1px solid rgba(45,212,191,.25); background: #0E0920; border-radius: 14px; padding: 18px">
                <div style="display: flex; gap: -6px">
                  <span style="width: 26px; height: 26px; border-radius: 50%; background: #2DD4BF; border: 2px solid #0E0920; margin-left: 0px"></span>
                  <span style="width: 26px; height: 26px; border-radius: 50%; background: #7B83EB; border: 2px solid #0E0920; margin-left: -8px"></span>
                  <span style="width: 26px; height: 26px; border-radius: 50%; background: #FBBF24; border: 2px solid #0E0920; margin-left: -8px"></span>
                </div>
                <div style="margin-top: 12px; font-size: 16px; font-weight: 700; color: #FFFFFF">Cloud Operations</div>
                <div style="margin-top: 2px; font-family: 'JetBrains Mono', monospace; font-size: 11px; color: #5EEAD4">BY BUSINESS UNIT</div>
              </div>
              <button type="button" @click="$refs.pageHeader.openAdminSignUpModal()" class="dash vf-btn" style="border-radius: 14px; padding: 18px; display: flex; align-items: center; justify-content: center; gap: 8px; font-size: 16px; font-weight: 600; color: #2DD4BF; min-height: 96px">+ Add a Team</button>
            </div>
          </div>
        </div>
      </section>
      <section class="dz" style="background: #241447; border-top: 1px solid rgba(45,212,191,.2); border-bottom: 1px solid rgba(45,212,191,.2)">
        <div style="max-width: 1260px; margin: 0 auto; padding: 104px 24px">
          <div style="text-align: center; max-width: 820px; margin: 0 auto">
            <div style="font-family: 'JetBrains Mono', monospace; font-size: 13px; letter-spacing: .14em; color: #2DD4BF">// HYBRID REMEDIATION DELIVERY</div>
            <h2 style="margin: 12px 0 0; font-family: 'Space Grotesk', sans-serif; font-size: clamp(32px, 4vw, 50px); line-height: 1.08; letter-spacing: -.02em; color: #FFFFFF">Automated where possible. Guided where necessary. Verified in every case.</h2>
          </div>
          <div style="margin-top: 44px; display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 300px), 1fr)); gap: 18px">
            <div class="lift" style="position: relative; overflow: hidden; border: 1px solid rgba(45,212,191,.25); border-top: 3px solid #2DD4BF; background: #1A1038; border-radius: 18px; padding: 26px">
              <div class="g" style="position: relative; margin: -26px -26px 20px; height: 160px; overflow: hidden; border-bottom: 1px solid rgba(45,212,191,.2); background-color: #0A0618; display: flex; align-items: center; justify-content: center; box-shadow: inset 0 0 60px rgba(45,212,191,.1)">
                <svg width="230" height="120" viewBox="0 0 230 120" aria-hidden="true">
                  <rect x="14" y="10" width="202" height="100" rx="8" fill="rgba(7,4,15,.8)" stroke="rgba(45,212,191,.4)" />
                  <g font-family="JetBrains Mono, monospace" font-size="10">
                    <text x="26" y="32" fill="#FFFFFF">$ python remediate.py --all</text>
                    <text class="ln" x="26" y="50" fill="#5EEAD4" style="animation-delay:.8s">→ host-01 … patched</text>
                    <text class="ln" x="26" y="66" fill="#5EEAD4" style="animation-delay:1.6s">→ host-02 … patched</text>
                    <text class="ln" x="26" y="82" fill="#5EEAD4" style="animation-delay:2.4s">→ host-03 … patched</text>
                    <text class="ln" x="26" y="100" fill="#86EFAC" style="animation-delay:3.2s">✓ done in 42s</text>
                  </g>
                </svg>
                <div class="scan"></div>
              </div>
              <h3 style="margin: 0 0 10px; font-size: 21px; color: #FFFFFF">Automated remediation</h3>
              <p style="margin: 0; font-size: 15px; line-height: 1.6; color: #D6D1E8">Downloadable Python scripts apply fixes rapidly and consistently across all affected assets.</p>
            </div>
            <div class="lift" style="position: relative; overflow: hidden; border: 1px solid rgba(45,212,191,.25); border-top: 3px solid #2DD4BF; background: #1A1038; border-radius: 18px; padding: 26px">
              <div class="g" style="position: relative; margin: -26px -26px 20px; height: 160px; overflow: hidden; border-bottom: 1px solid rgba(45,212,191,.2); background-color: #0A0618; display: flex; align-items: center; justify-content: center; box-shadow: inset 0 0 60px rgba(45,212,191,.1)">
                <svg width="230" height="120" viewBox="0 0 230 120" aria-hidden="true">
                  <g font-family="JetBrains Mono, monospace" font-size="11">
                    <rect x="30" y="14" width="16" height="16" rx="4" fill="none" stroke="#2DD4BF" stroke-width="1.5" />
                    <path class="draw" d="M33 22l4 4 7-8" fill="none" stroke="#22C55E" stroke-width="2.5" style="animation-delay:0.0s" />
                    <text x="56" y="26" fill="#D6D1E8">Step 1: Back up config</text>
                    <rect x="30" y="40" width="16" height="16" rx="4" fill="none" stroke="#2DD4BF" stroke-width="1.5" />
                    <path class="draw" d="M33 48l4 4 7-8" fill="none" stroke="#22C55E" stroke-width="2.5" style="animation-delay:0.6s" />
                    <text x="56" y="52" fill="#D6D1E8">Step 2: Apply hardening</text>
                    <rect x="30" y="66" width="16" height="16" rx="4" fill="none" stroke="#2DD4BF" stroke-width="1.5" />
                    <path class="draw" d="M33 74l4 4 7-8" fill="none" stroke="#22C55E" stroke-width="2.5" style="animation-delay:1.2s" />
                    <text x="56" y="78" fill="#D6D1E8">Step 3: Restart service</text>
                    <rect x="30" y="92" width="16" height="16" rx="4" fill="none" stroke="#2DD4BF" stroke-width="1.5" />
                    <path class="draw" d="M33 100l4 4 7-8" fill="none" stroke="#22C55E" stroke-width="2.5" style="animation-delay:1.7999999999999998s" />
                    <text x="56" y="104" fill="#D6D1E8">Step 4: Confirm change</text>
                  </g>
                </svg>
                <div class="scan"></div>
              </div>
              <h3 style="margin: 0 0 10px; font-size: 21px; color: #FFFFFF">Guided manual remediation</h3>
              <p style="margin: 0; font-size: 15px; line-height: 1.6; color: #D6D1E8">Clear, human-readable steps tailored to your technology stack, for changes that require manual execution or architectural consideration.</p>
            </div>
            <div class="lift" style="position: relative; overflow: hidden; border: 1px solid rgba(45,212,191,.25); border-top: 3px solid #2DD4BF; background: #1A1038; border-radius: 18px; padding: 26px">
              <div class="g" style="position: relative; margin: -26px -26px 20px; height: 160px; overflow: hidden; border-bottom: 1px solid rgba(45,212,191,.2); background-color: #0A0618; display: flex; align-items: center; justify-content: center; box-shadow: inset 0 0 60px rgba(45,212,191,.1)">
                <svg width="230" height="120" viewBox="0 0 230 120" aria-hidden="true">
                  <circle class="ring" cx="115" cy="58" r="38" fill="none" stroke="#2DD4BF" style="transform-box:fill-box;transform-origin:center" />
                  <path d="M115 20l32 13v23c0 22-14 34-32 40-18-6-32-18-32-40V33z" fill="rgba(45,212,191,.1)" stroke="#2DD4BF" stroke-width="2" />
                  <path class="draw" d="M100 58l10 10 20-22" fill="none" stroke="#22C55E" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round" />
                  <text x="115" y="114" font-family="JetBrains Mono, monospace" font-size="10" fill="#86EFAC" text-anchor="middle">VERIFIED · CLOSED</text>
                </svg>
                <div class="scan"></div>
              </div>
              <h3 style="margin: 0 0 10px; font-size: 21px; color: #FFFFFF">Expert validation</h3>
              <p style="margin: 0; font-size: 15px; line-height: 1.6; color: #D6D1E8">Security specialists verify the effectiveness of each fix before the vulnerability is formally closed.</p>
            </div>
          </div>
        </div>
      </section>
      <section style="max-width: 1260px; margin: 0 auto; padding: 104px 24px">
        <div class="dz" style="position: relative; overflow: hidden; border-radius: 28px; padding: 72px 48px; background: radial-gradient(ellipse at 50% 0%, #3A2270 0%, #241447 55%, #160C30 100%); border: 1px solid rgba(45,212,191,.45); box-shadow: 0 0 80px rgba(45,212,191,.18); text-align: center">
          <div class="g" style="position: absolute; inset: 0; opacity: .7"></div>
          <div class="scan"></div>
          <div style="position: relative">
            <div style="display: inline-flex; align-items: center; gap: 8px; font-family: 'JetBrains Mono', monospace; font-size: 14px; color: #5EEAD4; border: 1px solid rgba(45,212,191,.4); background: rgba(7,4,15,.5); padding: 8px 14px; border-radius: 8px">$ vaptfix experience --as admin<span class="cur" style="display: inline-block; width: 8px; height: 15px; background: #2DD4BF"></span></div>
            <h2 style="margin: 22px auto 0; max-width: 820px; font-family: 'Space Grotesk', sans-serif; font-size: clamp(34px, 4.4vw, 58px); line-height: 1.06; letter-spacing: -.02em; color: #FFFFFF">Move from vulnerability visibility to <span style="color: #2DD4BF; text-shadow: 0 0 30px rgba(45,212,191,.5)">verified closure.</span></h2>
            <p style="margin: 18px auto 0; max-width: 560px; font-size: 18px; line-height: 1.6; color: #E2DDF2">Step inside VAPTFIX as an Admin or a User and see exactly what you would be signing up for.</p>
            <div style="margin-top: 32px; display: flex; flex-wrap: wrap; gap: 14px; justify-content: center">
              <router-link to="/experience#admin" class="nb" style="display: inline-block; background: #2DD4BF; color: #07040F; font-weight: 700; font-size: 17px; padding: 17px 30px; border-radius: 12px">Experience as Admin →</router-link>
              <router-link to="/experience#user" style="display: inline-block; border: 1px solid rgba(255,255,255,.4); background: rgba(255,255,255,.06); color: #FFFFFF; font-weight: 600; font-size: 17px; padding: 17px 30px; border-radius: 12px">Experience as User</router-link>
            </div>
          </div>
        </div>
        <p style="margin: 22px 0 0; text-align: center; font-size: 12px; color: #6E6890">Slack is a trademark of Slack Technologies, LLC. Microsoft Teams is a trademark of Microsoft Corporation.</p>
      </section>
    </main>

    <Footer />
    <ThreatRadar @check="$refs.pageHeader.openAdminSignUpModal()" />
    <AdminSignUpModal ref="platformSignup" :show="false" @close="() => {}" />
  </div>
</template>

<script>
import Header from '@/components/admin-component/Header.vue';
import Footer from '@/components/admin-component/Footer.vue';
import ThreatRadar from '@/components/marketing/ThreatRadar.vue';
import AdminSignUpModal from '@/components/admin-component/AdminSignUpModal.vue';
import Swal from 'sweetalert2';
import TickIcon from '@/components/marketing/TickIcon.vue';
import markIcon from '@/assets/images/vaptfix-mark.svg';
import slackIcon from '@/assets/images/slack.png';
import teamsIcon from '@/assets/images/teams.png';
import googleWorkspaceIcon from '@/assets/images/google-workspace.svg';
import PageRain from '@/components/marketing/PageRain.vue';
import '@/assets/vfx.css';

const PAGE_TITLE = 'Features | VAPTFIX';
const PAGE_DESCRIPTION = 'VAPTFIX capabilities: a centralized vulnerability register, automated and guided remediation, SLA governance, continuous assessment, expert-validated mitigation, and vulnerability workflows inside Slack and Microsoft Teams.';

export default {
  name: 'FeaturesView',
  components: { ThreatRadar, PageRain, Header, Footer, AdminSignUpModal, TickIcon },
  data() {
    return {
      markIcon,
      slackIcon,
      teamsIcon,
      googleWorkspaceIcon,
      previousTitle: '',
      previousDescription: '',
    };
  },
  methods: {
    async preparePlatformSignup() {
      const modal = this.$refs.platformSignup;
      if (modal?.syncPlatformConnectionState) {
        await modal.syncPlatformConnectionState();
      }
      return modal;
    },
    async startSlackSignup() {
      const modal = await this.preparePlatformSignup();
      if (!modal?.startSlackLogin) return;
      if (modal.isSlackDisabled && !modal.slackConnected) {
        Swal.fire({
          icon: 'info',
          title: 'Microsoft Teams is already connected',
          text: 'Slack signup stays unavailable while Microsoft Teams is connected.',
          confirmButtonColor: '#241447',
        });
        return;
      }
      modal.startSlackLogin();
    },
    async startTeamsSignup() {
      const modal = await this.preparePlatformSignup();
      if (!modal?.startMicrosoftLogin) return;
      if (modal.isTeamsDisabled && !modal.teamsConnected) {
        Swal.fire({
          icon: 'info',
          title: 'Slack is already connected',
          text: 'Microsoft Teams signup stays unavailable while Slack is connected.',
          confirmButtonColor: '#241447',
        });
        return;
      }
      modal.startMicrosoftLogin();
    },
  },
  mounted() {
    this.previousTitle = document.title;
    document.title = PAGE_TITLE;
    const meta = document.querySelector('meta[name="description"]');
    if (meta) {
      this.previousDescription = meta.getAttribute('content') || '';
      meta.setAttribute('content', PAGE_DESCRIPTION);
    }
  },
  beforeUnmount() {
    if (this.previousTitle) document.title = this.previousTitle;
    const meta = document.querySelector('meta[name="description"]');
    if (meta && this.previousDescription) meta.setAttribute('content', this.previousDescription);
  },
};
</script>

<style scoped>
/* Lines fade in on this page instead of snapping in. */
.vfx .ln { animation: ln-fade 6s linear infinite; }
@keyframes ln-fade { 0%, 8% { opacity: 0; } 12%, 100% { opacity: 1; } }

.vfx .dash { border: 1px dashed rgba(45, 212, 191, .5); }

/* "Available on" chips in the hero. */
.vfx .avail {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 9px 14px;
  border: 1px solid rgba(255, 255, 255, .14);
  border-radius: 10px;
  background: #0E0920;
  color: var(--vfffffff, #fff);
  font-size: 14px;
  transition: border-color .2s;
}
.vfx button.avail:hover,
.vfx button.avail:focus-visible {
  border-color: #2dd4bf;
}

html.vf-light .vfx .avail { border-color: rgba(15, 23, 42, .14); }

/* The route lines only make sense beside the team cards. */
@media (max-width: 991px) {
  .vfx .route-map { width: 100%; justify-content: center; }
  .vfx .route-lines { display: none; }
  .vfx .route-cards { grid-template-rows: none !important; }
}

@media (prefers-reduced-motion: reduce) {
  .vfx .ln { animation: none; }
  .vfx .avail { transition: none; }
}
</style>
