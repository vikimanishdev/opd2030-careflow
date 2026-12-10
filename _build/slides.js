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
      <div class="tl-leg rv" ${rv(.75)}>${BASE_SEG.map(s => `<span class="${s[0] === 'Doctor exam' ? 'ex' : ''}">${s[0]} <b>~${Math.round(s[1])}m</b></span>`).join('')}</div>
      <div class="nums rv" ${rv(.9)}>
        <div class="num"><b class="r">~98<small style="font-size:.35em"> min</small></b><span>average visit for a ~4 min doctor exam</span></div>
        <div class="num"><b class="a">1 in 4</b><span>visits are long senior cases (148m avg)</span></div>
        <div class="num"><b class="r">21.6%</b><span>no-shows &amp; 15–20% pharmacy leakage</span></div>
      </div>
      <p class="dnote rv" ${rv(1)}>Published Indian OPD evidence: <b>Datta (IJCM 2024, Kolkata, n=432)</b> observed a <b>~99 min</b> mean wait—closely matching our 1,000-visit study.</p>
    </div>` },

  { stage: -1, tag: 'Our Vision', src: 'Basis: Human-in-the-loop Agentic AI combining K-Means (K = 3), clinical range rules & on-premise safety checks.', say: 'What if the hospital worked around the patient instead of the patient chasing the hospital? By combining AI, Agentic AI, and analytical models—while keeping doctors and nurses firmly in charge—we can transform this entire journey. Let us walk Raghavan, 72, and his daughter Divya through all five stages live and see both the patient experience and the hospital impact.',
    html: () => `<div class="sl">
      ${kick('Introduction', 'A Better Way Forward')}
      <div class="story-grid">
        <div class="story-copy">
          <h2 class="hh rv" ${rv(.1)}>What if the hospital worked<br><em>around the patient?</em></h2>
          <p class="sub rv" ${rv(.2)}>With <b>AI</b>, <b>Agentic AI</b>, and <b>Analytical Models</b> working quietly behind the scenes—and humans in charge—we turn a ~98-minute maze into a calm, connected journey.</p>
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

  { stage: 0, tag: 'Stage 1 · CareFlow Solution', src: 'Basis: Modelled no-show drop (21.6% → 10.7%) backed by Oikonomidi (JAMIA 2023: SMS RR 0.91, phone RR 0.61); 12-wk supervised pilot targets.', say: 'With CareFlow, Divya speaks in her local language for 30 seconds. The AI books the right doctor, reserves a wheelchair, and sends a 24-hour reminder. For the hospital, no-shows drop in half and booking conversion rises. Let us see both Divya and Front Desk Admin live.',
    html: () => `<div class="sl">
      ${stageKick(1, 'Booking · CareFlow Solution')}
      <div class="story-grid">
        <div class="story-copy">
          <h2 class="hh rv" ${rv(.1)}>Book by voice in local languages.<br><em>The hospital prepares before they leave.</em></h2>
          ${dual('Patient Experience (Safe & Transparent)', [
            '30-sec local-language voice booking—no autonomous diagnosis; uncertain cases go to a nurse',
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
            '<b>~15 min</b> standing in registration lines with paper forms',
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
            'Check-in wait slashed: <b>~15 min → ~2 min</b>',
            'Walk-outs virtually eliminated: <b>5.8% → &lt;1%</b>',
            'Senior visits cut nearly in half: <b>148m → 76m</b>'
          ], 'sol', .2)}
          ${demoBtn('Live Demo: Gate Check-In & Live Map')}
        </div>
        ${photo('gate_checkin.jpg', 'Instant QR check-in, wheelchair welcome & guided navigation')}
      </div>
    </div>` },

  /* ---------------- STAGE 3: TRIAGE & SAFETY ---------------- */
  { stage: 2, tag: 'Stage 3 · Problem Today', src: 'Source: OPD 2030 Dataset (n = 1,000: 60+ missing meds 26.7% vs <60 9.2% = 2.9×; 66.1% prefer local languages vs 33.9% English).', say: 'At triage, Divya is asked to repeat her father symptoms all over again while digging through a thick folder of old prescriptions. Our 1,000-visit analysis shows 26.7% of seniors arrive with missing medicine lists—nearly three times higher than younger patients—and over half of caregivers prefer local languages.',
    html: () => `<div class="sl">
      ${stageKick(3, 'Triage · The Problem Today')}
      <div class="story-grid">
        <div class="story-copy">
          <h2 class="hh rv" ${rv(.1)}>Repeating history. <em class="r">Missing daily pills.</em></h2>
          ${dual('Patient View (Stress & Repetition)', [
            'Forced to repeat symptoms and carry thick plastic folders',
            'Easy to forget daily BP or diabetes pills when stressed',
            '<b>66.1%</b> of caregivers prefer local languages over English'
          ], 'Hospital View (Clinical Risk)', [
            '<b>26.7%</b> of senior visits miss medicine history (<b>2.9×</b> higher)',
            '<b>2 full minutes</b> wasted re-asking history inside the doctor cabin',
            'High-risk vitals (fever + high BP) spotted late'
          ], 'prob', .2)}
        </div>
        ${photo('triage_folder.jpg', 'Digging through messy folders to recall daily medications at triage')}
      </div>
    </div>` },

  { stage: 2, tag: 'Stage 3 · CareFlow Solution', src: 'Basis: Pre-loaded intake + deterministic clinical range rules (no AI diagnosis); simulated missing meds 26.7% → <5% & cabin rework 2m → 30s.', say: 'With CareFlow, Divya tells us once—never twice. The triage nurse sees home symptoms and Raghavan daily BP pill pre-loaded in their local language, logs vitals in one tap, and pushes a 15-second brief straight to Dr. Arvind desk before the door opens.',
    html: () => `<div class="sl">
      ${stageKick(3, 'Triage · CareFlow Solution')}
      <div class="story-grid">
        <div class="story-copy">
          <h2 class="hh rv" ${rv(.1)}>Tell us once.<br><em>The doctor knows before the door opens.</em></h2>
          ${dual('Patient Experience', [
            'Zero repeat questioning—home intake flows right into triage',
            'Comfortable local-language interaction with the nurse',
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
  { stage: 3, tag: 'Stage 4 · Problem Today', src: 'Source: Indian OPD EHR benchmarks (~24% typing); OPD 2030 Dataset (n = 1,000: 3.9m exam vs 5.9m/9.8m paperwork; 3.7% Rx error; 25.8% Pincode 600045).', say: 'Step inside Cabin 04 today. First, Dr. Arvind has to flip through old paper folders and vitals before even looking up. Next, because most doctors prefer paper over keyboards, paperwork eats nearly ten minutes for seniors—and nurses scan pads into plain PDFs with no stock check. Then two hours later, when a lab test turns positive, a tired senior is pulled right back into a second waiting line.',
    html: () => `<div class="sl">
      ${stageKick(4, 'Doctor & Lab · Today Inside Cabin 04')}
      <div class="story-grid">
        <div class="story-copy">
          <h2 class="hh rv" ${rv(.1)}>Inside Cabin 04,<br><em class="r">paper comes before the patient.</em></h2>
          <div class="sflow prob rv" ${rv(.2)}>
            <div class="sbeat" data-n="1"><b class="st">When Raghavan walks in</b><p>Dr. Arvind flips through old folders and vitals before looking up—only <b>24%</b> of Indian doctors type during busy clinics.</p></div>
            <div class="sbeat" data-n="2"><b class="st">Writing the prescription</b><p>Paperwork eats <b>~6 min</b> (<b>~10 min</b> for seniors) vs a <b>~4 min</b> exam, gets scanned into plain PDFs with <b>3.7%</b> error risk, and never checks pharmacy stock.</p></div>
            <div class="sbeat" data-n="3"><b class="st">Two hours later, lab results arrive</b><p>A positive test pulls a tired senior right back into a <b>second queue</b>—while local Dengue clusters (<b>25.8%</b> from Pincode 600045) go unseen.</p></div>
          </div>
        </div>
        ${photo('doctor_paperpad.jpg', 'Comparing loose paper reports & vitals while the family waits')}
      </div>
    </div>` },

  { stage: 3, tag: 'Stage 4 · CareFlow Solution', src: 'Basis: 15-sec pre-consult brief, Vision pad OCR, on-prem MedGemma & async lab loop simulation (−62% paperwork, <0.5% Rx error, +35 visits/day at 500 OPD/day).', say: 'Now watch the exact same visit with CareFlow. Before the door opens, a 15-second brief shows Raghavan history, allergies, live vitals, and a neighborhood Dengue alert—so Dr. Arvind keeps full eye contact. After examining, Nurse Meera snaps one photo of his usual paper pad: handwriting turns digital, stock swaps inside the room, private AI checks senior doses, and Divya app guides them to Lab or Pharmacy. Two hours later, a positive lab result updates medicines remotely and alerts the government anonymously—zero second queue.',
    html: () => `<div class="sl">
      ${stageKick(4, 'Doctor & Lab · How CareFlow Flows')}
      <div class="story-grid">
        <div class="story-copy">
          <h2 class="hh rv" ${rv(.1)}>One glance. One photo.<br><em>Zero repeat lines.</em></h2>
          <div class="sflow sol rv" ${rv(.2)}>
            <div class="sbeat" data-n="1"><b class="st">Before the door opens</b><p>A <b>15-sec brief</b> shows history, allergies, own-word symptoms, live vitals &amp; a local Dengue alert—protecting <b>100%</b> of the <b>~4 min exam</b>.</p></div>
            <div class="sbeat" data-n="2"><b class="st">One photo of Dr. Arvind's paper pad</b><p>Nurse Meera snaps the pad—handwriting digitizes, <b>pharmacy stock</b> swaps in-room, private AI checks senior doses, and Divya's app guides to <b>Lab or Pharmacy</b>.</p></div>
            <div class="sbeat" data-n="3"><b class="st">Two hours later, if lab turns positive</b><p>Dr. Arvind updates medicines remotely in 1 tap &amp; alerts the <b>Govt anonymously</b>—cutting paperwork <b>62%</b> (<b>~6 min → ~2 min</b>), errors <b>&lt;0.5%</b>, and unlocking <b>+35 visits/day</b>.</p></div>
          </div>
          ${demoBtn('Live Demo: Doctor & Lab')}
        </div>
        ${photo('pad_snap_tablet.jpg', '1-tap pad capture while Dr. Arvind keeps full eye contact')}
      </div>
    </div>` },

  /* ---------------- STAGE 5: PHARMACY, HOME & ROI ---------------- */
  { stage: 4, tag: 'Stage 5 · Pharmacy Wait', src: 'Source: OPD 2030 Dataset (n = 1,000: 20.7m avg pharmacy wait; 83.1% baseline in-house pharmacy capture).', say: 'The consultation is over, but the waiting is not. Divya still has to queue for medicines. If an item is unavailable, the family may need another stop—and the hospital misses a chance to fill the prescription in-house.',
    html: () => `<div class="sl">
      ${stageKick(5, 'Pharmacy · The Problem Today')}
      <div class="story-grid">
        <div class="story-copy">
          <h2 class="hh rv" ${rv(.1)}>The consultation is over.<br><em class="r">The waiting isn't.</em></h2>
          ${dual('Patient View', [
            'Divya still has to queue for medicines after a long visit',
            'If an item is unavailable, the family may need another stop',
            'Tired caregivers easily miss instructions after leaving'
          ], 'Hospital View', [
            'Average pharmacy wait today: <b>~21 min</b>',
            'When brands are out of stock, families walk outside',
            'The hospital misses a chance to fill the prescription in-house'
          ], 'prob', .2)}
        </div>
        ${photo('pharmacy_queue.jpg', 'Even after seeing the doctor, families face another queue for medicines')}
      </div>
    </div>` },

  { stage: 4, tag: 'Stage 5 · Two Choices', src: 'Basis: Patient-choice pharmacy flow — buying outside never changes the prescription, care plan, or access to follow-up.', say: 'One prescription, two ways to get medicines. Pick up here: the pharmacist checks stock and prepares the bag, and Divya collects it while Raghavan stays seated. Buy outside: Divya keeps the signed prescription, care plan, and follow-up. Let us open the pharmacy demo.',
    html: () => `<div class="sl">
      ${stageKick(5, 'Pharmacy · One Prescription, Two Ways')}
      <div class="story-grid">
        <div class="story-copy">
          <h2 class="hh rv" ${rv(.1)}>One prescription.<br><em>Two ways to get medicines.</em></h2>
          ${dual('Pick Up Here (Counter P-14)', [
            'Pharmacist checks live stock and prepares the bag',
            'Divya collects it while Raghavan stays comfortably seated',
            'Simple unified bill with simulated UPI checkout'
          ], 'Buy Outside (Patient Choice)', [
            'Divya keeps the exact same signed prescription',
            'Zero hospital pharmacy charge or lock-in',
            'Full home care plan &amp; Day-3 follow-up stay available'
          ], 'sol', .2)}
          ${demoBtn('Open pharmacy demo')}
        </div>
        ${photo('pharmacy_pickup.jpg', 'Prepared bag ready at Counter P-14 while Raghavan stays seated')}
      </div>
    </div>` },

  { stage: 4, tag: 'Stage 5 · Pharmacy Impact', src: 'Caption: Baseline vs. simulation, based on the merged 1,000-visit dataset.', say: 'Less time in the queue, and more prescriptions filled here. In our 1,000-visit simulation, average pharmacy wait drops from 20.7 to 3.4 minutes, and visits using the hospital pharmacy rise from 83.1 to 94.5 percent.',
    html: () => `<div class="sl">
      ${stageKick(5, 'Pharmacy Impact · Merged 1,000-Visit Dataset')}
      <h2 class="hh rv" ${rv(.1)}>Less time in the queue.<br><em>More prescriptions filled here.</em></h2>
      <div class="mts" style="--n:2">
        ${mt('Average pharmacy wait', '~21 min', '~3', .25, ' min')}
        ${mt('Visits using hospital pharmacy', '83.1%', '94.5%', .45)}
      </div>
      <div class="ins rv" ${rv(.65)}><p style="margin:0">📊 <b>Baseline vs. simulation, based on the merged 1,000-visit dataset.</b> Modeled operational impact—not yet measured in a live hospital.</p></div>
    </div>` },

  { stage: 4, tag: 'End-to-End Impact & Rollout', src: 'Source: All-five-stage simulation on n = 1,000 OPD visits (97.7 → 50.5m full visit; 3.9m exam untouched); validated via progressive A/B pilot.', say: 'Across all five stages—not pharmacy alone—patients save about 47 minutes per visit on average, bringing the full visit from 97.7 to 50.5 minutes while keeping average doctor exam time at 3.9 minutes. And we validate this safely through a progressive A/B rollout before scaling hospital-wide.',
    html: () => `<div class="sl">
      ${stageKick(5, 'All Five Stages · Modeled Impact & Rollout')}
      <h2 class="hh rv" ${rv(.1)}>About 47 minutes saved<br><em>per visit on average.</em></h2>
      <div class="hbars">
        ${BASE_SEG.filter(s => s[0] !== 'Doctor exam').map((s, i) => {
          const to = { 'Check-in': 2.3, 'Lobby queue': 35.4, 'Triage': 3.3, 'Paperwork': 2.2, 'Pharmacy': 3.4 }[s[0]];
          const saved = +(s[1] - to).toFixed(1);
          return bar(s[0], `~${Math.round(s[1])} → ~${Math.round(to)} min`, Math.max(12, saved / 17.3 * 100), `−${Math.round(saved)} min`, CT, .15 + i * .08);
        }).join('')}
      </div>
      <div class="ins rv" ${rv(.65)}><p style="margin:0">⏱️ <b>Full visit: ~98 → ~50 min</b> (average doctor exam stays at <b>~4 min</b>; modelled impact of all five stages, not pharmacy alone).<br>🚀 <b>Progressive A/B Rollout:</b> Wk 1–4 A/B pilot (1 wing, shadow mode) → Wk 5–12 stage rollout (safety gates &amp; instant rollback) → Mo 4+ hospital-wide guardrail dashboard.</p></div>
    </div>` },

  /* ---------------- 16. CLOSE ---------------- */
  { stage: 4, tag: 'Closing', src: 'OPD 2030 · CareFlow — Baseline vs. simulation on merged 1,000-visit dataset & published Indian OPD benchmarks.', say: 'The visit ends with a clear plan. Divya knows where to get the medicines, what to do at home, and how to flag a concern. Less waiting. Same exam time. Follow-up either way. Thank you.',
    html: () => `<div class="sl">
      <div class="story-grid">
        <div class="story-copy">
          <div class="kick rv">OPD 2030 · CareFlow</div>
          <h1 class="mega rv" ${rv(.1)} style="font-size:clamp(30px,4.6vw,68px)">The visit ends with<br><em>a clear plan.</em></h1>
          <p class="sub rv" ${rv(.25)}>Divya knows where to get the medicines, what to do at home, and how to flag a concern.</p>
          <p class="sub rv" ${rv(.4)}><b>Less waiting. Same exam time. Follow-up either way.</b></p>
          <p class="sub rv" ${rv(.55)} style="margin-top:1vh;color:var(--tl);font-weight:700">Thank you. Questions?</p>
        </div>
        ${photo('home_calm.jpg', 'Less waiting. Same exam time. Follow-up either way.')}
      </div>
    </div>` }
];
