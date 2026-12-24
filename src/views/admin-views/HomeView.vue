<template>
  <div>
    <Header ref="pageHeader" />

    <main class="vfx" style="position: relative; isolation: isolate">
      <PageRain />
      <!-- STATUS STRIP -->
      <div style="border-bottom: 1px solid rgba(45,212,191,.12); background: #0B0718; overflow: hidden; font-family: 'JetBrains Mono', monospace; font-size: 12px; color: #8E88A8">
        <div class="mq" style="padding: 9px 0; white-space: nowrap; gap: 48px">
          <span v-for="(s, sIndex) in strip" :key="sIndex"><span :style="{ color: s.c }">■</span> {{ s.t }}</span>
        </div>
      </div>
      <!-- HERO -->
      <section id="top" class="g" style="position: relative; overflow: hidden; border-bottom: 1px solid rgba(45,212,191,.12)">
        <MatrixRain aria-hidden="true" style="position: absolute; inset: 0; width: 100%; height: 100%; opacity: .55" />
        <div class="scan"></div>
        <div style="position: relative; max-width: 1260px; margin: 0 auto; padding: 96px 24px 104px; display: flex; flex-wrap: wrap; gap: 56px; align-items: center">
          <div class="up" style="flex: 1 1 500px; min-width: 0">
            <div style="display: inline-flex; align-items: center; gap: 8px; border: 1px solid rgba(45,212,191,.4); background: rgba(45,212,191,.06); color: #5EEAD4; font-size: 13px; padding: 7px 14px; border-radius: 999px; margin-bottom: 28px; font-family: 'JetBrains Mono', monospace"><span class="pl" style="width: 7px; height: 7px; border-radius: 50%; background: #22C55E"></span>Vetted, tested security. Trusted by experts.</div>
            <h1 style="margin: 0; font-family: 'Space Grotesk', sans-serif; font-size: clamp(46px, 6.2vw, 80px); line-height: 1.02; letter-spacing: -.03em; color: #FFFFFF">Turn <span class="gl" data-t="Vulnerabilities">Vulnerabilities</span> into <span style="color: #2DD4BF; text-shadow: 0 0 30px rgba(45,212,191,.45)">Verified Remediation.</span></h1>
            <p style="margin: 28px 0 0; font-size: 18px; line-height: 1.65; color: #B9B3D1; max-width: 580px">VAPTFIX transforms vulnerability findings into actionable, AI-powered remediation plans. Your team reviews, approves, and executes fixes directly through the VAPTFIX website, Slack, Microsoft Teams, or Google Workspace—all while maintaining a clear, traceable audit trail.</p>
            <div style="display: flex; flex-wrap: wrap; gap: 14px; margin-top: 36px">
              <button type="button" @click="openGetStarted" class="vf-btn" style="background: #2DD4BF; color: #07040F; font-weight: 600; font-size: 16px; padding: 16px 26px; border-radius: 12px; box-shadow: 0 0 30px rgba(45,212,191,.35)">Get Started →</button>
              <button type="button" @click="openDemo" style="cursor: pointer; border: 1px solid rgba(255,255,255,.22); background: rgba(255,255,255,.03); color: #FFFFFF; font: 500 16px Inter, sans-serif; padding: 16px 26px; border-radius: 12px">Experience VAPTFIX</button>
            </div>
            <div style="display: flex; flex-wrap: wrap; gap: 10px; margin-top: 36px; font-family: 'JetBrains Mono', monospace; font-size: 12px; color: #8E88A8">
              <span style="border: 1px solid rgba(255,255,255,.1); padding: 6px 10px; border-radius: 6px">WEB</span>
              <span style="border: 1px solid rgba(255,255,255,.1); padding: 6px 10px; border-radius: 6px">SLACK</span>
              <span style="border: 1px solid rgba(255,255,255,.1); padding: 6px 10px; border-radius: 6px">MICROSOFT TEAMS</span>
              <span style="border: 1px solid rgba(255,255,255,.1); padding: 6px 10px; border-radius: 6px">GOOGLE WORKSPACE</span>
              <span style="border: 1px solid rgba(255,255,255,.1); padding: 6px 10px; border-radius: 6px">AUDIT TRAIL</span>
            </div>
          </div>
          <div class="up d2" style="flex: 1 1 460px; min-width: 0; display: flex; flex-direction: column; gap: 16px">
            <div style="background: rgba(10,6,22,.92); border: 1px solid rgba(45,212,191,.3); border-radius: 16px; overflow: hidden; box-shadow: 0 0 60px rgba(45,212,191,.12), 0 40px 100px rgba(0,0,0,.6)">
              <div style="display: flex; align-items: center; gap: 7px; padding: 11px 16px; border-bottom: 1px solid rgba(45,212,191,.15); font-family: 'JetBrains Mono', monospace; font-size: 12px; color: #8E88A8">
                <span style="width: 10px; height: 10px; border-radius: 50%; background: #EF4444"></span>
                <span style="width: 10px; height: 10px; border-radius: 50%; background: #FBBF24"></span>
                <span style="width: 10px; height: 10px; border-radius: 50%; background: #22C55E"></span>
                <span style="margin-left: 8px">vaptfix@soc:~</span>
              </div>
              <div style="padding: 18px 20px; min-height: 232px; font-family: 'JetBrains Mono', monospace; font-size: 13px; line-height: 1.75">
                <div v-for="(l, lIndex) in term" :key="lIndex" style="white-space: pre-wrap" :style="{ color: l.c }">{{ l.t }}</div>
                <span class="cur" style="display: inline-block; width: 8px; height: 15px; background: #2DD4BF; vertical-align: middle"></span>
              </div>
            </div>
            <div style="display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 10px">
              <div style="border: 1px solid rgba(180,35,24,.45); background: rgba(180,35,24,.1); border-radius: 12px; padding: 12px 14px">
                <div style="font-family: 'Space Grotesk', sans-serif; font-size: 26px; font-weight: 700; color: var(--vf-sev-critical)">18</div>
                <div style="font-size: 12px; color: #C9C3DE">Critical</div>
              </div>
              <div style="border: 1px solid rgba(220,38,38,.45); background: rgba(220,38,38,.1); border-radius: 12px; padding: 12px 14px">
                <div style="font-family: 'Space Grotesk', sans-serif; font-size: 26px; font-weight: 700; color: var(--vf-sev-high)">11</div>
                <div style="font-size: 12px; color: #C9C3DE">High</div>
              </div>
              <div style="border: 1px solid rgba(245,158,11,.45); background: rgba(245,158,11,.1); border-radius: 12px; padding: 12px 14px">
                <div style="font-family: 'Space Grotesk', sans-serif; font-size: 26px; font-weight: 700; color: var(--vf-sev-medium)">18</div>
                <div style="font-size: 12px; color: #C9C3DE">Medium</div>
              </div>
              <div style="border: 1px solid rgba(16,185,129,.45); background: rgba(16,185,129,.1); border-radius: 12px; padding: 12px 14px">
                <div style="font-family: 'Space Grotesk', sans-serif; font-size: 26px; font-weight: 700; color: var(--vf-sev-low)">4</div>
                <div style="font-size: 12px; color: #C9C3DE">Low</div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <!-- VALUE MARQUEE -->
      <section aria-label="Why VAPTFIX" style="padding: 56px 0; overflow: hidden; border-bottom: 1px solid rgba(45,212,191,.12)">
        <div class="mq">
          <div class="lift" style="position: relative; overflow: hidden; flex: none; width: 340px; box-sizing: border-box; border: 1px solid rgba(45,212,191,.18); background: #0E0920; border-radius: 16px; padding: 22px">
            <div class="shim" style="position: absolute; left: 0; right: 0; top: 0; height: 2px"></div>
            <div style="display: flex; align-items: center; gap: 14px">
              <div class="g" style="flex: none; width: 72px; height: 72px; border-radius: 14px; background-color: #0A0618; border: 1px solid rgba(45,212,191,.25); display: flex; align-items: center; justify-content: center; box-shadow: inset 0 0 24px rgba(45,212,191,.12)">
                <svg width="64" height="64" viewBox="0 0 64 64" aria-hidden="true">
                  <g fill="#EF4444">
                    <circle class="pl" cx="12" cy="14" r="3" />
                    <circle class="pl" cx="50" cy="10" r="3" style="animation-delay:.3s" />
                    <circle class="pl" cx="20" cy="40" r="3" style="animation-delay:.6s" />
                  </g>
                  <path class="flow" d="M12 14 Q32 30 20 40 T52 52" fill="none" stroke="#2DD4BF" stroke-width="2" />
                  <circle cx="52" cy="52" r="5" fill="#2DD4BF" />
                </svg>
              </div>
              <div style="font-family: 'JetBrains Mono', monospace; font-size: 12px; color: #2DD4BF">01 / CLARITY</div>
            </div>
            <h3 style="margin: 16px 0 8px; font-size: 18px; color: #FFFFFF">From Chaos to Clarity</h3>
            <p style="margin: 0; font-size: 14px; line-height: 1.6; color: #B9B3D1">VAPTFIX turns vulnerability chaos into a clear chain of accountability — your CISO knows the risk, your teams know their role, and your auditors know the numbers.</p>
          </div>
          <div class="lift" style="position: relative; overflow: hidden; flex: none; width: 340px; box-sizing: border-box; border: 1px solid rgba(45,212,191,.18); background: #0E0920; border-radius: 16px; padding: 22px">
            <div class="shim" style="position: absolute; left: 0; right: 0; top: 0; height: 2px"></div>
            <div style="display: flex; align-items: center; gap: 14px">
              <div class="g" style="flex: none; width: 72px; height: 72px; border-radius: 14px; background-color: #0A0618; border: 1px solid rgba(45,212,191,.25); display: flex; align-items: center; justify-content: center; box-shadow: inset 0 0 24px rgba(45,212,191,.12)">
                <svg width="64" height="64" viewBox="0 0 64 64" aria-hidden="true">
                  <circle class="spin" cx="25" cy="32" r="14" fill="none" stroke="#2DD4BF" stroke-width="2.5" stroke-dasharray="20 8" />
                  <circle class="spinr" cx="39" cy="32" r="14" fill="none" stroke="#7B83EB" stroke-width="2.5" stroke-dasharray="20 8" />
                </svg>
              </div>
              <div style="font-family: 'JetBrains Mono', monospace; font-size: 12px; color: #2DD4BF">02 / PARTNERSHIP</div>
            </div>
            <h3 style="margin: 16px 0 8px; font-size: 18px; color: #FFFFFF">Not a Project. A Partnership.</h3>
            <p style="margin: 0; font-size: 14px; line-height: 1.6; color: #B9B3D1">Most tools scan and walk away. VAPTFIX stays — scanning, remediating, escalating, and even building compensatory controls until every vulnerability is closed.</p>
          </div>
          <div class="lift" style="position: relative; overflow: hidden; flex: none; width: 340px; box-sizing: border-box; border: 1px solid rgba(45,212,191,.18); background: #0E0920; border-radius: 16px; padding: 22px">
            <div class="shim" style="position: absolute; left: 0; right: 0; top: 0; height: 2px"></div>
            <div style="display: flex; align-items: center; gap: 14px">
              <div class="g" style="flex: none; width: 72px; height: 72px; border-radius: 14px; background-color: #0A0618; border: 1px solid rgba(45,212,191,.25); display: flex; align-items: center; justify-content: center; box-shadow: inset 0 0 24px rgba(45,212,191,.12)">
                <svg width="64" height="64" viewBox="0 0 64 64" aria-hidden="true">
                  <path d="M16 8h24l10 10v38H16z" fill="rgba(45,212,191,.08)" stroke="#2DD4BF" stroke-width="2" />
                  <path d="M22 22h18M22 30h22M22 38h14" stroke="rgba(255,255,255,.4)" stroke-width="2" />
                  <path class="draw" d="M34 48l5 5 10-12" fill="none" stroke="#22C55E" stroke-width="3" stroke-linecap="round" />
                </svg>
              </div>
              <div style="font-family: 'JetBrains Mono', monospace; font-size: 12px; color: #2DD4BF">03 / COMPLIANCE</div>
            </div>
            <h3 style="margin: 16px 0 8px; font-size: 18px; color: #FFFFFF">The Regulator's Ready Report</h3>
            <p style="margin: 0; font-size: 14px; line-height: 1.6; color: #B9B3D1">From discovery to compliance report in one platform — VAPTFIX gives you audit-ready vulnerability documentation the moment your regulator asks for it.</p>
          </div>
          <div class="lift" style="position: relative; overflow: hidden; flex: none; width: 340px; box-sizing: border-box; border: 1px solid rgba(45,212,191,.18); background: #0E0920; border-radius: 16px; padding: 22px">
            <div class="shim" style="position: absolute; left: 0; right: 0; top: 0; height: 2px"></div>
            <div style="display: flex; align-items: center; gap: 14px">
              <div class="g" style="flex: none; width: 72px; height: 72px; border-radius: 14px; background-color: #0A0618; border: 1px solid rgba(45,212,191,.25); display: flex; align-items: center; justify-content: center; box-shadow: inset 0 0 24px rgba(45,212,191,.12)">
                <svg width="64" height="64" viewBox="0 0 64 64" aria-hidden="true">
                  <path class="zap" d="M36 6L16 36h14l-4 22 22-32H34z" fill="rgba(251,191,36,.2)" stroke="#FBBF24" stroke-width="2" stroke-linejoin="round" />
                  <path class="flow" d="M4 22h8M2 32h10M6 42h6" stroke="#2DD4BF" stroke-width="2" />
                </svg>
              </div>
              <div style="font-family: 'JetBrains Mono', monospace; font-size: 12px; color: #2DD4BF">04 / SPEED</div>
            </div>
            <h3 style="margin: 16px 0 8px; font-size: 18px; color: #FFFFFF">Fix It Faster. Prove It Faster.</h3>
            <p style="margin: 0; font-size: 14px; line-height: 1.6; color: #B9B3D1">Your IT team gets exact remediation steps and human support. Your CISO gets real-time fix timelines. Your auditors get the evidence. Everyone wins.</p>
          </div>
          <div class="lift" style="position: relative; overflow: hidden; flex: none; width: 340px; box-sizing: border-box; border: 1px solid rgba(45,212,191,.18); background: #0E0920; border-radius: 16px; padding: 22px">
            <div class="shim" style="position: absolute; left: 0; right: 0; top: 0; height: 2px"></div>
            <div style="display: flex; align-items: center; gap: 14px">
              <div class="g" style="flex: none; width: 72px; height: 72px; border-radius: 14px; background-color: #0A0618; border: 1px solid rgba(45,212,191,.25); display: flex; align-items: center; justify-content: center; box-shadow: inset 0 0 24px rgba(45,212,191,.12)">
                <svg width="64" height="64" viewBox="0 0 64 64" aria-hidden="true">
                  <path d="M8 12h48v30H26l-10 10V42H8z" fill="rgba(45,212,191,.08)" stroke="#2DD4BF" stroke-width="2" stroke-linejoin="round" />
                  <g fill="#5EEAD4">
                    <circle class="dot3" cx="22" cy="27" r="3.5" />
                    <circle class="dot3" cx="32" cy="27" r="3.5" style="animation-delay:.15s" />
                    <circle class="dot3" cx="42" cy="27" r="3.5" style="animation-delay:.3s" />
                  </g>
                </svg>
              </div>
              <div style="font-family: 'JetBrains Mono', monospace; font-size: 12px; color: #2DD4BF">05 / COLLABORATION</div>
            </div>
            <h3 style="margin: 16px 0 8px; font-size: 18px; color: #FFFFFF">Assign It in Slack, Teams or Google Workspace. Track It to Done.</h3>
            <p style="margin: 0; font-size: 14px; line-height: 1.6; color: #B9B3D1">VAPTFIX meets your teams where they already work — assign vulnerabilities via Slack, Microsoft Teams or Google Workspace, and track every fix to closure, whether it's your engineer or a third-party vendor.</p>
          </div>
          <div class="lift" style="position: relative; overflow: hidden; flex: none; width: 340px; box-sizing: border-box; border: 1px solid rgba(45,212,191,.18); background: #0E0920; border-radius: 16px; padding: 22px">
            <div class="shim" style="position: absolute; left: 0; right: 0; top: 0; height: 2px"></div>
            <div style="display: flex; align-items: center; gap: 14px">
              <div class="g" style="flex: none; width: 72px; height: 72px; border-radius: 14px; background-color: #0A0618; border: 1px solid rgba(45,212,191,.25); display: flex; align-items: center; justify-content: center; box-shadow: inset 0 0 24px rgba(45,212,191,.12)">
                <svg width="64" height="64" viewBox="0 0 64 64" aria-hidden="true">
                  <rect x="10" y="8" width="44" height="48" rx="6" fill="rgba(45,212,191,.06)" stroke="rgba(45,212,191,.5)" stroke-width="2" />
                  <g font-family="JetBrains Mono, monospace" font-size="7" fill="#86EFAC">
                    <text class="dot3" x="16" y="22">✓ owner</text>
                    <text class="dot3" x="16" y="34" style="animation-delay:.3s">✓ time</text>
                    <text class="dot3" x="16" y="46" style="animation-delay:.6s">✓ proof</text>
                  </g>
                </svg>
              </div>
              <div style="font-family: 'JetBrains Mono', monospace; font-size: 12px; color: #2DD4BF">06 / EVIDENCE</div>
            </div>
            <h3 style="margin: 16px 0 8px; font-size: 18px; color: #FFFFFF">Evidence That Holds Up</h3>
            <p style="margin: 0; font-size: 14px; line-height: 1.6; color: #B9B3D1">Every remediation tracked with owners and timestamps — audit trails stay complete without extra spreadsheets.</p>
          </div>
          <div class="lift" style="position: relative; overflow: hidden; flex: none; width: 340px; box-sizing: border-box; border: 1px solid rgba(45,212,191,.18); background: #0E0920; border-radius: 16px; padding: 22px">
            <div class="shim" style="position: absolute; left: 0; right: 0; top: 0; height: 2px"></div>
            <div style="display: flex; align-items: center; gap: 14px">
              <div class="g" style="flex: none; width: 72px; height: 72px; border-radius: 14px; background-color: #0A0618; border: 1px solid rgba(45,212,191,.25); display: flex; align-items: center; justify-content: center; box-shadow: inset 0 0 24px rgba(45,212,191,.12)">
                <svg width="64" height="64" viewBox="0 0 64 64" aria-hidden="true">
                  <g fill="#EF4444">
                    <circle class="pl" cx="12" cy="14" r="3" />
                    <circle class="pl" cx="50" cy="10" r="3" style="animation-delay:.3s" />
                    <circle class="pl" cx="20" cy="40" r="3" style="animation-delay:.6s" />
                  </g>
                  <path class="flow" d="M12 14 Q32 30 20 40 T52 52" fill="none" stroke="#2DD4BF" stroke-width="2" />
                  <circle cx="52" cy="52" r="5" fill="#2DD4BF" />
                </svg>
              </div>
              <div style="font-family: 'JetBrains Mono', monospace; font-size: 12px; color: #2DD4BF">01 / CLARITY</div>
            </div>
            <h3 style="margin: 16px 0 8px; font-size: 18px; color: #FFFFFF">From Chaos to Clarity</h3>
            <p style="margin: 0; font-size: 14px; line-height: 1.6; color: #B9B3D1">VAPTFIX turns vulnerability chaos into a clear chain of accountability — your CISO knows the risk, your teams know their role, and your auditors know the numbers.</p>
          </div>
          <div class="lift" style="position: relative; overflow: hidden; flex: none; width: 340px; box-sizing: border-box; border: 1px solid rgba(45,212,191,.18); background: #0E0920; border-radius: 16px; padding: 22px">
            <div class="shim" style="position: absolute; left: 0; right: 0; top: 0; height: 2px"></div>
            <div style="display: flex; align-items: center; gap: 14px">
              <div class="g" style="flex: none; width: 72px; height: 72px; border-radius: 14px; background-color: #0A0618; border: 1px solid rgba(45,212,191,.25); display: flex; align-items: center; justify-content: center; box-shadow: inset 0 0 24px rgba(45,212,191,.12)">
                <svg width="64" height="64" viewBox="0 0 64 64" aria-hidden="true">
                  <circle class="spin" cx="25" cy="32" r="14" fill="none" stroke="#2DD4BF" stroke-width="2.5" stroke-dasharray="20 8" />
                  <circle class="spinr" cx="39" cy="32" r="14" fill="none" stroke="#7B83EB" stroke-width="2.5" stroke-dasharray="20 8" />
                </svg>
              </div>
              <div style="font-family: 'JetBrains Mono', monospace; font-size: 12px; color: #2DD4BF">02 / PARTNERSHIP</div>
            </div>
            <h3 style="margin: 16px 0 8px; font-size: 18px; color: #FFFFFF">Not a Project. A Partnership.</h3>
            <p style="margin: 0; font-size: 14px; line-height: 1.6; color: #B9B3D1">Most tools scan and walk away. VAPTFIX stays — scanning, remediating, escalating, and even building compensatory controls until every vulnerability is closed.</p>
          </div>
          <div class="lift" style="position: relative; overflow: hidden; flex: none; width: 340px; box-sizing: border-box; border: 1px solid rgba(45,212,191,.18); background: #0E0920; border-radius: 16px; padding: 22px">
            <div class="shim" style="position: absolute; left: 0; right: 0; top: 0; height: 2px"></div>
            <div style="display: flex; align-items: center; gap: 14px">
              <div class="g" style="flex: none; width: 72px; height: 72px; border-radius: 14px; background-color: #0A0618; border: 1px solid rgba(45,212,191,.25); display: flex; align-items: center; justify-content: center; box-shadow: inset 0 0 24px rgba(45,212,191,.12)">
                <svg width="64" height="64" viewBox="0 0 64 64" aria-hidden="true">
                  <path d="M16 8h24l10 10v38H16z" fill="rgba(45,212,191,.08)" stroke="#2DD4BF" stroke-width="2" />
                  <path d="M22 22h18M22 30h22M22 38h14" stroke="rgba(255,255,255,.4)" stroke-width="2" />
                  <path class="draw" d="M34 48l5 5 10-12" fill="none" stroke="#22C55E" stroke-width="3" stroke-linecap="round" />
                </svg>
              </div>
              <div style="font-family: 'JetBrains Mono', monospace; font-size: 12px; color: #2DD4BF">03 / COMPLIANCE</div>
            </div>
            <h3 style="margin: 16px 0 8px; font-size: 18px; color: #FFFFFF">The Regulator's Ready Report</h3>
            <p style="margin: 0; font-size: 14px; line-height: 1.6; color: #B9B3D1">From discovery to compliance report in one platform — VAPTFIX gives you audit-ready vulnerability documentation the moment your regulator asks for it.</p>
          </div>
          <div class="lift" style="position: relative; overflow: hidden; flex: none; width: 340px; box-sizing: border-box; border: 1px solid rgba(45,212,191,.18); background: #0E0920; border-radius: 16px; padding: 22px">
            <div class="shim" style="position: absolute; left: 0; right: 0; top: 0; height: 2px"></div>
            <div style="display: flex; align-items: center; gap: 14px">
              <div class="g" style="flex: none; width: 72px; height: 72px; border-radius: 14px; background-color: #0A0618; border: 1px solid rgba(45,212,191,.25); display: flex; align-items: center; justify-content: center; box-shadow: inset 0 0 24px rgba(45,212,191,.12)">
                <svg width="64" height="64" viewBox="0 0 64 64" aria-hidden="true">
                  <path class="zap" d="M36 6L16 36h14l-4 22 22-32H34z" fill="rgba(251,191,36,.2)" stroke="#FBBF24" stroke-width="2" stroke-linejoin="round" />
                  <path class="flow" d="M4 22h8M2 32h10M6 42h6" stroke="#2DD4BF" stroke-width="2" />
                </svg>
              </div>
              <div style="font-family: 'JetBrains Mono', monospace; font-size: 12px; color: #2DD4BF">04 / SPEED</div>
            </div>
            <h3 style="margin: 16px 0 8px; font-size: 18px; color: #FFFFFF">Fix It Faster. Prove It Faster.</h3>
            <p style="margin: 0; font-size: 14px; line-height: 1.6; color: #B9B3D1">Your IT team gets exact remediation steps and human support. Your CISO gets real-time fix timelines. Your auditors get the evidence. Everyone wins.</p>
          </div>
          <div class="lift" style="position: relative; overflow: hidden; flex: none; width: 340px; box-sizing: border-box; border: 1px solid rgba(45,212,191,.18); background: #0E0920; border-radius: 16px; padding: 22px">
            <div class="shim" style="position: absolute; left: 0; right: 0; top: 0; height: 2px"></div>
            <div style="display: flex; align-items: center; gap: 14px">
              <div class="g" style="flex: none; width: 72px; height: 72px; border-radius: 14px; background-color: #0A0618; border: 1px solid rgba(45,212,191,.25); display: flex; align-items: center; justify-content: center; box-shadow: inset 0 0 24px rgba(45,212,191,.12)">
                <svg width="64" height="64" viewBox="0 0 64 64" aria-hidden="true">
                  <path d="M8 12h48v30H26l-10 10V42H8z" fill="rgba(45,212,191,.08)" stroke="#2DD4BF" stroke-width="2" stroke-linejoin="round" />
                  <g fill="#5EEAD4">
                    <circle class="dot3" cx="22" cy="27" r="3.5" />
                    <circle class="dot3" cx="32" cy="27" r="3.5" style="animation-delay:.15s" />
                    <circle class="dot3" cx="42" cy="27" r="3.5" style="animation-delay:.3s" />
                  </g>
                </svg>
              </div>
              <div style="font-family: 'JetBrains Mono', monospace; font-size: 12px; color: #2DD4BF">05 / COLLABORATION</div>
            </div>
            <h3 style="margin: 16px 0 8px; font-size: 18px; color: #FFFFFF">Assign It in Slack, Teams or Google Workspace. Track It to Done.</h3>
            <p style="margin: 0; font-size: 14px; line-height: 1.6; color: #B9B3D1">VAPTFIX meets your teams where they already work — assign vulnerabilities via Slack, Microsoft Teams or Google Workspace, and track every fix to closure, whether it's your engineer or a third-party vendor.</p>
          </div>
          <div class="lift" style="position: relative; overflow: hidden; flex: none; width: 340px; box-sizing: border-box; border: 1px solid rgba(45,212,191,.18); background: #0E0920; border-radius: 16px; padding: 22px">
            <div class="shim" style="position: absolute; left: 0; right: 0; top: 0; height: 2px"></div>
            <div style="display: flex; align-items: center; gap: 14px">
              <div class="g" style="flex: none; width: 72px; height: 72px; border-radius: 14px; background-color: #0A0618; border: 1px solid rgba(45,212,191,.25); display: flex; align-items: center; justify-content: center; box-shadow: inset 0 0 24px rgba(45,212,191,.12)">
                <svg width="64" height="64" viewBox="0 0 64 64" aria-hidden="true">
                  <rect x="10" y="8" width="44" height="48" rx="6" fill="rgba(45,212,191,.06)" stroke="rgba(45,212,191,.5)" stroke-width="2" />
                  <g font-family="JetBrains Mono, monospace" font-size="7" fill="#86EFAC">
                    <text class="dot3" x="16" y="22">✓ owner</text>
                    <text class="dot3" x="16" y="34" style="animation-delay:.3s">✓ time</text>
                    <text class="dot3" x="16" y="46" style="animation-delay:.6s">✓ proof</text>
                  </g>
                </svg>
              </div>
              <div style="font-family: 'JetBrains Mono', monospace; font-size: 12px; color: #2DD4BF">06 / EVIDENCE</div>
            </div>
            <h3 style="margin: 16px 0 8px; font-size: 18px; color: #FFFFFF">Evidence That Holds Up</h3>
            <p style="margin: 0; font-size: 14px; line-height: 1.6; color: #B9B3D1">Every remediation tracked with owners and timestamps — audit trails stay complete without extra spreadsheets.</p>
          </div>
        </div>
      </section>
      <!-- NVIDIA -->
      <section style="max-width: 1260px; margin: 0 auto; padding: 56px 24px 0">
        <div class="rv" style="display: flex; flex-wrap: wrap; gap: 20px; align-items: center; justify-content: space-between; border: 1px solid rgba(118,185,0,.35); background: rgba(118,185,0,.05); border-radius: 18px; padding: 24px 28px">
          <div class="nvidia-row" style="display: flex; gap: 18px; align-items: center; flex: 1 1 520px; min-width: 0">
            <img :src="nvidiaBadge" alt="NVIDIA Inception Program" style="flex: none; width: 150px; height: 56px; object-fit: contain; background: #FFFFFF; border-radius: 10px; padding: 4px" />
            <div>
              <div style="font-size: 17px; font-weight: 600; color: #FFFFFF">NVIDIA Inception Program Member</div>
              <div style="margin-top: 4px; font-size: 14px; line-height: 1.55; color: #B9B3D1">VAPTFIX and its parent company Secureitabservices Inc are members of the NVIDIA Inception program, supporting AI-assisted vulnerability triage, remediation, and security operations.</div>
            </div>
          </div>
          <router-link to="/nvidia-inception" style="color: #9BD34A; font-weight: 600; font-size: 15px">Learn more →</router-link>
        </div>
      </section>
      <!-- PROBLEM -->
      <section style="max-width: 1260px; margin: 0 auto; padding: 104px 24px">
        <div class="rv" style="max-width: 760px">
          <div style="font-family: 'JetBrains Mono', monospace; font-size: 13px; letter-spacing: .14em; color: #F87171">// THE PROBLEM</div>
          <h2 style="margin: 12px 0 0; font-family: 'Space Grotesk', sans-serif; font-size: clamp(34px, 4.2vw, 52px); line-height: 1.08; letter-spacing: -.02em; color: #FFFFFF">Why post VAPT Remediation is <span class="gl" data-t="broken" style="color: #F87171">broken</span></h2>
          <p style="margin: 16px 0 0; font-size: 17px; line-height: 1.65; color: #B9B3D1">Most cybersecurity teams run a VAPT exercise and stop at the report. But what happens after the vulnerabilities are discovered? They sit in spreadsheets, lost in handoffs, or ignored in long development cycles.</p>
        </div>
        <div style="margin-top: 44px; display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 280px), 1fr)); gap: 16px">
          <div class="rv lift" style="border: 1px solid rgba(239,68,68,.25); background: linear-gradient(180deg, rgba(239,68,68,.07), rgba(14,9,32,1) 60%); border-radius: 18px; padding: 26px; overflow: hidden">
            <div style="position: relative; margin: -26px -26px 20px; height: 150px; overflow: hidden; border-radius: 18px 18px 0 0; border-bottom: 1px solid rgba(239,68,68,.25); background-color: #12070F; background-image: linear-gradient(rgba(239,68,68,.07) 1px,transparent 1px),linear-gradient(90deg,rgba(239,68,68,.07) 1px,transparent 1px); background-size: 22px 22px; display: flex; align-items: center; justify-content: center; box-shadow: inset 0 0 60px rgba(239,68,68,.12)">
              <svg width="220" height="120" viewBox="0 0 220 120" aria-hidden="true">
                <g fill="none" stroke="rgba(255,255,255,.35)" stroke-width="1.5" stroke-dasharray="3 3">
                  <circle cx="40" cy="86" r="14" />
                  <circle cx="110" cy="86" r="14" />
                  <circle cx="180" cy="86" r="14" />
                </g>
                <g font-family="JetBrains Mono, monospace" font-size="14" fill="#F87171" text-anchor="middle">
                  <text class="pl" x="40" y="91">?</text>
                  <text class="pl" x="110" y="91" style="animation-delay:.5s">?</text>
                  <text class="pl" x="180" y="91" style="animation-delay:1s">?</text>
                </g>
                <g class="bnc" style="transform-box: fill-box; transform-origin: center">
                  <rect x="88" y="22" width="44" height="30" rx="5" fill="rgba(239,68,68,.18)" stroke="#EF4444" stroke-width="1.5" />
                  <text x="110" y="42" font-family="JetBrains Mono, monospace" font-size="13" font-weight="700" fill="#FCA5A5" text-anchor="middle">CVE</text>
                </g>
                <text x="110" y="114" font-family="JetBrains Mono, monospace" font-size="10" fill="#8E88A8" text-anchor="middle">owner: unassigned</text>
              </svg>
              <div class="scan" style="background: linear-gradient(180deg,transparent,rgba(239,68,68,.12),transparent)"></div>
            </div>
            <div style="font-family: 'JetBrains Mono', monospace; font-size: 12px; color: #F87171">ERR_01</div>
            <h3 style="margin: 12px 0 10px; font-size: 20px; color: #FFFFFF">No clear ownership</h3>
            <p style="margin: 0; font-size: 15px; line-height: 1.6; color: #B9B3D1">Vulnerabilities are discovered but no one is assigned to fix them. Without clear ownership, critical issues slip through the cracks indefinitely.</p>
          </div>
          <div class="rv lift" style="border: 1px solid rgba(239,68,68,.25); background: linear-gradient(180deg, rgba(239,68,68,.07), rgba(14,9,32,1) 60%); border-radius: 18px; padding: 26px; overflow: hidden">
            <div style="position: relative; margin: -26px -26px 20px; height: 150px; overflow: hidden; border-radius: 18px 18px 0 0; border-bottom: 1px solid rgba(239,68,68,.25); background-color: #12070F; background-image: linear-gradient(rgba(239,68,68,.07) 1px,transparent 1px),linear-gradient(90deg,rgba(239,68,68,.07) 1px,transparent 1px); background-size: 22px 22px; display: flex; align-items: center; justify-content: center; box-shadow: inset 0 0 60px rgba(239,68,68,.12)">
              <svg width="220" height="120" viewBox="0 0 220 120" aria-hidden="true">
                <rect x="62" y="10" width="96" height="100" rx="6" fill="rgba(255,255,255,.03)" stroke="rgba(255,255,255,.3)" stroke-width="1.5" />
                <g stroke-width="3" stroke-linecap="round">
                  <path d="M76 30h56" stroke="rgba(255,255,255,.35)" />
                  <path class="jit" d="M76 44h64" stroke="#EF4444" stroke-dasharray="6 5" />
                  <path d="M76 58h40" stroke="rgba(255,255,255,.35)" />
                  <path class="jit" d="M76 72h58" stroke="#F87171" stroke-dasharray="2 6" style="animation-delay:.6s" />
                  <path d="M76 86h30" stroke="rgba(255,255,255,.35)" />
                </g>
                <g class="pl">
                  <circle cx="166" cy="30" r="16" fill="#12070F" stroke="#EF4444" stroke-width="2" />
                  <text x="166" y="36" font-family="Space Grotesk, sans-serif" font-size="18" font-weight="700" fill="#FCA5A5" text-anchor="middle">?</text>
                </g>
                <text x="110" y="120" font-family="JetBrains Mono, monospace" font-size="10" fill="#8E88A8" text-anchor="middle" dy="-2">fix: see vendor docs</text>
              </svg>
              <div class="scan" style="background: linear-gradient(180deg,transparent,rgba(239,68,68,.12),transparent)"></div>
            </div>
            <div style="font-family: 'JetBrains Mono', monospace; font-size: 12px; color: #F87171">ERR_02</div>
            <h3 style="margin: 12px 0 10px; font-size: 20px; color: #FFFFFF">Vague remediation guidance</h3>
            <p style="margin: 0; font-size: 15px; line-height: 1.6; color: #B9B3D1">Reports list vulnerabilities but provide no actionable steps. Teams are left to research fixes on their own, wasting time and introducing errors.</p>
          </div>
          <div class="rv lift" style="border: 1px solid rgba(239,68,68,.25); background: linear-gradient(180deg, rgba(239,68,68,.07), rgba(14,9,32,1) 60%); border-radius: 18px; padding: 26px; overflow: hidden">
            <div style="position: relative; margin: -26px -26px 20px; height: 150px; overflow: hidden; border-radius: 18px 18px 0 0; border-bottom: 1px solid rgba(239,68,68,.25); background-color: #12070F; background-image: linear-gradient(rgba(239,68,68,.07) 1px,transparent 1px),linear-gradient(90deg,rgba(239,68,68,.07) 1px,transparent 1px); background-size: 22px 22px; display: flex; align-items: center; justify-content: center; box-shadow: inset 0 0 60px rgba(239,68,68,.12)">
              <svg width="220" height="120" viewBox="0 0 220 120" aria-hidden="true">
                <path d="M24 100h176" stroke="rgba(255,255,255,.25)" />
                <rect x="30" y="40" width="18" height="56" rx="3" fill="rgba(255,255,255,.22)" />
                <rect x="58" y="40" width="18" height="56" rx="3" fill="rgba(255,255,255,.22)" />
                <rect x="86" y="40" width="18" height="56" rx="3" fill="rgba(255,255,255,.22)" />
                <rect x="114" y="40" width="18" height="56" rx="3" fill="#EF4444" class="pl" />
                <rect x="142" y="40" width="18" height="56" rx="3" fill="rgba(255,255,255,.22)" />
                <rect x="170" y="40" width="18" height="56" rx="3" fill="rgba(255,255,255,.22)" />
                <g class="scx">
                  <rect x="26" y="32" width="2" height="72" fill="#FBBF24" opacity=".8" />
                </g>
                <text x="110" y="24" font-family="JetBrains Mono, monospace" font-size="10" fill="#8E88A8" text-anchor="middle">all findings look the same</text>
                <text x="123" y="34" font-family="JetBrains Mono, monospace" font-size="9" fill="#FCA5A5" text-anchor="middle">CRITICAL</text>
              </svg>
              <div class="scan" style="background: linear-gradient(180deg,transparent,rgba(239,68,68,.12),transparent)"></div>
            </div>
            <div style="font-family: 'JetBrains Mono', monospace; font-size: 12px; color: #F87171">ERR_03</div>
            <h3 style="margin: 12px 0 10px; font-size: 20px; color: #FFFFFF">No risk prioritization</h3>
            <p style="margin: 0; font-size: 15px; line-height: 1.6; color: #B9B3D1">All vulnerabilities appear equal in a spreadsheet. Without proper risk scoring, teams fix low-impact issues while critical exposures remain open.</p>
          </div>
        </div>
        <div class="rv" style="margin-top: 20px; display: flex; flex-wrap: wrap; gap: 20px; align-items: center; justify-content: space-between; border-radius: 18px; padding: 26px 28px; background: #1A0F33; border: 1px solid rgba(255,255,255,.08)">
          <div style="flex: 1 1 520px; min-width: 0">
            <div style="font-family: 'JetBrains Mono', monospace; font-size: 13px; color: #FCA5A5">THE RESULT?</div>
            <p style="margin: 8px 0 0; font-size: 16px; line-height: 1.6; color: #E9E5F5">Vulnerabilities sit in spreadsheets, lost in handoffs, or ignored in long development cycles. Start for free, no obligations.</p>
          </div>
          <button type="button" @click="openGetStarted" class="vf-btn" style="background: #2DD4BF; color: #07040F; font-weight: 600; padding: 14px 22px; border-radius: 10px">Get Started</button>
        </div>
      </section>
      <!-- SOLUTION -->
      <section id="solution" class="g" style="border-top: 1px solid rgba(45,212,191,.12); border-bottom: 1px solid rgba(45,212,191,.12)">
        <div style="max-width: 1260px; margin: 0 auto; padding: 104px 24px">
          <div class="rv" style="max-width: 820px">
            <div style="font-family: 'JetBrains Mono', monospace; font-size: 13px; letter-spacing: .14em; color: #2DD4BF">// OUR SOLUTION</div>
            <h2 style="margin: 12px 0 0; font-family: 'Space Grotesk', sans-serif; font-size: clamp(34px, 4.2vw, 52px); line-height: 1.08; letter-spacing: -.02em; color: #FFFFFF">Foundations of a Mature Vulnerability Management Program Remediation</h2>
          </div>
          <div style="margin-top: 44px; display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 270px), 1fr)); gap: 16px">
            <div class="rv lift" style="border: 1px solid rgba(45,212,191,.2); background: #0E0920; border-radius: 18px; padding: 26px; overflow: hidden">
              <div class="g" style="position: relative; margin: -26px -26px 20px; height: 170px; overflow: hidden; border-radius: 18px 18px 0 0; border-bottom: 1px solid rgba(45,212,191,.2); background-color: #0A0618; display: flex; align-items: center; justify-content: center; box-shadow: inset 0 0 60px rgba(45,212,191,.1)">
                <svg width="112" height="112" viewBox="0 0 72 72" aria-hidden="true">
                  <circle cx="36" cy="36" r="34" fill="none" stroke="rgba(45,212,191,.35)" />
                  <circle cx="36" cy="36" r="22" fill="none" stroke="rgba(45,212,191,.28)" />
                  <circle cx="36" cy="36" r="10" fill="none" stroke="rgba(45,212,191,.22)" />
                  <path class="sw" d="M36 36 L36 2 A34 34 0 0 1 66 20 Z" fill="rgba(45,212,191,.3)" />
                  <circle class="pl" cx="50" cy="22" r="3" fill="#EF4444" />
                  <circle class="pl" cx="24" cy="48" r="2.5" fill="#FBBF24" />
                  <circle class="pl" cx="46" cy="52" r="2" fill="#22C55E" />
                </svg>
                <div class="scan"></div>
              </div>
              <h3 style="margin: 0 0 10px; font-size: 20px; color: #FFFFFF">Continuous Multi-Modal Discovery</h3>
              <p style="margin: 0; font-size: 15px; line-height: 1.6; color: #B9B3D1">See everything, everywhere. Continuously discover vulnerabilities across hybrid cloud, on-premises infrastructure, and remote endpoints.</p>
            </div>
            <div class="rv lift" style="border: 1px solid rgba(45,212,191,.2); background: #0E0920; border-radius: 18px; padding: 26px; overflow: hidden">
              <div class="g" style="position: relative; margin: -26px -26px 20px; height: 170px; overflow: hidden; border-radius: 18px 18px 0 0; border-bottom: 1px solid rgba(45,212,191,.2); background-color: #0A0618; display: flex; align-items: center; justify-content: center; box-shadow: inset 0 0 60px rgba(45,212,191,.1)">
                <svg width="112" height="112" viewBox="0 0 72 72" fill="none" stroke="#2DD4BF" stroke-width="1.6" aria-hidden="true">
                  <rect x="8" y="10" width="56" height="52" rx="6" stroke-opacity=".4" />
                  <path d="M18 26h28M18 36h36M18 46h20" />
                  <path class="flow" d="M50 46l6 6 10-14" stroke="#22C55E" stroke-width="2.4" />
                </svg>
                <div class="scan"></div>
              </div>
              <h3 style="margin: 0 0 10px; font-size: 20px; color: #FFFFFF">Intelligent Mitigation Guidance</h3>
              <p style="margin: 0; font-size: 15px; line-height: 1.6; color: #B9B3D1">Stop searching for the fix. Get the blueprints. Every vulnerability is paired with clear, actionable, human-readable steps tailored to your specific technology stack.</p>
            </div>
            <div class="rv lift" style="border: 1px solid rgba(45,212,191,.2); background: #0E0920; border-radius: 18px; padding: 26px; overflow: hidden">
              <div class="g" style="position: relative; margin: -26px -26px 20px; height: 170px; overflow: hidden; border-radius: 18px 18px 0 0; border-bottom: 1px solid rgba(45,212,191,.2); background-color: #0A0618; display: flex; align-items: center; justify-content: center; box-shadow: inset 0 0 60px rgba(45,212,191,.1)">
                <svg width="112" height="112" viewBox="0 0 72 72" fill="none" stroke="#2DD4BF" stroke-width="1.6" aria-hidden="true">
                  <circle cx="36" cy="16" r="7" />
                  <circle cx="14" cy="56" r="7" />
                  <circle cx="58" cy="56" r="7" />
                  <path class="flow" d="M32 22L17 50M40 22l15 28M21 56h30" />
                </svg>
                <div class="scan"></div>
              </div>
              <h3 style="margin: 0 0 10px; font-size: 20px; color: #FFFFFF">Internal &amp; 3rd Party Task Orchestration</h3>
              <p style="margin: 0; font-size: 15px; line-height: 1.6; color: #B9B3D1">Hold every stakeholder accountable. Track and manage mitigation tasks across your internal teams and external vendors through a single pane of glass.</p>
            </div>
            <div class="rv lift" style="border: 1px solid rgba(45,212,191,.2); background: #0E0920; border-radius: 18px; padding: 26px; overflow: hidden">
              <div class="g" style="position: relative; margin: -26px -26px 20px; height: 170px; overflow: hidden; border-radius: 18px 18px 0 0; border-bottom: 1px solid rgba(45,212,191,.2); background-color: #0A0618; display: flex; align-items: center; justify-content: center; box-shadow: inset 0 0 60px rgba(45,212,191,.1)">
                <svg width="112" height="112" viewBox="0 0 72 72" fill="none" stroke-width="1.6" aria-hidden="true">
                  <path d="M6 60h60" stroke="rgba(255,255,255,.25)" />
                  <path class="flow" d="M8 52 L22 40 L34 46 L48 24 L64 30" stroke="#2DD4BF" stroke-width="2.2" />
                  <path d="M8 30h56" stroke="#EF4444" stroke-dasharray="3 4" />
                </svg>
                <div class="scan"></div>
              </div>
              <h3 style="margin: 0 0 10px; font-size: 20px; color: #FFFFFF">Operational Reality Mapping</h3>
              <p style="margin: 0; font-size: 15px; line-height: 1.6; color: #B9B3D1">Ascertain exactly how your operational timeline stacks up against the risk criteria set in your management policy. We surface real-world exposure windows that static SLAs hide.</p>
            </div>
          </div>
        </div>
      </section>
      <!-- APPROACH -->
      <section id="approach" style="max-width: 1260px; margin: 0 auto; padding: 104px 24px">
        <div style="display: flex; flex-wrap: wrap; gap: 56px; align-items: center">
          <div class="rv" style="flex: 1 1 420px; min-width: 0">
            <div class="nb" style="position: relative; width: 100%; max-width: 420px; height: 260px; margin-bottom: 28px; border-radius: 20px; overflow: hidden; border: 1px solid rgba(45,212,191,.45); box-shadow: 0 0 60px rgba(45,212,191,.2)">
              <img :src="humanImage" alt="Human intelligence illustration" style="width: 100%; height: 100%; object-fit: cover; display: block" />
              <div class="g" style="position: absolute; inset: 0; opacity: .5"></div>
              <svg width="420" height="260" viewBox="0 0 420 260" preserveAspectRatio="xMidYMid slice" style="position: absolute; inset: 0; width: 100%; height: 100%" aria-hidden="true">
                <circle class="spin" cx="210" cy="120" r="112" fill="none" stroke="rgba(45,212,191,.55)" stroke-width="1.5" stroke-dasharray="4 10" />
                <circle class="spinr" cx="210" cy="120" r="92" fill="none" stroke="rgba(94,234,212,.4)" stroke-width="1" stroke-dasharray="40 14 4 14" />
                <circle class="ring" cx="210" cy="120" r="60" fill="none" stroke="#2DD4BF" stroke-width="1.5" style="transform-box: fill-box; transform-origin: center" />
                <g stroke="#2DD4BF" stroke-width="2.5" fill="none">
                  <path d="M14 34V14h20M386 14h20v20M406 226v20h-20M34 246H14v-20" />
                </g>
                <g font-family="JetBrains Mono, monospace" font-size="10">
                  <g class="pl">
                    <rect x="22" y="196" width="104" height="20" rx="4" fill="rgba(7,4,15,.75)" stroke="rgba(45,212,191,.5)" />
                    <text x="30" y="210" fill="#5EEAD4">AI TRIAGE ● ON</text>
                  </g>
                  <g class="pl" style="animation-delay:.8s">
                    <rect x="290" y="196" width="112" height="20" rx="4" fill="rgba(7,4,15,.75)" stroke="rgba(251,191,36,.55)" />
                    <text x="298" y="210" fill="#FDE68A">EXPERT REVIEW ✓</text>
                  </g>
                  <g>
                    <rect x="290" y="26" width="112" height="20" rx="4" fill="rgba(7,4,15,.75)" stroke="rgba(239,68,68,.5)" />
                    <text x="298" y="40" fill="#FCA5A5">FALSE+ FILTERED</text>
                  </g>
                </g>
              </svg>
              <div class="scan" style="height: 70px; background: linear-gradient(180deg,transparent,rgba(45,212,191,.28),transparent)"></div>
            </div>
            <div style="font-family: 'JetBrains Mono', monospace; font-size: 13px; letter-spacing: .14em; color: #2DD4BF">// OUR APPROACH</div>
            <h2 style="margin: 12px 0 0; font-family: 'Space Grotesk', sans-serif; font-size: clamp(34px, 4.2vw, 52px); line-height: 1.08; letter-spacing: -.02em; color: #FFFFFF">Automation is not enough. Human intelligence matters.</h2>
            <p style="margin: 18px 0 0; font-size: 17px; line-height: 1.65; color: #B9B3D1">While automation speeds up repetitive tasks, remediation requires human judgment. Our platform acts as your co-pilot. This hybrid approach reduces false positives, accelerates remediation, and ensures secure releases.</p>
          </div>
          <div class="rv" style="flex: 1 1 460px; min-width: 0; display: flex; flex-direction: column">
            <div class="lift" style="display: flex; gap: 16px; align-items: center; border: 1px solid rgba(45,212,191,.25); background: #0E0920; border-radius: 16px; padding: 20px">
              <span style="flex: none; width: 48px; height: 48px; border-radius: 12px; background: rgba(45,212,191,.12); color: #2DD4BF; display: flex; align-items: center; justify-content: center; font-family: 'JetBrains Mono', monospace; font-weight: 700">AI</span>
              <div style="font-size: 16px; color: #FFFFFF">AI offers initial triage and suggested fixes.</div>
            </div>
            <svg width="40" height="36" viewBox="0 0 40 36" style="margin-left: 24px" aria-hidden="true">
              <path class="flow" d="M20 0v36" stroke="#2DD4BF" stroke-width="2" />
            </svg>
            <div class="lift" style="display: flex; gap: 16px; align-items: center; border: 1px solid rgba(45,212,191,.25); background: #0E0920; border-radius: 16px; padding: 20px">
              <span style="flex: none; width: 48px; height: 48px; border-radius: 12px; background: rgba(251,191,36,.12); color: #FBBF24; display: flex; align-items: center; justify-content: center">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true">
                  <path d="M12 2l8 4v6c0 5-3.5 8.5-8 10-4.5-1.5-8-5-8-10V6z" />
                  <path d="M8.5 12l2.5 2.5 4.5-5" />
                </svg>
              </span>
              <div style="font-size: 16px; color: #FFFFFF">Security experts validate and refine recommendations.</div>
            </div>
            <svg width="40" height="36" viewBox="0 0 40 36" style="margin-left: 24px" aria-hidden="true">
              <path class="flow" d="M20 0v36" stroke="#2DD4BF" stroke-width="2" />
            </svg>
            <div class="lift" style="display: flex; gap: 16px; align-items: center; border: 1px solid rgba(45,212,191,.25); background: #0E0920; border-radius: 16px; padding: 20px">
              <span style="flex: none; width: 48px; height: 48px; border-radius: 12px; background: rgba(34,197,94,.12); color: #22C55E; display: flex; align-items: center; justify-content: center">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true">
                  <circle cx="9" cy="8" r="3.5" />
                  <path d="M2.5 20c.8-3.5 3.4-5.5 6.5-5.5s5.7 2 6.5 5.5M16 4.5a3.5 3.5 0 010 7M18 14.8c2 .8 3.2 2.6 3.6 5.2" />
                </svg>
              </span>
              <div style="font-size: 16px; color: #FFFFFF">Teams get precise, actionable steps they can trust.</div>
            </div>
          </div>
        </div>
      </section>
      <!-- INTEGRATIONS -->
      <section id="integrations" class="g" style="border-top: 1px solid rgba(45,212,191,.12)">
        <div style="max-width: 1260px; margin: 0 auto; padding: 104px 24px">
          <div class="rv" style="max-width: 760px">
            <div style="font-family: 'JetBrains Mono', monospace; font-size: 13px; letter-spacing: .14em; color: #2DD4BF">// INTEGRATIONS</div>
            <h2 style="margin: 12px 0 0; font-family: 'Space Grotesk', sans-serif; font-size: clamp(34px, 4.2vw, 52px); line-height: 1.08; letter-spacing: -.02em; color: #FFFFFF">Remediation that lives where your teams already work.</h2>
            <p style="margin: 16px 0 0; font-size: 17px; line-height: 1.65; color: #B9B3D1">Microsoft Teams, Slack and Google Workspace. Findings are assigned, accepted, escalated and closed without anyone leaving the tools they use all day.</p>
          </div>
          <div style="margin-top: 48px; display: flex; flex-wrap: wrap; gap: 40px; align-items: center">
            <div class="rv" style="flex: 1 1 440px; min-width: 0; display: flex; justify-content: center">
              <div class="vf-art" style="position: relative; width: 440px; height: 430px; --vf-art-zoom: 0.7">
                <svg width="440" height="430" viewBox="0 0 440 430" style="position: absolute; inset: 0" aria-hidden="true">
                  <g class="orb">
                    <circle cx="220" cy="215" r="190" fill="none" stroke="rgba(45,212,191,.14)" stroke-dasharray="2 10" />
                  </g>
                  <circle cx="220" cy="215" r="120" fill="none" stroke="rgba(45,212,191,.08)" />
                  <path class="flow" d="M220 215 L220 62" stroke="#7B83EB" stroke-width="2" fill="none" />
                  <path class="flow" d="M220 215 L82 352" stroke="#E01E5A" stroke-width="2" fill="none" />
                  <path class="flow" d="M220 215 L358 352" stroke="#4285F4" stroke-width="2" fill="none" />
                </svg>
                <span class="pk" style="position: absolute; left: 0; top: 0; width: 8px; height: 8px; margin: -4px 0 0 -4px; border-radius: 50%; background: #7B83EB; box-shadow: 0 0 12px #7B83EB; offset-path: path('M220 215 L220 62')"></span>
                <span class="pk" style="position: absolute; left: 0; top: 0; width: 8px; height: 8px; margin: -4px 0 0 -4px; border-radius: 50%; background: #E01E5A; box-shadow: 0 0 12px #E01E5A; offset-path: path('M220 215 L82 352'); animation-delay: .8s"></span>
                <span class="pk" style="position: absolute; left: 0; top: 0; width: 8px; height: 8px; margin: -4px 0 0 -4px; border-radius: 50%; background: #4285F4; box-shadow: 0 0 12px #4285F4; offset-path: path('M220 215 L358 352'); animation-delay: 1.6s"></span>
                <div style="position: absolute; left: 170px; top: 165px; width: 100px; height: 100px">
                  <span class="ring" style="position: absolute; inset: 0; border-radius: 26px; border: 2px solid #2DD4BF"></span>
                  <div style="position: absolute; inset: 0; border-radius: 26px; background: #241447; border: 1px solid #2DD4BF; box-shadow: 0 0 50px rgba(45,212,191,.4); display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 6px">
                    <img :src="markIcon" alt="" style="width: 40px; height: 40px" />
                    <span style="font-family: 'Space Grotesk', sans-serif; font-weight: 700; font-size: 14px; color: #FFFFFF; letter-spacing: .04em">VAPTFIX</span>
                  </div>
                </div>
                <button type="button" @click="integs[0].pick" :aria-pressed="integs[0].on" class="lift" style="cursor: pointer; position: absolute; left: 154px; top: 0px; width: 132px; padding: 12px 10px; border-radius: 16px; background: #0E0920; display: flex; flex-direction: column; align-items: center; gap: 8px; font: 600 13px Inter, sans-serif; color: #FFFFFF" :style="{ border: `1px solid ${integs[0].border}`, boxShadow: integs[0].glow }"><img :src="teamsIcon" alt="" style="width: 44px; height: 44px; border-radius: 11px; background: #FFFFFF; object-fit: contain; padding: 4px; box-sizing: border-box" />Microsoft Teams</button>
                <button type="button" @click="integs[1].pick" :aria-pressed="integs[1].on" class="lift" style="cursor: pointer; position: absolute; left: 16px; top: 318px; width: 132px; padding: 12px 10px; border-radius: 16px; background: #0E0920; display: flex; flex-direction: column; align-items: center; gap: 8px; font: 600 13px Inter, sans-serif; color: #FFFFFF" :style="{ border: `1px solid ${integs[1].border}`, boxShadow: integs[1].glow }"><img :src="slackIcon" alt="" style="width: 44px; height: 44px; border-radius: 11px; background: #FFFFFF; object-fit: contain; padding: 4px; box-sizing: border-box" />Slack</button>
                <button type="button" @click="integs[2].pick" :aria-pressed="integs[2].on" class="lift" style="cursor: pointer; position: absolute; left: 292px; top: 318px; width: 132px; padding: 12px 10px; border-radius: 16px; background: #0E0920; display: flex; flex-direction: column; align-items: center; gap: 8px; font: 600 13px Inter, sans-serif; color: #FFFFFF" :style="{ border: `1px solid ${integs[2].border}`, boxShadow: integs[2].glow }"><img :src="googleIcon" alt="" style="width: 44px; height: 44px; border-radius: 11px; background: #FFFFFF; padding: 6px; box-sizing: border-box; object-fit: contain" />Google Workspace</button>
              </div>
            </div>
            <div class="rv" style="flex: 1 1 520px; min-width: 0">
              <div style="display: flex; flex-wrap: wrap; gap: 8px; margin-bottom: 16px" role="tablist" aria-label="Integration previews">
                <button v-for="(ig, igIndex) in integs" :key="igIndex" type="button" role="tab" @click="ig.pick" style="cursor: pointer; font: 500 14px Inter, sans-serif; padding: 11px 16px; border-radius: 10px; color: #FFFFFF" :style="{ border: `1px solid ${ig.border}`, background: ig.tabBg }">{{ ig.name }}</button>
              </div>
              <div style="border: 1px solid rgba(255,255,255,.1); border-radius: 18px; background: #0B0718; overflow: hidden; box-shadow: 0 30px 80px rgba(0,0,0,.5)">
                <div style="display: flex; align-items: center; gap: 10px; padding: 12px 18px; border-bottom: 1px solid rgba(255,255,255,.08); font-size: 13px; color: #B9B3D1"><span class="pl" style="width: 8px; height: 8px; border-radius: 50%" :style="{ background: currentIntegration.color }"></span>{{ currentIntegration.where }}</div>
                <div style="padding: 22px; min-height: 300px">
                  <div v-if="activeIntegration === 'teams'" class="tb" style="display: flex; flex-direction: column; gap: 14px">
                    <div style="display: flex; gap: 12px">
                      <span style="flex: none; width: 36px; height: 36px; border-radius: 50%; background: #241447; color: #2DD4BF; display: flex; align-items: center; justify-content: center; font-weight: 700"><img :src="markIcon" alt="" style="width: 20px; height: 20px" /></span>
                      <div style="flex: 1; min-width: 0">
                        <div style="font-size: 13px; color: #FFFFFF; font-weight: 600">VAPTFIX <span style="font-weight: 400; color: #8E88A8">Bot</span></div>
                        <div style="margin-top: 6px; border: 1px solid rgba(123,131,235,.4); border-top: 4px solid #7B83EB; border-radius: 8px; background: #141029; padding: 16px">
                          <div style="font-size: 12px; font-weight: 600; color: var(--vf-sev-critical)">CRITICAL · DUE IN 2 DAYS</div>
                          <div style="margin-top: 6px; font-size: 16px; font-weight: 600; color: #FFFFFF">Default credentials on VPN appliance</div>
                          <div style="margin-top: 8px; display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 6px; font-size: 13px; color: #B9B3D1">
                            <span>Owner: External vendor</span>
                            <span>Assets: 2</span>
                            <span>Finding: #422</span>
                            <span>Status: Awaiting fix</span>
                          </div>
                          <div style="margin-top: 14px; display: flex; flex-wrap: wrap; gap: 8px">
                            <span style="font-size: 13px; padding: 7px 12px; border-radius: 6px; background: #7B83EB; color: #0B0718; font-weight: 600">Accept task</span>
                            <span style="font-size: 13px; padding: 7px 12px; border-radius: 6px; border: 1px solid rgba(255,255,255,.2); color: #FFFFFF">Request extension</span>
                            <span style="font-size: 13px; padding: 7px 12px; border-radius: 6px; border: 1px solid rgba(255,255,255,.2); color: #FFFFFF">Open in VAPTFIX</span>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div style="font-size: 13px; color: #86EFAC; padding-left: 48px">✓ Escalates to the CISO's channel if not accepted within 24 hours</div>
                  </div>
                  <div v-if="activeIntegration === 'slack'" class="tb" style="display: flex; flex-direction: column; gap: 14px">
                    <div style="display: flex; gap: 12px">
                      <span style="flex: none; width: 36px; height: 36px; border-radius: 8px; background: #241447; color: #2DD4BF; display: flex; align-items: center; justify-content: center; font-weight: 700"><img :src="markIcon" alt="" style="width: 20px; height: 20px" /></span>
                      <div style="flex: 1; min-width: 0">
                        <div style="font-size: 13px; color: #FFFFFF; font-weight: 600">VAPTFIX <span style="font-weight: 400; color: #8E88A8">APP</span></div>
                        <div style="margin-top: 6px; padding: 14px 16px; border-left: 3px solid #E01E5A; background: #141029; border-radius: 6px; font-size: 14px; line-height: 1.55; color: #D6D1E8">New critical finding for <span style="color: #5EEAD4">@karan</span>: SMBv1 enabled on 12 file servers. Due in 2 days.<div style="display: flex; flex-wrap: wrap; gap: 8px; margin-top: 12px"><span style="font-size: 12px; padding: 6px 10px; border-radius: 6px; background: #2DD4BF; color: #07040F; font-weight: 600">Accept</span><span style="font-size: 12px; padding: 6px 10px; border-radius: 6px; border: 1px solid rgba(255,255,255,.2)">Reassign</span><span style="font-size: 12px; padding: 6px 10px; border-radius: 6px; border: 1px solid rgba(255,255,255,.2)">View fix steps</span></div></div>
                      </div>
                    </div>
                    <div style="display: flex; gap: 12px">
                      <span style="flex: none; width: 36px; height: 36px; border-radius: 8px; background: #0F696E; color: #FFFFFF; display: flex; align-items: center; justify-content: center; font-weight: 700">K</span>
                      <div>
                        <div style="font-size: 13px; color: #FFFFFF; font-weight: 600">Karan</div>
                        <div style="margin-top: 4px; font-size: 14px; color: #D6D1E8">/vaptfix done #417 — patched, evidence attached</div>
                      </div>
                    </div>
                    <div style="font-size: 13px; color: #86EFAC; padding-left: 48px">✓ Re-scan queued · status synced to dashboard</div>
                  </div>
                  <div v-if="activeIntegration === 'gws'" class="tb" style="display: flex; flex-direction: column; gap: 12px">
                    <div style="display: flex; gap: 14px; align-items: flex-start; border: 1px solid rgba(255,255,255,.08); border-radius: 12px; padding: 14px">
                      <span style="flex: none; width: 36px; height: 36px; border-radius: 9px; background: rgba(234,67,53,.15); color: #F28B82; display: flex; align-items: center; justify-content: center">
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true">
                          <rect x="3" y="5" width="18" height="14" rx="2" />
                          <path d="M3 7l9 6 9-6" />
                        </svg>
                      </span>
                      <div>
                        <div style="font-size: 12px; color: #8E88A8">Gmail · CISO daily digest</div>
                        <div style="margin-top: 3px; font-size: 15px; color: #FFFFFF; font-weight: 600">48 open · 6 closed today · 2 overdue</div>
                      </div>
                    </div>
                    <div style="display: flex; gap: 14px; align-items: flex-start; border: 1px solid rgba(255,255,255,.08); border-radius: 12px; padding: 14px">
                      <span style="flex: none; width: 36px; height: 36px; border-radius: 9px; background: rgba(66,133,244,.15); color: #8AB4F8; display: flex; align-items: center; justify-content: center">
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true">
                          <rect x="3" y="5" width="18" height="16" rx="2" />
                          <path d="M3 10h18M8 3v4M16 3v4" />
                        </svg>
                      </span>
                      <div>
                        <div style="font-size: 12px; color: #8E88A8">Google Calendar · patch window</div>
                        <div style="margin-top: 3px; font-size: 15px; color: #FFFFFF; font-weight: 600">Remediate #417 SMBv1 · tonight 22:00–23:00</div>
                      </div>
                    </div>
                    <div style="display: flex; gap: 14px; align-items: flex-start; border: 1px solid rgba(255,255,255,.08); border-radius: 12px; padding: 14px">
                      <span style="flex: none; width: 36px; height: 36px; border-radius: 9px; background: rgba(52,168,83,.15); color: #81C995; display: flex; align-items: center; justify-content: center">
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true">
                          <path d="M4 5h16v11H9l-5 4z" />
                        </svg>
                      </span>
                      <div>
                        <div style="font-size: 12px; color: #8E88A8">Google Chat · #it-ops space</div>
                        <div style="margin-top: 3px; font-size: 15px; color: #FFFFFF; font-weight: 600">@farah accepted "Outdated OpenSSL on web tier"</div>
                      </div>
                    </div>
                    <div style="display: flex; gap: 14px; align-items: flex-start; border: 1px solid rgba(255,255,255,.08); border-radius: 12px; padding: 14px">
                      <span style="flex: none; width: 36px; height: 36px; border-radius: 9px; background: rgba(251,188,4,.15); color: #FDD663; display: flex; align-items: center; justify-content: center">
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true">
                          <path d="M6 3h9l4 4v14H6z" />
                          <path d="M14 3v5h5" />
                        </svg>
                      </span>
                      <div>
                        <div style="font-size: 12px; color: #8E88A8">Google Drive · evidence folder</div>
                        <div style="margin-top: 3px; font-size: 15px; color: #FFFFFF; font-weight: 600">Audit report exported for the regulator</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <!-- DEMO -->
      <section id="demo" style="background: #0B0718; border-top: 1px solid rgba(45,212,191,.12); border-bottom: 1px solid rgba(45,212,191,.12)">
        <div style="max-width: 1260px; margin: 0 auto; padding: 104px 24px">
          <div class="rv" style="text-align: center; max-width: 720px; margin: 0 auto 40px">
            <div style="font-family: 'JetBrains Mono', monospace; font-size: 13px; letter-spacing: .14em; color: #2DD4BF">// DEMO ACCOUNT</div>
            <h2 style="margin: 12px 0 0; font-family: 'Space Grotesk', sans-serif; font-size: clamp(34px, 4.2vw, 52px); line-height: 1.08; letter-spacing: -.02em; color: #FFFFFF">See VAPTFIX in action.</h2>
            <p style="margin: 16px 0 0; font-size: 17px; line-height: 1.6; color: #B9B3D1">A fully loaded demo workspace: 200 assets, 48 findings, owners, deadlines and evidence.</p>
          </div>
          <div style="display: flex; flex-wrap: wrap; justify-content: center; gap: 8px; margin-bottom: 22px" role="tablist" aria-label="Demo views">
            <button v-for="(tb, tbIndex) in tabs" :key="tbIndex" type="button" role="tab" @click="tb.pick" style="cursor: pointer; font: 500 15px Inter, sans-serif; padding: 12px 20px; border-radius: 10px" :style="{ border: `1px solid ${tb.border}`, background: tb.bg, color: tb.fg }">{{ tb.label }}</button>
          </div>
          <div class="rv" style="border: 1px solid rgba(45,212,191,.25); border-radius: 20px; background: #07040F; overflow: hidden; box-shadow: 0 0 80px rgba(45,212,191,.08)">
            <div style="display: flex; align-items: center; gap: 10px; padding: 12px 18px; border-bottom: 1px solid rgba(255,255,255,.08); font-family: 'JetBrains Mono', monospace; font-size: 12px; color: #8E88A8"><span class="pl" style="width: 8px; height: 8px; border-radius: 50%; background: #22C55E"></span>demo.vaptfix.ai/{{ tabPath }}</div>
            <div style="padding: 28px; min-height: 360px">
              <div v-if="activeTab === 'dash'" class="tb">
                <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 180px), 1fr)); gap: 14px">
                  <div style="border: 1px solid rgba(255,255,255,.08); border-radius: 14px; padding: 18px">
                    <div style="font-size: 13px; color: #8E88A8">Total assets</div>
                    <div style="font-size: 34px; font-weight: 700; color: #FFFFFF; margin-top: 6px">200</div>
                    <div style="font-size: 12px; color: #8E88A8">Internal hosts</div>
                  </div>
                  <div style="border: 1px solid rgba(255,255,255,.08); border-radius: 14px; padding: 18px">
                    <div style="font-size: 13px; color: #8E88A8">Distinct findings</div>
                    <div style="font-size: 34px; font-weight: 700; color: #FFFFFF; margin-top: 6px">48</div>
                    <div style="font-size: 12px; color: var(--vf-sev-critical)">18 critical</div>
                  </div>
                  <div style="border: 1px solid rgba(255,255,255,.08); border-radius: 14px; padding: 18px">
                    <div style="font-size: 13px; color: #8E88A8">Vulnerability level</div>
                    <div style="font-size: 34px; font-weight: 700; color: var(--vf-sev-high); margin-top: 6px">High</div>
                    <div style="font-size: 12px; color: #8E88A8">Concerning</div>
                  </div>
                  <div style="border: 1px solid rgba(255,255,255,.08); border-radius: 14px; padding: 18px">
                    <div style="font-size: 13px; color: #8E88A8">Mitigation timeline</div>
                    <div style="font-size: 34px; font-weight: 700; color: #2DD4BF; margin-top: 6px">2–5 days</div>
                    <div style="font-size: 12px; color: #8E88A8">Critical → Low</div>
                  </div>
                </div>
                <div style="margin-top: 22px; display: flex; flex-direction: column; gap: 12px">
                  <div v-for="(b, bIndex) in bars" :key="bIndex" style="display: flex; align-items: center; gap: 14px; font-size: 14px">
                    <span style="width: 70px; color: #C9C3DE">{{ b.label }}</span>
                    <div style="flex: 1; height: 12px; background: rgba(255,255,255,.06); border-radius: 6px">
                      <div class="grw" style="height: 12px; border-radius: 6px" :style="{ background: b.color, width: b.pct, boxShadow: `0 0 14px ${b.color}` }"></div>
                    </div>
                    <span style="width: 30px; text-align: right; color: #FFFFFF; font-weight: 600">{{ b.n }}</span>
                  </div>
                </div>
              </div>
              <div v-if="activeTab === 'fix'" class="tb" style="display: flex; flex-wrap: wrap; gap: 24px">
                <div style="flex: 1 1 320px; min-width: 0">
                  <span style="font-size: 12px; font-weight: 600; padding: 4px 10px; border-radius: 6px; background: rgba(180,35,24,.25); color: var(--vf-sev-critical)">Critical</span>
                  <h3 style="margin: 14px 0 6px; font-size: 22px; color: #FFFFFF">SMBv1 enabled on file servers</h3>
                  <div style="font-size: 14px; color: #8E88A8">12 hosts affected · fix due in 2 days</div>
                  <ol style="margin: 22px 0 0; padding-left: 20px; display: flex; flex-direction: column; gap: 12px; font-size: 15px; line-height: 1.55; color: #D6D1E8">
                    <li>Confirm no legacy device depends on SMBv1.</li>
                    <li>Disable the protocol by group policy on the affected servers.</li>
                    <li>Restart the hosts in the agreed window.</li>
                    <li>Re-scan to verify; evidence is attached automatically.</li>
                  </ol>
                </div>
                <div style="flex: 1 1 300px; min-width: 0; border: 1px solid rgba(45,212,191,.3); border-radius: 14px; padding: 20px; background: rgba(45,212,191,.05)">
                  <div style="font-family: 'JetBrains Mono', monospace; font-size: 12px; color: #5EEAD4">AI DRAFT · EXPERT VALIDATED</div>
                  <p style="margin: 10px 0 0; font-size: 14px; line-height: 1.6; color: #C9C3DE">Steps are drafted for your stack, then reviewed by a security specialist. Manual validation removes false positives.</p>
                  <div style="margin-top: 18px; display: flex; gap: 10px">
                    <span style="font-size: 13px; padding: 8px 12px; border-radius: 8px; background: #2DD4BF; color: #07040F; font-weight: 600">Approve plan</span>
                    <span style="font-size: 13px; padding: 8px 12px; border-radius: 8px; border: 1px solid rgba(255,255,255,.2); color: #FFFFFF">Ask an expert</span>
                  </div>
                </div>
              </div>
              <div v-if="activeTab === 'slack'" class="tb" style="max-width: 640px; margin: 0 auto; display: flex; flex-direction: column; gap: 16px">
                <div style="display: flex; gap: 12px">
                  <span style="flex: none; width: 38px; height: 38px; border-radius: 8px; background: #241447; color: #2DD4BF; display: flex; align-items: center; justify-content: center; font-weight: 700"><img :src="markIcon" alt="" style="width: 20px; height: 20px" /></span>
                  <div>
                    <div style="font-size: 14px; color: #FFFFFF; font-weight: 600">VAPTFIX <span style="font-weight: 400; color: #8E88A8; font-size: 12px">APP · #sec-remediation</span></div>
                    <div style="margin-top: 6px; padding: 14px 16px; border-left: 3px solid #b42318; background: #120B26; border-radius: 6px; font-size: 14px; line-height: 1.55; color: #D6D1E8">New critical finding assigned to <span style="color: #5EEAD4">@karan</span>: SMBv1 enabled on 12 file servers. Due in 2 days.<div style="display: flex; gap: 8px; margin-top: 12px; flex-wrap: wrap"><span style="font-size: 12px; padding: 6px 10px; border-radius: 6px; background: #2DD4BF; color: #07040F; font-weight: 600">Accept</span><span style="font-size: 12px; padding: 6px 10px; border-radius: 6px; border: 1px solid rgba(255,255,255,.2)">Reassign</span><span style="font-size: 12px; padding: 6px 10px; border-radius: 6px; border: 1px solid rgba(255,255,255,.2)">View fix steps</span></div></div>
                  </div>
                </div>
                <div style="display: flex; gap: 12px">
                  <span style="flex: none; width: 38px; height: 38px; border-radius: 8px; background: #0F696E; color: #FFFFFF; display: flex; align-items: center; justify-content: center; font-weight: 700">K</span>
                  <div>
                    <div style="font-size: 14px; color: #FFFFFF; font-weight: 600">Karan</div>
                    <div style="margin-top: 4px; font-size: 14px; color: #D6D1E8">Accepted. Patching in tonight's window.</div>
                  </div>
                </div>
                <div style="font-size: 13px; color: #86EFAC; padding-left: 50px">✓ Status synced to dashboard · CISO notified</div>
              </div>
              <div v-if="activeTab === 'audit'" class="tb">
                <div v-for="(a, aIndex) in audit" :key="aIndex" style="display: flex; gap: 18px; padding: 13px 0; border-bottom: 1px solid rgba(255,255,255,.06); font-size: 14px">
                  <span style="width: 90px; flex: none; font-family: 'JetBrains Mono', monospace; color: #5EEAD4">{{ a.who }}</span>
                  <span style="color: #D6D1E8">{{ a.what }}</span>
                </div>
                <div style="margin-top: 16px; font-size: 14px; color: #B9B3D1">Export as a regulator-ready report in one click.</div>
              </div>
            </div>
          </div>
          <div style="margin-top: 30px; text-align: center">
            <button type="button" @click="openDemo" style="cursor: pointer; border: 0; background: #2DD4BF; color: #07040F; font: 600 17px Inter, sans-serif; padding: 17px 30px; border-radius: 12px; box-shadow: 0 0 30px rgba(45,212,191,.35)">Open the demo account →</button>
          </div>
        </div>
      </section>
      <!-- REVIEWS -->
      <section style="max-width: 1000px; margin: 0 auto; padding: 104px 24px; text-align: center">
        <div style="font-family: 'JetBrains Mono', monospace; font-size: 13px; letter-spacing: .14em; color: #2DD4BF">// CUSTOMER REVIEW</div>
        <div style="margin-top: 28px; min-height: 210px">
          <p style="margin: 0; font-family: 'Space Grotesk', sans-serif; font-size: clamp(22px, 2.8vw, 32px); line-height: 1.35; color: #FFFFFF">“{{ rev.q }}”</p>
          <div style="margin-top: 22px; display: inline-flex; gap: 12px; align-items: center">
            <span style="width: 44px; height: 44px; border-radius: 50%; background: #241447; border: 1px solid #2DD4BF; color: #2DD4BF; display: flex; align-items: center; justify-content: center; font-weight: 700; font-size: 14px">{{ rev.i }}</span>
            <div style="text-align: left">
              <div style="font-size: 15px; font-weight: 600; color: #FFFFFF">{{ rev.r }}</div>
              <div style="font-size: 13px; color: #8E88A8">{{ rev.s }}</div>
            </div>
          </div>
        </div>
        <div style="margin-top: 20px; display: flex; justify-content: center; gap: 12px; align-items: center">
          <button type="button" @click="prevRev" aria-label="Previous review" style="cursor: pointer; width: 44px; height: 44px; border-radius: 50%; border: 1px solid rgba(255,255,255,.2); background: transparent; color: #FFFFFF; font-size: 18px">‹</button>
          <span v-for="(d, dIndex) in dots" :key="dIndex" style="height: 6px; border-radius: 3px; transition: width .3s" :style="{ width: d.w, background: d.c }"></span>
          <button type="button" @click="nextRev" aria-label="Next review" style="cursor: pointer; width: 44px; height: 44px; border-radius: 50%; border: 1px solid rgba(255,255,255,.2); background: transparent; color: #FFFFFF; font-size: 18px">›</button>
        </div>
      </section>
      <!-- SCHEDULING -->
      <section style="border-top: 1px solid rgba(45,212,191,.2); border-bottom: 1px solid rgba(45,212,191,.2); background: #241447">
        <div style="max-width: 1260px; margin: 0 auto; padding: 104px 24px">
          <div class="rv">
            <div style="font-family: 'JetBrains Mono', monospace; font-size: 13px; letter-spacing: .14em; color: #2DD4BF">// OUR SOLUTION</div>
            <h2 style="margin: 12px 0 44px; font-family: 'Space Grotesk', sans-serif; font-size: clamp(34px, 4.2vw, 52px); line-height: 1.08; letter-spacing: -.02em; color: #FFFFFF">Flexible Assessment Scheduling</h2>
          </div>
          <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 270px), 1fr)); gap: 16px">
            <div class="rv lift" style="border: 1px solid rgba(45,212,191,.3); border-top: 3px solid #2DD4BF; background: #1A1038; border-radius: 18px; padding: 26px; overflow: hidden">
              <div class="g" style="position: relative; margin: -26px -26px 20px; height: 140px; overflow: hidden; border-radius: 15px 15px 0 0; border-bottom: 1px solid rgba(45,212,191,.2); background-color: #0E0820; display: flex; align-items: center; justify-content: center; box-shadow: inset 0 0 60px rgba(45,212,191,.12)">
                <svg width="200" height="120" viewBox="0 0 200 120" aria-hidden="true">
                  <circle cx="60" cy="60" r="38" fill="none" stroke="rgba(45,212,191,.4)" stroke-width="1.5" />
                  <circle cx="60" cy="60" r="3" fill="#2DD4BF" />
                  <path class="hand" d="M60 60V30" stroke="#2DD4BF" stroke-width="2.5" stroke-linecap="round" />
                  <path d="M60 26v-4M60 98v-4M26 60h-4M98 60h-4" stroke="rgba(255,255,255,.4)" stroke-width="2" />
                  <g font-family="JetBrains Mono, monospace" font-size="10" fill="#B9B3D1">
                    <text x="116" y="34">DAILY</text>
                    <text x="116" y="58">MONTHLY</text>
                    <text x="116" y="82">ANNUAL</text>
                  </g>
                  <circle class="pl" cx="108" cy="30" r="3.5" fill="#22C55E" />
                  <circle class="pl" cx="108" cy="54" r="3.5" fill="#FBBF24" style="animation-delay:.4s" />
                  <circle class="pl" cx="108" cy="78" r="3.5" fill="#2DD4BF" style="animation-delay:.8s" />
                </svg>
                <div class="scan"></div>
              </div>
              <div style="display: inline-flex; align-items: center; justify-content: center; width: 56px; height: 56px; border-radius: 14px; background: rgba(45,212,191,.15); font-family: 'JetBrains Mono', monospace; font-size: 24px; font-weight: 700; color: #2DD4BF; text-shadow: 0 0 18px rgba(45,212,191,.6)">01</div>
              <h3 style="margin: 14px 0 10px; font-size: 20px; color: #FFFFFF">Security on your timeline</h3>
              <p style="margin: 0; font-size: 15px; line-height: 1.6; color: #D6D1E8">Provision for assessment of frequencies that match your risk appetite—from daily continuous scans for critical production assets to comprehensive annual deep-dives for compliance.</p>
            </div>
            <div class="rv lift" style="border: 1px solid rgba(45,212,191,.3); border-top: 3px solid #2DD4BF; background: #1A1038; border-radius: 18px; padding: 26px; overflow: hidden">
              <div class="g" style="position: relative; margin: -26px -26px 20px; height: 140px; overflow: hidden; border-radius: 15px 15px 0 0; border-bottom: 1px solid rgba(45,212,191,.2); background-color: #0E0820; display: flex; align-items: center; justify-content: center; box-shadow: inset 0 0 60px rgba(45,212,191,.12)">
                <svg width="200" height="120" viewBox="0 0 200 120" aria-hidden="true">
                  <circle class="ring" cx="100" cy="58" r="34" fill="none" stroke="#2DD4BF" style="transform-box:fill-box;transform-origin:center" />
                  <path d="M100 22l30 12v22c0 20-13 32-30 38-17-6-30-18-30-38V34z" fill="rgba(45,212,191,.1)" stroke="#2DD4BF" stroke-width="2" />
                  <path class="draw" d="M86 58l10 10 18-20" fill="none" stroke="#22C55E" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round" />
                  <g class="pl">
                    <rect x="146" y="20" width="44" height="18" rx="4" fill="rgba(239,68,68,.15)" stroke="#EF4444" />
                    <text x="168" y="33" font-family="JetBrains Mono, monospace" font-size="9" fill="#FCA5A5" text-anchor="middle" text-decoration="line-through">FALSE+</text>
                  </g>
                  <text x="100" y="114" font-family="JetBrains Mono, monospace" font-size="10" fill="#8E88A8" text-anchor="middle">expert validated</text>
                </svg>
                <div class="scan"></div>
              </div>
              <div style="display: inline-flex; align-items: center; justify-content: center; width: 56px; height: 56px; border-radius: 14px; background: rgba(45,212,191,.15); font-family: 'JetBrains Mono', monospace; font-size: 24px; font-weight: 700; color: #2DD4BF; text-shadow: 0 0 18px rgba(45,212,191,.6)">02</div>
              <h3 style="margin: 14px 0 10px; font-size: 20px; color: #FFFFFF">Expert Mitigation Support</h3>
              <p style="margin: 0; font-size: 15px; line-height: 1.6; color: #D6D1E8">Gain access to expert mitigation support to help your team navigate complex remediations. Our specialists provide manual validation to remove false positives.</p>
            </div>
            <div class="rv lift" style="border: 1px solid rgba(45,212,191,.3); border-top: 3px solid #2DD4BF; background: #1A1038; border-radius: 18px; padding: 26px; overflow: hidden">
              <div class="g" style="position: relative; margin: -26px -26px 20px; height: 140px; overflow: hidden; border-radius: 15px 15px 0 0; border-bottom: 1px solid rgba(45,212,191,.2); background-color: #0E0820; display: flex; align-items: center; justify-content: center; box-shadow: inset 0 0 60px rgba(45,212,191,.12)">
                <svg width="200" height="120" viewBox="0 0 200 120" aria-hidden="true">
                  <rect x="14" y="18" width="92" height="40" rx="10" fill="rgba(224,30,90,.12)" stroke="#E01E5A" stroke-width="1.5" />
                  <text x="26" y="36" font-family="JetBrains Mono, monospace" font-size="9" fill="#F9A8C0">#sec-remediation</text>
                  <g fill="#F9A8C0">
                    <circle class="dot3" cx="30" cy="47" r="3" />
                    <circle class="dot3" cx="40" cy="47" r="3" style="animation-delay:.15s" />
                    <circle class="dot3" cx="50" cy="47" r="3" style="animation-delay:.3s" />
                  </g>
                  <rect x="94" y="62" width="92" height="40" rx="10" fill="rgba(123,131,235,.12)" stroke="#7B83EB" stroke-width="1.5" />
                  <text x="106" y="80" font-family="JetBrains Mono, monospace" font-size="9" fill="#C3C7F5">Teams · Security</text>
                  <g fill="#C3C7F5">
                    <circle class="dot3" cx="110" cy="91" r="3" style="animation-delay:.6s" />
                    <circle class="dot3" cx="120" cy="91" r="3" style="animation-delay:.75s" />
                    <circle class="dot3" cx="130" cy="91" r="3" style="animation-delay:.9s" />
                  </g>
                  <path class="flow" d="M106 38 C150 38 150 62 150 62" fill="none" stroke="#2DD4BF" stroke-width="2" />
                </svg>
                <div class="scan"></div>
              </div>
              <div style="display: inline-flex; align-items: center; justify-content: center; width: 56px; height: 56px; border-radius: 14px; background: rgba(45,212,191,.15); font-family: 'JetBrains Mono', monospace; font-size: 24px; font-weight: 700; color: #2DD4BF; text-shadow: 0 0 18px rgba(45,212,191,.6)">03</div>
              <h3 style="margin: 14px 0 10px; font-size: 20px; color: #FFFFFF">Native Slack, Teams &amp; Google Workspace Integration</h3>
              <p style="margin: 0; font-size: 15px; line-height: 1.6; color: #D6D1E8">Keep everyone aligned with real-time notifications and task management directly within Slack, Microsoft Teams and Google Workspace. Reduce friction between security and IT teams.</p>
            </div>
            <div class="rv lift" style="border: 1px solid rgba(45,212,191,.3); border-top: 3px solid #2DD4BF; background: #1A1038; border-radius: 18px; padding: 26px; overflow: hidden">
              <div class="g" style="position: relative; margin: -26px -26px 20px; height: 140px; overflow: hidden; border-radius: 15px 15px 0 0; border-bottom: 1px solid rgba(45,212,191,.2); background-color: #0E0820; display: flex; align-items: center; justify-content: center; box-shadow: inset 0 0 60px rgba(45,212,191,.12)">
                <svg width="200" height="120" viewBox="0 0 200 120" aria-hidden="true">
                  <path d="M30 84 A40 40 0 0 1 110 84" fill="none" stroke="rgba(255,255,255,.12)" stroke-width="10" stroke-linecap="round" />
                  <path class="gauge" d="M30 84 A40 40 0 0 1 110 84" fill="none" stroke="#2DD4BF" stroke-width="10" stroke-linecap="round" />
                  <text x="70" y="80" font-family="JetBrains Mono, monospace" font-size="11" fill="#FFFFFF" text-anchor="middle">RISK</text>
                  <text x="70" y="102" font-family="JetBrains Mono, monospace" font-size="9" fill="#8E88A8" text-anchor="middle">global score</text>
                  <path d="M124 92h62" stroke="rgba(255,255,255,.25)" />
                  <path class="flow" d="M126 84 L140 70 L152 76 L166 50 L184 40" fill="none" stroke="#22C55E" stroke-width="2.2" />
                  <circle class="pl" cx="184" cy="40" r="3.5" fill="#22C55E" />
                  <text x="155" y="30" font-family="JetBrains Mono, monospace" font-size="9" fill="#86EFAC" text-anchor="middle">audit-ready</text>
                </svg>
                <div class="scan"></div>
              </div>
              <div style="display: inline-flex; align-items: center; justify-content: center; width: 56px; height: 56px; border-radius: 14px; background: rgba(45,212,191,.15); font-family: 'JetBrains Mono', monospace; font-size: 24px; font-weight: 700; color: #2DD4BF; text-shadow: 0 0 18px rgba(45,212,191,.6)">04</div>
              <h3 style="margin: 14px 0 10px; font-size: 20px; color: #FFFFFF">Comprehensive Asset Command Center</h3>
              <p style="margin: 0; font-size: 15px; line-height: 1.6; color: #D6D1E8">Get a comprehensive view of your vulnerabilities across all assets. Track trends, monitor your global risk score, and stay audit-ready with evidence for every remediation action.</p>
            </div>
          </div>
        </div>
      </section>
      <!-- FINAL CTA -->
      <section style="max-width: 1260px; margin: 0 auto; padding: 104px 24px">
        <div style="position: relative; overflow: hidden; border-radius: 28px; padding: 76px 48px; background: radial-gradient(ellipse at 50% 0%, #3A2270 0%, #241447 55%, #160C30 100%); border: 1px solid rgba(45,212,191,.45); box-shadow: 0 0 80px rgba(45,212,191,.18); text-align: center">
          <div class="g" style="position: absolute; inset: 0; opacity: .7"></div>
          <div class="scan"></div>
          <div style="position: relative">
            <div style="display: inline-flex; align-items: center; gap: 8px; font-family: 'JetBrains Mono', monospace; font-size: 14px; color: #5EEAD4; border: 1px solid rgba(45,212,191,.4); background: rgba(7,4,15,.5); padding: 8px 14px; border-radius: 8px">$ vaptfix remediate --all<span class="cur" style="display: inline-block; width: 8px; height: 15px; background: #2DD4BF"></span></div>
            <h2 style="margin: 22px 0 0; font-family: 'Space Grotesk', sans-serif; font-size: clamp(38px, 5vw, 66px); line-height: 1.05; letter-spacing: -.02em; color: #FFFFFF">From Finding to <span style="color: #2DD4BF; text-shadow: 0 0 30px rgba(45,212,191,.5)">Verified Fix.</span><br>Remediation, Done Right.</h2>
            <p style="margin: 18px auto 0; max-width: 620px; font-size: 18px; line-height: 1.6; color: #E2DDF2">Every vulnerability owned, remediated and proven closed — with expert guidance, Slack and Teams workflows, and an audit trail your regulator trusts.</p>
            <div style="margin: 36px auto 0; display: flex; flex-wrap: wrap; align-items: center; justify-content: center; gap: 6px">
              <div style="display: flex; align-items: center; gap: 8px; padding: 10px 16px; border-radius: 999px; border: 1px solid #EF4444; background: rgba(7,4,15,.6); font-family: 'JetBrains Mono', monospace; font-size: 13px; font-weight: 700; color: #FFFFFF; box-shadow: 0 0 20px #EF444440"><span class="pl" style="width: 8px; height: 8px; border-radius: 50%; background: #EF4444; animation-delay: 0.0s"></span>FOUND</div>
              <svg width="48" height="12" viewBox="0 0 48 12" aria-hidden="true">
                <path class="flow" d="M0 6h48" stroke="#2DD4BF" stroke-width="2" />
              </svg>
              <div style="display: flex; align-items: center; gap: 8px; padding: 10px 16px; border-radius: 999px; border: 1px solid #FBBF24; background: rgba(7,4,15,.6); font-family: 'JetBrains Mono', monospace; font-size: 13px; font-weight: 700; color: #FFFFFF; box-shadow: 0 0 20px #FBBF2440"><span class="pl" style="width: 8px; height: 8px; border-radius: 50%; background: #FBBF24; animation-delay: 0.4s"></span>ASSIGNED</div>
              <svg width="48" height="12" viewBox="0 0 48 12" aria-hidden="true">
                <path class="flow" d="M0 6h48" stroke="#2DD4BF" stroke-width="2" />
              </svg>
              <div style="display: flex; align-items: center; gap: 8px; padding: 10px 16px; border-radius: 999px; border: 1px solid #2DD4BF; background: rgba(7,4,15,.6); font-family: 'JetBrains Mono', monospace; font-size: 13px; font-weight: 700; color: #FFFFFF; box-shadow: 0 0 20px #2DD4BF40"><span class="pl" style="width: 8px; height: 8px; border-radius: 50%; background: #2DD4BF; animation-delay: 0.8s"></span>REMEDIATED</div>
              <svg width="48" height="12" viewBox="0 0 48 12" aria-hidden="true">
                <path class="flow" d="M0 6h48" stroke="#2DD4BF" stroke-width="2" />
              </svg>
              <div style="display: flex; align-items: center; gap: 8px; padding: 10px 16px; border-radius: 999px; border: 1px solid #22C55E; background: rgba(7,4,15,.6); font-family: 'JetBrains Mono', monospace; font-size: 13px; font-weight: 700; color: #FFFFFF; box-shadow: 0 0 20px #22C55E40"><span class="pl" style="width: 8px; height: 8px; border-radius: 50%; background: #22C55E; animation-delay: 1.2000000000000002s"></span>VERIFIED</div>
            </div>
            <div style="margin-top: 38px; display: flex; flex-wrap: wrap; gap: 14px; justify-content: center">
              <button type="button" @click="openGetStarted" class="nb vf-btn" style="background: #2DD4BF; color: #07040F; font-weight: 700; font-size: 17px; padding: 17px 32px; border-radius: 12px">Start Remediating →</button>
              <button type="button" @click="openDemo" style="cursor: pointer; border: 1px solid rgba(255,255,255,.4); background: rgba(255,255,255,.06); color: #FFFFFF; font: 600 17px Inter, sans-serif; padding: 17px 32px; border-radius: 12px">Try the demo</button>
            </div>
          </div>
        </div>
      </section>
    </main>

    <!-- Dialogs above the fixed header; vfx-float keeps the design styles. -->
    <div class="vfx vfx-float">
      <FixyGreeter :suppressed="!!xpRole || showAdminSignUpModal" />

      <!-- EXPERIENCE AS: the walkthrough in a dialog -->
      <div v-if="xpRole" class="xp-fade" style="position: fixed; inset: 0; z-index: 1045; background: rgba(3,1,8,.82); backdrop-filter: blur(6px); display: flex; align-items: center; justify-content: center; padding: 20px" @click.self="closeXp">
        <div ref="xpDialog" class="xp-pop" role="dialog" aria-modal="true" aria-label="Experience VAPTFIX" tabindex="-1" style="position: relative; width: 1140px; max-width: 100%; max-height: calc(100vh - 40px); overflow-y: auto; background: #110A26; border: 1px solid rgba(45,212,191,.4); border-radius: 22px; box-shadow: 0 0 80px rgba(45,212,191,.2)">
          <ExperienceWalkthrough v-model:role="xpRole" :restart-key="xpKey" closable @close="closeXp" />
        </div>
      </div>
    </div>

    <Footer />

    <ThreatRadar :paused="showAdminSignUpModal || !!xpRole" @check="openDemo" />

    <AdminSignUpModal
      v-if="showAdminSignUpModal"
      :show="showAdminSignUpModal"
      @close="closeAdminSignUpModal"
      @open-signin="handleOpenSignInFromAdminSignUp"
    />
  </div>
