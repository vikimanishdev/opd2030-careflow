const CT = '#0D9488', CA = '#D97706', CR = '#E11D48', CB = '#2563EB', CV = '#7C3AED';
const demoBtn = l => cta(l);
const stageKick = (n, t) => kick(`Stage ${n}`, t);
const photo = (src, cap, d = .25) => `<figure class="sphoto rv" ${rv(d)}><img src="images/${src}" alt="${cap}">${cap ? `<figcaption>${cap}</figcaption>` : ''}</figure>`;
const dual = (pTitle, pList, hTitle, hList, mode = 'prob', d = .2) => `
  <div class="dual rv" ${rv(d)}>
    <div class="lens ${mode === 'prob' ? 'prob' : 'sol'}">
      <div class="lens-h">👤 ${pTitle}</div>
      <ul>${pList.map(x => `<li>${x}</li>`).join('')}</ul>
    </div>
    <div class="lens ${mode === 'prob' ? 'prob-h' : 'sol-h'}">
      <div class="lens-h">🏥 ${hTitle}</div>
      <ul>${hList.map(x => `<li>${x}</li>`).join('')}</ul>
    </div>
  </div>`;

const SLIDES = [
  /* ---------------- INTRO (3 SLIDES) ---------------- */
  { stage: -1, tag: 'Introduction', src: 'Basis: OPD 2030 study (n = 1,000 Indian OPD visits); externally validated by Datta (IJCM 2024, Kolkata, n = 432, 98.6m wait).', say: 'Hello everyone. In the next 15 minutes, we will share a real healthcare problem we studied, how CareFlow fixes it with AI agents, and walk one patient—Raghavan, 72—through all five stages live.',
    html: () => `<div class="sl center hero-bg">
      <div class="kick rv">OPD 2030 · CareFlow</div>
      <h1 class="mega rv" ${rv(.1)}>4 minutes of care.<br><em>90 minutes of waiting.</em></h1>
      <p class="sub rv" ${rv(.25)}>CareFlow uses AI agents to give patients their time back—without changing how doctors work.</p>
      <div class="team rv" ${rv(.4)}>${STAGES.map((s, i) => `<span style="--c:${s.color}">${i + 1} · ${s.name}</span>`).join('')}</div>
    </div>` },

  { stage: -1, tag: 'Problem & Study', src: 'Source: OPD 2030 Master Dataset (n = 1,000 OPD visits across 7 specialties); external benchmark: Datta, IJCM 2024 (n = 432).', say: 'Indian hospitals do not have a medical skill problem—every desk runs fast on its own. We analyzed 1,000 outpatient visits and found a 4-minute doctor exam stretches into 97.7 minutes because patients carry paper from counter to counter, with 1 in 4 visits being exhausting senior cases.',
    html: () => `<div class="sl">
      ${kick('Introduction', 'The Problem & Study We Made (n = 1,000 Visits)')}
      <h2 class="hh rv" ${rv(.1)}>Every desk runs fast.<br><em class="r">Patients lose 94 minutes between them.</em></h2>
      <div class="tl-bar">${BASE_SEG.map((s, i) => `<div class="${s[0] === 'Doctor exam' ? 'ex' : ''}" style="flex:${s[1]};--d:${.2 + i * .1}s" title="${s[0]}"></div>`).join('')}</div>
      <div class="tl-leg rv" ${rv(.75)}>${BASE_SEG.map(s => `<span class="${s[0] === 'Doctor exam' ? 'ex' : ''}">${s[0]} <b>${s[1]}m</b></span>`).join('')}</div>
      <div class="nums rv" ${rv(.9)}>
        <div class="num"><b class="r">97.7<small style="font-size:.35em"> min</small></b><span>average visit for a 3.9m doctor exam</span></div>
        <div class="num"><b class="a">1 in 4</b><span>visits are long senior cases (148m avg)</span></div>
        <div class="num"><b class="r">21.6%</b><span>no-shows &amp; 15–20% pharmacy leakage</span></div>
      </div>
      <p class="dnote rv" ${rv(1)}>Published Indian OPD evidence: <b>Datta (IJCM 2024, Kolkata, n=432)</b> observed a <b>98.6-min</b> mean wait—closely matching our 1,000-visit study.</p>
    </div>` },

  { stage: -1, tag: 'Our Vision', src: 'Basis: Human-in-the-loop Agentic AI combining K-Means (K = 3), clinical range rules & on-premise safety checks.', say: 'What if the hospital worked around the patient instead of the patient chasing the hospital? By combining AI, Agentic AI, and analytical models—while keeping doctors and nurses firmly in charge—we can transform this entire journey. Let us walk Raghavan, 72, and his daughter Divya through all five stages live and see both the patient experience and the hospital impact.',
    html: () => `<div class="sl">
      ${kick('Introduction', 'A Better Way Forward')}
      <div class="story-grid">
        <div class="story-copy">
          <h2 class="hh rv" ${rv(.1)}>What if the hospital worked<br><em>around the patient?</em></h2>
          <p class="sub rv" ${rv(.2)}>With <b>AI</b>, <b>Agentic AI</b>, and <b>Analytical Models</b> working quietly behind the scenes—and humans in charge—we turn a 97-minute maze into a calm, connected journey.</p>
          <div class="cards" style="--n:3;margin-top:.5vh">
            ${cd('🤖', 'Agentic AI', 'Thinks and acts ahead of every handoff.', .3)}
            ${cd('📊', 'Analytics', 'Spots delays and risks before they hit.', .4)}
            ${cd('❤️', 'Human Care', 'Doctors stay focused; families feel safe.', .5)}
          </div>
          <div class="ins rv" ${rv(.65)}><p style="margin:0">✨ <b>Next:</b> Follow <b>Raghavan (72) &amp; Divya</b> live—stage by stage, from both the <b>Patient</b> and <b>Hospital</b> lens.</p></div>
        </div>
        ${photo('intro_journey.jpg', 'A calm, connected outpatient journey—let us see how it works', .25)}
      </div>
    </div>` },

  /* ---------------- STAGE 1: BOOKING ---------------- */
  { stage: 0, tag: 'Stage 1 · Problem Today', src: 'Source: OPD 2030 Dataset (n = 589 pre-booked: 21.6% avg no-show, 36.6% at 7d lead; n = 1,000: 46% in 9–11 AM, 7.9% wrong specialty).', say: 'Picture 9 AM in Chennai. Raghavan is 72, has a fever, and feels dizzy. His daughter Divya tries to book an appointment—and hits long English forms and confusing menus. For the hospital, nearly half of patients pile into 9 to 11 AM, and over 1 in 5 booked slots turn into no-shows.',
    html: () => `<div class="sl">
      ${stageKick(1, 'Booking · The Problem Today')}
      <div class="story-grid">
        <div class="story-copy">
          <h2 class="hh rv" ${rv(.1)}>The frustration starts <em class="r">at home.</em></h2>
          ${dual('Patient View (Divya & Raghavan)', [
            'Long, confusing English booking forms & phone menus',
            'Hard to pick the right department or request a wheelchair',
            'Over 30% give up mid-booking or just walk in'
          ], 'Hospital View (Revenue & Operations)', [
            '<b>21.6% no-show rate</b> (jumps to <b>36.6%</b> when booked 7 days ahead)',
            '<b>46%</b> of patients pile into 9–11 AM rush hours',
            '<b>7.9%</b> book the wrong specialty, wasting doctor slots'
          ], 'prob', .2)}
        </div>
        ${photo('booking_home.jpg', 'Divya struggles with long English forms while caring for her father')}
      </div>
    </div>` },

  { stage: 0, tag: 'Stage 1 · CareFlow Solution', src: 'Basis: Modelled no-show drop (21.6% → 10.7%) backed by Oikonomidi (JAMIA 2023: SMS RR 0.91, phone RR 0.61); 12-wk supervised pilot targets.', say: 'With CareFlow, Divya speaks in Tamil or Hindi for 30 seconds. The AI books the right doctor, reserves a wheelchair, and sends a 24-hour reminder. For the hospital, no-shows drop in half and booking conversion rises. Let us see both Divya and Front Desk Admin live.',
    html: () => `<div class="sl">
      ${stageKick(1, 'Booking · CareFlow Solution')}
      <div class="story-grid">
        <div class="story-copy">
          <h2 class="hh rv" ${rv(.1)}>Book by voice in Tamil or Hindi.<br><em>The hospital prepares before they leave.</em></h2>
          ${dual('Patient Experience (Safe & Transparent)', [
            '30-sec Tamil &amp; Hindi voice booking—no autonomous diagnosis; uncertain cases go to a nurse',
            'If doctor is <b>10/10 full</b>: transparent 3-option choice (same-day peer, waitlist, or coordinator—never auto-switched)',
            'Wheelchair pre-booked &amp; 24h reminder with 1-tap reschedule'
          ], 'Hospital Value, Conversion & Revenue', [
            'No-shows cut <b>21.6% → 10.7%</b> <i>(Oikonomidi, JAMIA 2023)</i>; wrong routing <b>7.9% → &lt;2%</b>',
            'Autonomous admin: auto-releases cancelled slots &amp; tracks <b>Booking → Visit conversion</b> (12-wk pilot: −30% drop-off, 100% mobility handoff)',
            '<b>Optional Express Assistance:</b> opt-in paid human concierge (fee disclosed upfront, no clinical priority)'
          ], 'sol', .2)}
          ${demoBtn('Live Demo: Booking')}
        </div>
        ${photo('booking_calm.jpg', 'Calm 30-second voice booking at home—zero forms')}
      </div>
    </div>` },

  /* ---------------- STAGE 2: CHECK-IN & WAYFINDING ---------------- */
  { stage: 1, tag: 'Stage 2 · Problem Today', src: 'Source: OPD 2030 Dataset (n = 1,000: 14.9m avg check-in, 5.8% LWBS; K-Means Cluster 3 = 24.1% of visits averaging 147.7m TAT).', say: 'Divya and Raghavan arrive at the hospital gate. Today, a 72-year-old in a wheelchair waits 15 minutes at registration, unsure where to sit, where the restroom is, or which corridor leads to the doctor. Because all queues mix together, 1 in 4 senior visits stretch to 148 minutes.',
    html: () => `<div class="sl">
      ${stageKick(2, 'Check-In · The Problem Today')}
      <div class="story-grid">
        <div class="story-copy">
          <h2 class="hh rv" ${rv(.1)}>Crowded lobby. <em class="r">Lost on arrival.</em></h2>
          ${dual('Patient View (Feeling Unsure)', [
            '<b>14.9 min</b> standing in registration lines with paper forms',
            'No clear guidance to restrooms, canteen, lounge, or doctor room',
            'Dizzy seniors wait in the same queue as quick 5-minute refills'
          ], 'Hospital View (Queue Bottleneck)', [
            '<b>5.8% walk out unseen</b> (lost revenue & trust)',
            '<b>1 in 4 visits</b> are complex seniors averaging <b>148 min</b>',
            'Front desk staff overwhelmed by repetitive entry & directions'
          ], 'prob', .2)}
        </div>
        ${photo('raghavan_waiting.jpg', 'Seniors in wheelchairs wait in mixed queues with zero orientation')}
      </div>
    </div>` },

  { stage: 1, tag: 'Stage 2 · CareFlow Solution', src: 'Basis: K-Means (K = 3) lane simulation on n = 1,000 visits (check-in 14.9 → 2.3m; senior TAT 147.7 → 75.8m; LWBS <1%).', say: 'At Gate 1, Divya scans one QR code. Instantly she feels secure: a wheelchair concierge greets them, and a live hospital map appears on her phone and the lobby kiosk—showing the doctor room, senior lounge, accessible restrooms, canteen, and help desk. Behind the scenes, K-Means routes patients into 3 lanes.',
    html: () => `<div class="sl">
      ${stageKick(2, 'Check-In · CareFlow Solution')}
      <div class="story-grid">
        <div class="story-copy">
          <h2 class="hh rv" ${rv(.1)}>Scan once. Feel safe.<br><em>Live map + 3 smart lanes.</em></h2>
          ${dual('Patient Experience (Safe & Guided)', [
            '1-second QR check-in—zero registration desk',
            '<b>Live Hospital Map</b> on phone & kiosk: Doctor Room, Lounge, Restroom, Canteen &amp; Help Desk',
            'Wheelchair dispatched at Gate 1 before they step in'
          ], 'Hospital Value (K-Means 3 Lanes)', [
            'Check-in wait slashed: <b>14.9m → 2.3m</b>',
            'Walk-outs virtually eliminated: <b>5.8% → &lt;1%</b>',
            'Senior visits cut nearly in half: <b>148m → 76m</b>'
          ], 'sol', .2)}
          ${demoBtn('Live Demo: Gate Check-In & Live Map')}
        </div>
        ${photo('gate_checkin.jpg', 'Instant QR check-in, wheelchair welcome & guided navigation')}
      </div>
    </div>` },

  /* ---------------- STAGE 3: TRIAGE & SAFETY ---------------- */
  { stage: 2, tag: 'Stage 3 · Problem Today', src: 'Source: OPD 2030 Dataset (n = 1,000: 60+ missing meds 26.7% vs <60 9.2% = 2.9×; language 56.8% Tamil, 33.9% English, 9.3% Hindi/Telugu).', say: 'At triage, Divya is asked to repeat her father symptoms all over again while digging through a thick folder of old prescriptions. Our 1,000-visit analysis shows 26.7% of seniors arrive with missing medicine lists—nearly three times higher than younger patients—and over half of caregivers prefer Tamil or Hindi.',
    html: () => `<div class="sl">
      ${stageKick(3, 'Triage · The Problem Today')}
      <div class="story-grid">
        <div class="story-copy">
          <h2 class="hh rv" ${rv(.1)}>Repeating history. <em class="r">Missing daily pills.</em></h2>
          ${dual('Patient View (Stress & Repetition)', [
            'Forced to repeat symptoms and carry thick plastic folders',
            'Easy to forget daily BP or diabetes pills when stressed',
            '<b>56.8%</b> of caregivers prefer Tamil or Hindi over English'
          ], 'Hospital View (Clinical Risk)', [
            '<b>26.7%</b> of senior visits miss medicine history (<b>2.9×</b> higher)',
            '<b>2 full minutes</b> wasted re-asking history inside the doctor cabin',
            'High-risk vitals (fever + high BP) spotted late'
          ], 'prob', .2)}
        </div>
        ${photo('triage_folder.jpg', 'Digging through messy folders to recall daily medications at triage')}
      </div>
    </div>` },

  { stage: 2, tag: 'Stage 3 · CareFlow Solution', src: 'Basis: Pre-loaded intake + deterministic clinical range rules (no AI diagnosis); simulated missing meds 26.7% → <5% & cabin rework 2m → 30s.', say: 'With CareFlow, Divya tells us once—never twice. The triage nurse sees home symptoms and Raghavan daily BP pill pre-loaded in Tamil or Hindi, logs vitals in one tap, and pushes a 15-second brief straight to Dr. Arvind desk before the door opens.',
    html: () => `<div class="sl">
      ${stageKick(3, 'Triage · CareFlow Solution')}
      <div class="story-grid">
        <div class="story-copy">
          <h2 class="hh rv" ${rv(.1)}>Tell us once.<br><em>The doctor knows before the door opens.</em></h2>
          ${dual('Patient Experience', [
            'Zero repeat questioning—home intake flows right into triage',
            'Comfortable Tamil &amp; Hindi interaction with the nurse',
            'High-risk fever + BP combo flagged immediately for safety'
          ], 'Hospital Value & Safety', [
            'Missing senior medicine history drops: <b>26.7% → &lt;5%</b>',
            'Medication accuracy rises: <b>75% → 95%+</b>',
            'Cabin history re-check cut: <b>2 min → 30 sec</b>'
          ], 'sol', .2)}
          ${demoBtn('Live Demo: Triage')}
        </div>
        ${photo('triage_calm.jpg', '1-tap vitals & pre-loaded history—no paper folders needed')}
      </div>
    </div>` },

  /* ---------------- STAGE 4: DOCTOR CABIN & LAB ---------------- */
  { stage: 3, tag: 'Stage 4 · Problem Today', src: 'Source: Indian OPD EHR benchmarks (~24% typing); OPD 2030 Dataset (n = 1,000: 3.9m exam vs 5.9m/9.8m paperwork; 3.7% Rx error; 25.8% Pincode 600045).', say: 'Inside the doctor cabin, Dr. Arvind has to flip through old folders and vitals before even examining Raghavan. Only 24% of Indian doctors type—so nurses scan paper pads into plain PDFs, paperwork takes longer than the exam, stock-outs surprise families downstairs, and positive lab results force seniors back into a second waiting line.',
    html: () => `<div class="sl">
      ${stageKick(4, 'Doctor & Lab · The Problem Today')}
      <div class="story-grid">
        <div class="story-copy">
          <h2 class="hh rv" ${rv(.1)}>Paperwork steals the visit.<br><em class="r">Everything breaks after the cabin.</em></h2>
          ${dual('Patient View (Rushed & Unclear)', [
            'Doctor flips through old folders &amp; vitals before looking up',
            'Paper Rx not checked against stock—surprises hit downstairs',
            'Positive lab results force a <b>second queue</b> with no next-step directions'
          ], 'Hospital View (Manual & Disconnected)', [
            'Only <b>24%</b> type; nurses scan pads into plain PDFs—paperwork eats <b>5.9m</b> (<b>9.8m</b> seniors) vs 3.9m exam',
            '<b>3.7%</b> manual Rx error rate &amp; missed dose checks for older patients',
            'Local outbreaks (<b>25.8%</b> visits from Pincode 600045) go unnoticed'
          ], 'prob', .2)}
        </div>
        ${photo('doctor_paperpad.jpg', 'Doctors want eye contact & paper pads—not slow keyboards')}
      </div>
    </div>` },

  { stage: 3, tag: 'Stage 4 · CareFlow Solution', src: 'Basis: 15-sec pre-consult brief, Vision pad OCR, on-prem MedGemma & async lab loop simulation (−62% paperwork, <0.5% Rx error, +35 visits/day at 500 OPD/day).', say: 'Before examining, Dr. Arvind sees history, Raghavan own-word symptoms, live vitals, an AI summary, and a local Dengue alert—so he keeps 100% eye contact and his paper pad. Nurse Meera snaps one photo: handwriting turns digital, live pharmacy stock is checked inside the room, private on-site AI flags safer doses, and Divya app guides them to Lab or Pharmacy. When lab results turn positive, it alerts the government anonymously, updates medicines remotely, and feeds future outbreak alerts.',
    html: () => `<div class="sl">
      ${stageKick(4, 'Doctor & Lab · CareFlow Solution')}
      <div class="story-grid">
        <div class="story-copy">
          <h2 class="hh rv" ${rv(.1)}>15-sec brief. Same paper pad.<br><em>Closed lab &amp; outbreak loop.</em></h2>
          ${dual('Patient Experience (Safe & Guided)', [
            '<b>Before exam:</b> History, own-word symptoms, live vitals &amp; AI brief ready—<b>3.9m exam 100% protected</b>',
            '<b>After exam:</b> Private AI checks senior doses; app guides straight to <b>Lab</b> or <b>Pharmacy</b>',
            '<b>Remote lab loop:</b> Positive test updates medicines remotely—<b>zero second queue</b>'
          ], 'Hospital Value (Smart Clinical Loop)', [
            '<b>1-tap pad photo</b> digitizes Rx &amp; checks <b>live pharmacy stock</b> inside the cabin',
            '<b>Pincode cluster loop:</b> Early doctor alert, auto-drafted <b>anonymous Govt report</b> &amp; future patient alerts',
            'Paperwork cut <b>62%</b> (<b>5.9m → 2.2m</b>), Rx errors <b>3.7% → &lt;0.5%</b>, <b>+35 visits/day (+₹63L/yr)</b>'
          ], 'sol', .2)}
          ${demoBtn('Live Demo: Doctor & Lab')}
        </div>
        ${photo('pad_snap_tablet.jpg', '1-tap pad capture while Dr. Arvind keeps full eye contact')}
      </div>
    </div>` },

  /* ---------------- STAGE 5: PHARMACY, HOME & ROI ---------------- */
  { stage: 4, tag: 'Stage 5 · Problem Today', src: 'Source: OPD 2030 Dataset (n = 1,000: 20.7m pharmacy wait; in-stock capture 86.2% vs stock-out 47.5% at 28m wait; baseline CSAT 3.04 / 5).', say: 'The last mile is where hospitals lose 15 to 20% of pharmacy sales. Exhausted families face a 20-minute pharmacy line, get turned away for out-of-stock brands—cutting capture to 47.5%—and go home anxious, forgetting half the verbal instructions.',
    html: () => `<div class="sl">
      ${stageKick(5, 'Pharmacy & Home · The Problem Today')}
      <div class="story-grid">
        <div class="story-copy">
          <h2 class="hh rv" ${rv(.1)}>Exhausted at the counter. <em class="r">Anxious at home.</em></h2>
          ${dual('Patient View (Fatigue & Fear)', [
            '<b>20.7-min</b> pharmacy queue at the end of a long visit',
            'Turned away for out-of-stock brands—hunting outside shops',
            'Forget verbal instructions & panic if a lab test turns positive'
          ], 'Hospital View (Revenue Leakage)', [
            '<b>15–20%</b> of pharmacy revenue walks out the door',
            'Stock-outs slash capture from <b>86.2% → 47.5%</b> (28m wait)',
            'Low patient satisfaction (<b>3.04 / 5</b>) hurts repeat visits'
          ], 'prob', .2)}
        </div>
        ${photo('pharmacy_queue.jpg', 'Long pharmacy queues drive families away & leak hospital revenue')}
      </div>
    </div>` },

  { stage: 4, tag: 'Stage 5 · CareFlow Solution', src: 'Basis: In-cabin swap + #P-14 pre-pack simulation (stock-out capture 47.5% → 82.5%; overall 83.1% → 94.5%); care plan stays active if bought outside.', say: 'With CareFlow, stock is swapped inside the cabin, so the order goes straight to Senior Counter P-14. Divya picks up a pre-packed bag in 2 minutes while Dad stays seated, and receives a calm Tamil and Hindi WhatsApp care plan with a Day-3 nurse check-in.',
    html: () => `<div class="sl">
      ${stageKick(5, 'Pharmacy & Home · CareFlow Solution')}
      <div class="story-grid">
        <div class="story-copy">
          <h2 class="hh rv" ${rv(.1)}>Pre-packed in 2 minutes.<br><em>Calm recovery in Tamil &amp; Hindi.</em></h2>
          ${dual('Patient Experience', [
            'Pre-packed at Senior Counter #P-14 in <b>2 min</b> while Dad stays seated',
            'One unified UPI bill—no running between billing &amp; pharmacy',
            'Tamil &amp; Hindi WhatsApp plan: <i>“96% recover in 5–7 days”</i> + Day-3 check-in'
          ], 'Hospital Value & Revenue', [
            'Stock-out capture recovers: <b>47.5% → 82.5%</b> (+35 pp)',
            'Overall in-house pharmacy capture lifts: <b>83.1% → 94.5%</b>',
            'Recovers <b>+₹52.5 Lakh/yr</b> in retained pharmacy sales'
          ], 'sol', .2)}
          ${demoBtn('Live Demo: Pharmacy & Home')}
        </div>
        ${photo('pharmacy_pickup.jpg', 'Pre-packed bag in 2 minutes while Dad rests comfortably')}
      </div>
    </div>` },

  { stage: 4, tag: 'End-to-End Impact', src: 'Source: Stage simulation on n = 1,000 visits (Check-in −12.6m, Lobby −12.3m, Triage −1.3m, Paperwork −3.7m, Pharmacy −17.3m; 3.9m exam untouched).', say: 'Put all five stages together. Every single patient gets 47 minutes of their life back—dropping total hospital time from 97.7 minutes to 50.5 minutes, while keeping the 3.9-minute doctor exam 100% protected.',
    html: () => `<div class="sl">
      ${stageKick(5, 'End-to-End Impact · Time Given Back')}
      <h2 class="hh rv" ${rv(.1)}>47 minutes given back<br><em>to every patient.</em></h2>
      <div class="hbars">
        ${BASE_SEG.filter(s => s[0] !== 'Doctor exam').map((s, i) => {
          const to = { 'Check-in': 2.3, 'Lobby queue': 35.4, 'Triage': 3.3, 'Paperwork': 2.2, 'Pharmacy': 3.4 }[s[0]];
          const saved = +(s[1] - to).toFixed(1);
          return bar(s[0], `${s[1]} → ${to} min`, Math.max(12, saved / 17.3 * 100), `−${saved} min`, CT, .2 + i * .1);
        }).join('')}
      </div>
      <div class="nums rv" ${rv(.8)}><div class="num"><b class="t">97.7 → 50.5 min</b><span>start to finish (−48% faster, 3.9m doctor exam untouched)</span></div></div>
    </div>` },

  { stage: 4, tag: 'Business Value & ROI', src: 'Basis: Scale-free % lifts from n = 1,000 simulation; rupee benchmark modelled at 500 OPD/day × 300 days/yr (₹26L setup, ₹9L/yr Opex → ~₹78.75L/yr net).', say: 'Because every hospital is a different size, we measure impact in scale-free percentages first: 48 percent faster visits, 7 percent extra doctor capacity, an 11.4 point jump in pharmacy capture, and 43 percent higher patient satisfaction. Applied to a typical 500-OPD-a-day hospital, that projects roughly 78.75 lakh a year in net contribution and a 4.5-month payback—verified through our A/B pilot before full rollout.',
    html: () => `<div class="sl">
      ${stageKick(5, 'Business Value, ROI & Rollout')}
      <h2 class="hh rv" ${rv(.1)}>Percentage-first impact.<br><em>Scales to any hospital size.</em></h2>
      <div class="mts" style="--n:4">
        <div class="mt" ${rv(.2)}><label>End-to-end visit time</label><div class="to">−48%</div><div class="muted" style="font-size:clamp(12px,1.1vw,15px)">97.7 → 50.5 min (exam protected)</div></div>
        <div class="mt" ${rv(.35)}><label>Extra doctor capacity</label><div class="to">+7%</div><div class="muted" style="font-size:clamp(12px,1.1vw,15px)">From −62% cabin paperwork</div></div>
        <div class="mt" ${rv(.5)}><label>Pharmacy capture</label><div class="to">+11.4<small> pp</small></div><div class="muted" style="font-size:clamp(12px,1.1vw,15px)">83.1% → 94.5% in-house</div></div>
        <div class="mt" ${rv(.65)}><label>Patient satisfaction</label><div class="to">+43%</div><div class="muted" style="font-size:clamp(12px,1.1vw,15px)">CSAT 3.04 → 4.35 / 5</div></div>
      </div>
      <div class="ins rv" ${rv(.8)}><p style="margin:0">📊 <b>500-OPD/day Benchmark:</b> Projects <b>~₹78.75L/yr net gain</b> (after ₹9L/yr Opex) &amp; <b>~4.5-month payback</b> on ₹26L setup.<br>🚀 <b>Whole-System Progressive Rollout:</b> Wk 1–4 A/B pilot (1 wing, shadow mode) → Wk 5–12 stage rollout (safety gates &amp; instant rollback) → Mo 4+ hospital-wide with live guardrail dashboard (exam ≥ 3.9m, Rx error &lt;0.5%).</p></div>
    </div>` },

  /* ---------------- 14. CLOSE ---------------- */
  { stage: 4, tag: 'Closing', src: 'OPD 2030 · CareFlow — Figures from n = 1,000 modelled dataset & published Indian OPD studies (Datta IJCM 2024; Oikonomidi JAMIA 2023).', say: 'Raghavan and Divya are back home in under an hour—medicines in hand, instructions in Tamil and Hindi, and zero repeat lines. Same doctors, same paper pad—we just gave patients their time back. Thank you, we are happy to take questions.',
    html: () => `<div class="sl">
      <div class="story-grid">
        <div class="story-copy">
          <div class="kick rv">OPD 2030 · CareFlow</div>
          <h1 class="mega rv" ${rv(.1)} style="font-size:clamp(32px,5vw,76px)">Home in <em>under an hour.</em></h1>
          <p class="sub rv" ${rv(.25)}>Medicines in hand. Instructions in Tamil &amp; Hindi. Zero repeat lines.</p>
          <p class="sub rv" ${rv(.4)}><b>Same doctors. Same paper pad. Time given back to every patient.</b></p>
          <p class="sub rv" ${rv(.55)} style="margin-top:1vh;color:var(--tl);font-weight:700">Thank you. Questions?</p>
        </div>
        ${photo('home_calm.jpg', 'Back home in under an hour—calm, clear, and cared for')}
      </div>
    </div>` }
];
