
const WAIT_EVTS = [
  { t: '10:08', name: 'Checked in', p50: 6, p80: 9, badge: 'Just now', cls: 't',
    title: 'Raghavan is checked in (#A-14)', body: 'Typical wait about 6 min (at most 9 min). Senior Priority lane active.',
    why: 'QR pass scanned at Gate 1 • Wheelchair dispatched.' },
  { t: '10:11', name: 'Doctor running slower', p50: 11, p80: 15, badge: '▲ 5 min longer', cls: 'a',
    title: 'Wait updated: about 11 min', body: 'The current visit is taking a bit longer. At most 15 min.',
    why: 'Live pace model noticed consultation in Cabin 04 running long.' },
  { t: '10:13', name: 'Urgent patient moved up', p50: 15, p80: 20, badge: '▲ 4 min longer', cls: 'a',
    title: 'Wait updated: about 15 min', body: 'Staff moved an urgent patient ahead. Thank you for your patience. At most 20 min.',
    why: 'Human override: front desk prioritized an urgent emergency case.' },
  { t: '10:19', name: 'Two quick visits finished', p50: 3, p80: 5, badge: '▼ 12 min shorter', cls: 'g',
    title: 'Good news: about 3 min now', body: 'Queue moved faster — only 1 patient ahead. At most 5 min.',
    why: 'Two quick follow-ups finished ahead of schedule.' },
  { t: '10:22', name: 'Your turn!', p50: 0, p80: 0, badge: 'Go in now', cls: 'b',
    title: "It's Raghavan's turn — Cabin 04", body: 'Please head to Dr. Arvind Menon. Staff will assist with the wheelchair.',
    why: 'Previous patient finished — Cabin 04 ready.' }
];

function vitalFlag(k) {
  const v = S.vitals;
  if (k === 'bp') {
    if (v.sys >= 180 || v.dia >= 120) return ['bad', 'r', 'Very high – tell doctor now'];
    if (v.sys >= 140 || v.dia >= 90) return ['warn', 'a', 'High'];
    if (v.sys < 90 || v.dia < 60) return ['warn', 'a', 'Low'];
    return ['', 'g', 'Normal'];
  }
  if (k === 'pulse') {
    if (v.pulse > 120 || v.pulse < 50) return ['bad', 'r', 'Out of range'];
    if (v.pulse > 100 || v.pulse < 60) return ['warn', 'a', 'Check again'];
    return ['', 'g', 'Normal'];
  }
  if (k === 'temp') {
    if (v.temp >= 101.5) return ['bad', 'r', 'High fever – alert'];
    if (v.temp >= 99.5) return ['warn', 'a', 'Mild fever'];
    return ['', 'g', 'Normal'];
  }
  if (k === 'spo2') {
    if (v.spo2 < 92) return ['bad', 'r', 'Low – tell doctor now'];
    if (v.spo2 < 95) return ['warn', 'a', 'Slightly low'];
    return ['', 'g', 'Normal'];
  }
  return ['', 't', 'Recorded'];
}

/* ============================================================================
   MULTI-PERSONA DEMO VIEWS (same live state S, switchable per stage)
   ============================================================================ */

function hospitalMapSVG(compact) {
  const checked = S.qrScanned, triaged = S.triageLogged;
  const route = triaged
    ? 'M 142 198 L 180 198 L 180 120 L 315 120 L 455 120'
    : 'M 142 198 L 180 198 L 180 120 L 315 120';
  return `<div class="hmap-wrap">
    <div style="display:flex;justify-content:space-between;align-items:center;font-size:12px;font-weight:800;color:#0F766E">
      <span>🗺️ Live Ground-Floor Map • Ground Wing A</span>
      <span class="pill ${triaged ? 'g' : checked ? 't' : 'a'}">${triaged ? 'Next: Cabin 04 (40m →)' : checked ? 'Next: Triage Bay 2 (25m →)' : 'Start: Gate 1 QR Kiosk'}</span>
    </div>
    <svg viewBox="0 0 540 260" role="img" aria-label="Hospital Ground Floor Live Map">
      <rect x="6" y="6" width="528" height="248" rx="12" fill="#F8FAFC" stroke="#CBD5E1" stroke-width="2"/>
      <!-- Corridors -->
      <rect x="20" y="96" width="500" height="46" rx="8" fill="#EEF2F6"/>
      <rect x="158" y="96" width="44" height="148" rx="8" fill="#EEF2F6"/>
      <!-- Rooms Top Row -->
      <rect x="20" y="18" width="122" height="66" rx="10" fill="#FEF3C7" stroke="#F59E0B" stroke-width="1.5"/>
      <text x="81" y="47" text-anchor="middle" font-size="13" font-weight="800" fill="#92400E">☕ Canteen</text>
      <text x="81" y="65" text-anchor="middle" font-size="10.5" fill="#78350F">Water &amp; Meals</text>

      <rect x="154" y="18" width="112" height="66" rx="10" fill="#DBEAFE" stroke="#3B82F6" stroke-width="1.5"/>
      <text x="210" y="47" text-anchor="middle" font-size="13" font-weight="800" fill="#1E40AF">🚻 Restrooms</text>
      <text x="210" y="65" text-anchor="middle" font-size="10.5" fill="#1D4ED8">Accessible (♿)</text>

      <rect x="278" y="18" width="118" height="66" rx="10" fill="${checked && !triaged ? '#DCFCE7' : '#EEF2FF'}" stroke="${checked && !triaged ? '#16A34A' : '#6366F1'}" stroke-width="2"/>
      <text x="337" y="47" text-anchor="middle" font-size="13" font-weight="800" fill="#312E81">🩺 Triage Bay 2</text>
      <text x="337" y="65" text-anchor="middle" font-size="10.5" fill="#4338CA">${triaged ? 'Done ✓' : 'Vitals • 2 min'}</text>

      <rect x="408" y="18" width="112" height="66" rx="10" fill="${triaged ? '#DCFCE7' : '#F1F5F9'}" stroke="${triaged ? '#16A34A' : '#64748B'}" stroke-width="2"/>
      <text x="464" y="47" text-anchor="middle" font-size="13" font-weight="800" fill="#0F172A">👨‍⚕️ Cabin 04</text>
      <text x="464" y="65" text-anchor="middle" font-size="10.5" fill="#0F766E">Dr. Arvind Menon</text>

      <!-- Rooms Bottom Row -->
      <rect x="20" y="156" width="122" height="84" rx="10" fill="#E6F4F1" stroke="#0F766E" stroke-width="2"/>
      <text x="81" y="186" text-anchor="middle" font-size="13" font-weight="800" fill="#0B4F4A">🚪 Gate 1 &amp; Kiosk</text>
      <text x="81" y="204" text-anchor="middle" font-size="10.5" fill="#0F766E">♿ Wheelchair Bay</text>
      <text x="81" y="222" text-anchor="middle" font-size="10" font-weight="700" fill="#0F766E">● YOU ARE HERE</text>

      <rect x="214" y="156" width="136" height="84" rx="10" fill="#FFF7ED" stroke="#EA580C" stroke-width="1.5"/>
      <text x="282" y="188" text-anchor="middle" font-size="13" font-weight="800" fill="#9A3412">🛋️ Senior Lounge</text>
      <text x="282" y="206" text-anchor="middle" font-size="10.5" fill="#C2410C">Cushioned Seats</text>
      <text x="282" y="224" text-anchor="middle" font-size="10.5" fill="#C2410C">🙋 Help Desk Inside</text>

      <rect x="362" y="156" width="158" height="84" rx="10" fill="#FCE7F3" stroke="#DB2777" stroke-width="1.5"/>
      <text x="441" y="188" text-anchor="middle" font-size="13" font-weight="800" fill="#9D174D">💊 Pharmacy #P-14</text>
      <text x="441" y="206" text-anchor="middle" font-size="10.5" fill="#BE185D">Senior Priority Counter</text>
      <text x="441" y="224" text-anchor="middle" font-size="10.5" fill="#BE185D">Pre-packed in 2 min</text>

      <!-- Live Guided Route -->
      <path d="${route}" fill="none" stroke="#0F766E" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="8 6" class="ge-live"/>
      <circle cx="142" cy="198" r="7" fill="#0F766E" stroke="#fff" stroke-width="2.5"/>
      <circle cx="${triaged ? 455 : 315}" cy="120" r="7" fill="#16A34A" stroke="#fff" stroke-width="2.5"/>
    </svg>
    ${compact ? '' : `<div class="hmap-leg">
      <span>🚪 Gate 1 &amp; Wheelchair</span><span>🙋 Help Desk &amp; Senior Lounge</span><span>🚻 Accessible Restrooms</span><span>☕ Canteen</span><span>🩺 Triage Bay 2</span><span>👨‍⚕️ Cabin 04</span><span>💊 Counter #P-14</span>
    </div>`}
  </div>`;
}

