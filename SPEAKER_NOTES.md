# OPD 2030 (CareFlow) — 15-Minute Team Speaker Script

> **Team Lineup (5 Speakers × 3:00 Sharp)**
> 1. **Dhanashree** (`0:00 – 3:00`) — Intro & Stage 1: Booking
> 2. **Sandhya** (`3:00 – 6:00`) — Stage 2: Check-In, Wayfinding & Arrival Ops
> 3. **Jahnavi** (`6:00 – 9:00`) — Stage 3: Triage, Safety & Nurse Station Queue Control
> 4. **Vignesh** (`9:00 – 12:00`) — Stage 4: Doctor Cabin, Paper Pad & Lab Loop
> 5. **Ashish** (`12:00 – 15:00`) — Stage 5: Pharmacy, Home Care, Impact & Rollout

> **Golden Rules**
> - **Don't read the slide.** The audience can read the numbers in 2 seconds—tell the *human story* behind them.
> - **Use 1 laptop driver.** One person clicks `→`, `D`, `A`, and `P` while the active speaker stands up front with full eye contact.
> - **Hard stop at 3:00.** Aim to pass the mic at **2:50** so the team finishes right at **15:00**.

---

## 1. Dhanashree · Introduction & Stage 1: Booking (0:00 – 3:00)
**Covers:** Slides 1–5 · Demo Steps 1–2 · Agent View Step 2

| Time | Screen / Action | What to Say (Plain Storytelling) |
| :--- | :--- | :--- |
| **0:00 – 0:25** | **Slide 1** *(Title)* | *"Good afternoon, everyone. Think about the last time you took a parent or grandparent to a hospital. You spent a whole morning there—just for a few minutes with the doctor. That's the problem our team set out to solve with CareFlow."* |
| **0:25 – 0:50** | **Slide 2** *(Problem & Study)* | *"Indian hospitals don't have a doctor problem—every department works fast on its own. The real breakdown happens in the spaces between them, where sick patients carry paper from counter to counter. We studied a thousand real outpatient visits, and published Indian hospital research backs up the exact same story: almost the entire visit is spent waiting, not getting treated."* |
| **0:50 – 1:15** | **Slide 3** *(Our Vision)* | *"So we asked a simple question: what if the hospital prepared around the patient, instead of the patient chasing the hospital? By combining AI, Agentic AI, and analytical models quietly in the background—while keeping doctors and nurses firmly in charge—we can turn this maze into a calm journey. Let's follow seventy-two-year-old Raghavan and his daughter Divya through their visit, seeing both the family's side and the hospital's side."* |
| **1:15 – 1:45** | **Slide 4 → Slide 5** *(Stage 1 Problem & Solution)* | *"It starts at 9 AM in Chennai. Raghavan has a mild fever and feels dizzy. Divya is juggling work and trying to book a visit—only to hit long English forms and confusing phone menus. Many families give up, and for the hospital, too many people pile into the same morning hours or don't show up at all. With CareFlow, Divya just speaks in her local language. The system never diagnoses—if anything is unclear, a nurse steps in—and if her doctor is full, it never silently switches doctors."* |
| **1:45 – 2:45** | **Click `Live Demo: Booking`**<br>• Tap Divya's replies & switch Language to **தமிழ்** or **हिन्दी**<br>• Flip to **Front Desk Admin**<br>• Step 2 → click **`Test: 10/10 Roster Full`** → pick Option A<br>• Press **`A`** for 5 seconds | *"Watch how calm this is. Divya chats in her own language, mentions his dizziness, and requests a wheelchair. Flip behind the scenes to Front Desk Admin—the hospital already sees Raghavan's details and wheelchair request before they even leave home. And if Dr. Arvind is completely booked today, watch what happens: no dead end, no silent doctor swap—Divya gets three honest choices. Hit Agent View, and you can see that exact safety decision lighting up live."* |
| **2:45 – 3:00** | **HANDOFF → Sandhya** *(Press `P` → Slide 6)* | *"Divya has her digital pass and a wheelchair waiting at Gate 1. **Sandhya**, take us through what happens the moment they arrive at the hospital."* |

