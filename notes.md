# Build notes — One-Line Memecoin Pitch (u-ninetynine99-n-one-line-memecoin-pitch-49a12b45)

## Field study
- Leaderboard at build time (2026-12-08 07:10 WIB): **empty** (0 entries) — built immediately, no field to study.
- Winner forensics (one-liner formats, from entered.json): winners are CONCRETE + SPECIFIC with a
  surprise second beat (exact details, escalation); crisp phrasing is the whole game. Generic
  premises with flat endings finish at the bottom (e.g. rank 3919/4401, 3245/4348).
- Winner-method rule: adopt the winners' method — a specific everyday image, a name that IS the
  joke, and a second beat that escalates it.

## Candidates (all 1–160 chars, checked)
1. VOICEMAIL (119): "VOICEMAIL: the coin that never picks up — it just lets your money leave a message after the beep, and never calls back."
2. DOORBELL (123): "DOORBELL: the memecoin that rings once, runs away, and leaves your portfolio standing on the porch wondering who was there."
3. PARKINGCOIN (121): "PARKINGCOIN: the memecoin that charges you by the hour just to sit there — leave it overnight and it tows your portfolio."
4. ELEVATOR (125): "ELEVATOR: the memecoin that only goes up — it has no down button, no stairs, and a sign that says 'out of order' since March."
5. MEETINGCOIN (112): "MEETINGCOIN: the memecoin that could have been an email — instead it's a token, and you're still in the meeting."
6. LAUNDRYCOIN (124): "LAUNDRYCOIN: the memecoin that eats one sock from every pair — you never notice until your portfolio comes out of the dryer."
7. RECEIPT (143): "RECEIPT: the memecoin that proves you were here — it itemizes every bad decision, charges a restocking fee, and never lets you return anything."
8. NAPKIN (117): "NAPKIN: the memecoin you scribble your million-dollar idea on at dinner — then use to wipe your mouth and throw away."
9. CHARGER (115): "CHARGER: the memecoin that only gains value while plugged in — unplug it and it dies by noon, just like your phone."
10. QUEUECOIN (107): "QUEUECOIN: the memecoin you wait in line for — by the time you reach the front, the price has already left."

## Name-collision checks (judge criterion 5: no name already in circulation)
- REJECTED before dueling: SNOOZE ($SNOOZE, live Solana token) and REGRET ($REGRET, live Solana
  token, ~$9.5K mcap) — both exist as real memecoins.
- DOORBELL, LAUNDRYCOIN, RECEIPT also exist as dead pump.fun tokens (1–3 holders, no liquidity)
  — kept as candidates but penalised on freshness.
- VOICEMAIL and PARKINGCOIN: no token found in web search — cleanest on criterion 5.

## Pairwise duel (judge brief criteria, in order)
- VOICEMAIL beats DOORBELL: tighter name-pitch coupling ("leave a message after the beep" only
  works for a voicemail); DOORBELL also carries a live-token collision.
- VOICEMAIL beats PARKINGCOIN: "leave a message after the beep" is a universally known phrase
  with a harder second beat ("never calls back"); PARKINGCOIN's setup ("charges by the hour")
  is flatter.
- VOICEMAIL beats ELEVATOR: ELEVATOR leans on "only goes up", a crypto cliché — weaker on
  freshness (criterion 5).
- VOICEMAIL beats MEETINGCOIN: "could have been an email" is a well-worn meme phrase — weaker
  on freshness.
- VOICEMAIL beats LAUNDRYCOIN / RECEIPT: both strong, but both names exist as live tokens;
  VOICEMAIL is cleaner and its "never picks up / never calls back" double beat lands in one read.
- VOICEMAIL beats NAPKIN / CHARGER / QUEUECOIN: single-beat or thinner escalation; VOICEMAIL
  has two beats (beep + never calls back) in the same sentence.

## Winner
**VOICEMAIL** — 119 chars. Rationale: every beat of the pitch is a property of a voicemail
(name and pitch need each other); the joke lands on the first read; the name is one common word,
strange as a coin, easy to repeat the next day; it reads as a straight-face pitch with a mock
use case; and the angle is fresh (no dog/moon/rug/HODL) with no coin of that name in circulation.

## Submission status — BLOCKED at repo creation (2026-12-08 ~07:25 WIB)
- Local build complete and verified: main.ts runs, entry.txt byte-exact (121 bytes / 119 chars).
- Local git commit: `d4aefe2` ("VOICEMAIL — one-line memecoin pitch entry"), branch main.
- `github push-files` failed: repo does not exist yet (404 — push_files cannot create a repo).
- `github call-tool create_repository` failed: **403 Resource not accessible by integration**
  (POST https://api.github.com/user/repos). The GitHub connector cannot create repos.
- Per the build brief: STOPPED before repo creation — no other route improvised.
- NEXT STEP (for the parent/main agent): create the public repo
  `imnotripper/u-ninetynine99-n-one-line-memecoin-pitch-49a12b45` via the cloud browser
  (signed in as @imnotripper), then re-run push-files with the same paths, set repo About
  (Website https://make.fun/bounty/u-ninetynine99-n-one-line-memecoin-pitch-49a12b45,
  topic makefun), then bundle + kit check + submit. Deadline 07:00 WIB 9 Dec 2026.
- NOT submitted. No submission_id, no claim code. Judge q not yet scored (entry-judge skips
  this slug until the repo exists in entered.json).

## Self-review vs RULES.txt
- Gate: /output/entry.txt, UTF-8, 1–160 chars, not whitespace-only — winner is 119 chars.
- main.ts runs on Node 22 (grader runs Node 22.23.4); writes /output/entry.txt, creates the
  dir if missing, and self-checks the 1–160 char gate before writing. Verified locally:
  ran `node main.ts`, entry.txt matches the pitch byte-for-byte (121 bytes / 119 chars).
- Deliverables: main.ts at repo root, MIT LICENSE with SPDX line, .makefun/owner.json with the
  payout wallet, README with the 3 live badge lines + bounty link.
- Originality: line never submitted before (checked entered.json — no prior VOICEMAIL or
  memecoin-pitch line from us; our past one-liners are jokes/excuses on other topics).