const STEP_PERSONAS = {
  1: [{ id: 'patient', label: '📱 Divya (Caregiver)' }, { id: 'admin', label: '🖥️ Front Desk Admin' }],
  2: [{ id: 'patient', label: '📱 Divya (Caregiver)' }, { id: 'admin', label: '🖥️ Scheduling Admin' }],
  3: [{ id: 'patient', label: '📱 Divya (Caregiver)' }, { id: 'admin', label: '🖥️ Gate Concierge Desk' }],
  4: [{ id: 'patient', label: '📱 Divya (Phone & Map)' }, { id: 'kiosk', label: '🗺️ Lobby Kiosk & Map' }, { id: 'admin', label: '🖥️ Gate & Queue Admin' }, { id: 'nurse', label: '🩺 Triage Nurse' }, { id: 'queue', label: '👩‍⚕️ Nurse Station' }],
  5: [{ id: 'doctor', label: '👨‍⚕️ Dr. Arvind (Doctor)' }, { id: 'patient', label: '📱 Divya (In Cabin)' }],
  6: [{ id: 'doctor', label: '👩‍⚕️ Nurse & Dr. Arvind' }, { id: 'pharmacy', label: '💊 Pharmacy & Lab Desk' }],
  7: [{ id: 'lab', label: '🧪 Lab Tech (Karthik)' }, { id: 'doctor', label: '👨‍⚕️ Dr. Arvind (Doctor)' }, { id: 'patient', label: '📱 Divya (At Home)' }],
  8: [{ id: 'pharmacy', label: '💊 Pharmacist (#P-14)' }, { id: 'patient', label: '📱 Divya (Waiting Area)' }],
  9: [{ id: 'patient', label: '📱 Divya (App & WhatsApp)' }, { id: 'nurse', label: '👩‍⚕️ Follow-Up Nurse Desk' }]
};

const LANG_NAME = { en: 'English', hi: 'Hindi (हिन्दी)', ta: 'Tamil (தமிழ்)' };
function activePersona(step) {
  const list = STEP_PERSONAS[step];
  if (!list) return null;
  if (!S.persona) S.persona = {};
  return S.persona[step] || list[0].id;
}
function setPersona(step, pid) {
  if (!S.persona) S.persona = {};
  S.persona[step] = pid;
  render();
}
function personaBarHTML() {
  const list = STEP_PERSONAS[S.step];
  if (!list || V.view !== 'demo') return '';
  const cur = activePersona(S.step);
  return `<div class="pbar" role="tablist" aria-label="Switch persona view">
    <span class="pbar-lbl">Viewing as</span>
    ${list.map(p => `<button class="pbtn ${p.id === cur ? 'on' : ''}" data-persona="${p.id}" role="tab" aria-selected="${p.id === cur}">${p.label}</button>`).join('')}
  </div>`;
}

