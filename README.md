# ClaudeFit

**Live app:** https://fat2fit-fab721.gitlab.io

v6.2.0 · personal training & nutrition tracker

ClaudeFit is a single-file app that stores everything on your own device (browser localStorage). No account, no server. Back up regularly: Settings → Export.

## Getting started

- Open **⚙️ Settings → Profile** and set your name, weight target, calorie range and **Claude API key** (needed for AI food logging, plan ✨ estimates and the AI coach).
- Set your current **FTP** and **Z2 target** in Profile too. The monthly targets card reads them.
- The top bar has four screens: 🏠 Home, 🏋️ Gym, ⏱️ Progress, ⚙️ Settings. The 🚴 Z2 link opens your Zone-2 trainer app.

## Home: your daily screen

Home is built for logging. **Graphs**, each **gym round** and the **Morning session** always start folded, so you open only what you need.

### Date bar (◀ ▶) and "time travel"

One date bar controls the whole page. Go back to fix an old day, or forward up to **10 days** to plan. On another day the greeting becomes **"Welcome time traveller!"** with the weekday and date, and the check-in saves to **that** day. Future days turn **purple** ("PLANNING"): you can plan, not log. **← Today** brings you back.

### Morning check-in

Enter **weight** and **resting HR**, set **mood** and **readiness**, tap **Save**. Below it, three sport buttons (🚴 🏊 🏃) open a quick sheet for minutes and session type (Z2 / Interval / Threshold / Long). Z2 minutes feed the weekly Zone-2 chart.

### 🍽️ Today: food

- **Meal number (1-5):** Breakfast, Lunch, Snack, Dinner, Evening. Pick the number first. Everything you add goes into that meal. The line beside it shows the meal's **plan** and what you **ate**.
- **AI composer:** type what you ate (e.g. "salmon with rice") or attach a photo, then tap **Log**. Claude estimates calories and macros.
- **Buttons:** **😈 Bad food**, **📋 Planned** (double width: logs exactly what you planned for the chosen meal; greyed out if nothing is planned), **🍗 Protein plate**, **🍝 Big carb meal**, **🥡 Takeout**.
- **Quick register:** type kcal / P / C / F by hand for anything else or for backfilling.
- **Edit a logged meal:** tap it to change its time or meal number, **📅 Move** it to another date, or **🗑 Delete** it.
- **Meal times:** a logged meal takes its meal number's set time: 1 Breakfast 06:00, 2 Lunch 11:00, 3 Snack 14:30, 4 Dinner 17:30, 5 Evening 20:00. Changing a meal's number moves its time too. You can still edit the time by tapping the meal.
- The day's **target** is shown in the card header. It is set by the activity planned for that day (see Meal plan).

### 🏋️ Today: gym

On gym days the card shows your session in **rounds** (Round 0 fresh, Rounds 1-3, then Finish). Each round starts **folded** with its % done; tap to open it.

- Tap a set dot to log it. The **rest timer** starts. Enter weight and reps (last session is shown as a hint).
- Each exercise has a **feel emoji**, an **effort** marker and a **💬 note**. These feed the body map. After each round a quick check-in asks how each muscle felt.
- **✋ Stopped early:** stop an exercise part-way and record why (twinge, pain, fatigue, equipment, other), where and how bad. Done sets are kept, and a stopped session is never read as a reason to go heavier.
- **🔁 Swap** changes an exercise for that day. New exercises are AI-tagged with muscles and saved.
- The row of icons above the rounds switches the session type (scheduled, full body, quick, upper, ride, rest).
- **Deload week** card: drops loads to about 60% and keeps sets the same. Tap **End deload** when done.

### ☀️ Morning session

Sits above the gym card. Open it and pick today's session, like the gym picker. The app remembers your last choice.

- **📋 My routine:** the mobility and core routine (it used to be the evening protocol). Lift days get core plus one **slow RDL set** (60 kg, to failure, about 15 reps) and no wrist extension holds. Non-lift days add slow-loading when you did none the day before. Tick items off; **Rules** lists the pain and breathing guidelines.
- **💊 GMB Vitamin** (about 20 min) and **🐻 GMB Elements** (about 45 min): just one **Done** button, nothing else to log. Vitamin shows which session you're on (of about 50).
- **🦵 Higher Kicks:** GMAU's free *30 Days to Higher Kicks* program (Adam Gerrald). Shows only today's day: tick each stretch or kick, then **Done day N**. Rest days (4, 8 … 28) just need Done. Links to the video, the PDF guide (pictures of every stretch) and the GMAU page.
- **🏋️ Bar work:** front squat, RDL, military press and standing row with the light bar. Unchanged in v6.0.0; the light press here is practice for the heavy one.

### 📊 Graphs

Calorie intake for recent days. Each bar has a **black tick = that day's target**. Green is on target (within ±150 kcal), blue is under, red is over.

## 🗓 Meal plan (side bar)

Tap the dark **🗓 PLAN** tab on the right edge of any screen. The plan opens in a side bar; **✕** closes it.

