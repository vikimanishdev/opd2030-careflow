/* ============================================================================
   SANDHYA STAGE 2 MODULE (Step 3 Gate Desk, Step 4 Erlang-C/DES Admin, Focused Agent Views)
   ============================================================================ */
function step3GateDesk(){
  const base=slotMinutes(S.slot)-25, shift=base-590;
  const rows=[['A-12','Patient A',580,'Orthopaedics','Ortho','C01','W01'],['A-13','Patient B',585,'Cardiology','Cardiology','C02','W02'],['A-14','Raghavan S.',590,'General Medicine','Gen. Med.','C03','W03'],['A-15','Patient D',595,'Neurology','Neurology','C01','W04'],['A-16','Patient E',600,'Orthopaedics','Ortho','C02','W05']].map(([id,name,t,dept,short,c,w])=>({id,name,t:t+shift,dept,short,c,w}));
  const assisted=rows.filter(r=>S.wheelchair||r.id!=='A-14');
  const p=rows.find(r=>r.id===S.gateSelected)||rows[2];
  const statuses={booking:['Reserved','Reserved','Reserved','Reserved','Reserved'],assigned:['Receiving','Preparing','Assigned','Reserved','Reserved'],ready:['Escorting','Receiving','Ready','Assigned','Reserved']};
  const status=r=>r.id==='A-14'&&!S.wheelchair?'Self check-in':statuses[S.gateTimeline][rows.indexOf(r)];
  const st=status(p), has=st!=='Reserved'&&st!=='Self check-in', arrived=['Receiving','Escorting'].includes(st);
  const start=540+shift, counts=[2,3,3,3,3,2,2,2]; if(!S.wheelchair)counts[3]--;
  const shortTime=n=>fmtTime(n).replace(/ (AM|PM)$/,'');
  const detail=(k,v)=>`<div><span>${k}</span><b>${v}</b></div>`;
  desk('Gate Concierge Desk','Gate 1 · Assisted Care · Pre-arrival planning',`
    <div class="muted">Morning schedule · ${fmtTime(start)}–${fmtTime(start+120)} · Illustrative data</div>
    <div class="kpi four">${[[100,'OPD bookings'],[S.wheelchair?20:19,'Assisted bookings'],[4,'Concierges'],[8,'Wheelchairs']].map(([n,l])=>`<div><strong>${n}</strong>${l}</div>`).join('')}</div>
    <div><b>Preview operational timeline</b><div class="chips" style="margin-top:8px">${[['booking','At booking'],['assigned',fmtTime(base-10)],['ready',fmtTime(base-5)]].map(([k,l])=>`<button class="chip ${S.gateTimeline===k?'sel':''}" data-gate-time="${k}">${l}</button>`).join('')}</div></div>
    <h3 style="margin:0">Upcoming assisted arrivals</h3>
    <div style="overflow-x:auto"><table><thead><tr><th>Token / Patient</th><th>Arrival</th><th>OPD</th><th>Status</th></tr></thead><tbody>${assisted.map(r=>`<tr style="${p.id===r.id?'background:var(--teal-l)':''}"><td><button class="gate-token" data-gate-patient="${r.id}">${r.id}</button><div class="muted">${r.name}</div></td><td>${shortTime(r.t)}</td><td>${r.short}</td><td><span class="pill ${['Ready','Reserved'].includes(status(r))?'g':'a'}">${status(r)}</span></td></tr>`).join('')}</tbody></table></div>
    ${!S.wheelchair?'<div class="info">A-14 uses Gate 2 self check-in. <button class="btn ghost sm" data-gate-patient="A-14">View visit details</button></div>':''}
    <div class="muted">Select a patient token to view their details.</div>
    <h3 style="margin:0">Assisted arrival slot calendar</h3><div class="muted">Illustrative policy: up to three planned arrivals per 15-minute window, subject to resource overlap checks.</div>
    <div class="gate-calendar">${counts.map((n,i)=>`<div class="gate-slot"><span>${shortTime(start+i*15)}–${shortTime(start+(i+1)*15)}</span><div>${[0,1,2].map(j=>`<i class="${j<n?'booked':''}">${j<n?'♿':'+'}</i>`).join('')}</div><b>${n}/3</b></div>`).join('')}</div>
    <div class="muted" style="text-align:center">🟩 Reserved &nbsp; · &nbsp; + Unbooked</div>
    <h3 style="margin:0">Selected patient — ${p.id}</h3><div class="vp-details"><b>${p.name}${p.id==='A-14'?', 72 years':''}</b>${detail('Expected arrival',fmtTime(p.id==='A-14'&&!S.wheelchair?slotMinutes(S.slot)-15:p.t))}${detail('Doctor appointment',fmtTime(p.t+25))}${detail('Entrance',st==='Self check-in'?'Gate 2':'Gate 1')}${detail('Wheelchair requirement',st==='Self check-in'?'No':'Yes')}${detail('Destination',p.id==='A-14'?'Block A · Second Floor':p.dept+' OPD')}${detail('Caregiver authorization',p.id==='A-14'?'Active':'Not specified')}<hr>${detail('Resource reservation',st==='Self check-in'?'Not required':'Confirmed')}${detail('Assigned concierge',has?p.c:st==='Self check-in'?'Not required':'Pending')}${detail('Assigned wheelchair',has?p.w:st==='Self check-in'?'Not required':'Pending')}${detail('Readiness status',st)}${detail('Patient arrival',arrived?'Checked in':'Expected')}${detail('Concierge dispatch',st==='Self check-in'?'Not required':arrived?'Activated':'Pending QR scan')}</div>
    <div style="display:flex;justify-content:space-between;gap:8px;flex-wrap:wrap"><button class="btn ghost sm" data-persona="patient">← Switch to Divya’s Phone</button><button class="btn sm" id="admGo4">Arrive at Gate →</button></div>`);
  document.querySelectorAll('[data-gate-time]').forEach(b=>b.onclick=()=>{S.gateTimeline=b.dataset.gateTime;render();});
  document.querySelectorAll('[data-gate-patient]').forEach(b=>b.onclick=()=>{S.gateSelected=b.dataset.gatePatient;render();});
  $('#admGo4').onclick=()=>{S.step=4;setPersona(4,'admin');};
}
function slotMinutes(t){const m=/^(\d+):(\d+) (AM|PM)$/.exec(t);return m?(+m[1]%12+(m[3]==='PM'?12:0))*60+ +m[2]:615;}

