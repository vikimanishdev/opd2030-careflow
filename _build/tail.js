/* ============================================================================
   STAGES — one per speaker
   ============================================================================ */
const STAGES = [
  { name: 'Booking',          color: '#0D9488', demo: 1, persona: 'patient' },
  { name: 'Check-In',         color: '#2563EB', demo: 4, persona: 'admin' },
  { name: 'Triage & Safety',  color: '#7C3AED', demo: 4, persona: 'nurse' },
  { name: 'Doctor & Lab',     color: '#D97706', demo: 6, persona: 'doctor' },
  { name: 'Pharmacy & Impact',color: '#E11D48', demo: 8, persona: 'pharmacy' }
];
const STEP_STAGE = [0, 0, 0, 0, 1, 2, 3, 3, 4, 4, 4, 4];

/* ============================================================================
   AGENT GRAPH ENGINE (nodes, decisions, edges)
   ============================================================================ */
const NW = 188, NH = 150, GY = 30;
const TYPE_LABEL = { agent: 'AI Agent', rule: 'Smart Rule', decision: 'Decision', human: 'Human Check', trigger: 'Trigger', end: 'Outcome' };
const STATUS_LABEL = { done: '✓ Done', active: '● Running', hitl: '✋ Needs a human', idle: 'Up next', dim: 'Not needed' };
const TYPE_COLOR = { agent: '#4338CA', rule: '#1D4ED8', decision: '#7C3AED', human: '#D97706', trigger: '#0F766E', end: '#15803D' };
const EDGE_COLOR = { on: '#22C55E', live: '#4338CA', off: '#94A3B8', dim: '#CBD5E1' };


const TECH_DEFAULT = { agent: 'LLM agent · LangGraph · Pydantic', rule: 'Python rules · FastAPI', decision: 'Rule check + model score', human: 'React tablet UI · audit log', trigger: 'WhatsApp Cloud API · FastAPI', end: 'FastAPI · PostgreSQL' };
const TECH = {
  'Booking Agent': 'Gemini 2.5 Flash · LangGraph · Whisper ASR',
  'Voice Intake': 'Whisper / Sarvam ASR · Gemini 2.5 Flash · LangGraph',
  'Divya starts a chat': 'WhatsApp Cloud API · Twilio Voice',
  'Symptoms and History': 'FHIR API · fhir.resources · Gemini tool calling',
  'Emergency signs?': 'Rule engine + Gemini safety classifier',
  'ER fast-lane': 'Twilio SMS · on-call roster',
  'Wheelchair and Priority': 'FastAPI webhook · gate dashboard',
  'Priority Slot': 'scikit-learn KMeans (K=3) · pandas',
  'Patient Grouping': 'scikit-learn KMeans (K=3) · pandas · joblib',
  'Senior complex case?': 'KMeans.predict() on age, meds, visit type',
  'Senior 15-min slot': 'FastAPI slot service · PostgreSQL',
  'Standard 8-min slot': 'FastAPI slot service · PostgreSQL',
  'Reminder Service': 'Celery + Redis · WhatsApp API · Gemini translate',
  'Divya confirms': 'React chat widget',
  'QR Visit Pass': 'python-qrcode · JWT · FastAPI',
  'Caregiver Consent': 'OAuth2 · consent ledger (PostgreSQL)',
  'Needs wheelchair?': 'Boolean flag from intake',
  'Alert Gate Team': 'WebSocket push · gate dashboard',
  'Express QR Lane': 'FastAPI · Redis',
  'QR Check-in': 'python-qrcode · JWT · Redis',
  'QR Gate Scan': 'OpenCV QR scanner · JWT verify',
  'Pass valid?': 'JWT check + appointment lookup',
  'Wait Estimator': 'Queue model: pandas, statsmodels · Redis',
  'Which lane?': 'KMeans cluster label',
  'Gate Concierge': 'Gate dashboard · WebSocket',
  'Triage Nurse': 'React tablet UI · Tamil & Hindi tap buttons',
  'Medicine Check': 'FHIR MedicationStatement · Gemini extraction',
  'High risk?': 'Rules + XGBoost risk score',
  'Priority flag': 'WebSocket push to cabin screen',
  'Home Symptoms': 'From booking chat (JSON state)',
  'Triage Vitals': 'Nurse UI → FHIR Observation',
  '15-sec Brief': 'Gemini 2.5 Pro summary · LangGraph',
  'Dengue cluster nearby?': 'pandas pincode count · 7-day window',
  'Add dengue alert': 'Rule + pre-filled NS1 order set',
  'Doctor examines': 'No software. Paper pad.',
  'Nurse snaps pad': 'Tablet camera · React',
  'Pad Reader': 'Gemini Vision (multimodal) · Pydantic schema · pytesseract fallback',
  'Brand in stock?': 'Pharmacy stock API · SQLAlchemy',
  'Generic swap': 'RxNorm / drug-master lookup',
  'Dose too high for age?': 'MedGemma on-prem · vLLM',
  'Suggest 8mg start': 'MedGemma on-prem · Beers criteria rules',
  'Doctor approves': 'Doctor digital sign-off · OAuth2 · audit log',
  'Doctor approves ': '',
  'Doctor Approves': 'Doctor digital sign-off · OAuth2 · audit log',
  'Doctor orders NS1': 'FHIR ServiceRequest',
  'Lab marks result': 'LIS integration · HL7 v2 / FHIR',
  'Positive?': 'Result threshold rule',
  'Draft govt health report': 'pandas · ReportLab PDF · govt API',
  'Doctor 1-tap update': 'Push alert · FHIR MedicationRequest',
  'Sync pharmacy + WhatsApp': 'FastAPI · WhatsApp Cloud API',
  'Order at Counter #P-14': 'Pharmacy API · message queue (Redis Streams)',
  'Buying here?': 'Patient choice flag',
  'WhatsApp care plan': 'Gemini 2.5 Flash · WhatsApp API · Jinja',
  'Pre-pack the bag': 'Pharmacy dashboard',
  'One unified bill': 'Billing API · Razorpay UPI',
  'Divya pays by UPI': 'Razorpay / UPI intent',
  'Build care plan': 'Gemini 2.5 Flash · Jinja templates · Tamil/Hindi/EN',
  'Recovery insight': 'pandas cohort query · SQL',
  'WhatsApp + App': 'WhatsApp Cloud API · React Native',
  'Day-3 check-in': 'Celery scheduler · WhatsApp API',
  'How is he?': 'Gemini intent classifier (better/same/worse)',
  'Nurse calls in 30 min': 'Escalation queue · 30-min SLA timer',
  'Measure every visit': 'pandas · Metabase dashboard',
  'Impact Calculator': 'Python · NumPy model',
  'Payback under 6 months?': 'Simple ROI formula',
  'Language and Vision AI': 'Gemini 2.5 (text + vision) · Whisper',
  'K-Means and Rules': 'scikit-learn · Python rules',
  'On-site MedGemma': 'MedGemma · vLLM · air-gapped GPU server',
  'Doctor approval gate': 'OAuth2 · HPR ID · audit log',
  'Existing hospital software': 'FHIR / HL7 adapters · REST'
};
const STACK_LINE = 'Python 3.12 · LangGraph · FastAPI · scikit-learn · pandas · Gemini 2.5 (cloud, no patient identifiers) · MedGemma on-prem (vLLM) · PostgreSQL + Redis · WhatsApp Cloud API · FHIR';