</template>

<script>
import { defineAsyncComponent } from 'vue';
import Header from '@/components/admin-component/Header.vue';
import Footer from '@/components/admin-component/Footer.vue';
import MatrixRain from '@/components/marketing/MatrixRain.vue';
import ThreatRadar from '@/components/marketing/ThreatRadar.vue';
import PageRain from '@/components/marketing/PageRain.vue';
import FixyGreeter from '@/components/marketing/FixyGreeter.vue';
import ExperienceWalkthrough from '@/components/marketing/ExperienceWalkthrough.vue';
import googleIcon from '@/assets/images/google-workspace.svg';
import { extractClaimInviteToken, storeClaimInviteToken } from '@/utils/claimInvite';
import {
  isAdminSetPasswordDeepLink,
  isUserSetPasswordDeepLink,
  readStoredSetPasswordDeepLink,
} from '@/utils/userSetPasswordDeepLink';
import { SEV } from '@/utils/severityColors';
import { writeLockedRoute } from '@/utils/routeLock';
import { hasAuthSession } from '@/utils/authenticatedHome';
import { useAuthStore } from '@/stores/authStore';
import markIcon from '@/assets/images/vaptfix-mark.svg';
import slackIcon from '@/assets/images/slack.png';
import teamsIcon from '@/assets/images/teams.png';
import nvidiaBadge from '@/assets/images/nvidia-inception-badge.png';
import humanImage from '@/assets/images/home/human.webp';
import Swal from 'sweetalert2';
import '@/assets/vfx.css';