/* Arrival analytics and recovery — local synthetic demo, not live APIs */
function ecModel(rate,cycle,c){const a=rate*cycle/60;if(c<=a)return 0;let term=1,sum=1;for(let i=1;i<c;i++){term*=a/i;sum+=term;}term*=a/c;const b=term/(1-a/c);return 100*(1-b/(sum+b)*Math.exp(-(c/cycle-rate/60)*1.25));}
function capacityMetrics(){const x=S.cap;let need=1;while(need<30&&ecModel(x.rate,8,need)<95)need++;const a=x.pattern==='aligned'?Array.from({length:20},(_,i)=>i*6):[0,2,6,15,22,30,30,30,31,32,34,45,45,51,62,67,78,86,96,110];let st=Array(x.staff).fill(0),wc=Array(x.chairs).fill(0);const waits=a.map(t=>{let i=st.indexOf(Math.min(...st)),j=wc.indexOf(Math.min(...wc)),start=Math.max(t,st[i],wc[j]);st[i]=start+8;wc[j]=start+x.hold;return start-t+.75;});return {need,ec:ecModel(x.rate,8,x.staff),sl:waits.filter(w=>w<=2).length*5,avg:waits.reduce((a,b)=>a+b,0)/20,waits,capacity:Math.floor(Math.min(x.staff*120/8,x.chairs*120/x.hold))};}
function dispatchNow(){if(!S.wheelchair)return;const pool=[{id:'C03',eta:45},{id:'C04',eta:90}];S.dispatch=pool.find(r=>!S.rejected.includes(r.id))||null;}
function arrivalScan(){if(!S.qrScanned){S.qrScanned=true;dispatchNow();}render();}
function arrivalPhase(){return S.handover?4:S.escort?3:S.pickup?2:S.qrScanned?1:0;}
function step4Admin(){
 const op=arrivalPhase(), base=slotMinutes(S.slot)-25, at=slotMinutes(S.slot)-(S.wheelchair?25:15), selected=S.arrivalSelected||'A-14', backup=S.rejected.includes('C03'), phase=['Awaiting arrival','Checked in','Patient received','Escorting','OPD handover'];
 const rows=[['A-12','Patient A',base-10,'Ortho','C01','W01','Completed'],['A-13','Patient B',base-5,'Cardiology','C02','W02','Escorting'],['A-14','Raghavan S.',at,'Gen. Med.',S.wheelchair?(S.dispatch?.id||(!S.qrScanned?'C03':'—')):'—',S.wheelchair?'W03':'—',phase[op]],['A-15','Patient D',base+5,'Neurology','C01','W04','Preparing'],['A-16','Patient E',base+10,'Ortho','—','—','Reserved']];
 const r=rows.find(x=>x[0]===selected)||rows[2], main=r[0]==='A-14', actual=x=>x[0]==='A-14'?(op?fmtTime(at):'—'):['A-12','A-13'].includes(x[0])?fmtTime(x[2]):'—';
 const detail=(k,v)=>`<div><span>${k}</span><b>${v}</b></div>`;const t=doctorTimes();
 const staff=[['C01','Preparing','A-15'],['C02','Escorting','A-13'],['C03',backup?'Unavailable':!S.wheelchair?'Available':op===4?(S.staffReturned?'Available':'Returning'):op>=2?'Assisting':op===1?'Receiving':'Ready at Gate 1',backup?'Allocation withdrawn':S.wheelchair?'A-14':'Gate 1'],['C04',backup?(op===4?(S.staffReturned?'Available':'Returning'):op>=2?'Assisting':'Receiving'):'Standby',backup?'A-14':'Gate 1 · backup']];
 desk('Gate & Queue Admin','Gate 1 · Assisted Care · Live operations',`
 <div class="muted">${fmtTime(at+[-1,0,1,2,6][op])} · Morning shift · Simulated</div>
 <div class="kpi four">${[[8+(S.wheelchair&&op>0?1:0),'Assisted arrivals'],[S.wheelchair&&op===1?1:0,'Awaiting pickup'],[1+(S.wheelchair&&(op===2||op===3)?1:0),'In assistance'],['2 min','Pickup target']].map(([n,l])=>`<div><strong>${n}</strong>${l}</div>`).join('')}</div>
 <h3 style="margin:0">Live assisted arrival queue</h3><div style="overflow-x:auto"><table><thead><tr><th>Patient / Token</th><th>Scheduled</th><th>Actual</th><th>OPD</th><th>Status</th></tr></thead><tbody>${rows.map(x=>`<tr style="${x[0]===selected?'background:var(--teal-l)':''}"><td><button class="gate-token" data-arrival-patient="${x[0]}">${x[0]}</button><div class="muted">${x[1]}</div></td><td>${fmtTime(x[2])}</td><td>${actual(x)}</td><td>${x[3]}</td><td><span class="pill ${['Completed','OPD handover','Patient received'].includes(x[6])?'g':'s'}">${x[0]==='A-14'&&!S.wheelchair?'Gate 2 · ':''}${x[6]}</span></td></tr>`).join('')}</tbody></table></div>
 <h3 style="margin:0">Concierge availability</h3><div class="grid2">${staff.map(x=>`<div class="card"><h4>${x[0]} <span class="pill ${x[1]==='Unavailable'?'a':'t'}">${x[1]}</span></h4><div class="muted">${x[2]}</div></div>`).join('')}</div>
 <h3 style="margin:0">Wheelchair inventory</h3><div style="display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:8px">${Array.from({length:8},(_,i)=>{let st=i<2?'In use':i===2?(S.chairReturned||!S.wheelchair?'Available':op>=2?'In use':'Ready'):i===3?'Reserved':i>5?'Standby':'Available';return `<div class="vt"><b>♿ W0${i+1}</b><small>${st}</small></div>`}).join('')}</div><div class="muted">Wheelchairs remain allocated until return is confirmed.</div>
 <h3 style="margin:0">Selected patient — ${r[0]}</h3><div class="vp-details"><b>${r[1]}${main?', 72 years':''}</b>${detail('Scheduled arrival',fmtTime(r[2]))}${detail('Actual arrival',actual(r))}${detail('Assigned concierge',r[4])}${detail('Assigned wheelchair',r[5])}${detail('Destination',main?'Block A · Second Floor':r[3]+' OPD')}${detail('Operational status',r[6])}${main?`<hr>${detail('Estimated pickup',!S.wheelchair?'Not required':op===0?'Ready':op===1?(S.dispatch?S.dispatch.eta+' seconds':'Awaiting assistance'):'Received')}`:''}</div>
 ${main?`<div class="card"><h4>Arrival progress</h4>${['QR check-in','Patient received & identity verified','Escort to OPD','OPD lounge handover'].map((x,i)=>`<div style="padding:5px 0">${op>i?'✓':op===i?'●':'○'} ${x}</div>`).join('')}${op<4?`<button class="btn" id="arrivalAdvance" ${op===1&&S.wheelchair&&!S.dispatch?'disabled':''}>${!S.wheelchair&&op===1?'Confirm OPD arrival':['Confirm QR check-in','Confirm patient received','Begin escort','Confirm OPD handover'][op]}</button>${S.wheelchair&&op===1&&!backup?'<button class="btn ghost sm" id="arrivalException">Report concierge unavailable</button>':''}`:`<div class="ok">OPD handover completed</div>${S.wheelchair?`<p class="muted">Concierge ${S.staffReturned?'available at Gate 1':'returning to Gate 1'}. Wheelchair ${S.chairReturned?'returned':'remains allocated to patient'}.</p><div class="chips"><button class="btn ghost sm" id="staffReturn" ${S.staffReturned?'disabled':''}>Confirm concierge return</button><button class="btn ghost sm" id="chairReturn" ${S.chairReturned?'disabled':''}>Confirm wheelchair return</button></div>`:''}`}${backup&&op<2?'<div class="note">Backup C04 allocated · revised pickup estimate 90 seconds.</div>':''}</div>`:''}
 <div class="chips"><button class="btn ghost" data-persona="patient">View patient phone</button><button class="btn ghost" id="arrivalReset">Reset arrival scenario</button></div>`);
 document.querySelectorAll('[data-arrival-patient]').forEach(b=>b.onclick=()=>{S.arrivalSelected=b.dataset.arrivalPatient;render();});
 if($('#arrivalAdvance'))$('#arrivalAdvance').onclick=()=>{if(op===0){arrivalScan();return;}if(!S.wheelchair||op===3)S.handover=true;else if(op===1)S.pickup=true;else if(op===2)S.escort=true;render();};
 if($('#arrivalException'))$('#arrivalException').onclick=()=>{S.rejected.push('C03');dispatchNow();render();};
 if($('#staffReturn'))$('#staffReturn').onclick=()=>{S.staffReturned=true;render();};if($('#chairReturn'))$('#chairReturn').onclick=()=>{S.chairReturned=true;render();};
 if($('#docDelay'))$('#docDelay').onchange=e=>{S.doctorDelay=+e.target.value;if(!S.doctorDelay)S.doctorChoice=null;render();};
 $('#arrivalReset').onclick=()=>{Object.assign(S,{qrScanned:false,dispatch:null,rejected:[],pickup:false,escort:false,handover:false,staffReturned:false,chairReturned:false,doctorDelay:0,doctorChoice:null,arrivalSelected:'A-14'});render();};
}