- **Week table:** each day's **target**, **plan**, **eaten** and the difference (Δ). The icons show planned → actual activity. Tap a day to plan it; Home follows to that day. **‹ wk / wk ›** move a week, **Today** jumps back.
- **Day table:** five meals with plan, eaten and Δ. Tap a plan cell (or **✎**) to edit: choose a preset, or type a meal and tap **✨** to estimate calories and macros, then **Save**. **🗑 Clear plan** removes it.
- **Colours:** <span style="color:#3a8c5c">green</span> on plan, <span style="color:#c8352e">red</span> over, <span style="color:#3b6b9d">blue</span> under. For today, the difference counts only the meals already eaten ("so far").
- **Target:** your calorie range midpoint plus the day's activity (Lift +250, Dog run +150, Ride 1hr +450, Ride 2hr +900, Full recovery +0). If you change the day on Home (🏋️ ⚡ 💪 lift, 🚴 cardio, 💤 rest), the target follows: lifting = base + Lift (+ Dog run if scheduled), cardio = base + the day's ride (or Ride 1hr) + Dog run, rest = base only. **📋 Default** goes back to the schedule. Tap the target to override it for one day; **reset to auto** undoes that.
- **⭐ Default day:** every day without its own plan uses your default meals: 1 protein shake + slice of bread (219), 2 protein plate (400), 3 cheese + bread (400), 4 big carb meal (600), 5 protein shake with milk (235) = 1,854 kcal. Editing any meal turns that day into its **own plan** (the other meals stay). **↺ Back to default** undoes it, **⭐ Make this my default** saves the day as your new default, and **Reset default to start meals** goes back to the list above. Days before you started using defaults stay empty.
- **Copy this plan to** the next day, next week, or all default days this week.
- Editing the plan never changes what you logged. Log what you really ate on Home.
- Plans cover 10 days back and 10 days ahead.

## Gym tab (🏋️)

- **📅 History:** every session you logged, newest first. Tap a day to see rounds, weights, feel flags and notes. Range: 14 / 30 / 90 / all days.
- **📋 Plan:** the lift pattern (Mon, Wed, Fri), the Full Body, Quick and Old Upper routines, and the weekly aerobic pattern (MAF ≤130 bpm).
- **💪 Exercises:** muscle tags used by the body map. Only needed to correct a wrong tag.

### Full Body routine (v6.0.0: shoulder focus until April/May 2027)

1.  **Military Press** (barbell, standing), Round 0: 2–3 × 6–10, stop 1–2 reps short of failure. When all sets reach 10 clean reps, the app tells you to add 2.5 kg next session. Cue: *brace hard, no leaning back; if your lower back is tired, press seated.*
2.  **Bulgarian Split Squat** (or 🔁 Leg Press) with the side plank with top-leg raise.
3.  **Back Extension + Face Pulls.** Back extensions stay; RDL returns as a main lift in the spring leg-focus phase.
4.  **Weighted Pull-ups + pull-up ladder.**
5.  **Lateral Raises** (drop set), now the finisher.
6.  **Dead Bugs.**

**Quick routine:** pull-ups rotate to Military Press or Press-ups (🔁 on the day). **Old Upper** is unchanged.

## Progress (⏱️)

- **🎯 Monthly targets:** this month's weight / FTP / Z2 target against where you are now.
- **🧠 AI Coach feedback:** pick 7 / 14 / 30 days and get coaching that weighs energy, mood, recovery, training, nutrition and joint flags against your goals.
- **Charts:** body map, weight trend, calorie intake (with per-day targets), calorie heat-map calendar, W/kg and weekly Zone-2.
- **🚴 Bike by week:** tap a week to see its rides, and a ride with 📈 for its power and heart-rate chart.

## Settings (⚙️)

- **Profile:** name, weight target, calorie range, W/kg goals, FTP, Z2 target, API key, Z2 app link.
- **Ingredients:** your own foods for the plate builder.
- **Export:** **💾 Copy backup**, **⬇️ Download file**, **📂 Restore**, and text exports (Gym, Food, Plan, Full JSON) to paste into a chat. The meal plan is included in backups.
- **Manual** and **Dev Notes**: short in-app help and change notes.

## Rides from Z2 CTRL

- In Z2 CTRL, open **History** and tap **🏋️ Send all rides to ClaudeFit** (or **Send to ClaudeFit** after a ride). ClaudeFit opens and shows how many rides were saved. Sending again never makes doubles.
- Each ride brings its date, minutes, EF, average watts and HR, and its note (✎ on the ride in Z2 History).
- The AI coach reads these rides, and a day you rode but didn't confirm on Home counts as a cardio day.

## Good to know

- Older days are judged against your *current* weekly activity pattern, so very old bars may change colour if your routine has changed.
- If a day has meals logged without a meal number, they show as "Other" in the plan. Open the meal on Home and pick a number to place it.

Everything lives in your browser. Clearing site data erases it, so keep backups. Storage keys stay the same across versions, so existing data carries over when you upload a new version.

---

## For developers

- `src/claudefit-src.html` — the editable source (JSX, compiled by Babel in the browser when opened directly).
- `index.html` — the built app (JSX precompiled, source embedded as inert text). Build: `node tools/build.cjs src/claudefit-src.html index.html`.
- `tools/extract.cjs` — pulls the source back out of any built `index.html`.
- `tests/` — Playwright checks used before each release.
- `.github/workflows/sync-to-gitlab.yml` — on every push that changes `index.html`, copies it to GitLab (`burglar_or_burger/fat2fit`), which serves the app. Needs the `GITLAB_TOKEN` Actions secret. Only `index.html` is replaced on GitLab.

GitHub Pages is switched off for this repo on purpose: the app's data lives in the browser storage of the GitLab address.