const STATUS_STRIP = [
  { t: 'SCANNING HYBRID CLOUD', c: '#2DD4BF' }, { t: 'AI TRIAGE ONLINE', c: '#22C55E' }, { t: 'EXPERT VALIDATION ACTIVE', c: '#FBBF24' },
  { t: 'SLACK · TEAMS · GOOGLE WORKSPACE SYNCED', c: '#2DD4BF' }, { t: 'AUDIT TRAIL RECORDING', c: '#EF4444' }, { t: 'REMEDIATION PIPELINE NOMINAL', c: '#22C55E' }
];

const TERMINAL_LINES = [
  ['$ vaptfix ingest xyz-internal-pentest.pdf', '#FFFFFF'],
  ['  ✓ parsed 200 assets · 48 distinct findings', '#86EFAC'],
  ['$ vaptfix triage --ai --expert-review', '#FFFFFF'],
  ['  ! 18 critical  11 high  18 medium  4 low', '#FCA5A5'],
  ['  ✓ fix plans drafted · 3 false positives removed', '#86EFAC'],
  ['$ vaptfix assign --via slack,teams,gws', '#FFFFFF'],
  ['  → #417 SMBv1 → @karan  due 2d', '#5EEAD4'],
  ['  ✓ audit trail recording', '#86EFAC']
];