function arrivalSlot(){return fmtTime(slotMinutes(S.slot)-(S.wheelchair?25:15));}
function fmtTime(n){return `${Math.floor(n/60)%12||12}:${String(n%60).padStart(2,'0')} ${n>=720?'PM':'AM'}`;}
function doctorTimes(){const m=/^(\d+):(\d+) (AM|PM)$/.exec(S.slot);const base=m?(+m[1]%12+(m[3]==='PM'?12:0))*60+ +m[2]:615;return {original:fmtTime(base+S.doctorDelay),alternative:fmtTime(base+10),saved:Math.max(0,S.doctorDelay-10)};}
function analyticsPanel(){const x=S.cap,m=capacityMetrics();return `<div class="card indigo"><h4>Capacity intelligence <span class="pill i">Calculated demo</span></h4><p class="muted">Synthetic inputs · Erlang-C assumes stationary arrivals and sufficient chairs. DES sample: 20 assisted arrivals, fixed 8-minute cycle, 45s travel. Not a live forecast.</p><div class="grid2">${[['rate','Forecast assisted / hour',5,40],['staff','Active concierges',1,10],['chairs','Wheelchairs',1,20],['hold','Chair occupancy (min)',10,90]].map(([k,l,min,max])=>`<label>${l}: <b>${x[k]}</b><input style="width:100%" type="range" min="${min}" max="${max}" value="${x[k]}" data-cap="${k}"></label>`).join('')}</div><label>DES arrival pattern <select id="capPattern"><option value="cluster" ${x.pattern==='cluster'?'selected':''}>Clustered</option><option value="aligned" ${x.pattern==='aligned'?'selected':''}>Aligned slots</option></select></label><div class="kpi"><div><strong>${m.need}</strong>Required staff</div><div><strong>${m.ec.toFixed(1)}%</strong>Erlang-C ≤2m</div><div><strong>${m.sl}%</strong>DES ≤2m</div></div><p>DES mean pickup: <b>${m.avg.toFixed(2)} min</b> · aggregate throughput estimate: ${m.capacity}/2h (not guaranteed booking slots).</p><div class="muted">${m.need>x.staff?'Capacity gap: '+(m.need-x.staff)+' staff. Evaluate standby / supervisor approval.':'Staff estimate meets target; check equipment and downstream queues separately.'}</div><button class="btn sm ghost" id="capRefresh">Simulate next 15-min forecast</button><p class="muted">Daily DES → approved calendar · booking overlap check → Visit Pass · rolling Erlang-C → readiness · QR → dispatch · feedback → replan. Production services proposed, not connected.</p></div>`;}
function arrivalComplete(){return S.qrScanned&&S.handover&&(!S.doctorDelay||!!S.doctorChoice);}
function patientArrivalPanel(){const op=arrivalPhase();return `<div class="vp-gate" style="text-align:center;padding:18px"><div style="font-size:32px">${op===4?'✓':op>=2?'↗':S.wheelchair?'♿':'↗'}</div><b>${op===4?'You have arrived at your OPD':!S.wheelchair?'Proceed to your OPD lounge':op===3?'You are being escorted to your OPD':op===2?'Your attendant has received you':S.dispatch?'Your attendant is on the way':'Assistance is being arranged'}</b>${S.wheelchair&&op===1&&S.dispatch?`<small>Estimated pickup time</small><div style="font-size:24px;font-weight:800">${S.dispatch.eta} seconds</div>`:S.wheelchair&&op===3?'<small>Estimated travel time · 4 minutes</small>':''}<p>${op===4?'Please make yourself comfortable. We will notify you when your doctor is ready.':!S.wheelchair?'Follow the directions to Block A, Second Floor.':op===1?'Please wait at the assisted drop-off point. Our team will receive you shortly.':'Your attendant will guide you to the General Medicine OPD lounge.'}</p>${!S.wheelchair&&!S.handover?'<button class="btn sm" id="selfOPD">I have reached the OPD lounge</button>':''}</div>`;}