const nd = (id, type, icon, title, desc, col, row, status = 'done') => ({ id, type, icon, title, desc, col, row, status });
const ed = (a, b, label = '', dim = false) => ({ a, b, label, dim });
const st = (done, active, hitl) => done ? 'done' : hitl ? 'hitl' : active ? 'active' : 'idle';

function graphHTML(g, opts = {}) {
  const GX = g.gx || 46;
  const yOff = g.lanes ? 38 : 0;
  const map = {}; let maxC = 0, maxR = 0;
  g.nodes.forEach(n => { map[n.id] = n; maxC = Math.max(maxC, n.col); maxR = Math.max(maxR, n.row); });
  const W = (maxC + 1) * (NW + GX) - GX;
  const H = (maxR + 1) * (NH + GY) - GY + yOff;
  const X = n => n.col * (NW + GX), Y = n => n.row * (NH + GY) + yOff;

  let paths = '', labels = '';
  g.edges.forEach(e => {
    const a = map[e.a], b = map[e.b]; if (!a || !b) return;
    let state = 'off';
    if (e.dim) state = 'dim';
    else if (a.status === 'done' && b.status === 'done') state = 'on';
    else if (a.status === 'done' && (b.status === 'active' || b.status === 'hitl')) state = 'live';
    let d, mx, my;
    if (a.col === b.col) {
      const x = X(a) + NW / 2, y1 = Y(a) + NH, y2 = Y(b);
      d = `M${x} ${y1} L${x} ${y2 - 7}`; mx = x; my = (y1 + y2) / 2;
    } else {
      const x1 = X(a) + NW, y1 = Y(a) + NH / 2, x2 = X(b), y2 = Y(b) + NH / 2, dx = (x2 - x1) / 2;
      d = y1 === y2 ? `M${x1} ${y1} L${x2 - 7} ${y2}` : `M${x1} ${y1} C${x1 + dx} ${y1} ${x2 - dx} ${y2} ${x2 - 7} ${y2}`;
      mx = (x1 + x2) / 2; my = (y1 + y2) / 2;
      if (y1 !== y2 && Math.abs(x2 - x1) < 80) { mx = x1 + (x2 - x1) * 0.5; }
    }
    paths += `<path d="${d}" fill="none" stroke="${EDGE_COLOR[state]}" stroke-width="${state === 'dim' ? 2 : 3}" ${state === 'dim' || state === 'off' ? 'stroke-dasharray="5 5"' : ''} class="${state === 'live' ? 'ge-live' : ''}" marker-end="url(#ar-${state})"/>`;
    if (e.label) labels += `<span class="g-elab ${state === 'on' || state === 'live' ? 'on' : state === 'dim' ? 'dim' : ''}" style="left:${mx}px;top:${my}px">${e.label}</span>`;
  });
  const defs = Object.keys(EDGE_COLOR).map(k => `<marker id="ar-${k}" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10z" fill="${EDGE_COLOR[k]}"/></marker>`).join('');
  const lanes = (g.lanes || []).map(l => `<div class="g-lane" style="left:${l.col * (NW + GX)}px;width:${NW}px;background:${l.color}">${l.label}</div>`).join('');
  const nodes = g.nodes.map(n => `
    <div class="gn t-${n.type} s-${n.status}" style="left:${X(n)}px;top:${Y(n)}px;width:${NW}px;height:${NH}px">
      <div class="in">
        <div class="gn-h"><span class="gn-ic">${n.icon}</span>${TYPE_LABEL[n.type]}<span class="gn-s">${STATUS_LABEL[n.status]}</span></div>
        <div class="gn-t">${n.title}</div>
        <div class="gn-d">${n.desc}</div>${opts.mini ? '' : `<div class="gn-x">⌁ ${TECH[n.title] || TECH_DEFAULT[n.type]}</div>`}
      </div>
    </div>`).join('');
  return `<div class="gfit ${opts.mini ? 'mini' : ''}" data-w="${W}" data-h="${H}">
    <div class="gcanvas" style="width:${W}px;height:${H}px">
      <svg width="${W}" height="${H}"><defs>${defs}</defs>${paths}</svg>${lanes}${labels}${nodes}
    </div></div>`;
}

function fitGraphs() {
  document.querySelectorAll('.gfit').forEach(el => {
    const w = +el.dataset.w, h = +el.dataset.h, c = el.firstElementChild;
    let sc = Math.min(1.1, (el.clientWidth - 6) / w);
    if (el.classList.contains('mini')) sc = Math.min(sc, (window.innerHeight * 0.5) / h);
    c.style.transform = `scale(${sc})`;
    c.style.left = Math.max(0, (el.clientWidth - w * sc) / 2) + 'px';
    el.style.height = (h * sc) + 'px';
  });
}
window.addEventListener('resize', fitGraphs);

/* ---------- graph definitions per demo step ---------- */
const AGENT_TEXT = [
  ['The whole relay, as a team of agents', 'Five stages, five owners. AI handles waiting and paperwork. Humans make every medical call.'],
  ['Booking: the agent listens, then decides', 'Emergency signs? The agent checks first, then books.'],
  ['Slot: the data picks the right lane', 'The system groups similar patients and decides if this is a long senior visit. If yes, it reserves a longer slot.'],
  ['Visit pass: consent and wheelchair', 'Divya gives consent. The gate team is told before they arrive.'],
  ['Arrival: scan, triage, flag', 'No registration line. A nurse adds vitals. High risk goes to the doctor first.'],
  ['Pre-consult: the doctor knows before the door opens', 'Home symptoms and vitals become a 15-second brief. A nearby dengue cluster raises an alert.'],
  ['Doctor cabin: paper pad in, safe prescription out', 'The agent reads the pad. Stock and dose are checked. The doctor signs.'],
  ['Lab loop: result comes back, no second queue', 'A positive result updates the medicines remotely. The doctor approves in 1 tap.'],
  ['Pharmacy: packed before Divya arrives', 'Order lands at the senior counter. One bill, one UPI tap.'],
  ['Home: calm, clear, and watched over', 'Care plan in Tamil & Hindi, Hindi & English. Day-3 check. A worse reply goes to a nurse in 30 minutes.'],
  ['Impact: does it pay back?', 'The same decision logic runs on the numbers.'],
  ['Under the hood', 'Simple parts. Every medical decision still passes the doctor.']
];