const VALUES = [
  { k: '01 / CLARITY', t: 'From Chaos to Clarity', b: 'VAPTFIX turns vulnerability chaos into a clear chain of accountability — your CISO knows the risk, your teams know their role, and your auditors know the numbers.' },
  { k: '02 / PARTNERSHIP', t: 'Not a Project. A Partnership.', b: 'Most tools scan and walk away. VAPTFIX stays — scanning, remediating, escalating, and even building compensatory controls until every vulnerability is closed.' },
  { k: '03 / COMPLIANCE', t: "The Regulator's Ready Report", b: 'From discovery to compliance report in one platform — VAPTFIX gives you audit-ready vulnerability documentation the moment your regulator asks for it.' },
  { k: '04 / SPEED', t: 'Fix It Faster. Prove It Faster.', b: 'Your IT team gets exact remediation steps and human support. Your CISO gets real-time fix timelines. Your auditors get the evidence. Everyone wins.' },
  { k: '05 / COLLABORATION', t: 'Assign It in Slack, Teams or Google Workspace. Track It to Done.', b: "VAPTFIX meets your teams where they already work — assign vulnerabilities via Slack, Microsoft Teams or Google Workspace, and track every fix to closure, whether it's your engineer or a third-party vendor." },
  { k: '06 / EVIDENCE', t: 'Evidence That Holds Up', b: 'Every remediation tracked with owners and timestamps — audit trails stay complete without extra spreadsheets.' }
];