function patientRecoveryPanel(){const t=doctorTimes();return S.doctorDelay?`<div class="card amber"><h4>Appointment update</h4><p>Dr. Arvind Menon is attending an urgent procedure. We apologise for the delay.</p><p>Original appointment: ${S.slot}<br>Estimated revised time: <b>${t.original}</b> (+${S.doctorDelay} min)</p><p>Alternatively, Dr. Meera Rao (General Medicine) is expected to be available at <b>${t.alternative}</b>. You could save about ${t.saved} minutes.</p><div class="chips"><button class="btn sm ${S.doctorChoice==='wait'?'':'ghost'}" data-doc-choice="wait">Wait for Dr. Arvind</button><button class="btn sm ${S.doctorChoice==='switch'?'':'ghost'}" data-doc-choice="switch">Choose Dr. Meera</button></div><p class="muted">${S.doctorChoice==='switch'?'Your choice: Dr. Meera Rao · '+t.alternative:S.doctorChoice==='wait'?'Your original doctor is retained.':'Please choose your preference.'} Times are estimates and may change.</p></div>`:'<div class="card green"><h4>Doctor on schedule</h4>Dr. Arvind Menon · '+S.slot+'</div>';}
function recoveryPanel(){const t=doctorTimes();return `<div class="card indigo"><h4>Service Recovery Agent</h4><label>Simulated roster event <select id="docDelay"><option value="0" ${!S.doctorDelay?'selected':''}>On schedule</option><option value="30" ${S.doctorDelay===30?'selected':''}>Urgent procedure · 30 min delay</option><option value="60" ${S.doctorDelay===60?'selected':''}>Procedure overrun · 60 min delay</option></select></label><p>${S.doctorDelay?'[estimate] Original '+t.original+' · eligible covering doctor '+t.alternative+' · potential saving '+t.saved+' min.':'Roster on schedule.'}</p><p class="muted">${S.doctorChoice?'Patient choice received: '+S.doctorChoice:'Await patient choice in Demo View; no automatic switch.'} Synthetic roster; suitability and reservation require clinical and operational validation in production.</p></div>`;}
function dispatchPanel(){return `<div class="card indigo"><h4>Concierge Dispatch Agent</h4><p>${!S.wheelchair?'Gate 2 · independent arrival':S.dispatch?`Assigned ${S.dispatch.id} · wheelchair W03 · pickup ETA ${S.dispatch.eta}s`:'No feasible assignment; escalate to welcome desk.'}</p><p class="muted">Goal ≤120s · reserve → dispatch → verify → replan.</p>${S.wheelchair&&S.dispatch&&!S.pickup?'<div class="chips"><button class="btn sm" id="pickupYes">Confirm staff pickup &amp; identity</button><button class="btn ghost sm" id="pickupNo">Staff declines → replan</button></div>':''}${S.pickup&&!S.handover?'<p>Pickup confirmed; escort to OPD lounge.</p>':''}${(!S.wheelchair||S.pickup)&&!S.handover?'<button class="btn sm" id="handoverYes">Confirm OPD lounge handover</button>':''}${S.handover?'<div class="ok">OPD handover confirmed. Release concierge after return; track wheelchair separately.</div>':''}<p class="muted">${S.rejected.length?'Rejected: '+S.rejected.join(', '):''}</p></div>`;}
function enhanceArrival(){if(V.view==='agent'&&(S.step===3||S.step===4))return;const root=$('#stage');if(!root)return;const agent=V.view==='agent';const target=root.querySelector('.ag')||root.querySelector('.phone .body')||root.querySelector('.desk .pad');if(!target)return;let extra='';if(S.step===3&&agent)extra=analyticsPanel();if(S.step===4&&agent){extra=analyticsPanel()+(!S.qrScanned?'<button class="btn sm" id="agentScan">Simulate QR scan</button>':dispatchPanel()+recoveryPanel());}if(extra){const el=document.createElement('section');el.style.cssText='display:flex;flex-direction:column;gap:10px;flex:none';el.innerHTML=extra;target.prepend(el);}root.querySelectorAll('[data-cap]').forEach(b=>b.onchange=()=>{S.cap[b.dataset.cap]=+b.value;render();});if($('#capPattern'))$('#capPattern').onchange=e=>{S.cap.pattern=e.target.value;render();};if($('#capRefresh'))$('#capRefresh').onclick=()=>{S.cap.rate=Math.min(40,S.cap.rate+3);render();};if($('#agentScan'))$('#agentScan').onclick=()=>{S.qrScanned=true;dispatchNow();render();};if($('#pickupYes'))$('#pickupYes').onclick=()=>{S.pickup=true;S.escort=true;render();};if($('#pickupNo'))$('#pickupNo').onclick=()=>{S.rejected.push(S.dispatch.id);S.dispatch=null;dispatchNow();render();};if($('#handoverYes'))$('#handoverYes').onclick=()=>{S.handover=true;render();};if($('#selfOPD'))$('#selfOPD').onclick=()=>{S.handover=true;render();};if($('#docDelay'))$('#docDelay').onchange=e=>{S.doctorDelay=+e.target.value;S.doctorChoice=null;render();};root.querySelectorAll('[data-doc-choice]').forEach(b=>b.onclick=()=>{S.doctorChoice=b.dataset.docChoice;render();});}
function syncCoveringDoctor(){if(S.doctorChoice!=='switch'||S.step<5||S.step>9)return;const walker=document.createTreeWalker($('#stage'),NodeFilter.SHOW_TEXT);while(walker.nextNode()){const n=walker.currentNode;n.nodeValue=n.nodeValue.replace(/Dr\. Arvind Menon|Dr\. Arvind/g,'Dr. Meera Rao');}document.querySelectorAll('#personaBar button').forEach(b=>{b.textContent=b.textContent.replace(/Dr\. Arvind/g,'Dr. Meera Rao');});}

