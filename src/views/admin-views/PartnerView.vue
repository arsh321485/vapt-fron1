<template>
  <div>
    <Header ref="pageHeader" />

    <main class="vfx" style="position: relative; isolation: isolate">
      <PageRain />
      <section id="top" class="g" style="position: relative; overflow: hidden; border-bottom: 1px solid rgba(45,212,191,.12)">
        <div class="scan"></div>
        <div style="position: relative; max-width: 1260px; margin: 0 auto; padding: 84px 24px; display: flex; flex-wrap: wrap; gap: 40px; align-items: center">
          <div class="up" style="flex: 1 1 540px; min-width: 0">
            <div style="display: inline-flex; align-items: center; gap: 8px; border: 1px solid rgba(45,212,191,.4); background: rgba(45,212,191,.06); color: #5EEAD4; font-size: 13px; padding: 7px 14px; border-radius: 999px; font-family: 'JetBrains Mono', monospace"><span class="pl" style="width: 7px; height: 7px; border-radius: 50%; background: #22C55E"></span>ECOSYSTEM EXPANSION</div>
            <h1 style="margin: 24px 0 0; font-family: 'Space Grotesk', sans-serif; font-size: clamp(40px, 5vw, 66px); line-height: 1.05; letter-spacing: -.03em; color: #FFFFFF">Powering the Next Frontier of <span style="color: #2DD4BF; text-shadow: 0 0 30px rgba(45,212,191,.45)">Vulnerability Management</span></h1>
            <p style="margin: 22px 0 0; font-size: 18px; line-height: 1.65; color: #B9B3D1; max-width: 560px">Join the VAPTFIX.ai partner network. We are building an editorial intelligence framework for cybersecurity professionals worldwide.</p>
            <div style="margin-top: 30px; display: flex; flex-wrap: wrap; gap: 12px">
              <a href="#apply" class="nb" style="background: #2DD4BF; color: #07040F; font-weight: 700; font-size: 16px; padding: 16px 26px; border-radius: 12px">Become a Partner</a>
              <a href="#lead" style="border: 1px solid rgba(255,255,255,.22); color: #FFFFFF; font-weight: 500; font-size: 16px; padding: 16px 26px; border-radius: 12px">Register a Lead</a>
            </div>
          </div>
          <div class="up" style="flex: 1 1 420px; min-width: 0; display: flex; justify-content: center">
            <div class="vf-art" style="position: relative; width: 480px; height: 380px; --vf-art-zoom: 0.65">
              <svg class="si" width="480" height="380" viewBox="0 0 480 380" style="position: absolute; inset: 0" aria-hidden="true">
                <line class="flow" x1="240" y1="190" x2="60" y2="70" stroke="rgba(45,212,191,.45)" stroke-width="1.5" />
                <line class="flow" x1="240" y1="190" x2="390" y2="60" stroke="rgba(45,212,191,.45)" stroke-width="1.5" />
                <line class="flow" x1="240" y1="190" x2="430" y2="250" stroke="rgba(45,212,191,.45)" stroke-width="1.5" />
                <line class="flow" x1="240" y1="190" x2="250" y2="330" stroke="rgba(45,212,191,.45)" stroke-width="1.5" />
                <line class="flow" x1="240" y1="190" x2="40" y2="260" stroke="rgba(45,212,191,.45)" stroke-width="1.5" />
                <line class="flow" x1="240" y1="190" x2="150" y2="170" stroke="rgba(45,212,191,.45)" stroke-width="1.5" />
                <line class="flow" x1="240" y1="190" x2="330" y2="160" stroke="rgba(45,212,191,.45)" stroke-width="1.5" />
              </svg>
              <span class="pk" style="position: absolute; left: 0; top: 0; width: 7px; height: 7px; margin: -3.5px 0 0 -3.5px; border-radius: 50%; background: #5EEAD4; box-shadow: 0 0 10px #2DD4BF; offset-path: path('M60 70 L240 190'); animation-delay: 0.0s"></span>
              <span class="pk" style="position: absolute; left: 0; top: 0; width: 7px; height: 7px; margin: -3.5px 0 0 -3.5px; border-radius: 50%; background: #5EEAD4; box-shadow: 0 0 10px #2DD4BF; offset-path: path('M390 60 L240 190'); animation-delay: 0.5s"></span>
              <span class="pk" style="position: absolute; left: 0; top: 0; width: 7px; height: 7px; margin: -3.5px 0 0 -3.5px; border-radius: 50%; background: #5EEAD4; box-shadow: 0 0 10px #2DD4BF; offset-path: path('M430 250 L240 190'); animation-delay: 1.0s"></span>
              <span class="pk" style="position: absolute; left: 0; top: 0; width: 7px; height: 7px; margin: -3.5px 0 0 -3.5px; border-radius: 50%; background: #5EEAD4; box-shadow: 0 0 10px #2DD4BF; offset-path: path('M250 330 L240 190'); animation-delay: 1.5s"></span>
              <span class="pk" style="position: absolute; left: 0; top: 0; width: 7px; height: 7px; margin: -3.5px 0 0 -3.5px; border-radius: 50%; background: #5EEAD4; box-shadow: 0 0 10px #2DD4BF; offset-path: path('M40 260 L240 190'); animation-delay: 2.0s"></span>
              <span class="pk" style="position: absolute; left: 0; top: 0; width: 7px; height: 7px; margin: -3.5px 0 0 -3.5px; border-radius: 50%; background: #5EEAD4; box-shadow: 0 0 10px #2DD4BF; offset-path: path('M150 170 L240 190'); animation-delay: 2.5s"></span>
              <span class="pk" style="position: absolute; left: 0; top: 0; width: 7px; height: 7px; margin: -3.5px 0 0 -3.5px; border-radius: 50%; background: #5EEAD4; box-shadow: 0 0 10px #2DD4BF; offset-path: path('M330 160 L240 190'); animation-delay: 3.0s"></span>
              <span class="lc lit" style="position: absolute; left: 43px; top: 53px; width: 34px; height: 34px; box-sizing: border-box; border-radius: 10px; border: 1px solid rgba(45,212,191,.35); background: #0E0920; display: flex; align-items: center; justify-content: center; font-family: 'JetBrains Mono', monospace; font-size: 10px; color: #5EEAD4; animation-delay: 0.0s">P1</span>
              <span class="lc lit" style="position: absolute; left: 373px; top: 43px; width: 34px; height: 34px; box-sizing: border-box; border-radius: 10px; border: 1px solid rgba(45,212,191,.35); background: #0E0920; display: flex; align-items: center; justify-content: center; font-family: 'JetBrains Mono', monospace; font-size: 10px; color: #5EEAD4; animation-delay: 0.4s">P2</span>
              <span class="lc lit" style="position: absolute; left: 413px; top: 233px; width: 34px; height: 34px; box-sizing: border-box; border-radius: 10px; border: 1px solid rgba(45,212,191,.35); background: #0E0920; display: flex; align-items: center; justify-content: center; font-family: 'JetBrains Mono', monospace; font-size: 10px; color: #5EEAD4; animation-delay: 0.8s">P3</span>
              <span class="lc lit" style="position: absolute; left: 233px; top: 313px; width: 34px; height: 34px; box-sizing: border-box; border-radius: 10px; border: 1px solid rgba(45,212,191,.35); background: #0E0920; display: flex; align-items: center; justify-content: center; font-family: 'JetBrains Mono', monospace; font-size: 10px; color: #5EEAD4; animation-delay: 1.2000000000000002s">P4</span>
              <span class="lc lit" style="position: absolute; left: 23px; top: 243px; width: 34px; height: 34px; box-sizing: border-box; border-radius: 10px; border: 1px solid rgba(45,212,191,.35); background: #0E0920; display: flex; align-items: center; justify-content: center; font-family: 'JetBrains Mono', monospace; font-size: 10px; color: #5EEAD4; animation-delay: 1.6s">P5</span>
              <span class="lc lit" style="position: absolute; left: 133px; top: 153px; width: 34px; height: 34px; box-sizing: border-box; border-radius: 10px; border: 1px solid rgba(45,212,191,.35); background: #0E0920; display: flex; align-items: center; justify-content: center; font-family: 'JetBrains Mono', monospace; font-size: 10px; color: #5EEAD4; animation-delay: 2.0s">P6</span>
              <span class="lc lit" style="position: absolute; left: 313px; top: 143px; width: 34px; height: 34px; box-sizing: border-box; border-radius: 10px; border: 1px solid rgba(45,212,191,.35); background: #0E0920; display: flex; align-items: center; justify-content: center; font-family: 'JetBrains Mono', monospace; font-size: 10px; color: #5EEAD4; animation-delay: 2.4000000000000004s">P7</span>
              <div style="position: absolute; left: 180px; top: 130px; width: 120px; height: 120px">
                <span class="ring" style="position: absolute; inset: 0; border-radius: 50%; border: 2px solid #2DD4BF"></span>
                <div class="dz" style="position: absolute; inset: 0; border-radius: 50%; background: #241447; border: 1px solid #2DD4BF; box-shadow: 0 0 50px rgba(45,212,191,.4); display: flex; align-items: center; justify-content: center">
                  <img :src="markIcon" alt="" style="width: 54px; height: 54px" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section style="max-width: 1260px; margin: 0 auto; padding: 90px 24px 0">
        <div style="text-align: center">
          <div style="font-family: 'JetBrains Mono', monospace; font-size: 13px; letter-spacing: .14em; color: #2DD4BF">// PARTNER TYPES</div>
          <h2 style="margin: 12px 0 0; font-family: 'Space Grotesk', sans-serif; font-size: clamp(32px, 4vw, 50px); line-height: 1.08; letter-spacing: -.02em; color: #FFFFFF">Choose how you partner</h2>
        </div>
        <div style="margin-top: 36px; display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 240px), 1fr)); gap: 16px">
          <div class="lc lift" style="position: relative; overflow: hidden; border: 1px solid rgba(255,255,255,.1); background: #0E0920; border-radius: 18px; padding: 24px">
            <div class="shim" style="position: absolute; left: 0; right: 0; top: 0; height: 2px"></div>
            <div style="font-family: 'JetBrains Mono', monospace; font-size: 28px; font-weight: 700; color: #2DD4BF">01</div>
            <h3 style="margin: 10px 0 6px; font-size: 21px; color: #FFFFFF">Reseller</h3>
            <p style="margin: 0; font-size: 14px; line-height: 1.6; color: #B9B3D1">Resell VAPTFIX plans to your clients.</p>
          </div>
          <div class="lc lift" style="position: relative; overflow: hidden; border: 1px solid rgba(255,255,255,.1); background: #0E0920; border-radius: 18px; padding: 24px">
            <div class="shim" style="position: absolute; left: 0; right: 0; top: 0; height: 2px"></div>
            <div style="font-family: 'JetBrains Mono', monospace; font-size: 28px; font-weight: 700; color: #FBBF24">02</div>
            <h3 style="margin: 10px 0 6px; font-size: 21px; color: #FFFFFF">Gold</h3>
            <p style="margin: 0; font-size: 14px; line-height: 1.6; color: #B9B3D1">Deeper co-selling and joint go-to-market.</p>
          </div>
          <div class="lc lift" style="position: relative; overflow: hidden; border: 1px solid rgba(255,255,255,.1); background: #0E0920; border-radius: 18px; padding: 24px">
            <div class="shim" style="position: absolute; left: 0; right: 0; top: 0; height: 2px"></div>
            <div style="font-family: 'JetBrains Mono', monospace; font-size: 28px; font-weight: 700; color: #A5ABF5">03</div>
            <h3 style="margin: 10px 0 6px; font-size: 21px; color: #FFFFFF">Premium</h3>
            <p style="margin: 0; font-size: 14px; line-height: 1.6; color: #B9B3D1">Priority enablement and specialist support.</p>
          </div>
          <div class="lc lift" style="position: relative; overflow: hidden; border: 1px solid rgba(255,255,255,.1); background: #0E0920; border-radius: 18px; padding: 24px">
            <div class="shim" style="position: absolute; left: 0; right: 0; top: 0; height: 2px"></div>
            <div style="font-family: 'JetBrains Mono', monospace; font-size: 28px; font-weight: 700; color: #F472B6">04</div>
            <h3 style="margin: 10px 0 6px; font-size: 21px; color: #FFFFFF">Strategic</h3>
            <p style="margin: 0; font-size: 14px; line-height: 1.6; color: #B9B3D1">Long-term alliance across regions and products.</p>
          </div>
        </div>
      </section>
      <section id="apply" style="max-width: 1260px; margin: 0 auto; padding: 90px 24px">
        <div style="display: flex; flex-wrap: wrap; gap: 40px; align-items: flex-start">
          <div style="flex: 1 1 320px; min-width: 0">
            <div style="font-family: 'JetBrains Mono', monospace; font-size: 13px; letter-spacing: .14em; color: #2DD4BF">// PARTNER REGISTRATION</div>
            <h2 style="margin: 12px 0 0; font-family: 'Space Grotesk', sans-serif; font-size: clamp(32px, 4vw, 50px); line-height: 1.08; letter-spacing: -.02em; color: #FFFFFF">Apply in four short steps</h2>
            <p style="margin: 14px 0 0; font-size: 16px; line-height: 1.65; color: #B9B3D1">Tell us who you are, the company you represent, how you want to partner and the clients you serve. Our partnerships team reviews every application.</p>
            <div style="margin-top: 26px; display: flex; flex-direction: column; gap: 10px">
              <div class="lc lift" style="display: flex; gap: 12px; align-items: center; border: 1px solid rgba(255,255,255,.09); background: #0E0920; border-radius: 12px; padding: 12px 14px">
                <svg class="si" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#2DD4BF" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <path d="M12 12a4 4 0 100-8 4 4 0 000 8zM4 21c0-4 4-6 8-6s8 2 8 6" />
                </svg>
                <span style="font-size: 14px; color: #E9E5F5">Contact Information</span>
              </div>
              <div class="lc lift" style="display: flex; gap: 12px; align-items: center; border: 1px solid rgba(255,255,255,.09); background: #0E0920; border-radius: 12px; padding: 12px 14px">
                <svg class="si" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#2DD4BF" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <path d="M3 21V7l9-4 9 4v14M9 21v-6h6v6" />
                </svg>
                <span style="font-size: 14px; color: #E9E5F5">Company Information</span>
              </div>
              <div class="lc lift" style="display: flex; gap: 12px; align-items: center; border: 1px solid rgba(255,255,255,.09); background: #0E0920; border-radius: 12px; padding: 12px 14px">
                <svg class="si" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#2DD4BF" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <path d="M8 12l3 3 5-6M12 3l8 4v5c0 5-3.5 8-8 9-4.5-1-8-4-8-9V7z" />
                </svg>
                <span style="font-size: 14px; color: #E9E5F5">Partnership Details</span>
              </div>
              <div class="lc lift" style="display: flex; gap: 12px; align-items: center; border: 1px solid rgba(255,255,255,.09); background: #0E0920; border-radius: 12px; padding: 12px 14px">
                <svg class="si" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#2DD4BF" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <path d="M9 11l3 3L22 4M21 12v7a2 2 0 01-2 2H5a2 2 0 01-2-2V5a2 2 0 012-2h11" />
                </svg>
                <span style="font-size: 14px; color: #E9E5F5">Qualification</span>
              </div>
            </div>
          </div>
          <div class="lc" style="flex: 2 1 620px; min-width: 0; position: relative; border: 1px solid rgba(45,212,191,.3); background: linear-gradient(180deg, #0E0920, #0B0718); border-radius: 22px; padding: 30px; box-shadow: 0 0 60px rgba(45,212,191,.08)">
            <div class="shim" style="position: absolute; left: 0; right: 0; top: 0; height: 2px; border-radius: 22px 22px 0 0"></div>
            <form novalidate @submit.prevent="next">
              <div class="steps-row" style="display: grid; gap: 8px">
                <button v-for="(s, sIndex) in steps" :key="sIndex" type="button" @click="s.pick" :aria-current="s.cur" style="cursor: pointer; text-align: left; border: 0; background: transparent; padding: 0; font: inherit; color: inherit">
                  <div style="height: 4px; border-radius: 4px" :style="{ background: s.bar, boxShadow: s.glow }"></div>
                  <div style="margin-top: 10px; display: flex; align-items: center; gap: 8px">
                    <span style="width: 26px; height: 26px; flex: none; border-radius: 8px; display: flex; align-items: center; justify-content: center; font-family: 'JetBrains Mono', monospace; font-size: 12px; font-weight: 700" :style="{ background: s.dotBg, color: s.dotFg }">{{ s.mark }}</span>
                    <span style="font-size: 13px; font-weight: 600" :style="{ color: s.fg }">{{ s.t }}</span>
                  </div>
                </button>
              </div>
              <div style="margin-top: 30px">
                <div v-show="step === 0" class="tb">
                  <div style="display: flex; align-items: center; gap: 12px">
                    <span style="font-family: 'JetBrains Mono', monospace; font-size: 13px; font-weight: 700; padding: 5px 9px; border-radius: 7px; background: #2DD4BF; color: #07040F">01</span>
                    <h3 style="margin: 0; font-family: 'Space Grotesk', sans-serif; font-size: 24px; color: #FFFFFF">Contact Information</h3>
                  </div>
                  <div style="margin-top: 22px; display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 240px), 1fr)); gap: 16px">
                    <label style="display: flex; flex-direction: column; gap: 7px; grid-column: auto">
                  <span style="font-size: 13px; font-weight: 600; color: #E9E5F5">Full Name <span style="color: #2DD4BF">*</span></span>
                  <input v-model="form.full_name" :aria-invalid="!!errors.full_name" type="text" placeholder="Jane Doe" class="lc2 fi" style="font: 15px Inter, sans-serif; color: #FFFFFF; background: #0B0718; border: 1px solid rgba(255,255,255,.14); border-radius: 10px; padding: 13px 14px" />
                  <span v-if="errors.full_name" class="field-error">{{ errors.full_name }}</span>
                </label>
                    <label style="display: flex; flex-direction: column; gap: 7px; grid-column: auto">
                  <span style="font-size: 13px; font-weight: 600; color: #E9E5F5">Job Title <span style="color: #2DD4BF">*</span></span>
                  <input v-model="form.job_title" :aria-invalid="!!errors.job_title" type="text" placeholder="Head of Security" class="lc2 fi" style="font: 15px Inter, sans-serif; color: #FFFFFF; background: #0B0718; border: 1px solid rgba(255,255,255,.14); border-radius: 10px; padding: 13px 14px" />
                  <span v-if="errors.job_title" class="field-error">{{ errors.job_title }}</span>
                </label>
                    <label style="display: flex; flex-direction: column; gap: 7px; grid-column: auto">
                  <span style="font-size: 13px; font-weight: 600; color: #E9E5F5">Work Email <span style="color: #2DD4BF">*</span></span>
                  <input v-model="form.work_email" :aria-invalid="!!errors.work_email" type="email" placeholder="jane@company.com" class="lc2 fi" style="font: 15px Inter, sans-serif; color: #FFFFFF; background: #0B0718; border: 1px solid rgba(255,255,255,.14); border-radius: 10px; padding: 13px 14px" />
                  <span v-if="errors.work_email" class="field-error">{{ errors.work_email }}</span>
                </label>
                    <label class="phone-field" style="display: flex; flex-direction: column; gap: 7px">
                  <span style="font-size: 13px; font-weight: 600; color: #E9E5F5">Phone</span>
                  <span style="display: flex; gap: 8px">
                    <select v-model="form.phone_country_code" aria-label="Country code" class="lc2 fi" style="font: 15px Inter, sans-serif; color: #FFFFFF; background: #0B0718; border: 1px solid rgba(255,255,255,.14); border-radius: 10px; padding: 13px 14px; width: 118px; flex: none">
                      <option class="lc2" v-for="item in phoneCountryCodes" :key="`${item.country}-${item.code}`" :value="item.code" style="background: #0E0920">{{ item.code }} {{ item.country }}</option>
                    </select>
                    <input v-model="form.phone_number" :aria-invalid="!!errors.phone_number" type="tel" placeholder="98765 43210" class="lc2 fi" style="flex: 1; min-width: 0; font: 15px Inter, sans-serif; color: #FFFFFF; background: #0B0718; border: 1px solid rgba(255,255,255,.14); border-radius: 10px; padding: 13px 14px" />
                  </span>
                  <span v-if="errors.phone_number" class="field-error">{{ errors.phone_number }}</span>
                  <span v-if="errors.phone_country_code" class="field-error">{{ errors.phone_country_code }}</span>
                </label>
                    <label style="display: flex; flex-direction: column; gap: 7px; grid-column: 1 / -1">
                  <span style="font-size: 13px; font-weight: 600; color: #E9E5F5">LinkedIn Profile</span>
                  <input v-model="form.linkedin_profile" :aria-invalid="!!errors.linkedin_profile" type="text" placeholder="linkedin.com/in/…" class="lc2 fi" style="font: 15px Inter, sans-serif; color: #FFFFFF; background: #0B0718; border: 1px solid rgba(255,255,255,.14); border-radius: 10px; padding: 13px 14px" />
                  <span v-if="errors.linkedin_profile" class="field-error">{{ errors.linkedin_profile }}</span>
                </label>
                  </div>
                </div>
                <div v-show="step === 1" class="tb">
                  <div style="display: flex; align-items: center; gap: 12px">
                    <span style="font-family: 'JetBrains Mono', monospace; font-size: 13px; font-weight: 700; padding: 5px 9px; border-radius: 7px; background: #2DD4BF; color: #07040F">02</span>
                    <h3 style="margin: 0; font-family: 'Space Grotesk', sans-serif; font-size: 24px; color: #FFFFFF">Company Information</h3>
                  </div>
                  <div style="margin-top: 22px; display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 240px), 1fr)); gap: 16px">
                    <label style="display: flex; flex-direction: column; gap: 7px; grid-column: auto">
                  <span style="font-size: 13px; font-weight: 600; color: #E9E5F5">Company Name <span style="color: #2DD4BF">*</span></span>
                  <input v-model="form.company_name" :aria-invalid="!!errors.company_name" type="text" placeholder="Acme Security" class="lc2 fi" style="font: 15px Inter, sans-serif; color: #FFFFFF; background: #0B0718; border: 1px solid rgba(255,255,255,.14); border-radius: 10px; padding: 13px 14px" />
                  <span v-if="errors.company_name" class="field-error">{{ errors.company_name }}</span>
                </label>
                    <label style="display: flex; flex-direction: column; gap: 7px; grid-column: auto">
                  <span style="font-size: 13px; font-weight: 600; color: #E9E5F5">Company Website <span style="color: #2DD4BF">*</span></span>
                  <input v-model="form.website" :aria-invalid="!!errors.website" type="text" placeholder="https://" class="lc2 fi" style="font: 15px Inter, sans-serif; color: #FFFFFF; background: #0B0718; border: 1px solid rgba(255,255,255,.14); border-radius: 10px; padding: 13px 14px" />
                  <span v-if="errors.website" class="field-error">{{ errors.website }}</span>
                </label>
                    <label style="display: flex; flex-direction: column; gap: 7px; grid-column: auto">
                  <span style="font-size: 13px; font-weight: 600; color: #E9E5F5">Country <span style="color: #2DD4BF">*</span></span>
                  <select v-model="form.country" :aria-invalid="!!errors.country" class="lc2 fi" style="font: 15px Inter, sans-serif; color: #FFFFFF; background: #0B0718; border: 1px solid rgba(255,255,255,.14); border-radius: 10px; padding: 13px 14px">
                    <option class="lc2" value="" style="background: #0E0920">Select Country</option>
                    <option class="lc2" v-for="item in countries" :key="item" :value="item" style="background: #0E0920">{{ item }}</option>
                  </select>
                  <span v-if="errors.country" class="field-error">{{ errors.country }}</span>
                </label>
                    <label style="display: flex; flex-direction: column; gap: 7px; grid-column: auto">
                  <span style="font-size: 13px; font-weight: 600; color: #E9E5F5">Industry <span style="color: #2DD4BF">*</span></span>
                  <input v-model="form.industry" :aria-invalid="!!errors.industry" type="text" placeholder="e.g. MSSP, IT services" class="lc2 fi" style="font: 15px Inter, sans-serif; color: #FFFFFF; background: #0B0718; border: 1px solid rgba(255,255,255,.14); border-radius: 10px; padding: 13px 14px" />
                  <span v-if="errors.industry" class="field-error">{{ errors.industry }}</span>
                </label>
                    <label style="display: flex; flex-direction: column; gap: 7px; grid-column: auto">
                  <span style="font-size: 13px; font-weight: 600; color: #E9E5F5">Company Size</span>
                  <select v-model="form.company_size" :aria-invalid="!!errors.company_size" class="lc2 fi" style="font: 15px Inter, sans-serif; color: #FFFFFF; background: #0B0718; border: 1px solid rgba(255,255,255,.14); border-radius: 10px; padding: 13px 14px">
                    <option class="lc2" value="" style="background: #0E0920">Select</option>
                    <option class="lc2" v-for="item in companySizeOptions" :key="item" :value="item" style="background: #0E0920">{{ item }}</option>
                  </select>
                  <span v-if="errors.company_size" class="field-error">{{ errors.company_size }}</span>
                </label>
                    <label style="display: flex; flex-direction: column; gap: 7px; grid-column: auto">
                  <span style="font-size: 13px; font-weight: 600; color: #E9E5F5">Year Founded</span>
                  <input v-model="form.year_founded" :aria-invalid="!!errors.year_founded" type="number" min="1900" :max="new Date().getFullYear()" placeholder="2015" class="lc2 fi" style="font: 15px Inter, sans-serif; color: #FFFFFF; background: #0B0718; border: 1px solid rgba(255,255,255,.14); border-radius: 10px; padding: 13px 14px" />
                  <span v-if="errors.year_founded" class="field-error">{{ errors.year_founded }}</span>
                </label>
                  </div>
                </div>
                <div v-show="step === 2" class="tb">
                  <div style="display: flex; align-items: center; gap: 12px">
                    <span style="font-family: 'JetBrains Mono', monospace; font-size: 13px; font-weight: 700; padding: 5px 9px; border-radius: 7px; background: #2DD4BF; color: #07040F">03</span>
                    <h3 style="margin: 0; font-family: 'Space Grotesk', sans-serif; font-size: 24px; color: #FFFFFF">Partnership Details</h3>
                  </div>
                  <div style="margin-top: 22px; display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 240px), 1fr)); gap: 16px">
                    <label style="display: flex; flex-direction: column; gap: 7px; grid-column: 1 / -1">
                  <span style="font-size: 13px; font-weight: 600; color: #E9E5F5">Partner Type <span style="color: #2DD4BF">*</span></span>
                  <select v-model="form.partner_type" :aria-invalid="!!errors.partner_type" class="lc2 fi" style="font: 15px Inter, sans-serif; color: #FFFFFF; background: #0B0718; border: 1px solid rgba(255,255,255,.14); border-radius: 10px; padding: 13px 14px">
                    <option class="lc2" value="" style="background: #0E0920">Select Type</option>
                    <option class="lc2" v-for="item in partnerTypeOptions" :key="item" :value="item" style="background: #0E0920">{{ item }}</option>
                  </select>
                  <span v-if="errors.partner_type" class="field-error">{{ errors.partner_type }}</span>
                </label>
                    <label style="display: flex; flex-direction: column; gap: 7px; grid-column: 1 / -1">
                  <span style="font-size: 13px; font-weight: 600; color: #E9E5F5">Why do you want to partner with us? <span style="color: #2DD4BF">*</span></span>
                  <textarea v-model="form.why_partner" :aria-invalid="!!errors.why_partner" rows="3" placeholder="Tell us about your goals" class="lc2 fi" style="font: 15px Inter, sans-serif; color: #FFFFFF; background: #0B0718; border: 1px solid rgba(255,255,255,.14); border-radius: 10px; padding: 13px 14px; resize: vertical"></textarea>
                  <span v-if="errors.why_partner" class="field-error">{{ errors.why_partner }}</span>
                </label>
                    <label style="display: flex; flex-direction: column; gap: 7px; grid-column: auto">
                  <span style="font-size: 13px; font-weight: 600; color: #E9E5F5">Markets / Regions you serve <span style="color: #2DD4BF">*</span></span>
                  <input v-model="form.markets_regions" :aria-invalid="!!errors.markets_regions" type="text" placeholder="e.g. India, GCC" class="lc2 fi" style="font: 15px Inter, sans-serif; color: #FFFFFF; background: #0B0718; border: 1px solid rgba(255,255,255,.14); border-radius: 10px; padding: 13px 14px" />
                  <span v-if="errors.markets_regions" class="field-error">{{ errors.markets_regions }}</span>
                </label>
                    <label style="display: flex; flex-direction: column; gap: 7px; grid-column: auto">
                  <span style="font-size: 13px; font-weight: 600; color: #E9E5F5">Target customer profile</span>
                  <input v-model="form.target_customer" :aria-invalid="!!errors.target_customer" type="text" placeholder="e.g. mid-market SaaS" class="lc2 fi" style="font: 15px Inter, sans-serif; color: #FFFFFF; background: #0B0718; border: 1px solid rgba(255,255,255,.14); border-radius: 10px; padding: 13px 14px" />
                  <span v-if="errors.target_customer" class="field-error">{{ errors.target_customer }}</span>
                </label>
                    <label style="display: flex; flex-direction: column; gap: 7px; grid-column: 1 / -1">
                  <span style="font-size: 13px; font-weight: 600; color: #E9E5F5">How will you promote VAPTFIX?</span>
                  <textarea v-model="form.promotion_plan" :aria-invalid="!!errors.promotion_plan" rows="3" placeholder="Channels, campaigns, events" class="lc2 fi" style="font: 15px Inter, sans-serif; color: #FFFFFF; background: #0B0718; border: 1px solid rgba(255,255,255,.14); border-radius: 10px; padding: 13px 14px; resize: vertical"></textarea>
                  <span v-if="errors.promotion_plan" class="field-error">{{ errors.promotion_plan }}</span>
                </label>
                  </div>
                </div>
                <div v-show="step === 3" class="tb">
                  <div style="display: flex; align-items: center; gap: 12px">
                    <span style="font-family: 'JetBrains Mono', monospace; font-size: 13px; font-weight: 700; padding: 5px 9px; border-radius: 7px; background: #2DD4BF; color: #07040F">04</span>
                    <h3 style="margin: 0; font-family: 'Space Grotesk', sans-serif; font-size: 24px; color: #FFFFFF">Qualification</h3>
                  </div>
                  <div style="margin-top: 22px; display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 240px), 1fr)); gap: 16px">
                    <label style="display: flex; flex-direction: column; gap: 7px; grid-column: auto">
                  <span style="font-size: 13px; font-weight: 600; color: #E9E5F5">Do you sell similar security services? <span style="color: #2DD4BF">*</span></span>
                  <select v-model="form.sells_similar_service" :aria-invalid="!!errors.sells_similar_service" class="lc2 fi" style="font: 15px Inter, sans-serif; color: #FFFFFF; background: #0B0718; border: 1px solid rgba(255,255,255,.14); border-radius: 10px; padding: 13px 14px">
                    <option class="lc2" :value="null" style="background: #0E0920">Select</option>
                    <option class="lc2" :value="true" style="background: #0E0920">Yes</option>
                    <option class="lc2" :value="false" style="background: #0E0920">No</option>
                  </select>
                  <span v-if="errors.sells_similar_service" class="field-error">{{ errors.sells_similar_service }}</span>
                </label>
                    <label style="display: flex; flex-direction: column; gap: 7px; grid-column: auto">
                  <span style="font-size: 13px; font-weight: 600; color: #E9E5F5">Estimated referrals per year <span style="color: #2DD4BF">*</span></span>
                  <input v-model.number="form.estimated_referrals_per_year" :aria-invalid="!!errors.estimated_referrals_per_year" type="number" min="0" placeholder="e.g. 10" class="lc2 fi" style="font: 15px Inter, sans-serif; color: #FFFFFF; background: #0B0718; border: 1px solid rgba(255,255,255,.14); border-radius: 10px; padding: 13px 14px" />
                  <span v-if="errors.estimated_referrals_per_year" class="field-error">{{ errors.estimated_referrals_per_year }}</span>
                </label>
                    <label style="display: flex; flex-direction: column; gap: 7px; grid-column: auto">
                  <span style="font-size: 13px; font-weight: 600; color: #E9E5F5">Total number of active clients <span style="color: #2DD4BF">*</span></span>
                  <input v-model.number="form.total_active_clients" :aria-invalid="!!errors.total_active_clients" type="number" min="0" placeholder="e.g. 120" class="lc2 fi" style="font: 15px Inter, sans-serif; color: #FFFFFF; background: #0B0718; border: 1px solid rgba(255,255,255,.14); border-radius: 10px; padding: 13px 14px" />
                  <span v-if="errors.total_active_clients" class="field-error">{{ errors.total_active_clients }}</span>
                </label>
                    <label style="display: flex; flex-direction: column; gap: 7px; grid-column: 1 / -1">
                  <span style="font-size: 13px; font-weight: 600; color: #E9E5F5">Describe your audience</span>
                  <textarea v-model="form.audience_description" :aria-invalid="!!errors.audience_description" rows="3" placeholder="Who are your clients?" class="lc2 fi" style="font: 15px Inter, sans-serif; color: #FFFFFF; background: #0B0718; border: 1px solid rgba(255,255,255,.14); border-radius: 10px; padding: 13px 14px; resize: vertical"></textarea>
                  <span v-if="errors.audience_description" class="field-error">{{ errors.audience_description }}</span>
                </label>
                    <label style="grid-column: 1 / -1; display: flex; gap: 10px; align-items: flex-start; font-size: 14px; line-height: 1.5; color: #C9C3DE; cursor: pointer"><input v-model="form.agreed_privacy_policy" type="checkbox" style="margin-top: 3px; width: 18px; height: 18px; accent-color: #2DD4BF" />
                  <span>I agree to the <router-link to="/privacy" target="_blank">Privacy Policy</router-link> and understand that VAPTFIX will process my information for partner evaluation.<span v-if="errors.privacy" class="field-error" style="display: block">{{ errors.privacy }}</span></span></label>
                    <label style="grid-column: 1 / -1; display: flex; gap: 10px; align-items: flex-start; font-size: 14px; line-height: 1.5; color: #C9C3DE; cursor: pointer"><input v-model="form.consent_communications" type="checkbox" style="margin-top: 3px; width: 18px; height: 18px; accent-color: #2DD4BF" />
                  <span>I consent to receiving communications regarding the partner program, updates, and marketing materials.</span></label>
                  </div>
                </div>
              </div>
              <div style="margin-top: 30px; display: flex; justify-content: space-between; gap: 12px; flex-wrap: wrap">
                <button type="button" :disabled="step === 0" @click="step -= 1" style="cursor: pointer; font: 600 15px Inter, sans-serif; padding: 14px 22px; border-radius: 12px; border: 1px solid rgba(255,255,255,.2); background: transparent" :style="{ color: step === 0 ? '#5B5575' : '#FFFFFF' }">← Back</button>
                <button type="submit" :disabled="submitting" class="nb" style="cursor: pointer; font: 700 15px Inter, sans-serif; padding: 14px 26px; border-radius: 12px; border: 0; background: #2DD4BF; color: #07040F">{{ nextLabel }}</button>
              </div>
            </form>
          </div>
        </div>
      </section>
      <section id="lead" class="g" style="border-top: 1px solid rgba(45,212,191,.12)">
        <div style="max-width: 1260px; margin: 0 auto; padding: 90px 24px; display: flex; flex-wrap: wrap; gap: 40px; align-items: center">
          <div style="flex: 1 1 440px; min-width: 0">
            <div style="font-family: 'JetBrains Mono', monospace; font-size: 13px; letter-spacing: .14em; color: #2DD4BF">// STRATEGIC EXPANSION</div>
            <h2 style="margin: 12px 0 0; font-family: 'Space Grotesk', sans-serif; font-size: clamp(32px, 4vw, 50px); line-height: 1.08; letter-spacing: -.02em; color: #FFFFFF">Lead Registration</h2>
            <p style="margin: 14px 0 0; font-size: 17px; line-height: 1.65; color: #B9B3D1">Submit your high-intent prospects into our Intelligence Framework. Accelerated validation and specialist support await.</p>
            <div style="margin-top: 24px; display: flex; flex-wrap: wrap; gap: 8px; font-family: 'JetBrains Mono', monospace; font-size: 12px">
              <span style="padding: 7px 11px; border-radius: 8px; border: 1px solid rgba(45,212,191,.35); color: #5EEAD4">01 VERIFY PARTNER EMAIL</span>
              <span style="padding: 7px 11px; border-radius: 8px; border: 1px solid rgba(255,255,255,.15); color: #B9B3D1">02 REGISTER LEAD</span>
              <span style="padding: 7px 11px; border-radius: 8px; border: 1px solid rgba(255,255,255,.15); color: #B9B3D1">03 SPECIALIST FOLLOW-UP</span>
            </div>
          </div>
          <div class="lc" style="flex: 1 1 440px; min-width: 0; position: relative; border: 1px solid rgba(45,212,191,.3); background: #0E0920; border-radius: 22px; padding: 30px; overflow: hidden">
            <div class="scan"></div>
            <div style="position: relative; display: flex; align-items: center; gap: 14px">
              <div style="position: relative; width: 52px; height: 52px; flex: none">
                <span class="spin" style="position: absolute; inset: 0; border-radius: 14px; border: 1px dashed #2DD4BF"></span>
                <div class="dz" style="position: absolute; inset: 6px; border-radius: 10px; background: #241447; display: flex; align-items: center; justify-content: center">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#5EEAD4" stroke-width="1.8" aria-hidden="true">
                    <rect x="5" y="10" width="14" height="10" rx="2" />
                    <path d="M8 10V7a4 4 0 018 0v3" />
                  </svg>
                </div>
              </div>
              <div>
                <div style="font-family: 'Space Grotesk', sans-serif; font-size: 20px; font-weight: 700; color: #FFFFFF">Partner Verification</div>
                <div style="font-size: 14px; color: #8E88A8">Verification required to access lead registration.</div>
              </div>
            </div>
            <label style="position: relative; margin-top: 24px; display: flex; flex-direction: column; gap: 8px">
              <span style="font-family: 'JetBrains Mono', monospace; font-size: 12px; letter-spacing: .1em; color: #8E88A8">PARTNER EMAIL</span>
              <div style="display: flex; gap: 10px; flex-wrap: wrap">
                <input type="email" v-model="leadEmail" @input="leadError = ''" @keyup.enter="verifyPartner" placeholder="you@partnercompany.com" class="lc2 fi" style="flex: 1 1 220px; min-width: 0; font: 15px Inter, sans-serif; color: #FFFFFF; background: #0B0718; border: 1px solid rgba(255,255,255,.14); border-radius: 10px; padding: 14px" />
                <button type="button" @click="verifyPartner" class="nb" style="cursor: pointer; font: 700 15px Inter, sans-serif; padding: 14px 22px; border-radius: 10px; border: 0; background: #2DD4BF; color: #07040F">Verify Email</button>
              </div>
            </label>
            <div v-if="leadError" role="alert" style="margin-top: 10px; font-size: 13px; color: #FCA5A5">{{ leadError }}</div>
            <div style="position: relative; margin-top: 20px; font-size: 14px; color: #B9B3D1">Not a partner yet? <a href="#apply" style="color: #5EEAD4; font-weight: 600">Register as a Partner →</a></div>
          </div>
        </div>
      </section>
    </main>

    <Footer />
    <ThreatRadar @check="$refs.pageHeader.openAdminSignUpModal()" />
  </div>