const PROBLEMS = [
  { code: '01', t: 'No clear ownership', b: 'Vulnerabilities are discovered but no one is assigned to fix them. Without clear ownership, critical issues slip through the cracks indefinitely.' },
  { code: '02', t: 'Vague remediation guidance', b: 'Reports list vulnerabilities but provide no actionable steps. Teams are left to research fixes on their own, wasting time and introducing errors.' },
  { code: '03', t: 'No risk prioritization', b: 'All vulnerabilities appear equal in a spreadsheet. Without proper risk scoring, teams fix low-impact issues while critical exposures remain open.' }
];

const INTEGRATIONS = [
  { id: 'teams', name: 'Microsoft Teams', color: '#7B83EB', tint: 'rgba(123,131,235,.16)', x: '154px', y: '0px', where: 'Microsoft Teams · Security Remediation channel' },
  { id: 'slack', name: 'Slack', color: '#E01E5A', tint: 'rgba(224,30,90,.16)', x: '16px', y: '318px', where: 'Slack · #sec-remediation' },
  { id: 'gws', name: 'Google Workspace', color: '#4285F4', tint: 'rgba(66,133,244,.16)', x: '292px', y: '318px', where: 'Google Workspace · Gmail, Calendar, Chat, Drive' }
];

const SEVERITY_BARS = [
  { label: 'Critical', n: 18, pct: '100%', color: SEV.critical }, { label: 'High', n: 11, pct: '61%', color: SEV.high },
  { label: 'Medium', n: 18, pct: '100%', color: SEV.medium }, { label: 'Low', n: 4, pct: '22%', color: SEV.low }
];