function focusedAgentView(){
 const step=S.step, tabs=step===3?['Capacity planning','Dual booking','Readiness']:['Dispatch','Exception handling','Doctor recovery'];
 const tab=(S.agentTabs||{})[step]||0, base=slotMinutes(S.slot)-25, op=arrivalPhase(), t=doctorTimes();
 const sg=STAGES[STEP_STAGE[step]];
 const btn=(label,action,disabled=false)=>`<button class="btn sm" data-fa-action="${action}" ${disabled?'disabled':''}>${label}</button>`;
 const trace=lines=>`<div class="fa-trace"><b>Execution trace · simulated</b>${lines.map(x=>`<div>${x}</div>`).join('')}</div>`;
 const x=S.agentModel||(S.agentModel={rate:10,staff:3,cycle:8,target:95,ds:3,chairs:6,hold:30,prep:5,pattern:'aligned'});
 const range=(k,l,min,max)=>`<label>${l}: <b>${x[k]}</b><input type="range" style="width:100%" min="${min}" max="${max}" value="${x[k]}" data-fa-model="${k}"></label>`;
 const ec=c=>ecModel(x.rate,x.cycle,c), need=Array.from({length:30},(_,i)=>i+1).find(c=>ec(c)>=x.target), rho=x.rate*x.cycle/60/x.staff;
 const times=x.pattern==='aligned'?[0,8,15,20,25,30,35,40,45,50,55,60,65,70,75,85,90,98,105,113]:[0,2,6,15,22,30,30,30,31,32,34,45,45,51,62,67,78,86,96,110];
 const c=Array(x.ds).fill(-x.prep),w=Array(x.chairs).fill(-x.prep);
 const waits=times.map(a=>{const i=c.indexOf(Math.min(...c)),j=w.indexOf(Math.min(...w));const start=Math.max(a,Math.max(a-x.prep,c[i],w[j])+x.prep);c[i]=start+x.cycle;w[j]=start+x.hold;return start-a+.75;});
 const sl=waits.filter(v=>v<=2).length*5;
 const metric=(v,l)=>`<div><strong>${v}</strong>${l}</div>`;
 const details=(id,title,body)=>`<details class="card fa-details" data-fa-detail="${id}" ${(S.agentOpen||{})[id]?'open':''}><summary>${title}</summary>${body}</details>`;

 let g={nodes:[],edges:[]}, controls='';

 if(step===3&&tab===0){
  g={nodes:[
    nd('n1','trigger','🏥','Hospital demand','100 OPD · 20 assisted · 4 staff · 8 chairs',0,1,'done'),
    nd('n2','model','📊','Erlang-C Staffing',`Recommended active staff: ${need||'30+'}`,1,0,'done'),
    nd('n3','model','📈','DES Capacity Sim',`Scenario service level: ${sl}% ≤ 2m`,1,2,'done'),
    nd('n4','human','✍️','Supervisor approves','3+1 standby staff; 6+2 chairs',2,1,'hitl'),
    nd('n5','rule','📅','Assisted calendar','Up to 3 assisted arrivals / 15 min',3,1,'done')
  ],edges:[ed('n1','n2'),ed('n1','n3'),ed('n2','n4'),ed('n3','n4'),ed('n4','n5')]};
  controls=details('ec','Erlang-C · interactive staffing model',`<div class="grid2">${range('rate','Assisted arrivals/hour',5,30)}${range('staff','Active staff',1,10)}${range('cycle','Escort + return (min)',5,20)}${range('target','Target service level (%)',80,99)}</div><div class="kpi four">${metric((rho*100).toFixed(1)+'%','Utilization')}${metric(rho>=1?'Unstable':ec(x.staff).toFixed(1)+'%','Pickup ≤ 2 min')}${metric(need||'30+','Recommended staff')}${metric(x.target+'%','Target')}</div><p class="muted">M/M/c benchmark; 45s pickup + 75s queue allowance. Assumes Poisson arrivals and sufficient chairs.</p>${Array.from({length:5},(_,i)=>i+1).map(n=>`<div class="fa-bar"><span>${n} staff</span><div><i style="width:${ec(n)}%;background:${ec(n)>=x.target?'var(--teal)':'#D4A15D'}"></i></div><b>${ec(n).toFixed(1)}%</b></div>`).join('')}`)+
   details('des','DES · interactive capacity scenario',`<div class="chips">${['aligned','cluster'].map(k=>`<button class="chip ${x.pattern===k?'sel':''}" data-fa-pattern="${k}">${k==='aligned'?'Scheduled arrivals':'Clustered arrivals'}</button>`).join('')}</div><div class="grid2">${range('ds','Planned staff',1,8)}${range('chairs','Planned chairs',2,15)}${range('prep','Preparation buffer (min)',0,10)}${range('hold','Chair occupancy (min)',15,60)}</div><div class="kpi three">${metric((waits.reduce((a,b)=>a+b,0)/20).toFixed(2)+'m','Mean pickup')}${metric(Math.max(...waits).toFixed(2)+'m','Longest pickup')}${metric(sl+'%','Within target')}</div><div class="fa-chart">${waits.map((v,i)=>`<div title="Patient ${i+1}: ${v.toFixed(2)} min"><i style="height:${v/Math.max(3,...waits)*100}%;background:${v<=2?'var(--teal)':'#D4A15D'}"></i><small>${i+1}</small></div>`).join('')}</div><p class="muted">20 synthetic arrivals; deterministic cycle and chair hold simulation.</p>`);
 }

 if(step===3&&tab===1){
  const wc=S.wheelchair;
  g={nodes:[
    nd('n1','trigger','📅','Doctor slot selected',`Dr. Arvind Menon · ${S.slot}`,0,1,'done'),
    nd('n2','decision','♿','Needs wheelchair?',wc?'Yes · Assisted':'No · Express',1,1,'done'),
    nd('n3','model','🗓️','Dual Resource Scheduler','Checks overlapping staff + chairs',2,0,wc?'done':'dim'),
    nd('n4','rule','⚡','Express QR Lane','Gate 2 · self check-in kiosk',2,2,wc?'dim':'done'),
    nd('n5','human','🤝','Caregiver Consent','Divya authorized for check-in & pay',3,1,'done'),
    nd('n6','end','🎫','Visit Pass #A-14',wc?'Gate 1 Assisted · C03 + W03 reserved':'Gate 2 Express Pass issued',4,1,'done')
  ],edges:[ed('n1','n2'),ed('n2','n3','Yes',!wc),ed('n2','n4','No',wc),ed('n3','n5','',!wc),ed('n4','n5','',wc),ed('n5','n6')]};
  controls=`<div class="info"><b>Dual-resource check:</b> Wheelchair assistance is only confirmed when <i>both</i> a concierge and a wheelchair are free in the arrival window (${arrivalSlot()}).</div>`;
 }

 if(step===3&&tab===2){
  const tl=S.gateTimeline||'booking', isAss=tl==='assigned'||tl==='ready', isRdy=tl==='ready';
  g={nodes:[
    nd('n1','trigger','⏰','Pre-arrival clock',tl==='booking'?'At booking':tl==='assigned'?fmtTime(base-10):fmtTime(base-5),0,1,'done'),
    nd('n2','rule','📋','Assign concierge & chair',isAss?'C03 + W03 assigned to #A-14':'Queued for T−10m assignment',1,1,isAss?'done':'active'),
    nd('n3','decision','🚦','T−5 min ready?',isRdy?'Ready at Gate 1':'Not yet T−5 min',2,1,isRdy?'done':'idle'),
    nd('n4','human','♿','Concierge at Gate 1','C03 positioned with W03',3,0,isRdy?'done':'idle'),
    nd('n5','rule','🛡️','Standby C04 on deck','Backup ready if C03 unavailable',3,2,isRdy?'done':'dim'),
    nd('n6','end','✅','Ready to receive','Zero waiting on arrival',4,1,isRdy?'done':'idle')
  ],edges:[ed('n1','n2'),ed('n2','n3'),ed('n3','n4','Yes',!isRdy),ed('n3','n5','Backup',!isRdy),ed('n4','n6','',!isRdy),ed('n5','n6','',!isRdy)]};
  controls=`<div class="card"><div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:8px"><b>Preview pre-arrival timeline:</b><div class="chips">${[['booking','At booking'],['assigned',fmtTime(base-10)],['ready',fmtTime(base-5)]].map(([k,l])=>`<button class="chip ${tl===k?'sel':''}" data-fa-time="${k}">${l}</button>`).join('')}</div></div></div>`;
 }

 if(step===4&&tab===0){
  const wc=S.wheelchair;
  g={nodes:[
    nd('n1','trigger','🔳','QR Gate Scan',S.qrScanned?'#A-14 verified at Gate':'Waiting for QR scan',0,1,S.qrScanned?'done':'active'),
    nd('n2','decision','♿','Assisted arrival?',wc?'Yes · Gate 1':'No · Gate 2',1,1,S.qrScanned?'done':'idle'),
    nd('n3','agent','📣','Dispatch Concierge',S.dispatch?`${S.dispatch.id} + W03 · ETA ${S.dispatch.eta}s`:'Pending QR scan',2,0,!wc?'dim':S.qrScanned?'done':'idle'),
    nd('n4','rule','⚡','Express Self Lane','Walk straight to Triage',2,2,wc?'dim':S.qrScanned?'done':'idle'),
    nd('n5','human','🤝','Pickup & Escort',op>=3?'Escorting to OPD':op===2?'Patient received':'Awaiting pickup',3,0,!wc?'dim':op>=3?'done':op>=1?'hitl':'idle'),
    nd('n6','end','🏥','OPD Handover',op===4?'Handed over to Triage ✓':'In progress',4,1,op===4?'done':'idle')
  ],edges:[ed('n1','n2'),ed('n2','n3','Yes',!wc),ed('n2','n4','No',wc),ed('n3','n5','',!wc),ed('n5','n6','',!wc),ed('n4','n6','',wc)]};
  controls=`<div class="chips">${!S.qrScanned?btn('Simulate QR scan','scan'):op<4?btn(!wc?'Confirm OPD arrival':op===1?'Confirm patient received':op===2?'Confirm escort started':'Confirm OPD handover','advance'):''}${op===4&&wc?btn('Confirm concierge returned','staff',S.staffReturned)+btn('Confirm wheelchair returned','chair',S.chairReturned):''}</div>`;
 }

 if(step===4&&tab===1){
  const backup=S.rejected.includes('C03');
  g={nodes:[
    nd('n1','trigger','⚠️','Resource exception',backup?'C03 unavailable':'Normal arrival · no exception',0,1,S.qrScanned?'done':'active'),
    nd('n2','decision','❓','C03 available?',backup?'No · Failover triggered':'Yes · Retain C03',1,1,S.qrScanned?'done':'idle'),
    nd('n3','agent','🔁','Select backup C04','Reassign W03 to standby C04',2,0,backup?'done':'dim'),
    nd('n4','rule','✅','Retain C03','45s ETA at Gate 1',2,2,backup?'dim':S.qrScanned?'done':'idle'),
    nd('n5','agent','📲','Notify Divya & Staff',S.dispatch?`${S.dispatch.id} / W03 · ETA ${S.dispatch.eta}s`:'Pending QR scan',3,1,S.dispatch?'done':'idle'),
    nd('n6','human','🤝','Verify pickup',S.pickup?'Pickup confirmed ✓':'Awaiting staff confirm',4,1,S.pickup?'done':S.dispatch?'hitl':'idle')
  ],edges:[ed('n1','n2'),ed('n2','n3','No',!backup),ed('n2','n4','Yes',backup),ed('n3','n5','',!backup),ed('n4','n5','',backup),ed('n5','n6')]};
  controls=`<div class="chips">${btn('Simulate C03 unavailable','exception',!S.wheelchair||op!==1||backup)}${!S.qrScanned?btn('Simulate QR scan','scan'):''}</div>`+
   trace(['[observe] '+(backup?'C03 unavailable':'No exception'),'[plan] '+(backup?'Backup C04':'Primary C03'),'[execute] '+(S.dispatch?S.dispatch.id+' · ETA '+S.dispatch.eta+'s':'Pending QR scan'),'[verify] '+(S.pickup?'Pickup confirmed':'Awaiting pickup')]);
 }

 if(step===4&&tab===2){
  const del=S.doctorDelay>0;
  const chLbl=S.doctorChoice==='cover'?'Covering Dr. Kavitha Rao':S.doctorChoice==='reschedule'?'Rescheduled':S.doctorChoice==='wait'?'Waiting for Dr. Arvind':'Awaiting patient choice';
  g={nodes:[
    nd('n1','trigger','🕐','Nurse Station delay',del?`+${S.doctorDelay} min delay active`:'On schedule',0,1,'done'),
    nd('n2','decision','❓','Delay > 0 min?',del?`+${S.doctorDelay} min`:'No delay',1,1,'done'),
    nd('n3','model','⏱️','Delay & Kiosk Broadcast',del?`Est. ${t.original} · Kiosk notice live`:'Not needed',2,0,del?'done':'dim'),
    nd('n4','agent','🤖','Service Recovery Agent',del?`Dr. Kavitha Rao ${t.alternative} (save ${t.saved}m)`:'Standby',3,0,del?'done':'dim'),
    nd('n5','human','📱','Divya chooses (Mobile)',del?chLbl:'No action needed',4,0,del?(S.doctorChoice?'done':'hitl'):'dim'),
    nd('n6','end','✅','Keep normal schedule','On time',2,2,del?'dim':'done')
  ],edges:[ed('n1','n2'),ed('n2','n3','Yes',!del),ed('n3','n4','',!del),ed('n4','n5','',!del),ed('n2','n6','No',del)]};
  controls=`<div class="card" style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:10px"><label style="font-weight:700;font-size:.9em">Simulate Nurse Station delay: <select data-fa-delay style="margin-left:6px;padding:5px 9px;border-radius:8px;border:1.5px solid var(--line);font:600 13px Inter">${[0,15,30,45,60].map(n=>`<option value="${n}" ${S.doctorDelay===n?'selected':''}>${n?n+' minute delay':'On schedule'}</option>`).join('')}</select></label><span class="muted" style="font-size:.85em">Syncs live with Nurse Station, Divya's Phone &amp; Lobby Kiosk</span></div>`;
 }

 $('#stage').innerHTML=`
  <div class="ag">
    <div class="ag-head">
      <div>
        <span class="stage-chip" style="--c:${sg.color}">Stage ${STEP_STAGE[step]+1} · ${sg.name}</span>
        <h3>${step===3?'Visit Pass: capacity, reservation & readiness':'Arrival: dispatch, exception failover & doctor recovery'}</h3>
        <p>Live horizontal agent graph · shared with Demo &amp; interactive models below</p>
      </div>
      <div class="chips">${tabs.map((l,i)=>`<button class="chip ${i===tab?'sel':''}" data-fa-tab="${i}">${l}</button>`).join('')}</div>
    </div>
    ${graphHTML(g)}
    ${controls}
    ${legendHTML()}
  </div>`;
 fitGraphs(); requestAnimationFrame(fitGraphs);

 document.querySelectorAll('[data-fa-tab]').forEach(b=>b.onclick=()=>{(S.agentTabs||(S.agentTabs={}))[step]=+b.dataset.faTab;render();});
 document.querySelectorAll('[data-fa-detail]').forEach(b=>b.ontoggle=()=>{(S.agentOpen||(S.agentOpen={}))[b.dataset.faDetail]=b.open;});
 document.querySelectorAll('[data-fa-model]').forEach(b=>b.onchange=()=>{x[b.dataset.faModel]=+b.value;render();});
 document.querySelectorAll('[data-fa-pattern]').forEach(b=>b.onclick=()=>{x.pattern=b.dataset.faPattern;render();});
 document.querySelectorAll('[data-fa-time]').forEach(b=>b.onclick=()=>{S.gateTimeline=b.dataset.faTime;render();});
 document.querySelectorAll('[data-fa-action]').forEach(b=>b.onclick=()=>{
  switch(b.dataset.faAction){
   case 'scan':arrivalScan();return;
   case 'advance':if(!S.wheelchair||op===3)S.handover=true;else if(op===1)S.pickup=true;else if(op===2)S.escort=true;break;
   case 'exception':S.rejected.push('C03');dispatchNow();break;
   case 'staff':S.staffReturned=true;break;
   case 'chair':S.chairReturned=true;break;
  }
  render();
 });
 const delay=document.querySelector('[data-fa-delay]');
 if(delay)delay.onchange=()=>{S.doctorDelay=+delay.value;S.queueAlert=S.doctorDelay===15?'emergency':S.doctorDelay>0?'doc_late':'normal';S.delayDismissed=false;if(!S.doctorDelay)S.doctorChoice=null;else S.qrScanned=true;render();};
}