---

## 2. Sandhya · Stage 2: Check-In, Wayfinding & Arrival Ops (3:00 – 6:00)
**Covers:** Slides 6–7 · Demo Steps 3–4 · Agent View Steps 3–4

| Time | Screen / Action | What to Say (Plain Storytelling) |
| :--- | :--- | :--- |
| **3:00 – 3:30** | **PICKUP + Slide 6** *(Stage 2 Problem)* | *"Thanks, **Dhanashree**. Getting to the hospital gate with an elderly parent is often the most stressful part of the day. You stand in a registration line holding papers, you don't know where the accessible washroom or lounge is, and a dizzy senior ends up waiting in the exact same queue as someone here for a five-minute refill. That's when frustrated families walk out before even seeing a doctor."* |
| **3:30 – 4:00** | **Slide 7** *(Stage 2 Solution)* | *"Our fix is simple: make them feel safe and guided before they even step inside. Behind the scenes, our staffing and capacity models plan concierges and wheelchairs ahead of time, while K-Means separates quick visits from senior visits. At the gate, one QR scan skips registration, dispatches a wheelchair, and puts live directions right on Divya's phone and the lobby kiosk."* |
| **4:00 – 5:40** | **Click `Live Demo: Gate Check-In & Live Map`**<br>• Briefly show **Step 3 (`Gate Concierge Desk`)** pre-arrival timeline + **`🧭 Directions`** *(Washroom / Canteen / Gate 1 vs 2)*<br>• On **Step 4 (`Gate & Queue Admin`)**, click **`Confirm QR check-in`** *(shows live concierge `C03` + wheelchair `W03`)*<br>• Press **`A`** → flash **`Capacity planning`** *(Erlang-C / DES)* & **`Exception handling`** *(backup `C04` failover)* | *"Let's see how both sides stay in sync. On the Visit Pass, Divya always has an 8-destination Directions guide—whether she needs the accessible washroom, canteen, or Gate 1 wheelchair entrance. Behind the scenes on Gate & Queue Admin, the moment Divya scans her QR pass, concierge C03 and wheelchair W03 are dispatched automatically—tracking every step from pickup to OPD handover. Hit Agent View, and you can see the real analytical models powering this: Erlang-C and Discrete Event Simulation plan our staff and wheelchairs, and if concierge C03 is suddenly unavailable, the agent automatically fails over to backup C04 so Raghavan is never left waiting."* |
| **5:40 – 6:00** | **HANDOFF → Jahnavi** *(Press `P` → Slide 8)* | *"Raghavan bypassed the registration line completely and is now rolling calmly into triage. **Jahnavi**, how do we protect him and keep the queue moving smoothly?"* |

---

## 3. Jahnavi · Stage 3: Triage, Safety & Nurse Station (6:00 – 9:00)
**Covers:** Slides 8–9 · Demo Step 4 (`Triage Nurse`, `Nurse Station`, `Divya`, `Lobby Kiosk`) · Agent View Step 4

