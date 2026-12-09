/* ============================================================================
   DEMO INTRO (step 0)
   ============================================================================ */
function step0Story() {
  desk('OPD 2030 • Live Demo', 'One patient. One visit. Start to finish.', `
    <div class="intro">
      <h2>Meet Raghavan, 72, and his daughter Divya.</h2>
      <p class="muted" style="margin:0;max-width:60ch">Fever for two days, a little dizzy, and a daily BP pill. Divya prefers her local language and carries a thick folder of old papers.</p>
      <div class="who">
        <span>1 · Booking</span><span>2 · Check-In &amp; Queue</span><span>3 · Triage &amp; Safety</span>
        <span>4 · Doctor &amp; Lab</span><span>5 · Pharmacy &amp; Impact</span>
      </div>
      <button class="btn" id="startDemo">Start the visit →</button>
    </div>`);
  $('#startDemo').onclick = () => { S.step = 1; render(); };
}