const AUDIT_LOG = [
  { who: 'System', what: 'Pentest report imported — 48 findings created' }, { who: 'AI', what: 'Fix plans drafted for 48 findings' },
  { who: 'Expert', what: '3 false positives removed after manual validation' }, { who: '@karan', what: 'Accepted finding #417 in Slack' },
  { who: '@karan', what: 'Marked #417 remediated, evidence attached' }, { who: 'Scanner', what: 'Re-scan verified #417 closed' }
];

const REVIEWS = [
  { q: 'VAPTFIX is the single platform where every vulnerability gets an owner, a deadline, a fix, and a paper trail — from first scan to final sign-off.', i: 'SD', r: 'Security Director', s: 'Financial services' },
  { q: "From the moment a vulnerability is found to the moment it's proven closed, VAPTFIX keeps your teams accountable, your leadership informed, and your regulators satisfied.", i: 'IR', r: 'Head of IT Risk', s: 'Technology' },
  { q: 'VAPTFIX transforms vulnerability management from a one-off IT headache into a continuous, measurable, boardroom-ready security operation.', i: 'VE', r: 'VP Engineering', s: 'SaaS' },
  { q: "One platform. Every vulnerability tracked, every team accountable, every regulator answered, every risk closed — that's VAPTFIX.", i: 'CL', r: 'Compliance Lead', s: 'Regulated industry' },
  { q: "VAPTFIX is the only vulnerability management platform that doesn't stop at detection — it drives every fix to completion with the people, process, and proof your organization demands.", i: 'CI', r: 'CISO', s: 'Enterprise' }
];