| Time | Screen / Action | What to Say (Plain Storytelling) |
| :--- | :--- | :--- |
| **6:00 – 6:30** | **PICKUP + Slide 8** *(Stage 3 Problem)* | *"Thanks, **Sandhya**. At triage, families usually hit the same frustration all over again—repeating the whole story from scratch while digging through a thick folder of old prescriptions. When you're stressed in a noisy lobby, it's easy to forget one of Dad's daily pills. And in our study, seniors were nearly three times more likely to arrive with missing medicine history—while most caregivers were far more comfortable speaking their local language."* |
| **6:30 – 7:00** | **Slide 9** *(Stage 3 Solution)* | *"Our rule here is: tell us once, never twice. Everything Divya shared at home—his symptoms, his daily BP pill, and his language—is already waiting on the nurse's tablet. And if anything delays the clinic, the nurse can inform every waiting family honestly in one tap."* |
| **7:00 – 8:40** | **Click `Live Demo: Triage`** *(opens **`🩺 Triage Nurse`**)*<br>• Tap **`+`** on **BP Systolic** up to `180` *(Red Flag)* → click **`Save Vitals & Sync to Cabin 04`**<br>• Switch to **`👩‍⚕️ Nurse Station`** → click **`🕐 Doctor Delayed (+30m)`**<br>• Click **`View on Divya's Phone →`** *(show clean focused 3-option delay panel, pick an option)* & flash **`Lobby Kiosk Display`**<br>• Press **`A`** for 5s *(Doctor recovery graph)* | *"Here is the nurse's tablet—zero repeat questions, home symptoms and Amlodipine are already loaded. We intentionally used plain clinical range rules here, not AI guessing: bump BP into a danger zone and it immediately flags red for the doctor—a safety flag, never a diagnosis. Now switch to the Nurse Station. Suppose Dr. Arvind gets delayed on a procedure: one tap broadcasts it everywhere. Flip to Divya's phone—zero clutter, just one calm card giving her three real choices: see another doctor, reschedule, or wait. And on the Lobby Kiosk, a generic apology notice tells everyone in the room they can adjust on their phones. Agent View shows that live recovery loop."* |
| **8:40 – 9:00** | **HANDOFF → Vignesh** *(Press `P` → Slide 10)* | *"Raghavan's symptoms, live vitals, and daily BP pill are now sitting on Dr. Arvind's screen—no plastic folder needed. **Vignesh**, take us inside Cabin 04."* |

---

## 4. Vignesh · Stage 4: Doctor Cabin, Paper Pad & Lab Loop (9:00 – 12:00)
**Covers:** Slides 10–11 · Demo Steps 5–7 · Agent View Steps 6–7

| Time | Screen / Action | What to Say (Plain Storytelling) |
| :--- | :--- | :--- |
| **9:00 – 9:35** | **PICKUP + Slide 10** *(Stage 4 Problem)* | *"Thanks, **Jahnavi**. For Raghavan, Dr. Arvind is his first doctor today—but for Dr. Arvind, Raghavan might be his twentieth patient before noon. We forget the mental fatigue on doctors too: nearly three-quarters report burnout from clerical paperwork. Before even examining Raghavan, the doctor has to flip through old folders and vitals. Most Indian doctors don't type during a busy clinic—they want eye contact and their paper pad. So nurses scan pads into plain unsearchable PDFs, paperwork takes longer than the exam, stock-outs surprise families downstairs, and positive lab results force seniors right back into a second waiting line."* |
| **9:35 – 10:15** | **Slide 11** *(Stage 4 Solution)* | *"So we didn't force Dr. Arvind onto a keyboard. Before examining, he sees old history, Raghavan's own-word symptoms, live vitals, an AI summary, and a local Dengue cluster alert. After examining, Nurse Meera snaps one photo of the pad—converting handwriting into digital data, checking live pharmacy stock inside the room, flagging safer doses privately, guiding Divya straight to Lab or Pharmacy, and alerting the government anonymously if Dengue turns positive so future patients are protected too."* |
| **10:15 – 11:45** | **Click `Live Demo: Doctor & Lab`**<br>• Step 5: point to **`✨ AI Clinical Summary`** *(protects doctor from info overload)*, expand **`Earlier Diagnoses`**, **`Last Visit`**, or **`Scans & X-Ray`**<br>• Step 6: **`Take Photo & Read Pad`** → **`Swap to Betahistine`** → **`Approve`** → flip to **Pharmacy & Lab Desk**<br>• Step 7: on **`Lab Tech`**, click **POSITIVE** → switch to **`Dr. Arvind`** *(show **Update Medicines** OR **Recommend Admission**)* → **`Approve`**<br>• Press **`A`** for 5s | *"Look at Dr. Arvind's brief—that exact high BP Jahnavi just recorded is already flagged in red, his Sulfa allergy is right at the top, and earlier diagnoses or his last visit expand in one click—alongside a neighborhood Dengue alert. Dr. Arvind writes on his normal pad. Nurse Meera snaps one photo—the AI reads the handwriting, spots the out-of-stock brand downstairs, offers a one-tap generic swap, and runs a private dose check inside the hospital so no patient data ever leaves. One tap to approve, and both Pharmacy and Lab receive the orders immediately. Two hours later, Lab Tech Karthik enters a positive Dengue result and submits the anonymous government report. On Dr. Arvind's own screen, he can either recommend inpatient admission if risk is high, or update the medicines remotely in one tap—zero second queue. Agent View shows every safety gate requiring the doctor's sign-off."* |
| **11:45 – 12:00** | **HANDOFF → Ashish** *(Press `P` → Slide 12)* | *"Dr. Arvind never touched a keyboard, the stock issue was solved inside the room, and the lab update happened remotely. **Ashish**, how does Raghavan get his medicines and go home with a clear plan?"* |