</template>

<script>
import Header from '@/components/admin-component/Header.vue';
import Footer from '@/components/admin-component/Footer.vue';
import ThreatRadar from '@/components/marketing/ThreatRadar.vue';
import markIcon from '@/assets/images/vaptfix-mark.svg';
import axios from "axios";
import Swal from "sweetalert2";
import PageRain from '@/components/marketing/PageRain.vue';
import '@/assets/vfx.css';

// Local: use Vite proxy. Production: call backend directly
const PARTNERS_BASE = import.meta.env.DEV
  ? ''
  : 'https://vaptbackend.secureitlab.com';
const publicApi = axios.create({ baseURL: PARTNERS_BASE });

const STEP_TITLES = ['Contact', 'Company', 'Partnership', 'Qualification'];
// Which step shows each field, so an error can open the right step.
const STEP_FIELDS = [
  ['full_name', 'job_title', 'work_email', 'phone_country_code', 'phone_number', 'linkedin_profile'],
  ['company_name', 'website', 'country', 'industry', 'company_size', 'year_founded'],
  ['partner_type', 'why_partner', 'markets_regions', 'target_customer', 'promotion_plan'],
  ['sells_similar_service', 'estimated_referrals_per_year', 'total_active_clients', 'audience_description', 'privacy'],
];