const SCHEDULING = [
  { n: 1, t: 'Security on your timeline', b: 'Provision for assessment of frequencies that match your risk appetite—from daily continuous scans for critical production assets to comprehensive annual deep-dives for compliance.' },
  { n: 2, t: 'Expert Mitigation Support', b: 'Gain access to expert mitigation support to help your team navigate complex remediations. Our specialists provide manual validation to remove false positives.' },
  { n: 3, t: 'Native Slack, Teams & Google Workspace Integration', b: 'Keep everyone aligned with real-time notifications and task management directly within Slack, Microsoft Teams and Google Workspace. Reduce friction between security and IT teams.' },
  { n: 4, t: 'Comprehensive Asset Command Center', b: 'Get a comprehensive view of your vulnerabilities across all assets. Track trends, monitor your global risk score, and stay audit-ready with evidence for every remediation action.' }
];

const DEMO_TABS = [
  { id: 'dash', label: 'Dashboard', path: 'dashboard' },
  { id: 'fix', label: 'Guided fix', path: 'findings/417/fix' },
  { id: 'slack', label: 'Slack & Teams', path: 'integrations/slack' },
  { id: 'audit', label: 'Audit trail', path: 'audit-trail' },
];

export default {
  name: 'HomeView',
  components: {
    Header,
    Footer,
    MatrixRain,
    ThreatRadar,
    PageRain,
    FixyGreeter,
    ExperienceWalkthrough,
    AdminSignUpModal: defineAsyncComponent(() => import('@/components/admin-component/AdminSignUpModal.vue')),
  },
  data() {
    return {
      showAdminSignUpModal: false,
      markIcon,
      googleIcon,
      xpRole: null,
      xpKey: 0,
      slackIcon,
      teamsIcon,
      nvidiaBadge,
      humanImage,
      // Lists that scroll as a marquee are doubled so the loop has no gap.
      strip: [...STATUS_STRIP, ...STATUS_STRIP],
      values: [...VALUES, ...VALUES],
      problems: PROBLEMS,
      bars: SEVERITY_BARS,
      audit: AUDIT_LOG,
      sched: SCHEDULING,
      termCount: 0,
      activeTab: 'dash',
      activeReview: 0,
      activeIntegration: 'teams',
      integrationPinned: false,
    };
  },
  computed: {
    term() {
      return TERMINAL_LINES.slice(0, this.termCount).map(([t, c]) => ({ t, c }));
    },
    tabs() {
      return DEMO_TABS.map(({ id, label }) => {
        const on = this.activeTab === id;
        return {
          label,
          pick: () => { this.activeTab = id; },
          bg: on ? '#241447' : 'transparent',
          fg: on ? '#FFFFFF' : '#B9B3D1',
          border: on ? '#2DD4BF' : 'rgba(255,255,255,.14)',
        };
      });
    },
    tabPath() {
      return DEMO_TABS.find((tab) => tab.id === this.activeTab).path;
    },
    integs() {
      return INTEGRATIONS.map((item) => {
        const on = item.id === this.activeIntegration;
        return {
          ...item,
          on,
          pick: () => {
            this.activeIntegration = item.id;
            this.integrationPinned = true;
          },
          border: on ? item.color : 'rgba(255,255,255,.12)',
          glow: on ? `0 0 30px ${item.color}66` : 'none',
          tabBg: on ? item.tint : 'transparent',
        };
      });
    },
    currentIntegration() {
      return INTEGRATIONS.find((item) => item.id === this.activeIntegration);
    },
    rev() {
      return REVIEWS[this.activeReview];
    },
    dots() {
      return REVIEWS.map((_, index) => ({
        w: index === this.activeReview ? '28px' : '8px',
        c: index === this.activeReview ? '#2DD4BF' : 'var(--vf-dot-off)',
      }));
    },
  },
  mounted() {
    if (sessionStorage.getItem('vaptfix_account_deleted') === '1') {
      sessionStorage.removeItem('vaptfix_account_deleted');
      Swal.fire({
        icon: 'info',
        title: 'Account deleted',
        text: 'Your account has been permanently deleted.',
        confirmButtonColor: '#241447',
      });
    }
    if (!hasAuthSession()) {
      writeLockedRoute(this.$route.fullPath || '/home');
    }
    this.applyClaimInviteFromRoute();

    this.motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    this.motionQuery.addEventListener('change', this.startAutoplay);
    this.startAutoplay();

    // /home#experience-admin or #experience-user opens the walkthrough.
    this.openXpFromHash();
    document.addEventListener('keydown', this.onXpKey);
  },
  watch: {
    '$route.query.invite'() {
      this.applyClaimInviteFromRoute();
    },
    '$route.hash'() {
      this.openXpFromHash();
    },
  },
  beforeUnmount() {
    document.removeEventListener('keydown', this.onXpKey);
    document.body.style.overflow = '';
    this.motionQuery.removeEventListener('change', this.startAutoplay);
    this.stopAutoplay();
  },
  methods: {
    applyClaimInviteFromRoute() {
      const query = this.$route?.query || {};
      // User/Admin set-password emails are not magic links — never open Get Started.
      if (isUserSetPasswordDeepLink(query) || isAdminSetPasswordDeepLink(query)) {
        return false;
      }
      const invite = extractClaimInviteToken(query);
      if (!invite) {
        return false;
      }
      storeClaimInviteToken(invite);
      this.showAdminSignUpModal = true;
      void useAuthStore().validateClaimInvite(invite);
      return true;
    },
    /** Typed terminal, rotating quotes and integration tabs. */
    startAutoplay() {
      this.stopAutoplay();
      if (this.motionQuery.matches) {
        this.termCount = TERMINAL_LINES.length;
        return;
      }
      const order = INTEGRATIONS.map((item) => item.id);
      this.autoplayTimers = [
        // The extra ticks hold the finished terminal on screen before it restarts.
        setInterval(() => {
          this.termCount = this.termCount >= TERMINAL_LINES.length + 4 ? 0 : this.termCount + 1;
        }, 650),
        setInterval(this.nextRev, 6500),
        setInterval(() => {
          if (this.integrationPinned) return;
          this.activeIntegration = order[(order.indexOf(this.activeIntegration) + 1) % order.length];
        }, 5000),
      ];
    },
    stopAutoplay() {
      (this.autoplayTimers || []).forEach(clearInterval);
      this.autoplayTimers = [];
    },
    nextRev() {
      this.activeReview = (this.activeReview + 1) % REVIEWS.length;
    },
    prevRev() {
      this.activeReview = (this.activeReview + REVIEWS.length - 1) % REVIEWS.length;
    },
    /** "Experience VAPTFIX": the guided walkthrough, starting as an Admin. */
    openDemo() {
      this.openXp('admin');
    },
    openXp(role) {
      this.xpRole = role === 'user' ? 'user' : 'admin';
      this.xpKey += 1;
      document.body.style.overflow = 'hidden';
      this.$nextTick(() => this.$refs.xpDialog?.focus());
    },
    closeXp() {
      this.xpRole = null;
      document.body.style.overflow = '';
      if (/^#experience-(admin|user)$/.test(this.$route.hash || '')) {
        this.$router.replace({ path: this.$route.path, query: this.$route.query });
      }
    },
    openXpFromHash() {
      const m = /^#experience-(admin|user)$/.exec(this.$route.hash || '');
      if (m) this.openXp(m[1]);
    },
    onXpKey(e) {
      if (e.key === 'Escape' && this.xpRole) this.closeXp();
    },
    openGetStarted() {
      this.showAdminSignUpModal = true;
    },
    closeAdminSignUpModal() {
      this.showAdminSignUpModal = false;
      if (readStoredSetPasswordDeepLink() || isUserSetPasswordDeepLink(this.$route?.query || {})) {
        this.$nextTick(() => {
          this.$refs.pageHeader?.applyUserSetPasswordDeepLink?.();
        });
      }
    },
    handleOpenSignInFromAdminSignUp() {
      this.closeAdminSignUpModal();
      if (this.$refs.pageHeader?.handleOpenSignInFromAdminSignUp) {
        this.$refs.pageHeader.handleOpenSignInFromAdminSignUp();
        return;
      }
      this.$refs.pageHeader?.openSignUpModal();
    },
  },
};
</script>