function getGraph() {
  const s = S.step;
  if (s === 0) {
    const lanes = STAGES.map((x, i) => ({ col: i, label: `${i + 1} · ${x.name}`, color: ['#0F766E', '#2563EB', '#7C3AED', '#B45309', '#BE123C'][i] }));
    return {
      gx: 56, lanes, nodes: [
        nd('a1', 'agent', '🗣️', 'Booking Agent', 'Talks in Tamil & Hindi, notes symptoms', 0, 0),
        nd('a2', 'decision', '🚨', 'Emergency signs?', 'No → OPD, Yes → ER nurse', 0, 1),
        nd('a3', 'rule', '🎯', 'Priority Slot', 'K-Means picks the lane', 0, 2),
        nd('b1', 'rule', '🔳', 'QR Check-in', 'No form, no counter', 1, 0),
        nd('b2', 'decision', '🛣️', 'Which lane?', 'Quick, standard or senior', 1, 1),
        nd('b3', 'human', '♿', 'Gate Concierge', 'Wheelchair is ready', 1, 2),
        nd('c1', 'human', '🩺', 'Triage Nurse', 'Vitals in a few taps', 2, 0),
        nd('c2', 'agent', '💊', 'Medicine Check', 'Reads daily pills and language', 2, 1),
        nd('c3', 'decision', '⚠️', 'High risk?', 'Flag to doctor first', 2, 2),
        nd('d1', 'agent', '📋', '15-sec Brief', 'Doctor sees all before the door opens', 3, 0),
        nd('d2', 'agent', '📝', 'Pad Reader', 'Photo of paper pad becomes digital order', 3, 1),
        nd('d3', 'human', '✍️', 'Doctor Approves', '1 tap, every time', 3, 2),
        nd('e1', 'decision', '🧪', 'Lab positive?', 'Update medicines remotely', 4, 0),
        nd('e2', 'rule', '📦', 'Pharmacy Pre-pack', 'Bag ready in 2 minutes', 4, 1),
        nd('e3', 'agent', '💬', 'Care Plan', 'Tamil, Hindi & English on WhatsApp', 4, 2)
      ],
      edges: [ed('a1', 'a2'), ed('a2', 'a3', 'No'), ed('a3', 'b1'), ed('b1', 'b2'), ed('b2', 'b3', 'Senior'), ed('b3', 'c1'),
        ed('c1', 'c2'), ed('c2', 'c3'), ed('c3', 'd1', 'Yes'), ed('d1', 'd2'), ed('d2', 'd3'), ed('d3', 'e1'), ed('e1', 'e2', 'Yes'), ed('e2', 'e3')]
    };
  }
  if (s === 1) {
    const c = S.chat;
    return { nodes: [
      nd('n1', 'trigger', '💬', 'Divya starts a chat', 'Voice or WhatsApp, in her language', 0, 1),
      nd('n2', 'agent', '🗣️', 'Voice Intake', c >= 1 ? 'Knows it is Raghavan, 72' : 'Greets her in Tamil or Hindi', 1, 1, st(c >= 1, c === 0)),
      nd('n3', 'agent', '📋', 'Symptoms and History', c >= 2 ? S.symptoms.join(', ') : 'Pulls BP history, asks symptoms', 2, 1, st(c >= 2, c === 1)),
      nd('n4', 'decision', '🚨', 'Emergency signs?', c >= 3 ? 'No red flags, book OPD' : 'Chest pain, fainting → ER', 3, 1, st(c >= 3, c === 2)),
      nd('n5', 'human', '🚑', 'ER fast-lane', 'Nurse calls back at once', 4, 0, 'dim'),
      nd('n6', 'human', '♿', 'Wheelchair and Priority', S.wheelchair ? 'Gate team is pre-alerted' : 'Standard arrival', 4, 2, st(c >= 3, false, c === 2))
    ], edges: [ed('n1', 'n2'), ed('n2', 'n3'), ed('n3', 'n4'), ed('n4', 'n5', 'Yes', true), ed('n4', 'n6', 'No')] };
  }
  if (s === 2) {
    const full = !!S.rosterFull;
    return { nodes: [
      nd('n1', 'rule', '🎯', 'Patient Grouping', 'K-Means (K=3) flags Senior Complex', 0, 1),
      nd('n2', 'decision', '📅', 'Doctor slot open?', full ? 'Dr. Arvind 10/10 Full' : 'Verified roster open', 1, 1),
      nd('n3', 'agent', '✅', 'Senior 15-min slot', `Reserved ${S.slot} with Dr. Arvind`, 2, 0, full ? 'dim' : 'done'),
      nd('n4', 'human', '🔀', '3 Transparent Choices', 'Peer / Waitlist / Call (never auto-switch)', 2, 2, full ? (S.fullChoice ? 'done' : 'hitl') : 'dim'),
      nd('n5', 'agent', '🔔', 'Reminder Service', '24h Tamil & Hindi + auto-release cancels', 3, 1),
      nd('n6', 'human', '🤝', 'Patient confirms', full ? (S.fullChoice ? 'Choice confirmed' : 'Waiting for choice') : `Slot ${S.slot} + audit log`, 4, 1, full && !S.fullChoice ? 'hitl' : 'done')
    ], edges: [ed('n1', 'n2'), ed('n2', 'n3', 'Yes', full), ed('n2', 'n4', '10/10 Full', !full), ed('n3', 'n5', '', full), ed('n4', 'n5', '', !full), ed('n5', 'n6')] };
  }
  if (s === 3) {
    const w = S.wheelchair;
    return { nodes: [
      nd('n1', 'rule', '🔳', 'QR Visit Pass', `#A-14 for ${S.slot}`, 0, 1),
      nd('n2', 'human', '🤝', 'Caregiver Consent', 'Divya can check in, pay, see reports', 1, 1),
      nd('n3', 'decision', '♿', 'Needs wheelchair?', w ? 'Yes' : 'No', 2, 1),
      nd('n4', 'rule', '🚪', 'Alert Gate Team', `Wheelchair ready at ${S.slot}`, 3, 0, w ? 'done' : 'dim'),
      nd('n5', 'rule', '⚡', 'Express QR Lane', 'Straight to the scanner', 3, 2, w ? 'dim' : 'done'),
      nd('n6', 'end', '🎫', 'Pass ready', 'Show the QR at the gate', 4, 1)
    ], edges: [ed('n1', 'n2'), ed('n2', 'n3'), ed('n3', 'n4', 'Yes', !w), ed('n3', 'n5', 'No', w), ed('n4', 'n6', '', !w), ed('n5', 'n6', '', w)] };
  }
  if (s === 4) {
    const q = S.qrScanned, t = S.triageLogged;
    return { nodes: [
      nd('n1', 'rule', '🔳', 'QR Gate Scan', q ? 'Verified in 1.2 seconds' : 'Waiting for the scan', 0, 1, st(q, true)),
      nd('n2', 'decision', '✅', 'Pass valid?', 'Right day, time, patient', 1, 1, st(q, false)),
      nd('n3', 'rule', '⏱️', 'Wait Estimator', q ? '~2 min priority vs 38 min walk-in' : 'Waiting for scan', 2, 0, st(q, false)),
      nd('n4', 'human', '🙋', 'Front-desk help', 'Only if the pass fails', 2, 2, 'dim'),
      nd('n5', 'human', '🩺', 'Triage Nurse', t ? `BP ${S.vitals.sys}/${S.vitals.dia}, Temp ${S.vitals.temp}°F, SpO2 ${S.vitals.spo2}%` : 'Interactive vitals + range rules', 3, 1, st(t, false, q && !t)),
      nd('n6', 'decision', '⚠️', 'High risk?', 'BP up + fever + age 72', 4, 1, st(t, false)),
      nd('n7', 'agent', '🚩', 'Priority flag', 'Sent to Cabin 04 screen', 5, 0, t ? 'done' : 'idle'),
      nd('n8', 'rule', '🚶', 'Normal queue', 'Not needed', 5, 2, 'dim')
    ], edges: [ed('n1', 'n2'), ed('n2', 'n3', 'Yes'), ed('n2', 'n4', 'No', true), ed('n3', 'n5'), ed('n4', 'n5', '', true), ed('n5', 'n6'), ed('n6', 'n7', 'Yes'), ed('n6', 'n8', 'No', true)] };
  }
  if (s === 5) {
    return { nodes: [
      nd('n1', 'agent', '📱', 'Home Symptoms', 'From the booking chat', 0, 0),
      nd('n2', 'rule', '🩺', 'Triage Vitals', 'BP 148/92, Temp 99.6°F', 0, 2),
      nd('n3', 'agent', '📋', '15-sec Brief', 'One clean summary for the doctor', 1, 1),
      nd('n4', 'decision', '📍', 'Dengue cluster nearby?', 'Pincode 600045, Tambaram', 2, 1),
      nd('n5', 'agent', '🦟', 'Add dengue alert', 'Suggests an NS1 test to the doctor', 3, 0),
      nd('n6', 'rule', '➖', 'No extra alert', 'Not needed', 3, 2, 'dim'),
      nd('n7', 'human', '👨‍⚕️', 'Doctor examines', 'Eye contact, paper pad, no screen', 4, 1, 'active')
    ], edges: [ed('n1', 'n3'), ed('n2', 'n3'), ed('n3', 'n4'), ed('n4', 'n5', 'Yes'), ed('n4', 'n6', 'No', true), ed('n5', 'n7'), ed('n6', 'n7', '', true)] };
  }
  if (s === 6) {
    const pc = S.padCaptured, sw = S.genericSwap, mg = S.medGemma8mg, sg = S.hprSigned;
    return { nodes: [
      nd('n1', 'human', '📸', 'Nurse snaps pad', 'One photo of the paper pad', 0, 1, pc ? 'done' : S.scanning ? 'active' : 'hitl'),
      nd('n2', 'agent', '🔍', 'Pad Reader', pc ? 'Reads findings, Rx, lab order' : 'Waiting for the photo', 1, 1, st(pc, S.scanning)),
      nd('n3', 'decision', '📦', 'Brand in stock?', pc ? 'Vertin is out of stock' : 'Checks live pharmacy stock', 2, 1, st(pc, false)),
      nd('n4', 'rule', '🔁', 'Generic swap', 'Betahistine, 1 tap', 3, 0, sw ? 'done' : pc ? 'hitl' : 'idle'),
      nd('n5', 'decision', '🛡️', 'Dose too high for age?', mg ? 'Gentler 8mg applied' : 'Private on-site AI checks', 4, 1, mg ? 'done' : pc ? 'active' : 'idle'),
      nd('n6', 'agent', '🔒', 'Suggest 8mg start', 'Doctor decides', 5, 0, mg ? 'done' : pc ? 'hitl' : 'idle'),
      nd('n7', 'human', '✍️', 'Doctor approves', sg ? 'Signed by doctor' : 'Needed before anything is sent', 6, 1, sg ? 'done' : pc ? 'hitl' : 'idle')
    ], edges: [ed('n1', 'n2'), ed('n2', 'n3'), ed('n3', 'n4', 'No'), ed('n3', 'n5', 'Yes', true), ed('n4', 'n5'), ed('n5', 'n6', 'Yes'), ed('n5', 'n7', 'No', mg), ed('n6', 'n7')] };
  }
  if (s === 7) {
    const lab = S.optionalLab, res = S.labResult, pos = lab && res === 'positive';
    const g = { nodes: [
      nd('n1', 'human', '📝', 'Doctor orders NS1', 'Dengue antigen test', 0, 1),
      nd('n2', 'human', '🧪', 'Lab marks result', lab ? (res === 'pending' ? 'Waiting for the lab' : `Result: ${res}`) : 'No lab ordered', 1, 1, res === 'pending' ? 'hitl' : 'done'),
      nd('n3', 'decision', '❓', 'Positive?', res === 'pending' ? 'Waiting' : `NS1 is ${res}`, 2, 1, res === 'pending' ? 'idle' : 'done'),
      nd('n4', 'rule', '🏛️', 'Draft govt health report', 'Area count only, no names', 3, 0, !pos ? (res === 'negative' ? 'dim' : 'idle') : S.idspSubmitted ? 'done' : 'hitl'),
      nd('n5', 'human', '🔄', 'Doctor 1-tap update', 'Medicines changed remotely', 3, 1, !pos ? (res === 'negative' ? 'dim' : 'idle') : S.postLabApproved ? 'done' : 'hitl'),
      nd('n6', 'end', '✅', 'No change needed', 'Keep the same medicines', 3, 2, res === 'negative' ? 'done' : 'dim'),
      nd('n7', 'agent', '💬', 'Sync pharmacy + WhatsApp', 'New medicines, new plan', 4, 1, S.postLabApproved ? 'done' : 'idle')
    ], edges: [ed('n1', 'n2'), ed('n2', 'n3'), ed('n3', 'n4', 'Yes', res === 'negative'), ed('n3', 'n5', 'Yes', res === 'negative'), ed('n3', 'n6', 'No', res !== 'negative'), ed('n5', 'n7'), ed('n6', 'n7', '', res !== 'negative')] };
    if (!lab) g.nodes.forEach(n => n.status = 'dim');
    return g;
  }
  if (s === 8) {
    const out = S.pharmacyChoice === 'outside';
    return { nodes: [
      nd('n1', 'rule', '📥', 'Signed prescription', `${getActiveMeds().length} active medicines`, 0, 1),
      nd('n2', 'decision', '🏥', 'Buying here?', out ? 'Divya chose Buy Outside' : 'Divya chose Counter #P-14', 1, 1),
      nd('n3', 'agent', '💬', 'Outside Rx + Care Plan', 'Zero pharmacy fee; same follow-up', 2, 0, out ? 'done' : 'dim'),
      nd('n4', 'rule', '📦', 'Pre-pack at #P-14', 'Ready in 2 min while Dad sits', 2, 2, out ? 'dim' : 'done'),
      nd('n5', 'rule', '🧾', 'One unified bill', out ? 'Consult only (₹600)' : 'Consult + medicines', 3, 1),
      nd('n6', 'human', '💳', 'Divya pays by UPI', S.paid ? 'Paid ✓' : 'Waiting for UPI tap', 4, 1, S.paid ? 'done' : 'hitl'),
      nd('n7', 'end', '🎉', out ? 'Care plan active' : 'Bag handed over', out ? 'Same follow-up either way' : '2 min, Raghavan stays seated', 5, 1, S.paid || out ? 'done' : 'idle')
    ], edges: [ed('n1', 'n2'), ed('n2', 'n3', 'Outside', !out), ed('n2', 'n4', 'Pick up', out), ed('n3', 'n5', '', !out), ed('n4', 'n5', '', out), ed('n5', 'n6'), ed('n6', 'n7')] };
  }
  if (s === 9) {
    const d = S.day3Check, pos = S.optionalLab && S.labResult === 'positive';
    const br = v => !d ? 'idle' : d === v ? (v === 'worse' ? 'hitl' : 'done') : 'dim';
    const dm = v => !!d && d !== v;
    return { nodes: [
      nd('n1', 'agent', '📝', 'Build care plan', 'Medicines, warning signs, review date', 0, 1),
      nd('n2', 'rule', '📊', 'Recovery insight', pos ? '96% recover in 5–7 days nearby' : 'Standard guidance', 1, 1),
      nd('n3', 'agent', '💬', 'WhatsApp + App', 'Tamil, Hindi & English', 2, 1),
      nd('n4', 'agent', '⏰', 'Day-3 check-in', 'Asks how Raghavan feels', 3, 1, d ? 'done' : 'active'),
      nd('n5', 'decision', '🙂', 'How is he?', d ? `Reply: ${d}` : 'Waiting for Divya', 4, 1, d ? 'done' : 'idle'),
      nd('n6', 'end', '✅', 'Case closed', 'Recovering well', 5, 0, br('better')),
      nd('n7', 'rule', '🔁', 'Re-check on Day 5', 'Same as before', 5, 1, br('same')),
      nd('n8', 'human', '📞', 'Nurse calls in 30 min', 'Escalated at once', 5, 2, br('worse'))
    ], edges: [ed('n1', 'n2'), ed('n2', 'n3'), ed('n3', 'n4'), ed('n4', 'n5'), ed('n5', 'n6', 'Better', dm('better')), ed('n5', 'n7', 'Same', dm('same')), ed('n5', 'n8', 'Worse', dm('worse'))] };
  }
  if (s === 10) {
    return { nodes: [
      nd('n1', 'rule', '📊', 'Measure every visit', '1,000-visit baseline vs OPD 2030', 0, 1),
      nd('n2', 'agent', '🧮', 'Impact Calculator', `${S.opdVol} visits a day`, 1, 1),
      nd('n3', 'decision', '💰', 'Payback under 6 months?', 'Yes: 4.5 months', 2, 1),
      nd('n4', 'rule', '🚀', 'Scale to all OPDs', `~₹${(78.75 * S.opdVol / 500).toFixed(1)}L a year`, 3, 0),
      nd('n5', 'human', '🔧', 'Tune with the team', 'Only if targets are missed', 3, 2, 'dim')
    ], edges: [ed('n1', 'n2'), ed('n2', 'n3'), ed('n3', 'n4', 'Yes'), ed('n3', 'n5', 'No', true)] };
  }
  return { nodes: [
    nd('n1', 'trigger', '🗣️', 'Voice and WhatsApp', 'Tamil, Hindi, English', 0, 0),
    nd('n2', 'trigger', '📸', 'Paper pad photo', 'Doctor keeps his habit', 0, 1),
    nd('n3', 'trigger', '🧪', 'Lab and stock feeds', 'Already in the hospital', 0, 2),
    nd('n4', 'agent', '🤖', 'Language and Vision AI', 'Understands Tamil, reads handwriting', 1, 0),
    nd('n5', 'rule', '🎯', 'K-Means and Rules', 'Lanes, queues, stock swaps', 1, 1),
    nd('n6', 'agent', '🔒', 'On-site MedGemma', 'Dose safety, data stays inside', 1, 2),
    nd('n7', 'human', '✍️', 'Doctor approval gate', 'Nothing reaches a patient unsigned', 2, 1),
    nd('n8', 'end', '🏥', 'Existing hospital software', 'Works with existing software', 3, 1)
  ], edges: [ed('n1', 'n4'), ed('n2', 'n4'), ed('n3', 'n5'), ed('n4', 'n7'), ed('n5', 'n7'), ed('n6', 'n7'), ed('n7', 'n8')] };
}