function renderPersonaDemo() {
  const p = activePersona(S.step);
  const langLabel = LANG_NAME[S.lang] || 'Local language';

  // STEP 1: Admin view of live intake
  if (S.step === 1 && p === 'admin') {
    desk('Front Desk Admin • Live Incoming Bookings', 'Behind the scenes • Updates live as Divya books', `
      <div class="grid2">
        <div class="card ${S.chat >= 3 ? 'green' : 'amber'}">
          <h4>Incoming Chat / Voice Intake <span class="pill ${S.chat >= 3 ? 'g' : 'a'}">${S.chat >= 3 ? 'Ready for Slot ✓' : S.chat === 0 ? 'Listening…' : 'In Progress'}</span></h4>
          <p style="margin:6px 0 0"><b>Patient:</b> ${S.chat >= 1 ? 'Raghavan S. (72M, #UH-88412)' : 'Waiting for caregiver reply…'}</p>
          <p class="muted" style="margin:4px 0 0"><b>Caregiver:</b> Divya • <b>Language:</b> ${langLabel}</p>
        </div>
        <div class="card ${S.wheelchair ? 'indigo' : ''}">
          <h4>Auto-Detected Needs <span class="pill i">AI Intake</span></h4>
          <p style="margin:6px 0 0"><b>Symptoms:</b> ${S.chat >= 2 ? S.symptoms.join(', ') : 'Not captured yet'}</p>
          <p style="margin:4px 0 0"><b>Wheelchair at Gate:</b> ${S.chat >= 3 ? (S.wheelchair ? '♿ Requested — Gate 1 alerted' : 'Not needed') : 'Pending'}</p>
        </div>
      </div>
      <table>
        <tr><th>Patient</th><th>Language</th><th>Priority</th><th>Wheelchair</th><th>Status</th></tr>
        <tr style="background:var(--teal-l)">
          <td><b>${S.chat >= 1 ? 'Raghavan S. (72M)' : 'New Caller'}</b></td>
          <td>${langLabel}</td>
          <td><span class="pill a">Senior Priority</span></td>
          <td>${S.wheelchair ? '♿ Yes' : 'No'}</td>
          <td><span class="pill ${S.chat >= 3 ? 'g' : 'a'}">${S.chat >= 3 ? 'Intake Saved ✓' : 'Typing…'}</span></td>
        </tr>
        <tr><td>Priya R. (38F)</td><td>English</td><td><span class="pill t">Quick Follow-up</span></td><td>No</td><td><span class="pill g">Booked 10:00 AM</span></td></tr>
      </table>
      <div style="display:flex;justify-content:space-between;align-items:center">
        <button class="btn ghost sm" data-persona="patient">← Switch to Divya's Phone</button>
        <button class="btn sm" id="admGo2">Next: Doctor &amp; Slot →</button>
      </div>`);
    $('#admGo2').onclick = () => { S.step = 2; render(); };
    return;
  }

  // STEP 2: Scheduling Admin
  if (S.step === 2 && p === 'admin') {
    const doc = typeof bookDoctor === 'function' ? bookDoctor() : { name: 'Dr. Arvind Menon', fee: 900 };
    const statusPill = S.bookingConfirmed
      ? '<span class="pill g">Confirmed ✓</span>'
      : (S.fullChoice === 'call' ? '<span class="pill r">Callback Req</span>' : '<span class="pill a">In Chat</span>');
    desk('Scheduling Admin • Doctor Slot Board', `${doc.name} (General Medicine) • Morning OPD`, `
      <div class="grid2">
        <div class="card green">
          <h4>Smart Slot Assignment <span class="pill g">15-Min Senior Slot</span></h4>
          <p style="margin:6px 0 0">${S.bookingConfirmed
            ? `<b>Raghavan S. (72M)</b> confirmed for <b>${S.bookingDay} · ${S.slot}</b> with <b>${doc.name}</b>${S.expressAssist ? ' (+Express Assistance)' : ''}.`
            : (S.rosterFull
              ? '<b>Dr. Arvind 10/10 Full:</b> Divya shown transparent waitlist / doctor / callback choices (never auto-switched).'
              : `<b>Raghavan S. (72M)</b> in booking chat — 15-min Senior Priority slot held for <b>${S.slot}</b>.`)}</p>
          <p class="muted" style="margin:4px 0 0">Emergency red flags: None • Auto-reminder armed (24h before, local language).</p>
        </div>
        <div class="card">
          <h4>Morning Rush &amp; Auto-Release</h4>
          <p style="margin:6px 0 0"><b>9–10 AM:</b> Full (walk-ins buffered)</p>
          <p style="margin:4px 0 0"><b>Auto-Release:</b> Cancelled slots return to waitlist • <b>Optional Express (+₹299):</b> Non-clinical arrival aid only.</p>
        </div>
      </div>
      <table>
        <tr><th>Slot</th><th>Patient</th><th>Doctor &amp; Lane</th><th>Status</th></tr>
        <tr><td>10:00 AM</td><td>Priya R. (38F)</td><td>Dr. Arvind Menon • <span class="pill t">Quick (8m)</span></td><td><span class="pill g">Confirmed ✓</span></td></tr>
        <tr style="background:var(--teal-l)"><td><b>${S.bookingDay || 'Today'} · ${S.slot}</b></td><td><b>Raghavan S. (72M)</b></td><td><b>${doc.name}</b> • <span class="pill a">Senior (15m)</span>${S.expressAssist ? ' <span class="pill b">Express</span>' : ''}</td><td>${statusPill}</td></tr>
        <tr><td>10:30 AM</td><td>Suresh K. (45M)</td><td>Dr. Arvind Menon • <span class="pill b">Standard (10m)</span></td><td><span class="pill g">Confirmed ✓</span></td></tr>
      </table>
      <div style="display:flex;justify-content:space-between;align-items:center">
        <button class="btn ghost sm" data-persona="patient">← Switch to Divya's Phone</button>
        <button class="btn sm" id="admGo3">Next: Visit Pass →</button>
      </div>`);
    $('#admGo3').onclick = () => { S.step = 3; render(); };
    return;
  }

  // STEP 3: Gate Concierge Desk (Sandhya's pre-arrival planning desk)
  if (S.step === 3 && p === 'admin') { step3GateDesk(); return; }

  // STEP 4: 3 Personas (Patient at Gate | Gate & Queue Admin | Triage Nurse)
  if (S.step === 4) {
    if (p === 'patient') {
      const qDone = S.queueDoneCount || 0;
      const qAl = S.queueAlert || 'normal';
      const customEv = (qDone >= 3)
        ? { t: 'Live', title: "It's Raghavan's turn — Cabin 04", body: 'Previous consultation finished. Please proceed to Dr. Arvind Menon.', p50: 0, p80: 0, badge: 'Go in now', cls: 'b', why: 'Nurse Station marked previous consultation complete.' }
        : (qAl === 'doc_late')
        ? { t: 'Live', title: 'Delay notice: Doctor arriving shortly', body: `Dr. Arvind is delayed by ~15 min (ward round). Typical wait ${18 - qDone * 4} min (at most ${24 - qDone * 4} min).`, p50: Math.max(4, 18 - qDone * 4), p80: Math.max(8, 24 - qDone * 4), badge: '▲ +15m delay', cls: 'r', why: 'Nurse Station broadcast: Doctor delayed on ward round.' }
        : (qAl === 'emergency')
        ? { t: 'Live', title: 'Urgent emergency case prioritized', body: `Staff moved an emergency patient ahead. Thank you for your patience. Typical wait ${15 - qDone * 3} min (at most ${20 - qDone * 3} min).`, p50: Math.max(4, 15 - qDone * 3), p80: Math.max(8, 20 - qDone * 3), badge: '▲ Emergency +10m', cls: 'a', why: 'Human override: Nurse Station prioritized an emergency case.' }
        : (qAl === 'fast' || qDone > 0)
        ? { t: 'Live', title: `Queue moving — ${3 - qDone} patient(s) ahead`, body: `Typical wait about ${Math.max(2, (3 - qDone) * 3)} min (at most ${Math.max(4, (3 - qDone) * 5)} min).`, p50: Math.max(2, (3 - qDone) * 3), p80: Math.max(4, (3 - qDone) * 5), badge: '▼ Moving faster', cls: 'g', why: `Nurse Station completed ${qDone} consultation(s).` }
        : null;
      const ev = customEv || WAIT_EVTS[S.waitEvt || 0];
      const maxW = 25;
      const waitWidget = S.qrScanned ? `
        <div class="wbox">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:6px">
            <b style="font-size:.86em">${ev.t} · ${ev.title}</b>
            <span class="pill ${ev.cls}">${ev.badge}</span>
          </div>
          <div style="font-size:.83em;color:var(--ink)">${ev.body}</div>
          <div class="wbar"><b style="left:0;width:${Math.min(100, ev.p80 / maxW * 100)}%"></b><i style="left:0;width:${Math.min(100, ev.p50 / maxW * 100)}%"></i></div>
          <div class="muted" style="font-size:.77em"><b>Why:</b> ${ev.why}</div>
          <div style="display:flex;justify-content:space-between;gap:6px;margin-top:2px">
            <button class="btn ghost sm" id="waitPrev" ${(S.waitEvt || 0) === 0 ? 'disabled' : ''}>← Prev</button>
            <span class="muted" style="font-size:.76em;align-self:center">Update ${(S.waitEvt || 0) + 1} / ${WAIT_EVTS.length}</span>
            <button class="btn sm" id="waitNext" ${(S.waitEvt || 0) >= WAIT_EVTS.length - 1 ? 'disabled' : ''}>Next update →</button>
          </div>
        </div>` : '';
      const showDelayPanel = S.doctorDelay > 0 && !S.delayDismissed;
      const delayOnlyBody = `
        <div class="card amber" style="padding:14px">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:8px">
            <h4 style="margin:0;font-size:1em">⏰ Appointment Delay Notice</h4>
            <button class="chip" id="closeDelayBtn" style="padding:3px 9px;font-size:.78em" aria-label="Close delay panel">✕ Close</button>
          </div>
          <p style="margin:0 0 12px;font-size:.9em">
            ${S.queueAlert === 'emergency'
              ? `An urgent emergency case was prioritized ahead (~<b>${S.doctorDelay} min</b> delay).`
              : `Dr. Arvind Menon is delayed by <b>~${S.doctorDelay} min</b> (new est. <b>${doctorTimes().original}</b>).`}
            <br>How would you like to proceed?
          </p>
          <div class="chips" style="flex-direction:column;gap:8px">
            <button class="chip ${S.doctorChoice === 'cover' ? 'sel' : ''}" data-dc="cover" style="text-align:left;padding:10px 12px">
              <b>👩‍⚕️ Choose another doctor</b><br><span style="font-size:.86em;opacity:.85">Dr. Kavitha Rao (Same specialty) · ${doctorTimes().alternative}</span>
            </button>
            <button class="chip ${S.doctorChoice === 'reschedule' ? 'sel' : ''}" data-dc="reschedule" style="text-align:left;padding:10px 12px">
              <b>📅 Schedule another time</b><br><span style="font-size:.86em;opacity:.85">Free next-day priority slot · zero re-registration</span>
            </button>
            <button class="chip ${S.doctorChoice === 'wait' ? 'sel' : ''}" data-dc="wait" style="text-align:left;padding:10px 12px">
              <b>⏳ I can wait</b><br><span style="font-size:.86em;opacity:.85">Rest in Senior Lounge · alert me when it's Dad's turn</span>
            </button>
          </div>
          ${S.doctorChoice ? `
            <div class="ok" style="margin-top:12px;font-size:.86em">
              ${S.doctorChoice === 'cover' ? '✓ Switched to Dr. Kavitha Rao (' + doctorTimes().alternative + '). Nurse Station updated.' : S.doctorChoice === 'reschedule' ? '✓ Priority reschedule confirmed. Nurse Station updated.' : '✓ Confirmed — we will notify you in the Senior Lounge.'}
            </div>
            <button class="btn sm" id="doneDelayBtn" style="width:100%;margin-top:10px">Back to Live Map &amp; Status →</button>` : ''}
        </div>
        <button class="btn ghost sm" data-persona="queue" style="width:100%">← View Nurse Station</button>`;

      const normalBody = `
        ${S.doctorDelay > 0 ? `<button class="chip sel" id="reopenDelayBtn" style="width:100%;text-align:center">⏰ Delay notice (+${S.doctorDelay}m) · Tap to change option</button>` : ''}
        <div class="card ${S.qrScanned ? 'green' : 'amber'}" style="text-align:center;padding:10px 12px">
          <div style="font-size:.78em;font-weight:800;text-transform:uppercase;color:var(--muted)">Gate Status</div>
          <div style="font-size:1.12em;font-weight:800;margin:3px 0">${S.triageLogged ? '✓ Triage Done — Head to Cabin 04' : S.qrScanned ? '✓ Checked In! Skip Registration' : 'Show QR #A-14 at ' + (S.wheelchair ? 'Gate 1' : 'Gate 2')}</div>
          ${!S.qrScanned ? `<div class="qr-box" style="margin:8px auto">${qrSvg(88412)}</div><p class="muted" style="margin:4px 0 0">Zero paper forms. Scan takes 1 second.</p>` : ''}
        </div>
        ${waitWidget}
        ${hospitalMapSVG(true)}
        ${!S.qrScanned ? `<button class="btn" id="patSelfScan" style="width:100%">Scan QR at Gate 1</button>` : ''}
        <button class="btn ghost sm" data-persona="admin" style="width:100%">See Behind the Scenes: Gate Admin →</button>`;

      phone(showDelayPanel ? 'CareFlow • Delay & Options' : 'CareFlow • Live Visit & Wait Tracker', 'Raghavan S. • Token #A-14',
        showDelayPanel ? delayOnlyBody : normalBody,
        `<span class="pill ${showDelayPanel ? 'r' : S.qrScanned ? 'g' : 'a'}">${showDelayPanel ? '+' + S.doctorDelay + 'm Delay' : S.qrScanned ? 'Checked In' : 'At Gate'}</span>`);

      if ($('#patSelfScan')) $('#patSelfScan').onclick = () => { S.qrScanned = true; render(); };
      if ($('#waitPrev')) $('#waitPrev').onclick = () => { S.waitEvt = Math.max(0, (S.waitEvt || 0) - 1); render(); };
      if ($('#waitNext')) $('#waitNext').onclick = () => { S.waitEvt = Math.min(WAIT_EVTS.length - 1, (S.waitEvt || 0) + 1); render(); };
      document.querySelectorAll('[data-dc]').forEach(b => b.onclick = () => { S.doctorChoice = b.dataset.dc; render(); });
      if ($('#closeDelayBtn')) $('#closeDelayBtn').onclick = () => { S.delayDismissed = true; render(); };
      if ($('#doneDelayBtn')) $('#doneDelayBtn').onclick = () => { S.delayDismissed = true; render(); };
      if ($('#reopenDelayBtn')) $('#reopenDelayBtn').onclick = () => { S.delayDismissed = false; render(); };
      return;
    }
    if (p === 'kiosk') {
      const delayBanner = S.doctorDelay ? `
        <div class="note" style="border-width:2px">
          <b>📢 Lobby Display Notice — General Medicine (Cabin 04):</b> Sorry for the <b>~${S.doctorDelay}-minute delay</b> due to an ongoing clinical procedure. Waiting patients can use their mobile app to view updated wait times or modify their appointment.
        </div>` : '';
      desk('Hospital Lobby Kiosk • Live Wayfinding & Comfort Guide', 'Gate 1 Touch Screen • English / தமிழ் / हिन्दी', `
        ${delayBanner}
        <div class="card ${S.qrScanned ? 'green' : 'amber'}" style="display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap">
          <div>
            <div style="font-size:1.1em;font-weight:800">${S.qrScanned ? 'Welcome, Raghavan S. (Token #A-14) ✓' : 'Scan QR Pass to See Your Personal Route'}</div>
            <div class="muted">${S.qrScanned ? (S.wheelchair ? '♿ Wheelchair concierge is on the way to Gate 1 • Priority Wait: 2 min' : 'Express Senior Lane active • Priority Wait: 2 min') : 'Tap below or scan at Gate 1 to light up your doctor room, lounge, restroom &amp; canteen.'}</div>
          </div>
          ${!S.qrScanned ? `<button class="btn sm" id="kioskScanBtn">Scan QR #A-14</button>` : `<span class="pill g">Wheelchair Dispatched ✓</span>`}
        </div>
        ${hospitalMapSVG(false)}
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px">
          <button class="btn ghost sm" data-persona="patient">← View on Divya's Phone</button>
          <button class="btn sm" data-persona="admin">View Behind the Scenes: Gate Admin →</button>
        </div>`);
      if ($('#kioskScanBtn')) $('#kioskScanBtn').onclick = () => { S.qrScanned = true; render(); };
      return;
    }
    if (p === 'admin') { step4Admin(); return; }
    if (p === 'nurse') {
      const v = S.vitals;
      const fBp = vitalFlag('bp'), fPu = vitalFlag('pulse'), fTm = vitalFlag('temp'), fSp = vitalFlag('spo2'), fWt = vitalFlag('wt');
      const anyRed = [fBp, fPu, fTm, fSp].some(x => x[0] === 'bad');
      const dis = S.triageLogged ? 'disabled' : '';
      const cell = (k, lbl, val, unit, step, fl) => `
        <div class="vcell ${fl[0]}">
          <div class="vcell-top"><span>${lbl}</span><span class="pill ${fl[1]}">${fl[2]}</span></div>
          <div class="vstep">
            <button data-vk="${k}" data-vd="-${step}" ${dis} aria-label="Decrease ${lbl}">−</button>
            <b>${val}<small style="font-weight:600;color:var(--muted)"> ${unit}</small></b>
            <button data-vk="${k}" data-vd="${step}" ${dis} aria-label="Increase ${lbl}">+</button>
          </div>
        </div>`;
      desk('Triage Nurse Tablet • Interactive Vitals & Safety Rules', '10:11 AM • Token #A-14 (Raghavan S., 72M)', `
        <div class="card indigo" style="padding:10px 14px">
          <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:6px">
            <div><b>Pre-Loaded From Home:</b> ${S.symptoms.join(', ')} • Daily Pill: <b>Amlodipine 5mg (BP)</b> • Language: <b>${langLabel}</b></div>
            <span class="pill i">Zero Repeat Questions</span>
          </div>
        </div>
        <div class="card ${anyRed ? 'red' : S.triageLogged ? 'green' : ''}">
          <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:6px">
            <h4 style="margin:0">Vitals Entry <span class="muted" style="font-weight:500">(Plain range rules, no AI — flags for Dr. Arvind, not a diagnosis)</span></h4>
            <span class="pill ${anyRed ? 'r' : S.triageLogged ? 'g' : 'a'}">${anyRed ? '⚠ Red Flag — Alert Doctor Now' : S.triageLogged ? 'Synced to Cabin 04 ✓' : 'Ready to Record'}</span>
          </div>
          <div class="vgrid">
            ${cell('sys', 'BP Systolic', v.sys, 'mmHg', 4, fBp)}
            ${cell('dia', 'BP Diastolic', v.dia, 'mmHg', 2, fBp)}
            ${cell('pulse', 'Pulse', v.pulse, 'bpm', 2, fPu)}
            ${cell('temp', 'Temperature', v.temp, '°F', 0.2, fTm)}
            ${cell('spo2', 'SpO2', v.spo2, '%', 1, fSp)}
            ${cell('wt', 'Weight', v.wt, 'kg', 1, fWt)}
          </div>
          ${anyRed ? `<div class="danger" style="margin-top:10px"><b>Immediate Doctor Alert:</b> Out-of-range reading detected (BP ${v.sys}/${v.dia}, SpO2 ${v.spo2}%). Cabin 04 notified with urgent priority.</div>` : ''}
          <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;margin-top:10px">
            <label style="font-size:.86em;display:flex;align-items:center;gap:6px;cursor:pointer">
              <input type="checkbox" id="vitConfChk" ${S.vitalsConfirmed ? 'checked' : ''} ${dis} style="width:16px;height:16px;accent-color:var(--teal)">
              I confirmed these readings &amp; Amlodipine 5mg with Raghavan / Divya
            </label>
            ${S.triageLogged
              ? `<button class="btn ghost sm" id="editVitalsBtn">✎ Edit Vitals</button>`
              : `<button class="btn sm" id="logTriageBtn" ${S.vitalsConfirmed ? '' : 'disabled'}>Save Vitals &amp; Sync to Cabin 04</button>`}
          </div>
        </div>
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px">
          <button class="btn ghost sm" data-persona="admin">← View Gate Admin</button>
          <button class="btn" id="toStep5" ${S.triageLogged ? '' : 'disabled'}>${S.triageLogged ? 'Enter Doctor Cabin →' : 'Save Vitals to Continue'}</button>
        </div>`);
      document.querySelectorAll('[data-vk]').forEach(b => b.onclick = () => {
        const k = b.dataset.vk, d = parseFloat(b.dataset.vd);
        const next = +(S.vitals[k] + d).toFixed(1);
        const lim = { sys: [70, 220], dia: [40, 140], pulse: [35, 160], temp: [95, 105], spo2: [80, 100], wt: [25, 160] }[k];
        S.vitals[k] = Math.max(lim[0], Math.min(lim[1], next));
        render();
      });
      if ($('#vitConfChk')) $('#vitConfChk').onchange = e => { S.vitalsConfirmed = e.target.checked; render(); };
      if ($('#logTriageBtn')) $('#logTriageBtn').onclick = () => { S.qrScanned = true; S.triageLogged = true; render(); };
      if ($('#editVitalsBtn')) $('#editVitalsBtn').onclick = () => { S.triageLogged = false; render(); };
      if ($('#toStep5')) $('#toStep5').onclick = () => { S.step = 5; render(); };
      return;
    }
    if (p === 'queue') {
      const qDone = S.queueDoneCount || 0;
      const qAl = S.queueAlert || 'normal';
      const rows = [
        { tok: '#A-11', name: 'Mr. Sundaram (64M)', lane: 'Standard' },
        { tok: '#A-12', name: 'Mrs. Kavitha (49F)', lane: 'Standard' },
        { tok: '#A-13', name: 'Mr. Prakash (53M)', lane: 'Walk-in' },
        { tok: '#A-14', name: 'Raghavan S. (72M)', lane: 'Senior Priority', star: true }
      ];
      const choiceText = S.doctorChoice === 'cover' ? 'Choose another doctor (Dr. Kavitha Rao)' : S.doctorChoice === 'reschedule' ? 'Schedule another time' : S.doctorChoice === 'wait' ? 'I can wait' : null;
      const alertBanner = {
        normal: ['ok', 'On Schedule', 'Cabin 04 is running normally. Patients see live wait times on their phones.'],
        doc_late: ['danger', 'Doctor Delayed (+30m)', `Broadcast active: Dr. Arvind Menon delayed (~30m). <b>Divya's Phone:</b> ${choiceText ? 'Chose “' + choiceText + '” ✓' : 'Delay options sent (awaiting reply)'} • <b>Lobby Kiosk:</b> Public delay notice live.`],
        emergency: ['note', 'Emergency Case (+15m)', `Urgent emergency prioritized (+15m). <b>Divya's Phone:</b> ${choiceText ? 'Chose “' + choiceText + '” ✓' : 'Delay options sent (awaiting reply)'} • <b>Lobby Kiosk:</b> Public delay notice live.`],
        fast: ['ok', 'Running Fast (−5m)', 'Consultations finishing ahead of schedule — shorter wait pushed to Divya\'s phone.']
      }[qAl];
      desk('Nurse Station • Live Delay, Emergency & Consult Control', 'Cabin 04 (Dr. Arvind Menon) • Syncs live to Patient Phones & Lobby Kiosk', `
        <div class="card">
          <h4>1. Broadcast Doctor &amp; Queue Status <span class="pill ${qAl === 'doc_late' ? 'r' : qAl === 'emergency' ? 'a' : 'g'}">${alertBanner[1]}</span></h4>
          <div class="chips" style="margin-top:8px">
            <button class="chip ${qAl === 'normal' ? 'sel' : ''}" data-qal="normal">✅ On Schedule</button>
            <button class="chip ${qAl === 'doc_late' ? 'sel' : ''}" data-qal="doc_late">🕐 Doctor Delayed (+30m)</button>
            <button class="chip ${qAl === 'emergency' ? 'sel' : ''}" data-qal="emergency">🚑 Emergency Case (+15m)</button>
            <button class="chip ${qAl === 'fast' ? 'sel' : ''}" data-qal="fast">⚡ Running Fast (−5m)</button>
          </div>
          <div class="${alertBanner[0]}" style="margin-top:10px">${alertBanner[2]}</div>
        </div>

        <div class="card ${qDone >= 3 ? 'green' : ''}">
          <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px">
            <h4 style="margin:0">2. Complete Consultation &amp; Call Next Patient</h4>
            <div style="display:flex;gap:8px;flex-wrap:wrap">
              <button class="btn sm ok-btn" id="qNextBtn" ${qDone >= 3 ? 'disabled' : ''}>${qDone >= 3 ? '✓ Raghavan Called to Cabin 04' : '✓ Mark Current Consult Done & Call Next'}</button>
              ${qDone > 0 || qAl !== 'normal' ? `<button class="btn ghost sm" id="qResetBtn">↺ Reset Queue</button>` : ''}
            </div>
          </div>
          <table style="margin-top:10px">
            <tr><th>Token</th><th>Patient</th><th>Lane</th><th>Live Status</th></tr>
            ${rows.map((r, i) => {
              const stLabel = i < qDone ? ['Completed ✓', 's'] : i === qDone ? ['In Cabin 04 (Now)', 'g'] : i === qDone + 1 ? ['Up Next (Alerted)', 't'] : ['Waiting', 'a'];
              return `<tr style="${r.star ? 'background:var(--teal-l)' : ''}"><td><b>${r.tok}</b></td><td><b>${r.name}</b></td><td>${r.lane}</td><td><span class="pill ${stLabel[1]}">${stLabel[0]}</span></td></tr>`;
            }).join('')}
          </table>
        </div>

        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px">
          <div style="display:flex;gap:8px;flex-wrap:wrap">
            <button class="btn ghost sm" data-persona="patient">View on Divya's Phone →</button>
            <button class="btn ghost sm" data-persona="kiosk">View Lobby Kiosk Display →</button>
          </div>
          <button class="btn sm" id="qToStep5">Enter Doctor Cabin (Step 5) →</button>
        </div>`);
      document.querySelectorAll('[data-qal]').forEach(b => b.onclick = () => {
        const mode = b.dataset.qal;
        S.qrScanned = true;
        S.queueAlert = mode;
        S.doctorDelay = mode === 'doc_late' ? 30 : mode === 'emergency' ? 15 : 0;
        S.delayDismissed = false;
        if (!S.doctorDelay) S.doctorChoice = null;
        render();
      });
      if ($('#qNextBtn')) $('#qNextBtn').onclick = () => { S.qrScanned = true; S.queueDoneCount = Math.min(3, (S.queueDoneCount || 0) + 1); render(); };
      if ($('#qResetBtn')) $('#qResetBtn').onclick = () => { S.queueDoneCount = 0; S.queueAlert = 'normal'; S.doctorDelay = 0; S.doctorChoice = null; S.delayDismissed = false; render(); };
      if ($('#qToStep5')) $('#qToStep5').onclick = () => { S.step = 5; render(); };
      return;
    }
  }

  // STEP 5: Patient view — caring, clutter-free next-step guide (Exam done -> Lab -> Pharmacy)
  if (S.step === 5 && p === 'patient') {
    phone('CareFlow • Your Next Steps', 'Raghavan S. • Cabin 04', `
      <div class="card green" style="padding:11px 13px">
        <h4 style="margin:0 0 4px">✅ Examination Done <span class="pill g">All Synced</span></h4>
        <p style="margin:0;font-size:.87em">Dr. Arvind reviewed Dad's vitals (${S.vitals.sys}/${S.vitals.dia}) &amp; history with full attention—no paper slips to carry.</p>
      </div>
      <div class="card" style="padding:11px 13px;display:flex;flex-direction:column;gap:8px">
        <h4 style="margin:0">Your Simple 2-Step Path</h4>
        <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;padding:8px 10px;background:#F8FAFC;border-radius:10px;border:1px solid var(--line)">
          <div style="font-size:.86em"><b>1. 🧪 Blood Test (#LAB-409)</b><div class="muted">Dengue NS1 &amp; CBC • First Floor</div></div>
          <button class="chip sel" data-open-way-route="blood" style="padding:5px 10px;font-size:.78em;white-space:nowrap">🧭 Lab Map</button>
        </div>
        <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;padding:8px 10px;background:#F8FAFC;border-radius:10px;border:1px solid var(--line)">
          <div style="font-size:.86em"><b>2. 💊 Pharmacy Counter #P-14</b><div class="muted">Bag pre-packed while Dad rests</div></div>
          <button class="chip" data-open-way-route="pharmacy" style="padding:5px 10px;font-size:.78em;white-space:nowrap">🧭 Pharmacy</button>
        </div>
        <div class="muted" style="font-size:.8em">💚 Take your time—your concierge can assist with the wheelchair between stops.</div>
      </div>
      <button class="btn ghost sm" data-persona="doctor" style="width:100%">← Switch to Dr. Arvind's Monitor</button>
    `, `<span class="pill g">Guided ✓</span>`);
    return;
  }

  // STEP 6: Pharmacy & Lab Behind-the-Scenes
  if (S.step === 6 && p === 'pharmacy') {
    const meds = getActiveMeds();
    desk('Pharmacy & Lab Desk • Live Incoming Orders', 'Behind the scenes • Updates the instant Dr. Arvind taps Approve', `
      <div class="grid2">
        <div class="card ${S.hprSigned ? 'green' : 'amber'}">
          <h4>Senior Pharmacy Counter #P-14 <span class="pill ${S.hprSigned ? 'g' : 'a'}">${S.hprSigned ? 'Order Received — Pre-Packing ✓' : 'Waiting for Doctor Sign-Off'}</span></h4>
          ${S.hprSigned
            ? meds.map((m, i) => `<div style="margin-top:6px"><b>${i + 1}. ${m.name}</b><div class="muted">${m.dose}</div></div>`).join('')
            : `<p class="muted" style="margin:6px 0 0">No order yet. Once Dr. Arvind approves in Cabin 04, the bag starts packing immediately.</p>`}
        </div>
        <div class="card ${S.hprSigned && S.optionalLab ? 'green' : ''}">
          <h4>Lab Queue (#LAB-409) <span class="pill ${S.hprSigned && S.optionalLab ? 'g' : 's'}">${!S.optionalLab ? 'Not Ordered' : S.hprSigned ? 'Sample Queued ✓' : 'Pending Sign-Off'}</span></h4>
          <p class="muted" style="margin:6px 0 0">${S.optionalLab ? 'Dengue NS1 Antigen + CBC auto-linked to Token #A-14 (no re-entry needed).' : 'No lab test ordered for this visit.'}</p>
        </div>
      </div>
      <div style="display:flex;justify-content:space-between;align-items:center">
        <button class="btn ghost sm" data-persona="doctor">← Back to Cabin 04</button>
        <button class="btn sm" id="phGo7">Next: Lab Result &amp; Medicines →</button>
      </div>`);
    $('#phGo7').onclick = () => { S.step = 7; render(); };
    return;
  }

  // STEP 7: Dr. Arvind separate clinical decision view (Updated Rx & Follow-up OR Admit Patient)
  if (S.step === 7 && p === 'doctor') {
    const isPos = S.optionalLab && S.labResult === 'positive';
    const isAdmit = S.doctorLabAction === 'admit';
    const strength = S.medGemma8mg ? '8mg' : '16mg';
    desk('Dr. Arvind Menon • Post-Lab Clinical Action', '12:35 PM • Remote Review (Zero Repeat Queue)', `
      <div class="card ${isPos ? 'amber' : ''}">
        <h4>Incoming Lab Alert (#LAB-409) <span class="pill ${isPos ? 'r' : S.labResult === 'negative' ? 'g' : 'a'}">${!S.optionalLab ? 'No Lab Ordered' : S.labResult === 'pending' ? 'Pending' : isPos ? 'Dengue NS1 POSITIVE' : 'Negative'}</span></h4>
        <p style="margin:6px 0 0;font-size:.9em"><b>Raghavan S. (72M)</b> • Platelets: <b>1,45,000 /µL</b> • Hb: <b>13.4 g/dL</b> • Allergies: <b style="color:var(--red)">Sulfa drugs</b>, NSAID sensitivity.</p>
      </div>

      ${isPos ? `
        <div class="card indigo">
          <h4>Choose Clinical Care Path <span class="pill i">Doctor's Decision</span></h4>
          <div class="chips" style="margin-top:8px">
            <button class="chip ${!isAdmit ? 'sel' : ''}" data-dlact="rx">💊 Send Updated Medicines &amp; Home Follow-Up</button>
            <button class="chip ${isAdmit ? 'sel' : ''}" data-dlact="admit" style="${isAdmit ? 'background:var(--red);border-color:var(--red)' : 'border-color:var(--red);color:var(--red)'}">🏥 Recommend Admission (IPD Bed)</button>
          </div>

          ${!isAdmit ? `
            <div class="grid2" style="margin:10px 0">
              <div style="background:#F8FAFC;border:1px solid var(--line);border-radius:10px;padding:11px;font-size:.88em">
                <b>Initial Rx (10:22 AM)</b>
                <ul style="margin:6px 0 0;padding-left:18px">
                  <li>Amlodipine 5mg — 1-0-0</li>
                  <li>${S.genericSwap ? 'Betahistine' : 'Vertin'} ${strength} — 1-0-1</li>
                </ul>
              </div>
              <div style="background:var(--teal-l);border:1.5px solid var(--teal);border-radius:10px;padding:11px;font-size:.88em">
                <b style="color:var(--teal-d)">Updated Dengue Protocol (12:35 PM)</b>
                <ul style="margin:6px 0 0;padding-left:18px">
                  <li><b>Amlodipine 5mg</b> (Continued)</li>
                  <li><b>Paracetamol 650mg</b> (Replaces Vertin)</li>
                  <li><b>WHO ORS Sachet</b> (Hydration)</li>
                </ul>
              </div>
            </div>
            <div class="note" style="margin-bottom:10px"><b>🔒 Safety Guardrail:</b> Painkillers like ibuprofen and aspirin are blocked automatically because dengue is positive and platelets are borderline.</div>
            <button class="btn ok-btn" id="docApproveRx" ${S.postLabApproved ? 'disabled' : ''}>
              ${S.postLabApproved ? '✓ Updated Medicines & Follow-Up Sent to Divya' : '✓ Approve Updated Medicines & Notify Divya'}
            </button>
          ` : `
            <div class="danger" style="margin:10px 0">
              <b>Inpatient Observation Order:</b> Age 72 + Dengue Positive + borderline platelets (1,45,000 /µL). Reserve a Senior Observation / IPD Bed and alert Admissions &amp; Nursing directly.
            </div>
            <button class="btn red-btn" id="docApproveAdmit" ${S.postLabApproved ? 'disabled' : ''}>
              ${S.postLabApproved ? '✓ IPD Bed Reserved & Urgent Alert Sent to Divya' : '🏥 Confirm Admission & Alert Admissions + Divya'}
            </button>
          `}
        </div>
      ` : `<div class="info">Mark Dengue NS1 as <b>POSITIVE (Confirmed)</b> on Lab Tech Karthik's screen to unlock Dr. Arvind's remote clinical actions.</div>`}

      <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap">
        <div style="display:flex;gap:8px;flex-wrap:wrap">
          <button class="btn ghost sm" data-persona="lab">← Lab Tech Karthik</button>
          <button class="btn ghost sm" data-persona="patient">View Divya's Phone →</button>
        </div>
        <button class="btn sm" id="docToStep8">Next: Priority Pharmacy →</button>
      </div>`);
    document.querySelectorAll('[data-dlact]').forEach(b => b.onclick = () => { S.doctorLabAction = b.dataset.dlact; S.postLabApproved = false; render(); });
    if ($('#docApproveRx')) $('#docApproveRx').onclick = () => { S.doctorLabAction = 'rx'; S.postLabApproved = true; render(); };
    if ($('#docApproveAdmit')) $('#docApproveAdmit').onclick = () => { S.doctorLabAction = 'admit'; S.postLabApproved = true; render(); };
    if ($('#docToStep8')) $('#docToStep8').onclick = () => { S.step = 8; render(); };
    return;
  }

  // STEP 7: Divya at Home — warm reassurance, govt action note & clear action items
  if (S.step === 7 && p === 'patient') {
    const isPos = S.optionalLab && S.labResult === 'positive';
    const isAdmit = S.doctorLabAction === 'admit';
    phone('CareFlow • Care Update', 'Divya (At Home)', `
      ${S.postLabApproved && isAdmit ? `
        <div class="card red" style="padding:12px">
          <h4 style="margin:0 0 5px">🏥 We Are Ready for Dad <span class="pill r">Priority Bed</span></h4>
          <p style="margin:0;font-size:.87em">Please don't panic—Dr. Arvind reviewed Dad's positive Dengue test and recommends observation to keep him completely safe.</p>
        </div>
        <div class="card" style="padding:11px 13px;font-size:.86em;display:flex;flex-direction:column;gap:6px">
          <div><b>1. 🛏️ Bed Reserved:</b> Senior Observation Ward (zero OPD queue).</div>
          <div><b>2. ♿ Gate 1 Wheelchair:</b> Concierge alerted for your arrival.</div>
          <div><b>3. 🏛️ Area Alert Sent:</b> Local health team notified anonymously.</div>
        </div>
      ` : S.postLabApproved ? `
        <div class="card green" style="padding:12px">
          <h4 style="margin:0 0 5px">💚 Please Don't Worry, Divya <span class="pill g">Home Care ✓</span></h4>
          <p style="margin:0;font-size:.86em;line-height:1.45">Dad's Dengue test is positive, and Dr. Arvind has already updated his medicines remotely—<b>no need to come back to the hospital</b>.</p>
          <p class="muted" style="margin:6px 0 0;font-size:.81em">Most similar mild cases in Tambaram (600045) recover comfortably at home. We have also alerted local health authorities anonymously to take preventive action in your area.</p>
        </div>
        <div class="card" style="padding:11px 13px;font-size:.85em;display:flex;flex-direction:column;gap:6px">
          <h4 style="margin:0">Your Clear Next Steps</h4>
          <div><b>💊 Take Updated Meds:</b> ${getActiveMeds().map(m => m.name).join(' • ')}</div>
          <div><b>💧 Rest &amp; Fluids:</b> Oral hydration daily; avoid ibuprofen or aspirin.</div>
          <div><b>📞 Reach Out Anytime:</b> If symptoms worsen (vomiting, weakness, bleeding), message us or visit ER right away.</div>
        </div>
      ` : `
        <div class="card ${isPos ? 'amber' : ''}" style="padding:12px">
          <h4 style="margin:0 0 5px">🧪 Lab Update <span class="pill ${isPos ? 'a' : 's'}">${!S.optionalLab ? 'No Lab' : isPos ? 'Dr. Reviewing' : 'In Progress'}</span></h4>
          <p style="margin:0;font-size:.87em">${isPos ? 'Result is in and Dr. Arvind is reviewing it right now. Stay comfortable at home—we will send clear next steps shortly.' : 'Sample collected safely. Rest comfortably at home—we will alert you the moment Dr. Arvind reviews the result.'}</p>
        </div>
      `}
      <button class="btn ghost sm" data-persona="doctor" style="width:100%">← Switch to Dr. Arvind's Screen</button>
    `, `<span class="pill ${S.postLabApproved ? (isAdmit ? 'r' : 'g') : 'a'}">${S.postLabApproved ? (isAdmit ? 'Priority Bed' : 'Cared For ✓') : 'Live'}</span>`);
    return;
  }

  // STEP 8: Divya in Waiting Area choosing pickup vs outside
  if (S.step === 8 && p === 'patient') {
    const meds = getActiveMeds();
    const here = S.pharmacyChoice === 'hospital';
    const outside = S.pharmacyChoice === 'outside';
    const medCost = meds.reduce((a, m) => a + m.price, 0);
    const total = 600 + medCost;
    phone('Where to Get Medicines', 'Divya (Waiting Area)', `
      ${pharmacyChoiceChips()}
      ${outside ? `
        <div class="ok"><b>Buy outside</b><br>Use the signed prescription at a pharmacy of your choice. Your care plan and follow-up stay available.</div>
        <button class="btn sm" id="toStep9" style="width:100%">View home care plan →</button>
      ` : here ? `
        <div class="card green">
          <h4>Collect at Counter P-14 <span class="pill g">Demo: 2-min pickup</span></h4>
          <p class="muted" style="margin:4px 0 0">Divya collects the prepared bag while Raghavan stays seated. <i>(Demo example; dataset avg is ~21 → ~3 min.)</i></p>
        </div>
        <div class="card">
          <h4>Demo Bill — ₹${total}</h4>
          <p class="muted" style="margin:4px 0">Consultation: ₹600 • Medicines (${meds.length}): ₹${medCost}</p>
          ${S.paid
            ? `<div class="ok">✓ Simulated UPI payment complete. Show this screen at Counter P-14.</div>`
            : `<button class="btn ok-btn" id="payBtn" style="width:100%;margin-top:6px">Simulate UPI payment (₹${total})</button>`}
        </div>
        ${S.paid ? `<button class="btn sm" id="toStep9" style="width:100%">View home care plan →</button>` : ''}
      ` : `
        <div class="info">Choose <b>Pick up here</b> or <b>Buy outside</b> above. Neither option is pre-selected.</div>
      `}
      <button class="btn ghost sm" data-persona="pharmacy" style="width:100%">← View pharmacist screen</button>
    `, `<span class="pill ${S.paid ? 'g' : outside ? 't' : here ? 'a' : 's'}">${S.paid ? 'Paid' : outside ? 'Buy outside' : here ? 'Counter P-14' : 'Choose'}</span>`);
    bindPharmacy();
    return;
  }

  // STEP 9: Follow-Up Nurse Desk
  if (S.step === 9 && p === 'nurse') {
    const d = S.day3Check;
    const msg = d === 'worse'
      ? "<b>Review needed:</b> Divya reported 'Worse'. The nurse reviews and decides the next step."
      : d === 'same'
      ? 'Reply recorded: <b>Same</b>. A Day 5 check-in is scheduled in the demo.'
      : d === 'better'
      ? 'Reply recorded: <b>Better</b>.'
      : 'Waiting for Divya\'s Day 3 reply.';
    desk('Follow-Up Nurse Desk • Day 3 Check-In', 'Raghavan S. (72M) • Caregiver: Divya', `
      <div class="card ${d === 'worse' ? 'red' : 'green'}">
        <h4>Raghavan S. (72M) <span class="pill ${d === 'worse' ? 'r' : d ? 'g' : 'a'}">${d === 'worse' ? 'Review needed' : d ? d[0].toUpperCase() + d.slice(1) : 'Pending'}</span></h4>
        <p style="margin:6px 0 0">${msg}</p>
        <p class="muted" style="margin:6px 0 0">Care plan and follow-up remain available regardless of where medicines were purchased.</p>
      </div>
      <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px">
        <button class="btn ghost sm" data-persona="patient">← View Divya's phone</button>
        <button class="btn sm" id="nrGo10">See impact →</button>
      </div>`);
    $('#nrGo10').onclick = () => { S.step = 10; render(); };
    return;
  }

  // Default: render the original step function
  STEPS[S.step].render();
}
