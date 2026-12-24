<template>
  <div>
    <Header ref="pageHeader" />

    <main class="vfx" style="position: relative; isolation: isolate">
      <PageRain />
      <section id="top" class="g" style="position: relative; overflow: hidden; border-bottom: 1px solid rgba(45,212,191,.12)">
        <MatrixRain aria-hidden="true" style="position: absolute; inset: 0; width: 100%; height: 100%; opacity: .45" />
        <div class="scan"></div>
        <div style="position: relative; max-width: 1260px; margin: 0 auto; padding: 84px 24px 84px; display: flex; flex-wrap: wrap; gap: 40px; align-items: center">
          <div class="up" style="flex: 1 1 520px; min-width: 0">
            <div style="display: inline-flex; align-items: center; gap: 8px; border: 1px solid rgba(45,212,191,.4); background: rgba(45,212,191,.06); color: #5EEAD4; font-size: 13px; padding: 7px 14px; border-radius: 999px; font-family: 'JetBrains Mono', monospace"><span class="pl" style="width: 7px; height: 7px; border-radius: 50%; background: #22C55E"></span>VAPTFIX ONBOARDING</div>
            <h1 style="margin: 24px 0 0; font-family: 'Space Grotesk', sans-serif; font-size: clamp(44px, 5.6vw, 74px); line-height: 1.03; letter-spacing: -.03em; color: #FFFFFF">One Journey. Wherever <span style="color: #2DD4BF; text-shadow: 0 0 30px rgba(45,212,191,.45)">Your Team Works.</span></h1>
            <p style="margin: 22px 0 0; font-size: 18px; line-height: 1.65; color: #B9B3D1; max-width: 560px">Sign up with your company email, Slack or Microsoft Teams, and keep Google Workspace in the loop. Every entry point follows the same onboarding journey.</p>
            <div style="margin-top: 30px; display: flex; flex-wrap: wrap; gap: 12px">
              <a href="#flow" style="background: #2DD4BF; color: #07040F; font-weight: 600; font-size: 16px; padding: 16px 26px; border-radius: 12px; box-shadow: 0 0 30px rgba(45,212,191,.35)">See the product flow →</a>
              <a href="#journey" style="border: 1px solid rgba(255,255,255,.22); color: #FFFFFF; font-weight: 500; font-size: 16px; padding: 16px 26px; border-radius: 12px">Pick your journey</a>
            </div>
          </div>
          <div class="up" style="flex: 1 1 540px; min-width: 0; display: flex; justify-content: center">
            <div class="vf-art" style="position: relative; width: 540px; height: 400px; --vf-art-zoom: 0.57">
              <svg width="540" height="400" viewBox="0 0 540 400" style="position: absolute; inset: 0" aria-hidden="true">
                <path d="M236 50 C318 50 318 200 392 200" fill="none" stroke="#2DD4BF" stroke-opacity=".18" stroke-width="6" />
                <path class="flow" d="M236 50 C318 50 318 200 392 200" fill="none" stroke="#2DD4BF" stroke-width="2" />
                <path d="M236 150 C318 150 318 200 392 200" fill="none" stroke="#E01E5A" stroke-opacity=".18" stroke-width="6" />
                <path class="flow" d="M236 150 C318 150 318 200 392 200" fill="none" stroke="#E01E5A" stroke-width="2" />
                <path d="M236 250 C318 250 318 200 392 200" fill="none" stroke="#7B83EB" stroke-opacity=".18" stroke-width="6" />
                <path class="flow" d="M236 250 C318 250 318 200 392 200" fill="none" stroke="#7B83EB" stroke-width="2" />
                <path d="M236 350 C318 350 318 200 392 200" fill="none" stroke="#FBBF24" stroke-opacity=".18" stroke-width="6" />
                <path class="flow" d="M236 350 C318 350 318 200 392 200" fill="none" stroke="#FBBF24" stroke-width="2" />
              </svg>
              <span class="pk" style="position: absolute; left: 0; top: 0; width: 10px; height: 10px; margin: -5px 0 0 -5px; border-radius: 50%; background: #2DD4BF; box-shadow: 0 0 14px #2DD4BF; offset-path: path('M236 50 C318 50 318 200 392 200'); animation-delay: 0.0s"></span>
              <span class="pk" style="position: absolute; left: 0; top: 0; width: 10px; height: 10px; margin: -5px 0 0 -5px; border-radius: 50%; background: #E01E5A; box-shadow: 0 0 14px #E01E5A; offset-path: path('M236 150 C318 150 318 200 392 200'); animation-delay: 0.6s"></span>
              <span class="pk" style="position: absolute; left: 0; top: 0; width: 10px; height: 10px; margin: -5px 0 0 -5px; border-radius: 50%; background: #7B83EB; box-shadow: 0 0 14px #7B83EB; offset-path: path('M236 250 C318 250 318 200 392 200'); animation-delay: 1.2s"></span>
              <span class="pk" style="position: absolute; left: 0; top: 0; width: 10px; height: 10px; margin: -5px 0 0 -5px; border-radius: 50%; background: #FBBF24; box-shadow: 0 0 14px #FBBF24; offset-path: path('M236 350 C318 350 318 200 392 200'); animation-delay: 1.7999999999999998s"></span>
              <div class="ng" style="position: absolute; left: 0; top: 16px; width: 236px; height: 68px; box-sizing: border-box; border-radius: 16px; border: 1px solid #2DD4BF55; background: linear-gradient(135deg, #2DD4BF14, #0E0920 70%); display: flex; align-items: center; gap: 12px; padding: 0 14px; --c: #2DD4BF; animation-delay: 0.0s">
                <span style="width: 36px; height: 36px; flex: none; border-radius: 10px; background: rgba(255,255,255,.06); border: 1px solid rgba(255,255,255,.12); display: flex; align-items: center; justify-content: center">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#2DD4BF" stroke-width="1.8" aria-hidden="true">
                    <rect x="3" y="5" width="18" height="14" rx="2" />
                    <path d="M3 7l9 6 9-6" />
                  </svg>
                </span>
                <span style="display: flex; flex-direction: column; min-width: 0">
                  <span style="color: #FFFFFF; font-weight: 600; font-size: 15px; white-space: nowrap">Company Email</span>
                  <span style="font-family: 'JetBrains Mono', monospace; font-size: 10px; color: #2DD4BF; white-space: nowrap">Sign up on the web</span>
                </span>
                <span class="pl" style="margin-left: auto; width: 7px; height: 7px; flex: none; border-radius: 50%; background: #22C55E; box-shadow: 0 0 8px #22C55E"></span>
              </div>
              <div class="ng" style="position: absolute; left: 0; top: 116px; width: 236px; height: 68px; box-sizing: border-box; border-radius: 16px; border: 1px solid #E01E5A55; background: linear-gradient(135deg, #E01E5A14, #0E0920 70%); display: flex; align-items: center; gap: 12px; padding: 0 14px; --c: #E01E5A; animation-delay: 0.6s">
                <span style="width: 36px; height: 36px; flex: none; border-radius: 10px; background: #FFFFFF; display: flex; align-items: center; justify-content: center">
                  <img :src="slackIcon" alt="" style="width: 24px; height: 24px" />
                </span>
                <span style="display: flex; flex-direction: column; min-width: 0">
                  <span style="color: #FFFFFF; font-weight: 600; font-size: 15px; white-space: nowrap">Slack</span>
                  <span style="font-family: 'JetBrains Mono', monospace; font-size: 10px; color: #E01E5A; white-space: nowrap">Cards in your channels</span>
                </span>
                <span class="pl" style="margin-left: auto; width: 7px; height: 7px; flex: none; border-radius: 50%; background: #22C55E; box-shadow: 0 0 8px #22C55E"></span>
              </div>
              <div class="ng" style="position: absolute; left: 0; top: 216px; width: 236px; height: 68px; box-sizing: border-box; border-radius: 16px; border: 1px solid #7B83EB55; background: linear-gradient(135deg, #7B83EB14, #0E0920 70%); display: flex; align-items: center; gap: 12px; padding: 0 14px; --c: #7B83EB; animation-delay: 1.2s">
                <span style="width: 36px; height: 36px; flex: none; border-radius: 10px; background: #FFFFFF; display: flex; align-items: center; justify-content: center">
                  <img :src="teamsIcon" alt="" style="width: 24px; height: 24px" />
                </span>
                <span style="display: flex; flex-direction: column; min-width: 0">
                  <span style="color: #FFFFFF; font-weight: 600; font-size: 15px; white-space: nowrap">Microsoft Teams</span>
                  <span style="font-family: 'JetBrains Mono', monospace; font-size: 10px; color: #7B83EB; white-space: nowrap">Adaptive Cards in Teams</span>
                </span>
                <span class="pl" style="margin-left: auto; width: 7px; height: 7px; flex: none; border-radius: 50%; background: #22C55E; box-shadow: 0 0 8px #22C55E"></span>
              </div>
              <div class="ng" style="position: absolute; left: 0; top: 316px; width: 236px; height: 68px; box-sizing: border-box; border-radius: 16px; border: 1px solid #FBBF2455; background: linear-gradient(135deg, #FBBF2414, #0E0920 70%); display: flex; align-items: center; gap: 12px; padding: 0 14px; --c: #FBBF24; animation-delay: 1.7999999999999998s">
                <span style="width: 36px; height: 36px; flex: none; border-radius: 10px; background: #FFFFFF; display: flex; align-items: center; justify-content: center">
                  <img :src="googleWorkspaceIcon" alt="" style="width: 24px; height: 24px" />
                </span>
                <span style="display: flex; flex-direction: column; min-width: 0">
                  <span style="color: #FFFFFF; font-weight: 600; font-size: 15px; white-space: nowrap">Google Workspace</span>
                  <span style="font-family: 'JetBrains Mono', monospace; font-size: 10px; color: #FBBF24; white-space: nowrap">Gmail · Calendar · Drive</span>
                </span>
                <span class="pl" style="margin-left: auto; width: 7px; height: 7px; flex: none; border-radius: 50%; background: #22C55E; box-shadow: 0 0 8px #22C55E"></span>
              </div>
              <div style="position: absolute; left: 386px; top: 126px; width: 148px; height: 148px">
                <span class="spin" style="position: absolute; inset: -14px; border-radius: 50%; border: 1px dashed rgba(45,212,191,.45)"></span>
                <span class="ring" style="position: absolute; inset: 0; border-radius: 36px; border: 2px solid #2DD4BF"></span>
                <div style="position: absolute; inset: 0; border-radius: 36px; background: radial-gradient(circle at 50% 30%, #3A2370, #241447 70%); border: 1px solid #2DD4BF; box-shadow: 0 0 60px rgba(45,212,191,.45), inset 0 0 30px rgba(45,212,191,.15); display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 6px">
                  <img :src="markIcon" alt="" style="width: 52px; height: 52px" />
                  <span style="font-family: 'Space Grotesk', sans-serif; font-weight: 700; font-size: 17px; color: #FFFFFF; letter-spacing: .04em">VAPTFIX</span>
                  <span style="font-family: 'JetBrains Mono', monospace; font-size: 10px; letter-spacing: .12em; color: #5EEAD4">ONE JOURNEY</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section id="flow" style="max-width: 1260px; margin: 0 auto; padding: 96px 24px">
        <div style="max-width: 780px">
          <div style="font-family: 'JetBrains Mono', monospace; font-size: 13px; letter-spacing: .14em; color: #2DD4BF">// PRODUCT FLOW</div>
          <h2 style="margin: 12px 0 0; font-family: 'Space Grotesk', sans-serif; font-size: clamp(32px, 4vw, 50px); line-height: 1.08; letter-spacing: -.02em; color: #FFFFFF">From a finding to a verified fix</h2>
          <p style="margin: 14px 0 0; font-size: 17px; line-height: 1.65; color: #B9B3D1">Four steps. The model writes the plan. A person approves it before anything runs. The plan stays on record with the finding it came from and the model that wrote it.</p>
        </div>
        <div style="margin-top: 40px; display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 270px), 1fr)); gap: 16px">
          <div class="lift" style="position: relative; overflow: hidden; border: 1px solid rgba(255,255,255,.1); background: #0E0920; border-radius: 18px; padding: 24px; box-shadow: none">
            <div class="shim" style="position: absolute; left: 0; right: 0; top: 0; height: 2px"></div>
            <div style="display: flex; align-items: center; justify-content: space-between; gap: 10px">
              <span style="font-family: 'JetBrains Mono', monospace; font-size: 30px; font-weight: 700; color: #2DD4BF; text-shadow: 0 0 18px #2DD4BF66">01</span>
              <span style="font-family: 'JetBrains Mono', monospace; font-size: 10px; letter-spacing: .1em; padding: 4px 8px; border-radius: 6px; border: 1px solid #2DD4BF; color: #2DD4BF">RULES</span>
            </div>
            <div style="margin: 14px 0 4px; border-radius: 12px; overflow: hidden">
              <svg width="100%" height="110" viewBox="0 0 240 110" aria-hidden="true">
                <g font-family="JetBrains Mono" font-size="9">
                  <g class="ing1">
                    <rect x="8" y="14" width="62" height="20" rx="5" fill="#0B0718" stroke="#2DD4BF" />
                    <text x="16" y="27" fill="#5EEAD4">.nessus</text>
                  </g>
                  <g class="ing1" style="animation-delay:.9s">
                    <rect x="8" y="45" width="62" height="20" rx="5" fill="#0B0718" stroke="#FB923C" />
                    <text x="14" y="58" fill="#FDBA74">AWS SH</text>
                  </g>
                  <g class="ing1" style="animation-delay:1.8s">
                    <rect x="8" y="76" width="62" height="20" rx="5" fill="#0B0718" stroke="#A5ABF5" />
                    <text x="15" y="89" fill="#C7CAFB">custom</text>
                  </g>
                </g>
                <path class="flow" d="M74 24 C110 24 110 55 140 55 M74 55 H140 M74 86 C110 86 110 55 140 55" fill="none" stroke="#2DD4BF" stroke-width="1.5" />
                <rect x="140" y="30" width="92" height="50" rx="10" fill="#0B0718" stroke="#2DD4BF" />
                <text x="150" y="48" font-family="JetBrains Mono" font-size="9" fill="#8E88A8">PARSED</text>
                <text class="cnt" x="150" y="68" font-family="JetBrains Mono" font-size="14" font-weight="700" fill="#FFFFFF">48 findings</text>
              </svg>
            </div>
            <h3 style="margin: 12px 0 8px; font-size: 22px; color: #FFFFFF">Ingest</h3>
            <p style="margin: 0; font-size: 14px; line-height: 1.65; color: #C9C3DE">Findings come in from an uploaded assessment. Accepted today: Nessus files, AWS Security Hub exports, and custom assessment files. VAPTFIX reads the file for assets, findings, severity, and the technical evidence already in the report.</p>
          </div>
          <div class="lift" style="position: relative; overflow: hidden; border: 1px solid rgba(255,255,255,.1); background: #0E0920; border-radius: 18px; padding: 24px; box-shadow: none">
            <div class="shim" style="position: absolute; left: 0; right: 0; top: 0; height: 2px"></div>
            <div style="display: flex; align-items: center; justify-content: space-between; gap: 10px">
              <span style="font-family: 'JetBrains Mono', monospace; font-size: 30px; font-weight: 700; color: #FBBF24; text-shadow: 0 0 18px #FBBF2466">02</span>
              <span style="font-family: 'JetBrains Mono', monospace; font-size: 10px; letter-spacing: .1em; padding: 4px 8px; border-radius: 6px; border: 1px solid #FBBF24; color: #FBBF24">RULES</span>
            </div>
            <div style="margin: 14px 0 4px; border-radius: 12px; overflow: hidden">
              <svg width="100%" height="110" viewBox="0 0 240 110" aria-hidden="true">
                <g font-family="JetBrains Mono" font-size="9">
                  <g class="srt" style="--y:-48px">
                    <rect x="10" y="72" width="220" height="18" rx="5" fill="rgba(180,35,24,.25)" stroke="#b42318" />
                    <text x="18" y="84" style="fill: var(--vf-sev-critical)">CRITICAL · RCE on edge host</text>
                  </g>
                  <g class="srt" style="--y:24px;animation-delay:.1s">
                    <rect x="10" y="24" width="220" height="18" rx="5" fill="rgba(245,158,11,.12)" stroke="#f59e0b" />
                    <text x="18" y="36" style="fill: var(--vf-sev-medium)">MEDIUM · TLS 1.0 enabled</text>
                  </g>
                  <g class="srt" style="--y:24px;animation-delay:.2s">
                    <rect x="10" y="48" width="220" height="18" rx="5" fill="rgba(220,38,38,.15)" stroke="#dc2626" />
                    <text x="18" y="60" style="fill: var(--vf-sev-high)">HIGH · default admin creds</text>
                  </g>
                </g>
                <text x="10" y="14" font-family="JetBrains Mono" font-size="8" fill="#8E88A8">RANK BY SEVERITY → OWNER</text>
              </svg>
            </div>
            <h3 style="margin: 12px 0 8px; font-size: 22px; color: #FFFFFF">Prioritise</h3>
            <p style="margin: 0; font-size: 14px; line-height: 1.65; color: #C9C3DE">Each finding is ranked by severity. This step is rules and ownership in VAPTFIX. The model does not decide priority.</p>
          </div>
          <div class="lift" style="position: relative; overflow: hidden; border: 1px solid #9BD34A; background: linear-gradient(160deg, rgba(118,185,0,.12), #0E0920 60%); border-radius: 18px; padding: 24px; box-shadow: 0 0 40px rgba(118,185,0,.15)">
            <div class="shim" style="position: absolute; left: 0; right: 0; top: 0; height: 2px"></div>
            <div style="display: flex; align-items: center; justify-content: space-between; gap: 10px">
              <span style="font-family: 'JetBrains Mono', monospace; font-size: 30px; font-weight: 700; color: #9BD34A; text-shadow: 0 0 18px #9BD34A66">03</span>
              <span style="font-family: 'JetBrains Mono', monospace; font-size: 10px; letter-spacing: .1em; padding: 4px 8px; border-radius: 6px; border: 1px solid #9BD34A; color: #9BD34A">MODEL</span>
            </div>
            <div style="margin: 14px 0 4px; border-radius: 12px; overflow: hidden">
              <div style="height: 110px; box-sizing: border-box; border-radius: 10px; background: #0B0718; border: 1px solid rgba(118,185,0,.35); padding: 10px 12px; font-family: JetBrains Mono, monospace; font-size: 10px; line-height: 1.7; overflow: hidden">
                <div style="color: #B5E46B">nim.plan(finding #417)</div>
                <div class="ln" style="color: #C9C3DE; animation-delay: .4s">1. back up sshd_config</div>
                <div class="ln" style="color: #C9C3DE; animation-delay: .9s">2. disable weak ciphers</div>
                <div class="ln" style="color: #C9C3DE; animation-delay: 1.4s">3. verify · rollback ready</div>
                <div class="ln pl" style="color: #FDE68A; animation-delay: 1.9s">⏸ awaiting approval</div>
              </div>
            </div>
            <h3 style="margin: 12px 0 8px; font-size: 22px; color: #FFFFFF">Plan</h3>
            <p style="margin: 0; font-size: 14px; line-height: 1.65; color: #C9C3DE">This is the step the model performs. NVIDIA NIM processes the ingested finding and generates a remediation plan: ordered steps, a script where automation applies, instructions to verify the fix, and rollback guidance. Nothing in that plan runs automatically. A person on your team must approve it first. VAPTFIX stores the plan alongside the source finding and records which NVIDIA model generated the remediation steps, preserving traceability between the original finding and the proposed fix.</p>
          </div>
          <div class="lift" style="position: relative; overflow: hidden; border: 1px solid rgba(255,255,255,.1); background: #0E0920; border-radius: 18px; padding: 24px; box-shadow: none">
            <div class="shim" style="position: absolute; left: 0; right: 0; top: 0; height: 2px"></div>
            <div style="display: flex; align-items: center; justify-content: space-between; gap: 10px">
              <span style="font-family: 'JetBrains Mono', monospace; font-size: 30px; font-weight: 700; color: #7B83EB; text-shadow: 0 0 18px #7B83EB66">04</span>
              <span style="font-family: 'JetBrains Mono', monospace; font-size: 10px; letter-spacing: .1em; padding: 4px 8px; border-radius: 6px; border: 1px solid #7B83EB; color: #7B83EB">HUMAN-APPROVED</span>
            </div>
            <div style="margin: 14px 0 4px; border-radius: 12px; overflow: hidden">
              <svg width="100%" height="110" viewBox="0 0 240 110" aria-hidden="true">
                <g font-family="JetBrains Mono" font-size="9">
                  <rect x="10" y="10" width="220" height="90" rx="10" fill="#0B0718" stroke="rgba(123,131,235,.5)" />
                  <text x="22" y="30" fill="#C7CAFB">✓ approved by @ravi</text>
                  <text x="22" y="50" fill="#E9E5F5">step 2/3 running…</text>
                  <rect x="22" y="62" width="196" height="8" rx="4" fill="rgba(255,255,255,.08)" />
                  <rect class="exb" x="22" y="62" width="196" height="8" rx="4" fill="#7B83EB" />
                  <text class="exd" x="22" y="90" fill="#86EFAC">✓ done · rollback not needed</text>
                </g>
              </svg>
            </div>
            <h3 style="margin: 12px 0 8px; font-size: 22px; color: #FFFFFF">Execute</h3>
            <p style="margin: 0; font-size: 14px; line-height: 1.65; color: #C9C3DE">Approved work runs in the order on the plan, in the website, Slack, or Microsoft Teams. A step that changes a system waits for approval. If the change should not stand, the team stops it and follows the rollback written in the plan. The model does not execute the fix.</p>
          </div>
        </div>
      </section>
      <section id="journey" class="g" style="border-top: 1px solid rgba(45,212,191,.12); border-bottom: 1px solid rgba(45,212,191,.12)">
        <div style="max-width: 1100px; margin: 0 auto; padding: 96px 24px">
          <div style="text-align: center">
            <div style="font-family: 'JetBrains Mono', monospace; font-size: 13px; letter-spacing: .14em; color: #2DD4BF">// ONBOARDING JOURNEYS</div>
            <h2 style="margin: 12px 0 0; font-family: 'Space Grotesk', sans-serif; font-size: clamp(32px, 4vw, 50px); line-height: 1.08; letter-spacing: -.02em; color: #FFFFFF">Pick your entry point</h2>
          </div>
          <div role="tablist" aria-label="Onboarding journey" style="margin: 30px auto 0; max-width: 840px; display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 170px), 1fr)); gap: 6px; padding: 6px; border-radius: 16px; background: #0E0920; border: 1px solid rgba(255,255,255,.1)">
            <button v-for="(tb, tbIndex) in tabs" :key="tbIndex" type="button" role="tab" :aria-selected="tb.sel" @click="tb.pick" style="cursor: pointer; display: flex; align-items: center; justify-content: center; gap: 8px; border: 0; border-radius: 11px; padding: 13px 10px; font: 600 14px Inter, sans-serif" :style="{ background: tb.bg, color: tb.fg, boxShadow: tb.glow }"><img v-if="tb.img" :src="tb.img" alt="" style="width: 18px; height: 18px; border-radius: 4px; background: #FFFFFF" />{{ tb.label }}</button>
          </div>
          <div :key="activeChannel" class="tb" style="margin-top: 36px">
            <div style="text-align: center">
              <h3 style="margin: 0; font-family: 'Space Grotesk', sans-serif; font-size: 32px; color: #FFFFFF">{{ j.title }}</h3>
              <p style="margin: 10px auto 0; max-width: 680px; font-size: 16px; line-height: 1.6; color: #B9B3D1">{{ j.intro }}</p>
            </div>
            <div v-if="j.badge" style="margin: 20px auto 0; max-width: 760px; display: flex; gap: 12px; align-items: flex-start; padding: 14px 16px; border-radius: 14px; border: 1px solid rgba(251,191,36,.45); background: rgba(251,191,36,.07)">
              <span class="pl" style="flex: none; margin-top: 4px; font-family: 'JetBrains Mono', monospace; font-size: 10px; font-weight: 700; padding: 4px 8px; border-radius: 6px; background: #FBBF24; color: #07040F">MARKETPLACE: IN REVIEW</span>
              <span style="font-size: 14px; line-height: 1.55; color: #E9E5F5">{{ j.badge }}</span>
            </div>
            <div v-for="(p, pIndex) in j.parts" :key="pIndex" style="margin-top: 40px">
              <div v-if="p.name" style="display: flex; align-items: baseline; gap: 12px; flex-wrap: wrap">
                <span style="font-family: 'JetBrains Mono', monospace; font-size: 12px; font-weight: 700; padding: 4px 9px; border-radius: 6px; background: #2DD4BF; color: #07040F">{{ p.label }}</span>
                <h4 style="margin: 0; font-family: 'Space Grotesk', sans-serif; font-size: 24px; color: #FFFFFF">{{ p.name }}</h4>
              </div>
              <p v-if="p.note" style="margin: 8px 0 0; font-size: 14px; color: #8E88A8">{{ p.note }}</p>
              <div style="position: relative; margin-top: 20px; padding-left: 34px">
                <div style="position: absolute; left: 17px; top: 6px; bottom: 6px; width: 2px; background: linear-gradient(180deg, #2DD4BF, rgba(123,131,235,.4))"></div>
                <div v-for="(s, sIndex) in p.steps" :key="sIndex" style="position: relative; margin-bottom: 14px">
                  <span class="lit" style="position: absolute; left: -34px; top: 14px; width: 36px; height: 36px; box-sizing: border-box; border-radius: 10px; border: 1px solid rgba(45,212,191,.25); background: #0E0920; display: flex; align-items: center; justify-content: center; font-family: 'JetBrains Mono', monospace; font-size: 12px; font-weight: 700" :style="{ animationDelay: s.delay }">{{ s.no }}</span>
                  <div class="lift" style="margin-left: 16px; border: 1px solid rgba(255,255,255,.09); background: #0E0920; border-radius: 14px; padding: 16px 18px">
                    <div style="display: flex; align-items: center; gap: 8px; flex-wrap: wrap">
                      <span style="font-size: 17px; font-weight: 700; color: #FFFFFF">{{ s.t }}</span>
                      <span v-if="s.tag" style="font-family: 'JetBrains Mono', monospace; font-size: 10px; letter-spacing: .08em; padding: 3px 7px; border-radius: 5px" :style="{ border: `1px solid ${s.tagColor}`, color: s.tagColor }">{{ s.tag }}</span>
                      <span v-if="s.opt" style="font-family: 'JetBrains Mono', monospace; font-size: 10px; padding: 3px 7px; border-radius: 5px; background: rgba(251,191,36,.15); color: #FDE68A">{{ s.opt }}</span>
                    </div>
                    <p style="margin: 6px 0 0; font-size: 14px; line-height: 1.6; color: #C9C3DE">{{ s.d }}</p>
                    <div v-if="s.chips.length" style="margin-top: 10px; display: flex; flex-wrap: wrap; gap: 6px">
                      <span v-for="(c, cIndex) in s.chips" :key="cIndex" style="font-family: 'JetBrains Mono', monospace; font-size: 11px; padding: 5px 9px; border-radius: 6px" :style="{ border: `1px solid ${c.border}`, color: c.color, background: c.bg }">{{ c.x }}</span>
                    </div>
                    <div v-if="s.paths.length" style="margin-top: 12px; display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 240px), 1fr)); gap: 10px">
                      <div v-for="(pa, paIndex) in s.paths" :key="paIndex" style="border: 1px solid rgba(45,212,191,.3); border-radius: 12px; padding: 14px; background: rgba(45,212,191,.04)">
                        <div style="font-family: 'JetBrains Mono', monospace; font-size: 11px; color: #5EEAD4">{{ pa.t }}</div>
                        <p style="margin: 6px 0 0; font-size: 13px; line-height: 1.55; color: #C9C3DE">{{ pa.d }}</p>
                        <div style="margin-top: 8px; display: flex; flex-wrap: wrap; gap: 6px">
                          <span v-for="(pc, pcIndex) in pa.chips" :key="pcIndex" style="font-family: 'JetBrains Mono', monospace; font-size: 11px; padding: 4px 8px; border-radius: 6px; background: rgba(255,255,255,.06); color: #E9E5F5">{{ pc }}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div v-if="p.channels.length" style="margin: 6px 0 0 50px; border: 1px solid rgba(45,212,191,.35); border-radius: 14px; padding: 16px; background: #0B0718">
                <div style="font-family: 'JetBrains Mono', monospace; font-size: 11px; letter-spacing: .1em; color: #8E88A8">{{ p.chTitle }}</div>
                <div style="margin-top: 10px; display: flex; flex-direction: column; gap: 6px">
                  <div v-for="(ch, chIndex) in p.channels" :key="chIndex" class="lit" style="font-family: 'JetBrains Mono', monospace; font-size: 13px; padding: 8px 12px; border-radius: 8px; border: 1px solid rgba(45,212,191,.2); background: rgba(14,9,32,.9)" :style="{ animationDelay: ch.delay }">{{ ch.x }}</div>
                </div>
              </div>
            </div>
            <div style="margin-top: 34px; text-align: center">
              <button type="button" class="nb vf-btn" style="display: inline-block; background: #2DD4BF; color: #07040F; font-weight: 700; font-size: 16px; padding: 16px 30px; border-radius: 12px" :disabled="!!oauthLoading" @click="startJourney">{{ oauthLoading ? 'Connecting...' : `${j.cta} →` }}</button>
            </div>
          </div>
        </div>
      </section>
    </main>

    <Footer />

    <SignUpModal v-if="showSignInModal" :show="showSignInModal" @close="closeModal" />
    <AdminSignUpModal v-if="showAdminSignUpModal" :show="showAdminSignUpModal" @close="closeAdminSignUpModal" @open-signin="handleOpenSignIn" />
  </div>
</template>

<script>
import Header from '@/components/admin-component/Header.vue';
import Footer from '@/components/admin-component/Footer.vue';
import MatrixRain from '@/components/marketing/MatrixRain.vue';
import SignUpModal from '@/components/admin-component/SignUpModal.vue';
import AdminSignUpModal from '@/components/admin-component/AdminSignUpModal.vue';
import { SEV } from '@/utils/severityColors';
import { useAuthStore } from '@/stores/authStore';
import Swal from 'sweetalert2';
import { consumeAdminPlatformOAuthError } from '@/utils/platformOAuthMessage';
import { openTeamsOAuthPopup } from '@/utils/teamsDeepLink';
import markIcon from '@/assets/images/vaptfix-mark.svg';
import slackIcon from '@/assets/images/slack.png';
import teamsIcon from '@/assets/images/teams.png';
import googleWorkspaceIcon from '@/assets/images/google-workspace.svg';
import JOURNEYS from '@/data/marketing/onboardingJourneys.json';
import PageRain from '@/components/marketing/PageRain.vue';
import '@/assets/vfx.css';

const CHANNELS = [
  { id: 'email', label: 'Company Email' },
  { id: 'slack', label: 'Slack', img: slackIcon },
  { id: 'teams', label: 'Microsoft Teams', img: teamsIcon },
  { id: 'gws', label: 'Google Workspace', img: googleWorkspaceIcon },
];
const TAG_COLORS = {
  VAPTFIX: '#2DD4BF',
  SLACK: '#F472B6',
  TEAMS: '#A5ABF5',
  MICROSOFT: '#A5ABF5',
  EMAIL: '#FDE68A',
  GOOGLE: '#FBBF24',
};
const RISK_COLORS = { Critical: SEV.critical, High: SEV.high, Medium: SEV.medium, Low: SEV.low };

export default {
  name: 'HowVaptfixWorksView',
  components: { PageRain, Header, Footer, MatrixRain, SignUpModal, AdminSignUpModal },

  data() {
    return {
      showSignInModal: false,
      showAdminSignUpModal: false,
      oauthLoading: '',
      activeChannel: 'email',
      markIcon,
      slackIcon,
      teamsIcon,
      googleWorkspaceIcon,
      backendBase: 'https://vaptbackend.secureitlab.com',
      authStore: null,
    };
  },

  computed: {
    tabs() {
      return CHANNELS.map(({ id, label, img }) => {
        const on = this.activeChannel === id;
        return {
          label,
          img,
          sel: on,
          pick: () => { this.activeChannel = id; },
          bg: on ? '#241447' : 'transparent',
          fg: on ? '#FFFFFF' : '#B9B3D1',
          glow: on ? 'inset 0 0 0 1px #2DD4BF, 0 0 20px rgba(45,212,191,.25)' : 'none',
        };
      });
    },
    j() {
      const journey = JOURNEYS[this.activeChannel];
      return {
        ...journey,
        parts: journey.parts.map((part, partIndex) => ({
          ...part,
          label: `PART ${partIndex + 1}`,
          channels: (part.channels || []).map((x, index) => ({ x, delay: `${index * 0.5}s` })),
          steps: part.steps.map((step, index) => ({
            ...step,
            no: String(index + 1).padStart(2, '0'),
            delay: `${index * 0.45}s`,
            tagColor: TAG_COLORS[step.tag] || '#2DD4BF',
            chips: step.chips.map((x) => ({
              x,
              color: RISK_COLORS[x] ? `var(--vf-sev-${x.toLowerCase()})` : '#E9E5F5',
              border: RISK_COLORS[x] || 'rgba(45,212,191,.35)',
              bg: RISK_COLORS[x] ? `${RISK_COLORS[x]}1f` : 'rgba(45,212,191,.06)',
            })),
          })),
        })),
      };
    },
  },
  mounted() {
    this.authStore = useAuthStore();
    window.addEventListener('message', this.onPlatformOAuthMessage);
    window.scrollTo(0, 0);
  },
  beforeUnmount() {
    window.removeEventListener('message', this.onPlatformOAuthMessage);
  },

  methods: {
    startJourney() {
      if (this.activeChannel === 'slack') this.openSlackLogin();
      else if (this.activeChannel === 'teams') this.openMicrosoftLogin();
      else this.openEmailLogin();
    },

    openEmailLogin() {
      this.showAdminSignUpModal = true;
    },

    closeAdminSignUpModal() {
      this.showAdminSignUpModal = false;
    },

    handleOpenSignIn() {
      this.showAdminSignUpModal = false;
      this.showSignInModal = true;
    },

    closeModal() {
      this.showSignInModal = false;
    },

    onPlatformOAuthMessage(event) {
      const allowed = [window.location.origin, 'https://vaptbackend.secureitlab.com'];
      if (event.origin && !allowed.includes(event.origin)) return;
      const platformError = consumeAdminPlatformOAuthError(event.data);
      if (!platformError) return;
      this.oauthLoading = '';
      Swal.fire({
        icon: 'error',
        title: 'Cannot connect',
        text: platformError,
        confirmButtonColor: '#241447',
      });
    },

    async openSlackLogin() {
      if (!this.authStore) return;
      this.oauthLoading = 'slack';
      try {
        const adminId = this.authStore.user?._id || this.authStore.user?.id || null;
        const res = await this.authStore.getSlackOAuthUrl(this.backendBase, adminId);
        if (res.status && res.data?.auth_url) {
          const width = 1000;
          const height = 700;
          const left = window.screenX + (window.outerWidth - width) / 2;
          const top = window.screenY + (window.outerHeight - height) / 2;
          window.open(res.data.auth_url, '_blank', `width=${width},height=${height},left=${left},top=${top}`);
        } else {
          Swal.fire({ icon: 'error', title: 'Slack Error', text: 'Could not get Slack sign-in URL. Please try again.' });
        }
      } catch (e) {
        Swal.fire({ icon: 'error', title: 'Slack Error', text: 'Could not initiate Slack sign-in. Please try again.' });
      } finally {
        this.oauthLoading = '';
      }
    },

    async openMicrosoftLogin() {
      if (!this.authStore) return;
      this.oauthLoading = 'microsoft';
      try {
        const adminId = this.authStore.user?._id || this.authStore.user?.id || null;
        const redirectUri = `${window.location.origin}/microsoft/callback`;
        const res = await this.authStore.getMicrosoftOAuthUrl(redirectUri, adminId);
        if (res.status && res.data?.auth_url) {
          openTeamsOAuthPopup(res.data.auth_url);
        } else {
          Swal.fire({ icon: 'error', title: 'Microsoft Error', text: 'Could not get Microsoft sign-in URL. Please try again.' });
        }
      } catch (e) {
        Swal.fire({ icon: 'error', title: 'Microsoft Error', text: 'Could not initiate Microsoft sign-in. Please try again.' });
      } finally {
        this.oauthLoading = '';
      }
    },
  },
};
</script>

<style scoped>
.vfx .ng {animation:ng 2.4s ease-in-out infinite}
@keyframes ng{0%,100%{box-shadow:0 0 0 rgba(0,0,0,0)}40%{box-shadow:0 0 28px color-mix(in srgb,var(--c) 45%,transparent);border-color:var(--c)}}
.vfx .ing1 {animation:ing 2.7s ease-in-out infinite}
@keyframes ing{0%{transform:translateX(-8px);opacity:.4}30%,70%{transform:none;opacity:1}100%{transform:translateX(6px);opacity:.4}}
.vfx .srt {animation:srt 4s ease-in-out infinite}
@keyframes srt{0%,25%{transform:none}45%,85%{transform:translateY(var(--y))}100%{transform:none}}
.vfx .exb {transform-origin:22px 0;animation:exb 3.6s ease-in-out infinite}
@keyframes exb{0%{transform:scaleX(0)}70%,100%{transform:scaleX(1)}}
.vfx .exd {animation:exd 3.6s steps(1) infinite}
@keyframes exd{0%,69%{opacity:0}70%,100%{opacity:1}}

@media (prefers-reduced-motion: reduce) {
  .vfx .ng, .vfx .ing1, .vfx .srt, .vfx .exb, .vfx .exd { animation: none; }
}
</style>

<style>
/* Light theme: the entry-point cards fade in from see-through, which turns pale on the
   light page. A dark base keeps them like the dark design. */
html.vf-light .vfx .ng { background-color: #0E0920 !important; }
</style>