function legendHTML() {
  return `<div class="ag-legend">
    ${Object.keys(TYPE_LABEL).map(k => `<span><i style="background:${TYPE_COLOR[k]}"></i>${TYPE_LABEL[k]}</span>`).join('')}
    <span style="margin-left:auto">Green = done · Dashed = path not taken · Amber = waiting for a person</span>
  </div>
  <div class="ag-stack"><b>Stack</b> ${STACK_LINE}</div>`;
}

function renderAgentView() {
  const g = getGraph(), sg = STAGES[STEP_STAGE[S.step]], tx = AGENT_TEXT[S.step];
  $('#stage').innerHTML = `
    <div class="ag">
      <div class="ag-head">
        <div>
          <span class="stage-chip" style="--c:${sg.color}">Stage ${STEP_STAGE[S.step] + 1} · ${sg.name}</span>
          <h3>${tx[0]}</h3><p>${tx[1]}</p>
        </div>
      </div>
      ${graphHTML(g)}
      ${legendHTML()}
    </div>`;
  fitGraphs(); requestAnimationFrame(fitGraphs);
}

/* ============================================================================
   PRESENTATION DECK
   ============================================================================ */
const rv = d => `style="--d:${d}s"`;
const bar = (label, sub, pct, txt, color, d) => `<div class="hb"><label>${label}${sub ? `<small>${sub}</small>` : ''}</label><div class="tr"><div class="fl" style="width:${pct}%;--c:${color};--d:${d}s">${txt}</div></div></div>`;
const mt = (label, fr, to, d, unit = '') => `<div class="mt" ${rv(d)}><label>${label}</label><div class="fr">${fr}</div><div class="to">${to}<small>${unit}</small></div></div>`;
const cd = (ic, t, p, d, extra = '') => `<div class="cd" ${rv(d)}>${extra}<div class="ic">${ic}</div><h4>${t}</h4><p>${p}</p></div>`;
const cta = label => `<button class="cta rv" ${rv(0.9)} data-demo="1">▶ ${label}</button>`;
const kick = (n, t) => `<div class="kick rv"><i>${n}</i>${t}</div>`;

