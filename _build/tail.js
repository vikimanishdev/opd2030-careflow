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
const TYPE_LABEL = { agent: 'AI Agent', rule: 'Smart Rule', decision: 'Decision', human: 'Human Check', trigger: 'Trigger', end: 'Outcome', model: 'Model' };
const STATUS_LABEL = { done: '✓ Done', active: '● Running', hitl: '✋ Needs a human', idle: 'Up next', dim: 'Not needed' };
const TYPE_COLOR = { agent: '#4338CA', rule: '#1D4ED8', decision: '#7C3AED', human: '#D97706', trigger: '#0F766E', end: '#15803D', model: '#0D9488' };
const EDGE_COLOR = { on: '#22C55E', live: '#4338CA', off: '#94A3B8', dim: '#CBD5E1' };


const TECH_DEFAULT = { agent: 'LLM agent · LangGraph · Pydantic', rule: 'Python rules · FastAPI', decision: 'Rule check + model score', human: 'React tablet UI · audit log', trigger: 'WhatsApp Cloud API · FastAPI', end: 'FastAPI · PostgreSQL' };
const TECH = {
  'Booking Agent': 'Gemini 4 Flash · LangGraph · Whisper ASR',
  'Voice Intake': 'Whisper / Sarvam ASR · Gemini 4 Flash · LangGraph',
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
  'Triage Nurse': 'React tablet UI · Local-language tap buttons',
  'Medicine Check': 'FHIR MedicationStatement · Gemini extraction',
  'High risk?': 'Rules + XGBoost risk score',
  'Priority flag': 'WebSocket push to cabin screen',
  'Home Symptoms': 'From booking chat (JSON state)',
  'Triage Vitals': 'Nurse UI → FHIR Observation',
  '15-sec Brief': 'Gemini 4 Pro summary · LangGraph',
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
  'WhatsApp care plan': 'Gemini 4 Flash · WhatsApp API · Jinja',
  'Pre-pack the bag': 'Pharmacy dashboard',
  'One unified bill': 'Billing API · Razorpay UPI',
  'Divya pays by UPI': 'Razorpay / UPI intent',
  'Build care plan': 'Gemini 4 Flash · Jinja templates · Local languages & EN',
  'Recovery insight': 'pandas cohort query · SQL',
  'WhatsApp + App': 'WhatsApp Cloud API · React Native',
  'Day-3 check-in': 'Celery scheduler · WhatsApp API',
  'How is he?': 'Gemini intent classifier (better/same/worse)',
  'Nurse calls in 30 min': 'Escalation queue · 30-min SLA timer',
  'Measure every visit': 'pandas · Metabase dashboard',
  'Impact Calculator': 'Python · NumPy model',
  'Payback under 6 months?': 'Simple ROI formula',
  'Language and Vision AI': 'Gemini 4 (text + vision) · Whisper',
  'K-Means and Rules': 'scikit-learn · Python rules',
  'On-site MedGemma': 'MedGemma · vLLM · air-gapped GPU server',
  'Doctor approval gate': 'OAuth2 · HPR ID · audit log',
  'Existing hospital software': 'FHIR R4 / HL7 adapters · REST'
};
const STACK_LINE = 'Python 3.13+ · LangGraph · FastAPI · scikit-learn · pandas · Gemini 4 (cloud, no patient identifiers) · MedGemma on-prem (vLLM) · PostgreSQL + Redis · WhatsApp Cloud API · FHIR';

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
        nd('a1', 'agent', '🗣️', 'Booking Agent', 'Talks in local languages, notes symptoms', 0, 0),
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
        nd('e3', 'agent', '💬', 'Care Plan', 'Local languages & English on WhatsApp', 4, 2)
      ],
      edges: [ed('a1', 'a2'), ed('a2', 'a3', 'No'), ed('a3', 'b1'), ed('b1', 'b2'), ed('b2', 'b3', 'Senior'), ed('b3', 'c1'),
        ed('c1', 'c2'), ed('c2', 'c3'), ed('c3', 'd1', 'Yes'), ed('d1', 'd2'), ed('d2', 'd3'), ed('d3', 'e1'), ed('e1', 'e2', 'Yes'), ed('e2', 'e3')]
    };
  }
  if (s === 1) {
    const c = S.chat;
    return { nodes: [
      nd('n1', 'trigger', '💬', 'Divya starts a chat', 'Voice or WhatsApp, in her language', 0, 1),
      nd('n2', 'agent', '🗣️', 'Voice Intake', c >= 1 ? 'Knows it is Raghavan, 72' : 'Greets her in her local language', 1, 1, st(c >= 1, c === 0)),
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
      nd('n5', 'agent', '🔔', 'Reminder Service', '24h local-language reminder + auto-release cancels', 3, 1),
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
      nd('n5', 'human', '👨‍⚕️', 'Doctor decides', !pos ? 'Waiting for positive' : S.doctorLabAction === 'admit' ? 'Recommend IPD admission' : 'Update Rx & follow-up remotely', 3, 1, !pos ? (res === 'negative' ? 'dim' : 'idle') : S.postLabApproved ? 'done' : 'hitl'),
      nd('n6', 'end', '✅', 'No change needed', 'Keep the same medicines', 3, 2, res === 'negative' ? 'done' : 'dim'),
      nd('n7', 'agent', '💬', S.doctorLabAction === 'admit' ? 'Reserve bed & alert Divya' : 'Sync pharmacy + WhatsApp', S.doctorLabAction === 'admit' ? 'Direct IPD admission pass' : 'New medicines, new plan', 4, 1, S.postLabApproved ? 'done' : 'idle')
    ], edges: [ed('n1', 'n2'), ed('n2', 'n3'), ed('n3', 'n4', 'Yes', res === 'negative'), ed('n3', 'n5', 'Yes', res === 'negative'), ed('n3', 'n6', 'No', res !== 'negative'), ed('n5', 'n7'), ed('n6', 'n7', '', res !== 'negative')] };
    if (!lab) g.nodes.forEach(n => n.status = 'dim');
    return g;
  }
  if (s === 8) {
    const here = S.pharmacyChoice === 'hospital';
    const out = S.pharmacyChoice === 'outside';
    const chosen = here || out;
    return { nodes: [
      nd('n1', 'trigger', '📝', 'Signed prescription', `${getActiveMeds().length} doctor-approved items`, 0, 1),
      nd('n2', 'rule', '📦', 'Check stock', 'Pharmacy inventory rule', 1, 1),
      nd('n3', 'decision', '❓', 'Divya chooses', here ? 'Pick up here' : out ? 'Buy outside' : "Waiting for Divya's choice", 2, 1, chosen ? 'done' : 'hitl'),
      nd('n4', 'human', '💊', 'Pharmacist prepares bag', S.paid ? 'Simulated UPI paid ✓' : 'Prepares bag at Counter P-14', 3, 0, out ? 'dim' : here ? (S.paid ? 'done' : 'hitl') : 'idle'),
      nd('n5', 'end', '🏪', 'No hospital pharmacy payment', 'Buy at pharmacy of choice', 3, 2, here ? 'dim' : out ? 'done' : 'idle'),
      nd('n6', 'rule', '💬', 'Same care plan & follow-up', 'Available either way', 4, 1, (out || S.paid) ? 'done' : 'idle')
    ], edges: [ed('n1', 'n2'), ed('n2', 'n3'), ed('n3', 'n4', 'Pick up here', out), ed('n3', 'n5', 'Buy outside', here), ed('n4', 'n6', '', out), ed('n5', 'n6', '', here)] };
  }
  if (s === 9) {
    const d = S.day3Check;
    const br = v => !d ? 'idle' : d === v ? (v === 'worse' ? 'hitl' : 'done') : 'dim';
    const dm = v => !!d && d !== v;
    return { nodes: [
      nd('n1', 'rule', '💬', 'Share care plan', 'App & WhatsApp', 0, 1),
      nd('n2', 'rule', '⏰', 'Day 3 check-in', 'Scheduled reminder rule', 1, 1),
      nd('n3', 'decision', '🙂', 'Divya replies', d ? `Reply: ${d}` : 'Waiting for reply', 2, 1, d ? 'done' : 'hitl'),
      nd('n4', 'end', '✅', 'Record reply', 'Better', 3, 0, br('better')),
      nd('n5', 'rule', '🔁', 'Day 5 check-in', 'Same (scheduled in demo)', 3, 1, br('same')),
      nd('n6', 'human', '🩺', 'Nurse reviews', 'Worse — nurse decides next step', 3, 2, br('worse'))
    ], edges: [ed('n1', 'n2'), ed('n2', 'n3'), ed('n3', 'n4', 'Better', dm('better')), ed('n3', 'n5', 'Same', dm('same')), ed('n3', 'n6', 'Worse', dm('worse'))] };
  }
  if (s === 10) {
    return { nodes: [
      nd('n1', 'trigger', '📊', 'Merged 1,000-visit dataset', 'Baseline & simulation inputs', 0, 1),
      nd('n2', 'rule', '🧮', 'Compare baseline vs simulation', `${S.opdVol} visits/day projection`, 1, 1),
      nd('n3', 'rule', '💊', 'Pharmacy wait', STAGE5.pharmacy, 2, 0),
      nd('n4', 'rule', '🏥', 'Hospital pharmacy use', STAGE5.capture, 2, 1),
      nd('n5', 'rule', '⏱️', 'Full visit time', `${STAGE5.visit} (exam ${STAGE5.exam})`, 2, 2),
      nd('n6', 'human', '🧪', 'Validate in a pilot', 'A/B pilot & safety gates before scale', 3, 1, 'hitl')
    ], edges: [ed('n1', 'n2'), ed('n2', 'n3'), ed('n2', 'n4'), ed('n2', 'n5'), ed('n3', 'n6'), ed('n4', 'n6'), ed('n5', 'n6')] };
  }
  return { nodes: [
    nd('n1', 'trigger', '🗣️', 'Voice and WhatsApp', 'Local languages & English', 0, 0),
    nd('n2', 'trigger', '📸', 'Paper pad photo', 'Doctor keeps his habit', 0, 1),
    nd('n3', 'trigger', '🧪', 'Lab and stock feeds', 'Already in the hospital', 0, 2),
    nd('n4', 'agent', '🤖', 'Language and Vision AI', 'Understands local languages, reads handwriting', 1, 0),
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
  if (S.step === 3 || S.step === 4) { focusedAgentView(); return; }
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
  { stage: 3, tag: 'Stage 4 · Problem Today', src: 'Source: Grover et al. (Indian J Psychiatry: 67% doctor stress); FAIMA/IMA (~74% clerical burden); OPD 2030 Dataset (n = 1,000: 3.9m exam vs 5.9m/9.8m paperwork; 3.7% Rx error).', say: 'Step inside Cabin 04 today. First, Dr. Arvind has to flip through old paper folders and vitals before even looking up. Next, because most doctors prefer paper over keyboards, paperwork eats nearly ten minutes for seniors—and nurses scan pads into plain PDFs with no stock check. Then two hours later, when a lab test turns positive, a tired senior is pulled right back into a second waiting line.',
    html: () => `<div class="sl">
      ${stageKick(4, 'Doctor & Lab · Today Inside Cabin 04')}
      <div class="story-grid">
        <div class="story-copy">
          <h2 class="hh rv" ${rv(.1)}>Inside Cabin 04,<br><em class="r">paper comes before the patient.</em></h2>
          <div class="ins r rv" style="--d:.15s;padding:8px 14px;font-size:clamp(12px,1.1vw,15px)"><p style="margin:0">🩺 <b>~74%</b> of Indian doctors report burnout from clerical paperwork, and <b>67%</b> face high clinical stress.</p></div>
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
  else { renderPersonaDemo(); if (S.step === 4 && activePersona(4) === 'patient') { enhanceArrival(); syncCoveringDoctor(); } }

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
  const wr = e.target.closest('[data-open-way-route]'); if (wr) { lastWayRoute = wr.dataset.openWayRoute; openWayfinding(); return; }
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