export default {
  name: "PartnerView",
  components: { ThreatRadar, PageRain, Header, Footer },
  data() {
    return {
      markIcon,
      step: 0,
      leadEmail: '',
      leadError: '',
      countries: [],
      companySizeOptions: [],
      partnerTypeOptions: [],
      phoneCountryCodes: [],

      // Form fields
      form: {
        full_name: '',
        job_title: '',
        work_email: '',
        phone_country_code: '+91',
        phone_number: '',
        linkedin_profile: '',
        company_name: '',
        website: '',
        country: '',
        industry: '',
        company_size: '',
        year_founded: '',
        partner_type: '',
        why_partner: '',
        markets_regions: '',
        target_customer: '',
        promotion_plan: '',
        sells_similar_service: null,
        estimated_referrals_per_year: '',
        total_active_clients: '',
        audience_description: '',
        agreed_privacy_policy: false,
        consent_communications: false,
      },

      errors: {},
      submitting: false,
      submitError: '',
    };
  },

  async mounted() {
    try {
      const res = await publicApi.get('/api/partners/form-options/');
      this.countries = res.data.countries || [];
      this.companySizeOptions = res.data.company_size_options || [];
      this.partnerTypeOptions = res.data.partner_type_options || [];
      this.phoneCountryCodes = res.data.phone_country_codes || [];
      if (
        this.phoneCountryCodes.length &&
        !this.phoneCountryCodes.some((item) => item.code === this.form.phone_country_code)
      ) {
        this.form.phone_country_code = this.phoneCountryCodes[0].code;
      }
    } catch (e) {
      console.error("Failed to load form options:", e);
    }
  },

  computed: {
    steps() {
      return STEP_TITLES.map((t, index) => {
        const on = index === this.step;
        const past = index < this.step;
        return {
          t,
          mark: past ? '✓' : String(index + 1),
          cur: on ? 'step' : undefined,
          pick: () => { this.step = index; },
          bar: on || past ? '#2DD4BF' : 'rgba(255,255,255,.12)',
          glow: on ? '0 0 12px rgba(45,212,191,.6)' : 'none',
          dotBg: on ? '#2DD4BF' : past ? 'rgba(45,212,191,.2)' : 'rgba(255,255,255,.08)',
          dotFg: on ? '#07040F' : past ? '#5EEAD4' : '#8E88A8',
          fg: on ? '#FFFFFF' : '#8E88A8',
        };
      });
    },
    nextLabel() {
      if (this.submitting) return 'Submitting...';
      return this.step === STEP_TITLES.length - 1 ? 'Submit Application' : 'Continue →';
    },
  },
  methods: {
    next() {
      if (this.step === STEP_TITLES.length - 1) {
        this.submitApplication();
        return;
      }
      // Only this step's problems matter until the final submit.
      this.validateForm();
      this.errors = Object.fromEntries(
        Object.entries(this.errors).filter(([field]) => STEP_FIELDS[this.step].includes(field)),
      );
      if (Object.keys(this.errors).length) this.showFirstError();
      else this.step += 1;
    },
    showFirstError() {
      const step = STEP_FIELDS.findIndex((names) => names.some((name) => this.errors[name]));
      if (step >= 0) this.step = step;
      this.$nextTick(() => {
        const visible = [...this.$el.querySelectorAll('.field-error')].find((el) => el.offsetParent);
        if (visible) visible.scrollIntoView({ behavior: 'smooth', block: 'center' });
      });
    },
    /** Same check as the lead portal: only a registered partner email passes. */
    verifyPartner() {
      const email = this.leadEmail.trim().toLowerCase();
      if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) {
        this.leadError = 'Enter a valid work email address.';
        return;
      }
      if (email !== (localStorage.getItem('partnerEmail') || '').toLowerCase()) {
        this.leadError = 'Email not recognized as a registered partner. Please check your email or register as a partner.';
        return;
      }
      // The portal opens already verified (router state, so the email stays out of the URL).
      this.$router.push({ path: '/partner-lead-portal', state: { partnerEmail: email } });
    },
    /** Fills `errors` for the whole form; true when nothing is missing. */
    validateForm() {
      this.errors = {};
      let hasError = false;

      if (!this.form.full_name.trim())     { this.errors.full_name = 'Full Name is required.'; hasError = true; }
      if (!this.form.job_title.trim())     { this.errors.job_title = 'Job Title is required.'; hasError = true; }
      if (!this.form.work_email.trim())    { this.errors.work_email = 'Work Email is required.'; hasError = true; }
      else if (!/^[^@]+@[^@]+\.[^@]+$/.test(this.form.work_email)) { this.errors.work_email = 'Enter a valid email address.'; hasError = true; }
      if (!this.form.company_name.trim())  { this.errors.company_name = 'Company Name is required.'; hasError = true; }
      if (!this.form.website.trim())       { this.errors.website = 'Website is required.'; hasError = true; }
      if (!this.form.country)              { this.errors.country = 'Please select a Country.'; hasError = true; }
      if (!this.form.industry.trim())      { this.errors.industry = 'Industry is required.'; hasError = true; }
      if (!this.form.partner_type)         { this.errors.partner_type = 'Please select a Partner Type.'; hasError = true; }
      if (!this.form.why_partner.trim())   { this.errors.why_partner = 'This field is required.'; hasError = true; }
      if (!this.form.markets_regions.trim()) {
        this.errors.markets_regions = 'Markets/Regions is required.';
        hasError = true;
      }
      if (this.form.sells_similar_service !== true && this.form.sells_similar_service !== false) {
        this.errors.sells_similar_service = 'Please select Yes or No.';
        hasError = true;
      }
      if (
        this.form.estimated_referrals_per_year === '' ||
        this.form.estimated_referrals_per_year === null ||
        this.form.estimated_referrals_per_year === undefined ||
        Number.isNaN(Number(this.form.estimated_referrals_per_year))
      ) {
        this.errors.estimated_referrals_per_year = 'Estimated referrals is required.';
        hasError = true;
      }
      if (
        this.form.total_active_clients === '' ||
        this.form.total_active_clients === null ||
        this.form.total_active_clients === undefined ||
        Number.isNaN(Number(this.form.total_active_clients))
      ) {
        this.errors.total_active_clients = 'Total active clients is required.';
        hasError = true;
      }
      if (!this.form.agreed_privacy_policy){ this.errors.privacy = 'Please agree to the Privacy Policy.'; hasError = true; }
      return !hasError;
    },
    async submitApplication() {
      if (!this.validateForm()) {
        this.showFirstError();
        return;
      }

      this.submitting = true;
      try {
        const payload = {
          full_name: this.form.full_name,
          job_title: this.form.job_title,
          work_email: this.form.work_email,
          phone_country_code: this.form.phone_country_code || '',
          phone_number: this.form.phone_number,
          linkedin_profile: this.form.linkedin_profile,
          company_name: this.form.company_name,
          website: this.form.website,
          country: this.form.country,
          industry: this.form.industry,
          company_size: this.form.company_size,
          year_founded: this.form.year_founded ? Number(this.form.year_founded) : null,
          partner_type: this.form.partner_type,
          why_partner: this.form.why_partner,
          markets_regions: this.form.markets_regions,
          target_customer: this.form.target_customer,
          promotion_plan: this.form.promotion_plan,
          sells_similar_service: this.form.sells_similar_service,
          estimated_referrals_per_year: this.form.estimated_referrals_per_year !== '' ? Number(this.form.estimated_referrals_per_year) : 0,
          total_active_clients: this.form.total_active_clients !== '' ? Number(this.form.total_active_clients) : 0,
          audience_description: this.form.audience_description,
          agreed_privacy_policy: this.form.agreed_privacy_policy,
          consent_communications: this.form.consent_communications,
        };

        // Phone is optional — only send when user entered a number
        const phone = String(this.form.phone_number || '').trim();
        if (phone) {
          payload.phone_country_code = this.form.phone_country_code || '';
          payload.phone_number = phone;
        }

        const res = await publicApi.post('/api/partners/apply/', payload);
        if (res.data && (res.data.id || res.data.message)) {
          this.$router.push('/partner-thankyou');
        } else {
          Swal.fire({ icon: 'error', title: 'Error', text: 'Unexpected response from server.', confirmButtonColor: '#0f696e' });
        }
      } catch (err) {
        const data = err.response?.data;
        const fieldMessages = this.applyApiFieldErrors(data);
        const msg =
          fieldMessages.length
            ? fieldMessages.join('\n')
            : data?.message || data?.detail || data?.error || 'Submission failed. Please try again.';

        if (fieldMessages.length) {
          this.showFirstError();
        }

        Swal.fire({
          icon: 'error',
          title: 'Submission Failed',
          html: fieldMessages.length
            ? fieldMessages.map((m) => `<div style="margin:4px 0;">${m}</div>`).join('')
            : msg,
          confirmButtonColor: '#0f696e',
        });
      } finally {
        this.submitting = false;
      }
    },
    applyApiFieldErrors(data) {
      if (!data || typeof data !== 'object') return [];

      const fieldKeys = [
        'full_name',
        'job_title',
        'work_email',
        'phone_country_code',
        'phone_number',
        'linkedin_profile',
        'company_name',
        'website',
        'country',
        'industry',
        'company_size',
        'year_founded',
        'partner_type',
        'why_partner',
        'markets_regions',
        'target_customer',
        'promotion_plan',
        'sells_similar_service',
        'estimated_referrals_per_year',
        'total_active_clients',
        'audience_description',
        'agreed_privacy_policy',
        'consent_communications',
      ];

      const messages = [];
      fieldKeys.forEach((key) => {
        const val = data[key];
        if (!val) return;
        const text = Array.isArray(val) ? val[0] : String(val);
        if (!text) return;
        this.errors[key === 'agreed_privacy_policy' ? 'privacy' : key] = text;
        messages.push(text);
      });

      // Also collect any other non-field array/string errors from response
      if (!messages.length) {
        Object.keys(data).forEach((key) => {
          if (['message', 'detail', 'error', 'status', 'success'].includes(key)) return;
          const val = data[key];
          if (!val) return;
          const text = Array.isArray(val) ? val[0] : typeof val === 'string' ? val : '';
          if (text) messages.push(text);
        });
      }

      return messages;
    },
  },
};
</script>

<style scoped>
.vfx .fi { box-sizing: border-box; }
.vfx .fi:focus { outline: none; border-color: #2DD4BF !important; box-shadow: 0 0 0 3px rgba(45, 212, 191, .2); }
.vfx .fi::placeholder { color: #6B6585; }
.vfx .fi[aria-invalid='true'] { border-color: #EF4444 !important; }
.vfx .field-error { font-size: 13px; color: #FCA5A5; }
.vfx .steps-row { grid-template-columns: repeat(4, minmax(0, 1fr)); }
.vfx .phone-field { grid-column: span 2; }

@media (max-width: 575px) {
  .vfx .phone-field { grid-column: auto; }
  .vfx .steps-row { grid-template-columns: repeat(2, minmax(0, 1fr)); }
}
</style>