<style scoped>
.vfx .mq {display:flex;gap:20px;width:max-content;animation:mq 50s linear infinite}
.vfx .mq:hover {animation-play-state:paused}
@keyframes mq{to{transform:translateX(-50%)}}
.vfx .pop {animation:pop .3s cubic-bezier(.2,.9,.3,1.15) both}
@keyframes pop{from{opacity:0;transform:scale(.92)}}
.vfx .ts {animation:ts .5s cubic-bezier(.2,.9,.3,1.2) both}
@keyframes ts{from{opacity:0;transform:translateX(30px)}}
.vfx .grw {transform-origin:left;animation:grw 1.6s cubic-bezier(.2,.7,.2,1) .5s both}
@keyframes grw{from{transform:scaleX(0)}}
.vfx .bnc {animation:bnc 2.4s ease-in-out infinite alternate}
@keyframes bnc{from{transform:translateX(-60px) rotate(-6deg)}to{transform:translateX(60px) rotate(6deg)}}
.vfx .jit {animation:jit 1.8s steps(1) infinite}
@keyframes jit{0%,100%{transform:none}30%{transform:translateX(4px)}33%{transform:translateX(-3px)}36%{transform:none}70%{transform:translateX(-4px)}72%{transform:none}}
.vfx .scx {animation:scx 3.2s linear infinite}
@keyframes scx{from{transform:translateX(0)}to{transform:translateX(150px)}}
.vfx .hand {transform-origin:60px 60px;animation:vfx-sw 4s linear infinite}
.vfx .orb {transform-origin:center;animation:vfx-sw 40s linear infinite}
.vfx .zap {animation:zap 1.6s steps(1) infinite}
@keyframes zap{0%,100%{opacity:1}45%{opacity:.3}50%{opacity:1}55%{opacity:.4}}
.vfx .gauge {stroke-dasharray:126;animation:gauge 3s ease-in-out infinite alternate}
@keyframes gauge{from{stroke-dashoffset:110}to{stroke-dashoffset:40}}
.vfx .d1 { animation-delay: .15s; }
.vfx .d2 { animation-delay: .3s; }
.vfx .d3 { animation-delay: .5s; }
.vfx .spin,
.vfx .spinr { animation-duration: 6s; }

@media (max-width: 575px) {
  .vfx .nvidia-row { flex-wrap: wrap; flex-basis: 100% !important; }
}

@media (prefers-reduced-motion: reduce) {
  .vfx .mq, .vfx .pop, .vfx .ts, .vfx .grw, .vfx .bnc, .vfx .jit, .vfx .scx, .vfx .hand, .vfx .orb, .vfx .zap, .vfx .gauge { animation: none; }
}

.xp-fade {
  animation: xp-fade 0.25s ease both;
}

.xp-pop {
  animation: xp-pop 0.35s cubic-bezier(0.2, 0.9, 0.3, 1.15) both;
}

@keyframes xp-fade {
  from { opacity: 0; }
}

@keyframes xp-pop {
  from { opacity: 0; transform: translateY(16px) scale(0.98); }
}

@media (prefers-reduced-motion: reduce) {
  .xp-fade,
  .xp-pop {
    animation: none;
  }
}
</style>
