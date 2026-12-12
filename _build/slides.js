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
      <div class="rv" style="--d:.5s;margin-top:1.4vh;font-size:clamp(12px,1.05vw,15px);font-weight:700;color:var(--ink);letter-spacing:.01em">Presented by: Dhanashree Awhad · Sandhya M · Jahnavi Manjunath · Vignesh Thanulingam · Ashish Mokadam</div>
    </div>` },

  { stage: -1, tag: 'Problem & Study', src: 'Source: OPD 2030 Master Dataset (n = 1,000 OPD visits across 7 specialties); external benchmark: Datta, IJCM 2024 (n = 432).', say: 'Indian hospitals do not have a medical skill problem—every desk runs fast on its own. We analyzed 1,000 outpatient visits and found a 4-minute doctor exam stretches into 97.7 minutes because patients carry paper from counter to counter, with 1 in 4 visits being exhausting senior cases.',
    html: () => `<div class="sl">
      ${kick('Introduction', 'The Problem & Study We Made (n = 1,000 Visits)')}
      <h2 class="hh rv" ${rv(.1)}>Every desk runs fast.<br><em class="r">Patients lose 94 minutes between them.</em></h2>
      <div class="tl-bar">${BASE_SEG.map((s, i) => `<div class="${s[0] === 'Doctor exam' ? 'ex' : ''}" style="flex:${s[1]};--d:${.2 + i * .1}s" title="${s[0]}"></div>`).join('')}</div>
      <div class="tl-leg rv" ${rv(.75)}>${BASE_SEG.map(s => `<span class="${s[0] === 'Doctor exam' ? 'ex' : ''}">${s[0]} <b>~${Math.round(s[1])}m</b></span>`).join('')}</div>
      <div class="mts" style="--n:3">
        <div class="mt" ${rv(.75)}><label>Average OPD visit</label><div class="to" style="color:var(--rd)">~98<small> min</small></div><div class="muted" style="font-size:clamp(12px,1.05vw,15px)">For just a <b>~4 min</b> doctor exam</div></div>
        <div class="mt" ${rv(.85)}><label>Senior complex visits</label><div class="to" style="color:var(--am)">1 in 4</div><div class="muted" style="font-size:clamp(12px,1.05vw,15px)">Average <b>~148 min</b> end-to-end</div></div>
        <div class="mt" ${rv(.95)}><label>Revenue &amp; slot loss</label><div class="to" style="color:var(--rd)">21.6%</div><div class="muted" style="font-size:clamp(12px,1.05vw,15px)">No-shows + <b>15–20%</b> pharmacy leakage</div></div>
      </div>
      <div class="ins rv" ${rv(1.05)}><p style="margin:0">📚 <b>Published Indian OPD evidence:</b> <b>Datta (IJCM 2024, Kolkata, n = 432)</b> observed a <b>~99 min</b> mean wait—closely matching our 1,000-visit study.</p></div>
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
          <div class="sflow prob rv" ${rv(.2)}>
            <div class="sbeat" data-n="1"><b class="st">9 AM at home</b><p>Divya fights long English forms &amp; phone menus while caring for her dizzy father—over <b>30%</b> give up mid-booking.</p></div>
            <div class="sbeat" data-n="2"><b class="st">Wrong doctor, packed mornings</b><p><b>7.9%</b> book the wrong specialty, and <b>46%</b> of patients pile into the same 9–11 AM rush.</p></div>
            <div class="sbeat" data-n="3"><b class="st">Empty slots on visit day</b><p><b>21.6%</b> of appointments become no-shows—jumping to <b>36.6%</b> when booked a week ahead.</p></div>
          </div>
        </div>
        ${photo('booking_home.jpg', 'Divya struggles with long English forms while caring for her father')}
      </div>
    </div>` },

  { stage: 0, tag: 'Stage 1 · CareFlow Solution', src: 'Basis: Modelled no-show drop (21.6% → 10.7%) backed by Oikonomidi (JAMIA 2023: SMS RR 0.91, phone RR 0.61); 12-wk supervised pilot targets.', say: 'With CareFlow, Divya speaks in her local language for 30 seconds. The AI books the right doctor, reserves a wheelchair, and sends a 24-hour reminder. For the hospital, no-shows drop in half and booking conversion rises. Let us see both Divya and Front Desk Admin live.',
    html: () => `<div class="sl">
      ${stageKick(1, 'Booking · How CareFlow Flows')}
      <div class="story-grid">
        <div class="story-copy">
          <h2 class="hh rv" ${rv(.1)}>Book by voice in local languages.<br><em>The hospital prepares before they leave.</em></h2>
          <div class="sflow sol rv" ${rv(.2)}>
            <div class="sbeat" data-n="1"><b class="st">30-sec local-language voice booking</b><p>Divya speaks naturally—no autonomous diagnosis (uncertain cases go to a nurse) and a wheelchair is pre-booked.</p></div>
            <div class="sbeat" data-n="2"><b class="st">Honest choices if 10/10 full</b><p>Never auto-switches doctors: offers a same-day peer, waitlist, or coordinator—plus optional paid <b>Express Assistance</b>.</p></div>
            <div class="sbeat" data-n="3"><b class="st">Higher conversion, fewer no-shows</b><p>24h reminders &amp; auto-released cancellations cut no-shows <b>21.6% → 10.7%</b> and wrong routing <b>7.9% → &lt;2%</b>.</p></div>
          </div>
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
          <div class="sflow prob rv" ${rv(.2)}>
            <div class="sbeat" data-n="1"><b class="st">Stuck at registration</b><p>Tired seniors wait <b>~15 min</b> in paper registration lines while front-desk staff repeat basic entry.</p></div>
            <div class="sbeat" data-n="2"><b class="st">Lost in the corridors</b><p>No clear guidance to accessible washrooms, senior lounge, canteen, or the right doctor room.</p></div>
            <div class="sbeat" data-n="3"><b class="st">Mixed queues, long waits</b><p><b>1 in 4</b> complex senior visits drag to <b>~148 min</b>, and <b>5.8%</b> walk out before seeing a doctor.</p></div>
          </div>
        </div>
        ${photo('raghavan_waiting.jpg', 'Seniors in wheelchairs wait in mixed queues with zero orientation')}
      </div>
    </div>` },

  { stage: 1, tag: 'Stage 2 · CareFlow Solution', src: 'Basis: K-Means (K = 3) lane simulation on n = 1,000 visits (check-in 14.9 → 2.3m; senior TAT 147.7 → 75.8m; LWBS <1%).', say: 'At Gate 1, Divya scans one QR code. Instantly she feels secure: a wheelchair concierge greets them, and a live hospital map appears on her phone and the lobby kiosk—showing the doctor room, senior lounge, accessible restrooms, canteen, and help desk. Behind the scenes, K-Means routes patients into 3 lanes.',
    html: () => `<div class="sl">
      ${stageKick(2, 'Check-In · How CareFlow Flows')}
      <div class="story-grid">
        <div class="story-copy">
          <h2 class="hh rv" ${rv(.1)}>Scan once. Feel safe.<br><em>Live map + 3 smart lanes.</em></h2>
          <div class="sflow sol rv" ${rv(.2)}>
            <div class="sbeat" data-n="1"><b class="st">1-second QR scan at Gate 1</b><p>Skips registration completely; wheelchair &amp; concierge dispatch automatically (check-in cut <b>~15 min → ~2 min</b>).</p></div>
            <div class="sbeat" data-n="2"><b class="st">Live hospital map &amp; directions</b><p>Phone &amp; lobby kiosk guide Divya to the doctor room, senior lounge, washrooms, canteen &amp; help desk.</p></div>
            <div class="sbeat" data-n="3"><b class="st">K-Means 3-lane routing</b><p>Separates quick refills from senior visits—cutting walk-outs <b>5.8% → &lt;1%</b> and senior visits <b>~148m → ~76m</b>.</p></div>
          </div>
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
          <div class="sflow prob rv" ${rv(.2)}>
            <div class="sbeat" data-n="1"><b class="st">Repeating the story again</b><p>Divya digs through thick plastic folders in a noisy lobby to re-explain symptoms and daily medications.</p></div>
            <div class="sbeat" data-n="2"><b class="st">Missing senior medicines</b><p><b>26.7%</b> of seniors arrive with missing medicine history (<b>2.9×</b> higher), while <b>66.1%</b> prefer local languages.</p></div>
            <div class="sbeat" data-n="3"><b class="st">Wasted cabin time &amp; late flags</b><p>Doctors lose <b>~2 min</b> re-asking history inside the room, and high-risk vitals are spotted late.</p></div>
          </div>
        </div>
        ${photo('triage_folder.jpg', 'Digging through messy folders to recall daily medications at triage')}
      </div>
    </div>` },

  { stage: 2, tag: 'Stage 3 · CareFlow Solution', src: 'Basis: Pre-loaded intake + deterministic clinical range rules (no AI diagnosis); simulated missing meds 26.7% → <5% & cabin rework 2m → 30s.', say: 'With CareFlow, Divya tells us once—never twice. The triage nurse sees home symptoms and Raghavan daily BP pill pre-loaded in their local language, logs vitals in one tap, and pushes a 15-second brief straight to Dr. Arvind desk before the door opens.',
    html: () => `<div class="sl">
      ${stageKick(3, 'Triage · How CareFlow Flows')}
      <div class="story-grid">
        <div class="story-copy">
          <h2 class="hh rv" ${rv(.1)}>Tell us once.<br><em>The doctor knows before the door opens.</em></h2>
          <div class="sflow sol rv" ${rv(.2)}>
            <div class="sbeat" data-n="1"><b class="st">Tell us once, never twice</b><p>Home symptoms, daily BP pill &amp; local-language preference are already waiting on the nurse's tablet.</p></div>
            <div class="sbeat" data-n="2"><b class="st">Plain clinical range rules</b><p>1-tap vitals flag high-risk readings immediately for the doctor—lifting accuracy <b>75% → 95%+</b> and cutting missing meds <b>&lt;5%</b>.</p></div>
            <div class="sbeat" data-n="3"><b class="st">Calm queue updates from Nurse Station</b><p>If a delay hits, families get clear mobile options &amp; a lobby kiosk notice; cabin history re-check drops <b>2m → 30s</b>.</p></div>
          </div>
          ${demoBtn('Live Demo: Triage')}
        </div>
        ${photo('triage_calm.jpg', '1-tap vitals & pre-loaded history—no paper folders needed')}
      </div>
    </div>` },

  /* ---------------- STAGE 4: DOCTOR CABIN & LAB ---------------- */
  { stage: 3, tag: 'Stage 4 · Problem Today', src: 'Source: Grover et al., Indian J Psychiatry (67% high stress among Indian doctors, paperwork a leading driver); OPD 2030 Dataset (n = 1,000: 3.9m exam vs 5.9m/9.8m paperwork; 3.7% Rx error).', say: 'Step inside Cabin 04 today. First, Dr. Arvind has to flip through old paper folders and vitals before even looking up. Next, because most doctors prefer paper over keyboards, paperwork eats nearly ten minutes for seniors—and nurses scan pads into plain PDFs with no stock check. Then two hours later, when a lab test turns positive, a tired senior is pulled right back into a second waiting line.',
    html: () => `<div class="sl">
      ${stageKick(4, 'Doctor & Lab · Today Inside Cabin 04')}
      <div class="story-grid">
        <div class="story-copy">
          <h2 class="hh rv" ${rv(.1)}>Inside Cabin 04,<br><em class="r">paper comes before the patient.</em></h2>
          <div class="ins r rv" style="--d:.15s;padding:8px 14px;font-size:clamp(12px,1.1vw,15px)"><p style="margin:0">🩺 <b>67%</b> of Indian doctors face high clinical stress—with heavy paperwork a leading cause of burnout.</p></div>
          <div class="sflow prob rv" ${rv(.2)}>
            <div class="sbeat" data-n="1"><b class="st">When Raghavan walks in</b><p>Before a warm welcome or eye contact, Dr. Arvind is stuck flipping through old reports—leaving Raghavan feeling <b>unheard in his own exam</b>.</p></div>
            <div class="sbeat" data-n="2"><b class="st">Writing the prescription</b><ul style="margin:4px 0 0;padding-left:18px;line-height:1.45"><li>Paperwork eats <b>~6 min</b> (<b>~10 min</b> for seniors) vs a <b>~4 min</b> exam</li><li>Scanned into plain PDFs with <b>3.7%</b> error risk &amp; no live pharmacy stock check</li></ul></div>
            <div class="sbeat" data-n="3"><b class="st">Two hours later, lab results arrive</b><ul style="margin:4px 0 0;padding-left:18px;line-height:1.45"><li>A positive test pulls a tired senior back into a <b>second queue</b></li><li>Local disease clusters (<b>25.8%</b> of cases from one pincode) go unseen</li></ul></div>
          </div>
        </div>
        ${photo('doctor_paperpad.jpg', 'Comparing loose paper reports & vitals while the family waits')}
      </div>
    </div>` },

  { stage: 3, tag: 'Stage 4 · CareFlow Solution', src: 'FHIR/HL7: Healthcare data standards · RxNorm: Drug-name lookup · MedGemma: On-prem medical AI · LIS: Lab Information System · IDSP: Govt disease surveillance portal | Basis: −62% paperwork, <0.5% Rx error, +35 visits/day at 500 OPD/day.', say: 'Now watch the exact same visit with CareFlow. Before the door opens, a 15-second brief shows Raghavan history, allergies, live vitals, and any active disease cluster in his locality—so Dr. Arvind keeps full eye contact. After examining, Nurse Meera snaps one photo of his usual paper pad: handwriting turns digital, stock swaps inside the room, private AI checks senior doses, and Divya app guides them to Lab or Pharmacy. Two hours later, a positive lab result updates medicines remotely and alerts the government anonymously—zero second queue.',
    html: () => `<div class="sl">
      ${stageKick(4, 'Doctor & Lab · How CareFlow Flows')}
      <div class="story-grid">
        <div class="story-copy">
          <h2 class="hh rv" ${rv(.1)}>One glance. One photo.<br><em>Zero repeat lines.</em></h2>
          <div class="sflow sol rv" ${rv(.2)}>
            <div class="sbeat" data-n="1"><b class="st">Before the door opens</b><ul style="margin:4px 0 0;padding-left:18px;line-height:1.4"><li><b>15-sec brief:</b> history, allergies, own-word symptoms &amp; live vitals</li><li>Flags <b>any local disease-cluster alert</b>—protecting <b>100%</b> of the <b>~4 min exam</b></li></ul><div style="margin-top:4px;font-size:11.5px;color:#0F766E;font-weight:700">⚡ FHIR • Gemini 4 Pro + LangGraph summary • 7-day pincode cluster rule</div></div>
            <div class="sbeat" data-n="2"><b class="st">One photo of Dr. Arvind's paper pad</b><ul style="margin:4px 0 0;padding-left:18px;line-height:1.4"><li>Digitizes handwriting, swaps <b>pharmacy stock</b> in-room &amp; guides to <b>Lab or Pharmacy</b></li><li>Private AI runs <b>dosage &amp; allergy safety checks</b> inside the hospital</li></ul><div style="margin-top:4px;font-size:11.5px;color:#0F766E;font-weight:700">⚡ Gemini Vision + Pydantic • RxNorm stock API • On-prem MedGemma (vLLM)</div></div>
            <div class="sbeat" data-n="3"><b class="st">Two hours later, if lab turns positive</b><ul style="margin:4px 0 0;padding-left:18px;line-height:1.4"><li>1-tap remote medicine update &amp; anonymous <b>Govt alert</b> (zero second queue)</li><li>Cuts paperwork <b>62%</b> (<b>~6 min → ~2 min</b>), errors <b>&lt;0.5%</b>, <b>freeing capacity to attend more patients in a day</b></li></ul><div style="margin-top:4px;font-size:11.5px;color:#0F766E;font-weight:700">⚡ HL7 / FHIR LIS • Anonymized IDSP report • FastAPI + WhatsApp API</div></div>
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
          <div class="sflow prob rv" ${rv(.2)}>
            <div class="sbeat" data-n="1"><b class="st">Another queue after the doctor</b><p>Even after a long visit, Divya still queues an average of <b>~21 min</b> at the pharmacy counter.</p></div>
            <div class="sbeat" data-n="2"><b class="st">Out-of-stock surprises</b><p>If a brand is unavailable, families make another stop outside—and the hospital misses filling the Rx in-house.</p></div>
            <div class="sbeat" data-n="3"><b class="st">Unclear next steps at home</b><p>Tired caregivers easily forget verbal dosage and warning-sign instructions after leaving.</p></div>
          </div>
        </div>
        ${photo('pharmacy_queue.jpg', 'Even after seeing the doctor, families face another queue for medicines')}
      </div>
    </div>` },

  { stage: 4, tag: 'Stage 5 · Two Choices', src: 'Basis: Patient-choice pharmacy flow — buying outside never changes the prescription, care plan, or access to follow-up.', say: 'One prescription, two ways to get medicines. Pick up here: the pharmacist checks stock and prepares the bag, and Divya collects it while Raghavan stays seated. Buy outside: Divya keeps the signed prescription, care plan, and follow-up. Let us open the pharmacy demo.',
    html: () => `<div class="sl">
      ${stageKick(5, 'Pharmacy · How CareFlow Flows')}
      <div class="story-grid">
        <div class="story-copy">
          <h2 class="hh rv" ${rv(.1)}>One prescription.<br><em>Two ways to get medicines.</em></h2>
          <div class="sflow sol rv" ${rv(.2)}>
            <div class="sbeat" data-n="1"><b class="st">Pick up here (Counter P-14)</b><p>Pharmacist checks stock and prepares the bag so Divya collects it while Raghavan stays seated.</p></div>
            <div class="sbeat" data-n="2"><b class="st">Or buy outside (Patient choice)</b><p>Zero hospital pharmacy charge or lock-in—Divya keeps the exact same signed prescription.</p></div>
            <div class="sbeat" data-n="3"><b class="st">Same care plan &amp; follow-up either way</b><p>Local-language App &amp; WhatsApp home plan + Day-3 check-in that routes <i>“Worse”</i> to a nurse for review.</p></div>
          </div>
          ${demoBtn('Open pharmacy demo')}
        </div>
        ${photo('pharmacy_pickup.jpg', 'Prepared bag ready at Counter P-14 while Raghavan stays seated')}
      </div>
    </div>` },

  { stage: 4, tag: 'Stage 5 · Pharmacy Impact', src: 'Caption: Baseline vs. simulation, based on the merged 1,000-visit dataset.', say: 'Less time in the queue, and more prescriptions filled here. In our 1,000-visit simulation, average pharmacy wait drops from 20.7 to 3.4 minutes, and visits using the hospital pharmacy rise from 83.1 to 94.5 percent.',
    html: () => `<div class="sl">
      ${stageKick(5, 'Pharmacy Impact · Merged 1,000-Visit Dataset')}
      <h2 class="hh rv" ${rv(.1)}>Less time in the queue.<br><em>More prescriptions filled here.</em></h2>
      <div class="mts" style="--n:3">
        ${mt('Average pharmacy wait', '~21 min', '~3', .2, ' min')}
        ${mt('Visits using hospital pharmacy', '83.1%', '94.5%', .35)}
        ${mt('Capture when brand is out of stock', '47.5%', '82.5%', .5)}
      </div>
      <div class="ins rv" ${rv(.65)}><p style="margin:0">📊 <b>Baseline vs. simulation, based on the merged 1,000-visit dataset.</b> Modeled operational impact—not yet measured in a live hospital.</p></div>
    </div>` },

  { stage: 4, tag: 'End-to-End Impact & Rollout', src: 'Source: All-five-stage simulation on n = 1,000 OPD visits (97.7 → 50.5m full visit; 3.9m exam untouched); 500-OPD/day financial model to be validated in A/B pilot.', say: 'Across all five stages—not pharmacy alone—patients save about 47 minutes per visit on average, bringing the full visit from ~98 to ~50 minutes while keeping the doctor exam untouched. On the right, for a 500-OPD-a-day hospital, this models to roughly 78.75 lakh in annual net contribution with a 4.5-month payback—and we validate it safely through a three-phase progressive A/B rollout before scaling hospital-wide.',
    html: () => `<div class="sl">
      ${stageKick(5, 'All Five Stages · Modeled Impact & Rollout')}
      <h2 class="hh rv" ${rv(.1)}>About 47 minutes saved <em>per visit on average.</em></h2>
      <div class="imp-split">
        <div class="imp-col imp-bars rv" ${rv(.2)}>
          <div class="hbars" style="gap:1.2vh">
            ${BASE_SEG.filter(s => s[0] !== 'Doctor exam').map((s, i) => {
              const to = { 'Check-in': 2.3, 'Lobby queue': 35.4, 'Triage': 3.3, 'Paperwork': 2.2, 'Pharmacy': 3.4 }[s[0]];
              const saved = +(s[1] - to).toFixed(1);
              return bar(s[0], `~${Math.round(s[1])} → ~${Math.round(to)} min`, Math.max(18, saved / 17.3 * 100), `−${Math.round(saved)} min`, CT, .15 + i * .07);
            }).join('')}
          </div>
          <div class="imp-pill">
            <div><strong>~98 → ~50 min</strong><div style="font-size:12px;color:#0B4F4A">Full visit (all 5 stages)</div></div>
            <span style="text-align:right"><b>~4 min</b> doctor exam<br>100% protected</span>
          </div>
        </div>

        <div class="imp-col rv" ${rv(.35)}>
          <div class="vc-card">
            <div class="vc-head"><span>💰 Illustrative 500-OPD/day Model</span><small>Not yet realised</small></div>
            <div class="roi3">
              <div><strong>~₹26L</strong><span>Setup Capex<br>(+₹9L/yr Opex)</span></div>
              <div><strong>~₹78.75L</strong><span>Projected annual<br>net contribution</span></div>
              <div><strong>~4.5 mo</strong><span>Estimated<br>payback</span></div>
            </div>
          </div>

          <div class="vc-card">
            <div class="vc-head"><span>🚀 Progressive A/B Rollout</span><small>Pilot-first</small></div>
            <div class="road3">
              <div><b>Weeks 1–4</b><strong>A/B Pilot</strong><span>1 OPD wing in shadow mode</span></div>
              <div><b>Weeks 5–12</b><strong>Stage Rollout</strong><span>Safety gates &amp; instant rollback</span></div>
              <div><b>Month 4+</b><strong>Scale</strong><span>Hospital-wide guardrail dashboard</span></div>
            </div>
          </div>
        </div>
      </div>
    </div>` },

  /* ---------------- 16. CLOSE ---------------- */
  { stage: 4, tag: 'Closing', src: 'OPD 2030 · CareFlow — Baseline vs. simulation on merged 1,000-visit dataset & published Indian OPD benchmarks.', say: 'We started with 4 minutes of care and 90 minutes of waiting. Today, it is 4 minutes of care—and home in under an hour. Raghavan is resting comfortably. Divya has his medicines, a clear plan in her language, and a nurse one tap away. Same doctors. Same paper pad. Time given back to every family. Thank you, we are happy to take your questions.',
    html: () => `<div class="sl">
      <div class="story-grid">
        <div class="story-copy">
          <div class="kick rv">OPD 2030 · CareFlow</div>
          <h1 class="mega rv" style="--d:.1s;font-size:clamp(26px,3.1vw,46px);line-height:1.1;white-space:nowrap">4 minutes of care.<br><em>Home in under an hour.</em></h1>
          <ul class="close-list rv" ${rv(.25)}>
            <li><i>🏡</i><span><b>Raghavan is resting comfortably</b> at home—zero repeat queues.</span></li>
            <li><i>💊</i><span><b>Medicines &amp; a clear home plan</b> ready in Divya's local language.</span></li>
            <li><i>🩺</i><span><b>A nurse one tap away</b> if symptoms ever change.</span></li>
          </ul>
          <div class="ins rv" ${rv(.4)}><p style="margin:0">✨ <b>Same doctors. Same paper pad.</b> Time given back to every family.</p></div>
          <p class="sub rv" style="--d:.55s;margin-top:.5vh;color:var(--tl);font-weight:800">Thank you. Questions?</p>
        </div>
        ${photo('home_calm.jpg', 'Same doctors. Same paper pad. Time given back to every family.')}
      </div>
    </div>` }
];
