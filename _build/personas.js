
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
  7: [{ id: 'lab', label: '🧪 Lab Tech & Doctor' }, { id: 'patient', label: '📱 Divya (At Home)' }],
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
    desk('Scheduling Admin • Doctor Slot Board', 'Dr. Arvind Menon (General Medicine) • Morning OPD', `
      <div class="grid2">
        <div class="card green">
          <h4>Smart Slot Assignment <span class="pill g">15-Min Senior Slot</span></h4>
          <p style="margin:6px 0 0">${S.rosterFull ? '<b>Dr. Arvind 10/10 Full:</b> Patient shown 3 transparent choices (never auto-switched).' : `<b>Raghavan S. (72M)</b> placed in <b>${S.slot}</b> with Dr. Arvind Menon so he is not rushed.`}</p>
          <p class="muted" style="margin:4px 0 0">Emergency red flags: None • Auto-reminder armed (24h before, local language).</p>
        </div>
        <div class="card">
          <h4>Morning Rush &amp; Auto-Release</h4>
          <p style="margin:6px 0 0"><b>9–10 AM:</b> Full (walk-ins buffered)</p>
          <p style="margin:4px 0 0"><b>Auto-Release:</b> Cancelled slots return to waitlist • <b>Booking → Visit Conversion</b> tracked live.</p>
        </div>
      </div>
      <table>
        <tr><th>Slot</th><th>Patient</th><th>Lane</th><th>Reminder</th></tr>
        <tr><td>10:00 AM</td><td>Priya R. (38F)</td><td><span class="pill t">Quick (8 min)</span></td><td>WhatsApp (EN) ✓</td></tr>
        <tr style="background:var(--teal-l)"><td><b>${S.slot}</b></td><td><b>Raghavan S. (72M)</b></td><td><span class="pill a">Senior (15 min)</span></td><td>WhatsApp (Local language) ✓</td></tr>
        <tr><td>10:30 AM</td><td>Suresh K. (45M)</td><td><span class="pill b">Standard (10 min)</span></td><td>WhatsApp (HI) ✓</td></tr>
      </table>
      <div style="display:flex;justify-content:space-between;align-items:center">
        <button class="btn ghost sm" data-persona="patient">← Switch to Divya's Phone</button>
        <button class="btn sm" id="admGo3">Next: Visit Pass →</button>
      </div>`);
    $('#admGo3').onclick = () => { S.step = 3; render(); };
    return;
  }

  // STEP 3: Gate Concierge Desk
  if (S.step === 3 && p === 'admin') {
    desk('Gate Concierge Desk • Expected Arrivals', 'Gate 1 Mobility & Express QR Monitor', `
      <div class="grid2">
        <div class="card ${S.wheelchair ? 'amber' : 'green'}">
          <h4>Wheelchair Dispatch <span class="pill ${S.wheelchair ? 'a' : 'g'}">${S.wheelchair ? '♿ Wheelchair Ready' : 'Not Needed'}</span></h4>
          <p style="margin:6px 0 0">${S.wheelchair ? `Staff member assigned at Gate 1 for <b>${S.slot}</b> arrival of Raghavan S. (72M).` : 'Gate 2 • Standard express QR walk-in lane.'}</p>
        </div>
        <div class="card green">
          <h4>Caregiver Consent <span class="pill g">Verified ✓</span></h4>
          <p style="margin:6px 0 0"><b>Divya (Daughter)</b> is authorized to scan QR, view reports, and pay bills on Raghavan's behalf.</p>
        </div>
      </div>
      <table>
        <tr><th>Token</th><th>Patient</th><th>Expected</th><th>Mobility</th><th>Status</th></tr>
        <tr style="background:var(--teal-l)"><td><b>#A-14</b></td><td><b>Raghavan S. (72M)</b></td><td>${S.slot}</td><td>${S.wheelchair ? '♿ Wheelchair Standby' : 'Walking'}</td><td><span class="pill a">Pass Issued</span></td></tr>
      </table>
      <div style="display:flex;justify-content:space-between;align-items:center">
        <button class="btn ghost sm" data-persona="patient">← Switch to Divya's Phone</button>
        <button class="btn sm" id="admGo4">Arrive at Gate →</button>
      </div>`);
    $('#admGo4').onclick = () => { S.step = 4; setPersona(4, 'admin'); };
    return;
  }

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
      phone('CareFlow • Live Visit & Wait Tracker', 'Raghavan S. • Token #A-14', `
        <div class="card ${S.qrScanned ? 'green' : 'amber'}" style="text-align:center;padding:10px 12px">
          <div style="font-size:.78em;font-weight:800;text-transform:uppercase;color:var(--muted)">Gate Status</div>
          <div style="font-size:1.12em;font-weight:800;margin:3px 0">${S.triageLogged ? '✓ Triage Done — Head to Cabin 04' : S.qrScanned ? '✓ Checked In! Skip Registration' : 'Show QR #A-14 at ' + (S.wheelchair ? 'Gate 1' : 'Gate 2')}</div>
          ${!S.qrScanned ? `<div class="qr-box" style="margin:8px auto">${qrSvg(88412)}</div><p class="muted" style="margin:4px 0 0">Zero paper forms. Scan takes 1 second.</p>` : ''}
        </div>
        ${waitWidget}
        ${hospitalMapSVG(true)}
        ${!S.qrScanned ? `<button class="btn" id="patSelfScan" style="width:100%">Scan QR at Gate 1</button>` : ''}
        <button class="btn ghost sm" data-persona="admin" style="width:100%">See Behind the Scenes: Gate Admin →</button>
      `, `<span class="pill ${S.qrScanned ? 'g' : 'a'}">${S.qrScanned ? 'Checked In' : 'At Gate'}</span>`);
      if ($('#patSelfScan')) $('#patSelfScan').onclick = () => { S.qrScanned = true; render(); };
      if ($('#waitPrev')) $('#waitPrev').onclick = () => { S.waitEvt = Math.max(0, (S.waitEvt || 0) - 1); render(); };
      if ($('#waitNext')) $('#waitNext').onclick = () => { S.waitEvt = Math.min(WAIT_EVTS.length - 1, (S.waitEvt || 0) + 1); render(); };
      return;
    }
    if (p === 'kiosk') {
      desk('Hospital Lobby Kiosk • Live Wayfinding & Comfort Guide', 'Gate 1 Touch Screen • English / தமிழ் / हिन्दी', `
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
    if (p === 'admin') {
      const q = [
        ['#A-11', 'Mr. Sundaram', 'Standard', 'In Cabin 04', 'g'],
        ['#A-12', 'Mrs. Kavitha', 'Standard', 'Waiting (Triage Done)', 'a'],
        ['#A-13', 'Mr. Prakash', 'Walk-in', 'Waiting (38m est.)', 's']
      ];
      desk('Gate & Queue Admin • Live Lobby Monitor', '10:08 AM • Behind the Scenes', `
        <div class="grid2">
          <div class="card ${S.qrScanned ? 'green' : 'amber'}">
            <h4>Gate QR Check-In ${S.qrScanned ? '<span class="pill g">Checked In ✓</span>' : '<span class="pill a">Arriving</span>'}</h4>
            ${S.qrScanned
              ? `<p class="muted" style="margin:4px 0 0">Token <b>#A-14 (Raghavan S., 72M)</b> verified in 1.2s. Skipped 15-min registration line.</p>`
              : `<p class="muted" style="margin:4px 0 10px">Divya is at Gate 1 with QR pass #A-14.</p>
                 <button class="btn sm" id="scanQrBtn">Scan patient QR (#A-14)</button>`}
          </div>
          <div class="card ${S.wheelchair && S.qrScanned ? 'green' : 'indigo'}">
            <h4>Wheelchair &amp; Lane Status <span class="pill ${S.qrScanned ? 'g' : 'i'}">${S.qrScanned ? (S.wheelchair ? '♿ Dispatched' : 'Express Lane') : 'Standby'}</span></h4>
            <p class="muted" style="margin:4px 0 0">${S.wheelchair ? (S.qrScanned ? 'Concierge rolling Raghavan straight to Triage Bay 2.' : 'Wheelchair ready at Gate 1 for 10:15 AM.') : 'Walking independently.'}</p>
          </div>
        </div>
        <table>
          <tr><th>Token</th><th>Patient</th><th>Lane</th><th>Status</th></tr>
          ${q.map(r => `<tr><td>${r[0]}</td><td>${r[1]}</td><td>${r[2]}</td><td><span class="pill ${r[4]}">${r[3]}</span></td></tr>`).join('')}
          ${S.qrScanned ? `<tr style="background:var(--teal-l)"><td><b>#A-14</b></td><td><b>Raghavan S. (72M)</b></td><td><span class="pill a">Senior Priority</span></td><td><span class="pill t">${S.triageLogged ? 'Triage Done → Cabin 04' : 'Checked In • 2m Wait'}</span></td></tr>` : ''}
        </table>
        <div>
          <b>Predicted Wait Time</b> <span class="muted">(Senior priority lane vs standard &amp; walk-in)</span>
          <div class="bars">
            <div><i style="height:${S.qrScanned ? 18 : 8}px;background:var(--teal)"></i><b>Raghavan: 2m</b></div>
            <div><i style="height:56px;background:#94A3B8"></i>Standard OPD: 15m</div>
            <div><i style="height:88px;background:#CBD5E1"></i>Walk-In Peak: 38m</div>
          </div>
        </div>
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px">
          <button class="btn ghost sm" data-persona="patient">View Divya's Phone</button>
          <button class="btn sm" data-persona="nurse">Hand off to Triage Nurse →</button>
        </div>`);
      if ($('#scanQrBtn')) $('#scanQrBtn').onclick = () => { S.qrScanned = true; render(); };
      return;
    }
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
      const alertBanner = {
        normal: ['ok', 'On Schedule', 'Cabin 04 is running normally. Patients see live wait ranges on their phones.'],
        doc_late: ['danger', 'Doctor Delayed (+15m)', 'Broadcast sent to all waiting patients: Dr. Arvind is finishing an urgent ward round (+15 min).'],
        emergency: ['note', 'Emergency Priority (+10m)', 'Urgent case inserted ahead. Waiting families notified transparently so nobody feels ignored.'],
        fast: ['ok', 'Running Fast (−5m)', 'Consultations finishing ahead of schedule — updated shorter wait times pushed to Divya\'s phone.']
      }[qAl];
      desk('Nurse Station • Live Delay, Emergency & Consult Control', 'Cabin 04 (Dr. Arvind Menon) • Syncs live to Patient Phones & Lobby Kiosk', `
        <div class="card">
          <h4>1. Broadcast Queue Status to Waiting Patients <span class="pill ${qAl === 'doc_late' ? 'r' : qAl === 'emergency' ? 'a' : 'g'}">${alertBanner[1]}</span></h4>
          <div class="chips" style="margin-top:8px">
            <button class="chip ${qAl === 'normal' ? 'sel' : ''}" data-qal="normal">✅ On Schedule</button>
            <button class="chip ${qAl === 'doc_late' ? 'sel' : ''}" data-qal="doc_late">🕐 Doctor Delayed (+15m)</button>
            <button class="chip ${qAl === 'emergency' ? 'sel' : ''}" data-qal="emergency">🚑 Emergency Case (+10m)</button>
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
          <button class="btn ghost sm" data-persona="patient">View Live Update on Divya's Phone →</button>
          <button class="btn sm" id="qToStep5">Enter Doctor Cabin (Step 5) →</button>
        </div>`);
      document.querySelectorAll('[data-qal]').forEach(b => b.onclick = () => { S.qrScanned = true; S.queueAlert = b.dataset.qal; render(); });
      if ($('#qNextBtn')) $('#qNextBtn').onclick = () => { S.qrScanned = true; S.queueDoneCount = Math.min(3, (S.queueDoneCount || 0) + 1); render(); };
      if ($('#qResetBtn')) $('#qResetBtn').onclick = () => { S.queueDoneCount = 0; S.queueAlert = 'normal'; render(); };
      if ($('#qToStep5')) $('#qToStep5').onclick = () => { S.step = 5; render(); };
      return;
    }

  }

  // STEP 5: Patient view inside cabin
  if (S.step === 5 && p === 'patient') {
    phone('CareFlow • Inside Cabin 04', 'Raghavan S. • With Dr. Arvind Menon', `
      <div class="card green">
        <h4>Now Consulting <span class="pill g">Live</span></h4>
        <p style="margin:6px 0 0">Dr. Arvind already has Dad's home symptoms, vitals (BP 148/92, Temp 99.6°F), and daily BP pill on his screen.</p>
        <p class="muted" style="margin:6px 0 0">No thick folder to hand over. Full eye contact during the exam.</p>
      </div>
      <div class="card">
        <h4>What Happens Next</h4>
        <p class="muted" style="margin:4px 0 0">Once Dr. Arvind finishes, your medicines will be pre-packed at Senior Counter #P-14 and sent to your WhatsApp in ${langLabel}.</p>
      </div>
      <button class="btn ghost sm" data-persona="doctor" style="width:100%">← Switch to Dr. Arvind's Monitor</button>
    `, `<span class="pill g">In Cabin</span>`);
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

  // STEP 7: Divya at Home waiting for Lab
  if (S.step === 7 && p === 'patient') {
    const isPos = S.optionalLab && S.labResult === 'positive';
    phone('CareFlow • Lab & Medicine Update', 'Divya (At Home)', `
      <div class="card ${S.postLabApproved ? 'green' : isPos ? 'amber' : ''}">
        <h4>Lab Status <span class="pill ${S.postLabApproved ? 'g' : isPos ? 'a' : 's'}">${!S.optionalLab ? 'No Lab Ordered' : S.labResult === 'pending' ? 'Test in Progress' : S.labResult.toUpperCase()}</span></h4>
        <p style="margin:6px 0 0">${S.postLabApproved
          ? 'Dr. Arvind reviewed the Dengue Positive result and updated Dad\'s medicines remotely. <b>No need to come back to the hospital!</b>'
          : isPos ? 'Dengue NS1 is Positive. Dr. Arvind has been alerted to review and update medicines remotely.'
          : 'Sample collected. You will get an alert on WhatsApp as soon as Dr. Arvind reviews it.'}</p>
      </div>
      ${S.postLabApproved ? `<div class="ok"><b>Updated Medicines Sent:</b> ${getActiveMeds().map(m => m.name).join(', ')}</div>` : ''}
      <button class="btn ghost sm" data-persona="lab" style="width:100%">← Switch to Lab &amp; Doctor Desk</button>
    `, `<span class="pill ${S.postLabApproved ? 'g' : 'a'}">${S.postLabApproved ? 'Updated ✓' : 'Live'}</span>`);
    return;
  }

  // STEP 8: Divya in Waiting Area choosing pickup vs outside + UPI
  if (S.step === 8 && p === 'patient') {
    const meds = getActiveMeds();
    const outside = S.pharmacyChoice === 'outside';
    const medCost = meds.reduce((a, m) => a + m.price, 0);
    const total = outside ? 600 : 600 + medCost;
    phone('CareFlow • Medicines & Payment', 'Divya (Waiting Area)', `
      ${pharmacyChoiceChips()}
      ${outside ? `
        <div class="ok"><b>Buying outside selected</b><br>Use Dr. Arvind's signed prescription at any pharmacy. Your local-language care plan &amp; Day-3 check-in stay active.</div>
      ` : `
        <div class="card ${S.paid ? 'green' : 'amber'}">
          <h4>Bag Ready at Counter #P-14 <span class="pill ${S.paid ? 'g' : 'a'}">${S.paid ? 'Paid ✓' : 'Ready in 2 min'}</span></h4>
          <p class="muted" style="margin:4px 0 0">Dad can stay seated. Collect the pre-packed bag once paid.</p>
        </div>
      `}
      <div class="card">
        <h4>Unified Bill — ₹${total}</h4>
        <p class="muted" style="margin:4px 0">Consultation: ₹600 • ${outside ? 'Medicines: Buying outside (₹0)' : `Medicines (${meds.length}): ₹${medCost}`}</p>
        ${S.paid
          ? `<div class="ok">✓ Paid ₹${total} via UPI.${outside ? '' : ' Show this screen at Counter #P-14.'}</div>`
          : `<button class="btn ok-btn" id="patPayBtn" style="width:100%;margin-top:6px">Pay ₹${total} via UPI</button>`}
      </div>
      <button class="btn sm" id="patGo9" style="width:100%">View Home Care Plan →</button>
      <button class="btn ghost sm" data-persona="pharmacy" style="width:100%">← Switch to Pharmacist Screen</button>
    `, `<span class="pill ${S.paid ? 'g' : outside ? 't' : 'a'}">${S.paid ? 'Paid' : outside ? 'Outside Rx' : 'Counter #P-14'}</span>`);
    document.querySelectorAll('[data-ph-choice]').forEach(b => b.onclick = () => {
      if (S.pharmacyChoice !== b.dataset.phChoice) S.paid = false;
      S.pharmacyChoice = b.dataset.phChoice;
      render();
    });
    if ($('#patPayBtn')) $('#patPayBtn').onclick = () => { S.paid = true; render(); };
    if ($('#patGo9')) $('#patGo9').onclick = () => { S.step = 9; render(); };
    return;
  }

  // STEP 9: Follow-Up Nurse Desk
  if (S.step === 9 && p === 'nurse') {
    const d = S.day3Check;
    desk('Follow-Up Nurse Desk • Home Recovery Monitor', 'Behind the scenes • Day-3 Automated Check-In', `
      <div class="grid2">
        <div class="card ${d === 'worse' ? 'red' : 'green'}">
          <h4>Raghavan S. (72M) <span class="pill ${d === 'worse' ? 'r' : d ? 'g' : 'a'}">${d === 'worse' ? '🚨 Escalated — Call in 30m' : d ? 'On Track (' + d + ')' : 'Awaiting Day-3 Reply'}</span></h4>
          <p style="margin:6px 0 0"><b>Care Plan Sent:</b> App + WhatsApp (${langLabel}) • <i>Active regardless of where medicines were bought</i></p>
          <p class="muted" style="margin:4px 0 0">${d === 'worse' ? 'Divya reported symptoms are WORSE. Urgent nurse callback triggered with 30-minute SLA.' : d ? `Divya replied "${d.toUpperCase()}". Review stays booked for 15 Dec.` : 'Automated Day-3 message sent in local languages & English.'}</p>
        </div>
        <div class="card">
          <h4>Active Monitoring Queue</h4>
          <p style="margin:6px 0 0"><b>24 patients</b> checked in today</p>
          <p style="margin:4px 0 0"><b>22 Better</b> (auto-closed) • <b>1 Same</b> (Day-5 check) • <b>${d === 'worse' ? '1 Worse (Active)' : '0 Worse'}</b></p>
        </div>
      </div>
      ${d === 'worse' ? `<div class="danger"><b>Action Required:</b> Call Divya (+91 98XXX-XXXXX) within 30 minutes. Advise immediate ER visit if bleeding or severe vomiting.</div>` : ''}
      <div style="display:flex;justify-content:space-between;align-items:center">
        <button class="btn ghost sm" data-persona="patient">← Switch to Divya's Phone (Tap Better/Same/Worse)</button>
        <button class="btn sm" id="nrGo10">Next: Overall Impact →</button>
      </div>`);
    $('#nrGo10').onclick = () => { S.step = 10; render(); };
    return;
  }

  // Default: render the original step function
  STEPS[S.step].render();
}