---

## 5. Ashish · Stage 5: Pharmacy, Home Care, Impact & Rollout (12:00 – 15:00)
**Covers:** Slides 12–16 · Demo Steps 8–10 · Agent View Steps 8 & 10

| Time | Screen / Action | What to Say (Plain Storytelling) |
| :--- | :--- | :--- |
| **12:00 – 12:30** | **PICKUP + Slide 12 → Slide 13** *(Stage 5 Problem & Two Choices)* | *"Thanks, **Vignesh**. Even after the consultation is over, the waiting isn't. Divya still has to queue for medicines—and if a brand is unavailable, she may need another stop while the hospital misses a chance to fill the prescription in-house. With CareFlow, one signed prescription gives Divya two honest choices: pick up a prepared bag at Counter P-14 while Raghavan stays seated, or buy outside and still keep the exact same care plan and follow-up."* |
| **12:30 – 13:40** | **Click `Open pharmacy demo`** *(Step 8 Pharmacist)*<br>• Show neither choice pre-selected → press **`A`** *(Waiting for Divya's choice)* → press **`D`**<br>• Click **`Pick up here`** → flip to **Divya's phone** → **`Simulate UPI payment`**<br>• Toggle **`Buy outside`** *(no hospital payment)* → **`View home care plan`** (Step 9)<br>• Tap **`Worse`** → **`View nurse desk`** *(Review needed)* → **`See impact`** (Step 10) | *"Watch how transparent this is. Neither option is forced or pre-selected. If Divya picks up here, the pharmacist prepares the bag while Raghavan rests, and she completes payment in one tap. If she chooses to buy outside, there is zero hospital pharmacy charge—and she never loses her care plan. On Step 9, the exact same signed plan and Day-3 check-in live in both the App and WhatsApp, in her local language. If she reports 'Worse', look at the Nurse Desk: it flags 'Review needed' so a real nurse decides the next step—no unverified promises."* |
| **13:40 – 14:35** | **Press `P` → Slide 14** *(Pharmacy Impact)*<br>**→ Slide 15** *(All 5 Stages Impact & Progressive Rollout)* | *"Across our merged thousand-visit simulation, pharmacy wait times drop sharply and more families choose to fill prescriptions in-house. Zoom out across all five stages—not pharmacy alone—and patients save almost half their visit time while average doctor exam time stays completely untouched. For a mid-sized hospital, those gains model to a payback of just a few months—and rather than a risky big-bang launch, we validate both clinical safety and financial return honestly through a progressive A/B rollout: a four-week pilot in one wing, safety gates with instant rollback to paper, and a live guardrail dashboard before scaling."* |
| **14:35 – 15:00** | **Slide 16** *(Team Close)* | *"We started with four minutes of care and ninety minutes of waiting. With CareFlow, it's four minutes of care—and home in under an hour. Raghavan is resting comfortably. Divya has his medicines, a clear plan in her language, and a nurse one tap away. Same doctors. Same paper pad. Time given back to every family. Thank you—we're happy to take your questions."* |