const BASE_SEG = [['Check-in', 14.9], ['Lobby queue', 47.7], ['Triage', 4.6], ['Doctor exam', 3.9], ['Paperwork', 5.9], ['Pharmacy', 20.7]];
const BASE_TOT = BASE_SEG.reduce((a, b) => a + b[1], 0);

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
  { stage: 3, tag: 'Stage 4 · Problem Today', src: 'Source: Indian OPD EHR benchmarks (~24% typing); OPD 2030 Dataset (n = 1,000: 3.9m exam vs 5.9m/9.8m paperwork; 3.7% Rx error; 25.8% Pincode 600045).', say: 'Inside the doctor cabin, only 24% of Indian doctors type into computers—they prefer paper pads. So paperwork eats 5.9 minutes on average, and 9.8 minutes for seniors—more than twice the 4-minute exam. And when lab results come back positive, seniors are forced into a second waiting line.',
    html: () => `<div class="sl">
      ${stageKick(4, 'Doctor & Lab · The Problem Today')}
      <div class="story-grid">
        <div class="story-copy">
          <h2 class="hh rv" ${rv(.1)}>More time on paper <em class="r">than on the patient.</em></h2>
          ${dual('Patient View (Rushed & Repeat Lines)', [
            'Less eye contact when doctors battle computer screens',
            'Risk of handwriting mistakes or wrong doses for seniors',
            'Forced back into a <b>second queue</b> after lab results arrive'
          ], 'Hospital View (Capacity Lost)', [
            'Paperwork eats <b>5.9 min</b> (<b>9.8 min</b> for seniors) vs 3.9m exam',
            '<b>3.7%</b> manual prescription error rate',
            'Local outbreaks (<b>25.8%</b> visits from Pincode 600045) spotted late'
          ], 'prob', .2)}
        </div>
        ${photo('doctor_paperpad.jpg', 'Doctors want eye contact & paper pads—not slow keyboards')}
      </div>
    </div>` },

  { stage: 3, tag: 'Stage 4 · CareFlow Solution & Rollout', src: 'Basis: Pad Vision OCR + on-prem MedGemma simulation (−62% paperwork, <0.5% Rx error, +35 visits/day at 500 OPD/day); 4-wk A/B pilot & rollback.', say: 'Dr. Arvind keeps his paper pad and full eye contact. Nurse Meera snaps one photo—our AI reads it, swaps out-of-stock brands, runs a private dose check inside the hospital, and Dr. Arvind approves in one tap. Later, positive lab results update medicines remotely. And instead of a risky big-bang launch, we roll out progressively: a 4-week A/B pilot in one OPD wing, stage-by-stage expansion with safety gates and instant rollback, and a live guardrail dashboard.',
    html: () => `<div class="sl">
      ${stageKick(4, 'Doctor & Lab · Solution & Plug-In Framework')}
      <div class="story-grid">
        <div class="story-copy">
          <h2 class="hh rv" ${rv(.1)}>Same paper pad. Zero typing.<br><em>Plugs right into existing software.</em></h2>
          ${dual('Patient Experience', [
            '100% eye contact—the <b>3.9-min exam is never rushed</b>',
            'Private on-site AI catches safer starter doses for age 72',
            'Lab results update medicines remotely—<b>zero second queue</b>'
          ], 'Hospital Value & Implementation', [
            'Paperwork cut 62% (<b>5.9m → 2.2m</b>); Rx errors <b>3.7% → &lt;0.5%</b>',
            'Unlocks <b>+35 extra OPD visits/day (+₹63 Lakh/yr)</b>',
            '<b>Progressive A/B Rollout:</b> Wk 1–4 A/B pilot (1 wing, shadow mode) → Wk 5–12 stage rollout (safety gates &amp; instant rollback) → Mo 4+ scale with live guardrail dashboard'
          ], 'sol', .2)}
          ${demoBtn('Live Demo: Doctor & Lab')}
        </div>
        <figure class="sphoto rv" ${rv(.25)} style="background:#F8FAFC">
          <svg viewBox="0 0 520 325" style="display:block;width:100%;height:auto" role="img" aria-label="Paper pad to digital workflow and plug-in architecture">
            <rect width="520" height="325" fill="#F8FAFC"/>
            <!-- Top Layer: People -->
            <rect x="20" y="18" width="480" height="78" rx="14" fill="#FEF6DC" stroke="#F5C451" stroke-width="1.8"/>
            <text x="38" y="42" font-size="11" font-weight="800" fill="#92400E" letter-spacing="1">1 · NATURAL WORKFLOW (ZERO TYPING)</text>
            <rect x="38" y="52" width="136" height="32" rx="8" fill="#fff" stroke="#FDE68A"/>
            <text x="106" y="72" text-anchor="middle" font-size="12" font-weight="700" fill="#14232B">📝 Doctor Paper Pad</text>
            <text x="186" y="72" text-anchor="middle" font-size="16" font-weight="800" fill="#B45309">→</text>
            <rect x="198" y="52" width="136" height="32" rx="8" fill="#fff" stroke="#FDE68A"/>
            <text x="266" y="72" text-anchor="middle" font-size="12" font-weight="700" fill="#14232B">📸 Nurse 1-Tap Snap</text>
            <text x="346" y="72" text-anchor="middle" font-size="16" font-weight="800" fill="#B45309">→</text>
            <rect x="358" y="52" width="126" height="32" rx="8" fill="#DCFCE7" stroke="#86EFAC"/>
            <text x="421" y="72" text-anchor="middle" font-size="12" font-weight="700" fill="#166534">✍️ 1-Tap Approve</text>

            <!-- Arrow down -->
            <text x="260" y="114" text-anchor="middle" font-size="15" font-weight="800" fill="#0F766E">↓  CareFlow AI Plug-In Layer  ↓</text>

            <!-- Middle Layer: CareFlow AI -->
            <rect x="20" y="122" width="480" height="78" rx="14" fill="#E3F4F1" stroke="#0F766E" stroke-width="2"/>
            <text x="38" y="146" font-size="11" font-weight="800" fill="#0B4F4A" letter-spacing="1">2 · PRIVATE AI &amp; SMART CHECKS</text>
            <rect x="38" y="156" width="136" height="32" rx="8" fill="#fff" stroke="#99F6E4"/>
            <text x="106" y="176" text-anchor="middle" font-size="11.5" font-weight="700" fill="#0F766E">👁️ Vision Pad Reader</text>
            <rect x="192" y="156" width="136" height="32" rx="8" fill="#fff" stroke="#99F6E4"/>
            <text x="260" y="176" text-anchor="middle" font-size="11.5" font-weight="700" fill="#0F766E">🔒 On-Site MedGemma</text>
            <rect x="346" y="156" width="136" height="32" rx="8" fill="#fff" stroke="#99F6E4"/>
            <text x="414" y="176" text-anchor="middle" font-size="11.5" font-weight="700" fill="#0F766E">🔁 Live Stock Swap</text>

            <!-- Arrow down -->
            <text x="260" y="218" text-anchor="middle" font-size="15" font-weight="800" fill="#475569">↓  Existing Hospital APIs (FHIR / HL7)  ↓</text>

            <!-- Bottom Layer: Existing Software -->
            <rect x="20" y="226" width="480" height="80" rx="14" fill="#fff" stroke="#CBD5E1" stroke-width="1.8"/>
            <text x="38" y="250" font-size="11" font-weight="800" fill="#475569" letter-spacing="1">3 · EXISTING HOSPITAL SOFTWARE (NOTHING REPLACED)</text>
            <rect x="38" y="260" width="136" height="32" rx="8" fill="#F1F5F9" stroke="#CBD5E1"/>
            <text x="106" y="280" text-anchor="middle" font-size="11.5" font-weight="700" fill="#334155">🏥 Patient EHR / HIS</text>
            <rect x="192" y="260" width="136" height="32" rx="8" fill="#F1F5F9" stroke="#CBD5E1"/>
            <text x="260" y="280" text-anchor="middle" font-size="11.5" font-weight="700" fill="#334155">🧪 Lab System (LIS)</text>
            <rect x="346" y="260" width="136" height="32" rx="8" fill="#F1F5F9" stroke="#CBD5E1"/>
            <text x="414" y="280" text-anchor="middle" font-size="11.5" font-weight="700" fill="#334155">💊 Pharmacy Inventory</text>
          </svg>
          <figcaption>Zero rip-and-replace: CareFlow plugs right into existing hospital systems</figcaption>
        </figure>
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
      ${stageKick(5, 'Business Value & Measurable ROI')}
      <h2 class="hh rv" ${rv(.1)}>Percentage-first impact.<br><em>Scales to any hospital size.</em></h2>
      <div class="mts" style="--n:4">
        <div class="mt" ${rv(.2)}><label>End-to-end visit time</label><div class="to">−48%</div><div class="muted" style="font-size:clamp(12px,1.1vw,15px)">97.7 → 50.5 min (exam protected)</div></div>
        <div class="mt" ${rv(.35)}><label>Extra doctor capacity</label><div class="to">+7%</div><div class="muted" style="font-size:clamp(12px,1.1vw,15px)">From −62% cabin paperwork</div></div>
        <div class="mt" ${rv(.5)}><label>Pharmacy capture</label><div class="to">+11.4<small> pp</small></div><div class="muted" style="font-size:clamp(12px,1.1vw,15px)">83.1% → 94.5% in-house</div></div>
        <div class="mt" ${rv(.65)}><label>Patient satisfaction</label><div class="to">+43%</div><div class="muted" style="font-size:clamp(12px,1.1vw,15px)">CSAT 3.04 → 4.35 / 5</div></div>
      </div>
      <div class="ins rv" ${rv(.8)}><p style="margin:0">📊 <b>Illustrative 500-OPD/day hospital benchmark:</b> Projects <b>~₹78.75L/yr net contribution</b> (after ₹9L/yr running cost) and <b>~4.5-month payback</b> on ₹26L setup — measured via controlled A/B pilot with safety guardrails (exam ≥ 3.9m, Rx error &lt;0.5%).</p></div>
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

let V = { view: 'present' }, slideIdx = 0, notesOn = false;
const firstSlideOf = sg => SLIDES.findIndex(s => s.stage === sg);

function dockHTML() {
  return [['present', '▶', 'Present', 'P'], ['demo', '●', 'Demo', 'D'], ['agent', '◇', 'Agent', 'A']]
    .map(m => `<button data-mode="${m[0]}" class="${V.view === m[0] ? 'on' : ''}">${m[1]} ${m[2]} <kbd>${m[3]}</kbd></button>`).join('');
}

function renderDeck() {
  const sl = SLIDES[slideIdx], sg = sl.stage;
  const same = SLIDES.map((s, i) => [s, i]).filter(x => x[0].stage === sg);
  $('#deck').innerHTML = `
    <div class="dk-top">
      <div class="dk-brand">OPD 2030 · <b>CareFlow</b></div>
      <div class="dk-stages"><button class="dk-st ${sg === -1 ? 'on' : 'past'}" style="--c:#0F766E" data-stage="-1"><b>★</b><span>Intro</span></button>${STAGES.map((s, i) => `<button class="dk-st ${i === sg ? 'on' : sg > i ? 'past' : ''}" style="--c:${s.color}" data-stage="${i}"><b>${i + 1}</b><span>${s.name}</span></button>`).join('')}</div>
      <div class="dock">${dockHTML()}</div>
    </div>
    <div class="dk-body">${sl.html()}<div class="dk-notes ${notesOn ? 'show' : ''}"><small>Speaking Cue · ${sg === -1 ? 'Introduction' : 'Stage ' + (sg + 1) + ' (' + STAGES[sg].name + ')'}</small>${sl.say}</div></div>
    <div class="dk-bot">
      <span class="dk-src">${sl.src || sl.tag}</span>
      <div class="dk-dots">${same.map(x => `<i class="${x[1] === slideIdx ? 'on' : x[1] < slideIdx ? 'p' : ''}"></i>`).join('')}</div>
      <span class="dk-pg">${slideIdx + 1} / ${SLIDES.length}</span>
    </div>`;
  fitGraphs();
}

/* ============================================================================
   MAIN RENDER & CONTROLS
   ============================================================================ */
function setView(mode) {
  if (mode === V.view) return;
  stopAuto();
  if (V.view === 'present') {
    const sg = SLIDES[slideIdx].stage;
    if (sg < 0) { S.step = 0; } else if (STEP_STAGE[S.step] !== sg || S.step === 0) { S.step = STAGES[sg].demo; if (STAGES[sg].persona) { if (!S.persona) S.persona = {}; S.persona[S.step] = STAGES[sg].persona; } }
  } else if (mode === 'present') {
    const sg = STEP_STAGE[S.step];
    if (SLIDES[slideIdx].stage !== sg) slideIdx = firstSlideOf(sg);
  }
  V.view = mode;
  render();
}

function goSlide(i) {
  slideIdx = Math.max(0, Math.min(SLIDES.length - 1, i));
  render();
}

function render() {
  document.body.dataset.view = V.view;
  document.body.classList.toggle('way-available', S.step >= 3);
  location.hash = V.view + '/' + (V.view === 'present' ? slideIdx : S.step);
  $('#dockH').innerHTML = dockHTML();

  if (V.view === 'present') { renderDeck(); return; }

  $('#stepsNav').innerHTML = STEPS.map((s, i) =>
    `<button class="${i === S.step ? 'on' : i < S.step ? 'done' : ''}" data-i="${i}" style="--c:${STAGES[STEP_STAGE[i]].color}" title="Stage ${STEP_STAGE[i] + 1}: ${STAGES[STEP_STAGE[i]].name}"><span class="od"></span>${s.name}</button>`).join('');
  document.querySelectorAll('#stepsNav button').forEach(b => b.onclick = () => { S.step = +b.dataset.i; render(); });
  $('#progbar').style.width = (S.step / (STEPS.length - 1) * 100) + '%';
  const act = document.querySelector('#stepsNav .on');
  if (act && act.scrollIntoView) act.scrollIntoView({ inline: 'center', block: 'nearest' });

  if ($('#personaBar')) $('#personaBar').innerHTML = personaBarHTML();
  if (V.view === 'agent') renderAgentView();
  else renderPersonaDemo();

  $('#backBtn').disabled = S.step === 0;
  $('#nextBtn').textContent = S.step === STEPS.length - 1 ? 'Restart ↺' : 'Next step →';
}

// Auto-Play (demo)
let autoTimer = null;
function stopAuto() {
  if (autoTimer) { clearInterval(autoTimer); autoTimer = null; }
  $('#autoBtn').textContent = 'Auto-play demo';
  $('#autoBtn').classList.remove('active');
}
function runAutoStep() {
  if (S.step === 1) { S.chat = 3; S.typing = false; }
  if (S.step === 4) { S.qrScanned = true; S.triageLogged = true; }
  if (S.step === 6) { S.padCaptured = true; S.genericSwap = true; S.medGemma8mg = true; S.hprSigned = true; }
  if (S.step === 7) { S.optionalLab = true; S.labResult = 'positive'; S.idspSubmitted = true; S.postLabApproved = true; }
  if (S.step === 8) { S.paid = true; }
  if (S.step === 9) { S.day3Check = 'worse'; }
  render();
}
$('#autoBtn').onclick = () => {
  if (autoTimer) { stopAuto(); return; }
  S = createInitialState();
  $('#autoBtn').textContent = 'Stop auto-play';
  $('#autoBtn').classList.add('active');
  runAutoStep();
  autoTimer = setInterval(() => {
    if (S.step >= STEPS.length - 1) { stopAuto(); return; }
    S.step++;
    runAutoStep();
  }, 4000);
};
$('#resetBtn').onclick = () => { stopAuto(); S = createInitialState(); lastWayRoute = 'gate'; render(); };
$('#lgChk').onchange = e => { document.body.classList.toggle('large', e.target.checked); };
$('#langSel').onchange = e => { S.lang = e.target.value; render(); };
$('#backBtn').onclick = () => { stopAuto(); if (S.step > 0) { S.step--; render(); } };
$('#nextBtn').onclick = () => {
  stopAuto();
  if (S.step === STEPS.length - 1) S = createInitialState(); else S.step++;
  render();
};

// Clicks: dock, deck stage chips, demo buttons
$('#wayClose').onclick = () => $('#wayDialog').close();
$('#wayDialog').addEventListener('click', e => { if (e.target === e.currentTarget) { const r = e.currentTarget.getBoundingClientRect(); if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) e.currentTarget.close(); } });
document.addEventListener('click', e => {
  if (e.target.closest('[data-open-way]')) { openWayfinding(); return; }
  const m = e.target.closest('[data-mode]'); if (m) { setView(m.dataset.mode); return; }
  const g = e.target.closest('[data-stage]'); if (g) { goSlide(firstSlideOf(+g.dataset.stage)); return; }
  const dp = e.target.closest('[data-persona]'); if (dp) { setPersona(S.step, dp.dataset.persona); return; }
  if (e.target.closest('[data-demo]')) {
    const sg = SLIDES[slideIdx].stage; S.step = STAGES[sg].demo; if (STAGES[sg].persona) { if (!S.persona) S.persona = {}; S.persona[S.step] = STAGES[sg].persona; } V.view = 'present'; setView('demo');
  }
});

// Keyboard
document.addEventListener('keydown', e => {
  if ($('#wayDialog') && $('#wayDialog').open) return;
  if (/INPUT|TEXTAREA|SELECT/.test(e.target.tagName) || e.metaKey || e.ctrlKey || e.altKey) return;
  const k = e.key.toLowerCase();
  if (k === 'p') return setView('present');
  if (k === 'd') return setView('demo');
  if (k === 'a') return setView('agent');
  if (k === 'f') { document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen(); return; }
  if (V.view === 'present') {
    if (k === 'n') { notesOn = !notesOn; return renderDeck(); }
    if (['arrowright', 'pagedown', ' ', 'enter'].includes(k)) { e.preventDefault(); goSlide(slideIdx + 1); }
    else if (['arrowleft', 'pageup', 'backspace'].includes(k)) { e.preventDefault(); goSlide(slideIdx - 1); }
    else if (k === 'home') goSlide(0);
    else if (k === 'end') goSlide(SLIDES.length - 1);
    else if (k === '0') goSlide(0);
    else if (/^[1-5]$/.test(k)) goSlide(firstSlideOf(+k - 1));
  } else {
    if (k === 'arrowright' && S.step < STEPS.length - 1) { stopAuto(); S.step++; render(); }
    if (k === 'arrowleft' && S.step > 0) { stopAuto(); S.step--; render(); }
  }
});

// Restore from URL hash
(function () {
  const m = /^#(present|demo|agent)\/(\d+)$/.exec(location.hash);
  if (m) {
    V.view = m[1];
    if (m[1] === 'present') slideIdx = Math.min(+m[2], SLIDES.length - 1); else S.step = Math.min(+m[2], STEPS.length - 1);
  }
})();
render();
