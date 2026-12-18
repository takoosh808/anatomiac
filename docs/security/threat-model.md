# Threat model - Anatomiac

**Last updated:** 2026-12-18  **Author:** Travis Takushi  **Reviewer:**

References (read first):
- OWASP Threat Modeling Cheat Sheet: https://cheatsheetseries.owasp.org/cheatsheets/Threat_Modeling_Cheat_Sheet.html
- Microsoft STRIDE categories: https://learn.microsoft.com/en-us/azure/security/develop/threat-modeling-tool-threats

## 1. What are we building? (scope)
A static 3D anatomy web app for students, hosted on GitHub Pages. Later milestones add webcam hand tracking (M6) and an AI tutor behind a Cloudflare Worker (M7). Out of scope: the security of students' own devices.

## 2. Data flow and trust boundaries
    cited source -> muscle JSON -> PR + CI -> master -> Pages deploy -> student's browser
    webcam -> browser only (M6)
    browser -> | Worker (holds API key) -> Claude API (M7)

Trust changes at: merging into master, the CI runner (runs third-party code), and every request reaching the Worker.

## 3. Assets (what we protect)
- Accuracy of the muscle facts and the published site
- The student's camera video
- The Claude API key and spending budget
- Write access to the repo

## 4. What can go wrong? (STRIDE)
| ID | Category | Threat | Likelihood (L/M/H) | Impact (L/M/H) | Mitigation | How to verify | Milestone | Status |
|----|----------|--------|--------------------|----------------|------------|---------------|-----------|--------|
| T1 | Spoofing | Lookalike site tricks students; a script fakes our Origin to call the Worker | M | M | Allowed-origin check (stops other websites in browsers only), rate limit, spend cap, optionally Turnstile | curl with a faked Origin header and confirm the limits still apply | M7 | Open |
| T2 | Tampering | Muscle JSON or build altered by a bad PR, stolen account or compromised dependency | L | H | Protected master with PR + CI, two-factor login, lockfile, SHA-pinned Actions, every fact cites a source | Push a harmless change straight to master and expect rejection; test that every entry has a source | M0/M2 | Open (Test Verified 12/18/2026, arbitrary test push to master rejected based on ruleset) |
| T3 | Repudiation | Someone changes a fact and denies it (commit author names can be faked) | L | M | Merged PR record, block force-pushes, optionally signed commits | Attempt a force-push to master and expect rejection | M0 | Open (Test Verified 12/18/2026, arbitrary force push to master rejected based on ruleset) |
| T4 | Information disclosure | A script sends camera frames off the device | L | H | Content-Security-Policy, self-hosted MediaPipe, camera off by default | With camera on, the Network tab shows no requests leaving our origin | M6 | Open |
| T5 | Denial of service | A bot floods the Worker, or many real students at once exhaust the limits, blocking others or running up cost | H | M | 35/day per session (Turnstile-gated), 4,000/day per IP, $2 daily spend cap, max_tokens 500, clear "tutor unavailable" message | Script exceeds the limit and receives HTTP 429; load test with the expected number of concurrent users | M7 | Open |
| T6 | Elevation of privilege | Malicious package or Action runs in CI and uses the workflow token | L | H | permissions: contents: read in CI, write scopes only in the deploy job, npm ci with lockfile, SHA-pinned Actions, npm audit (known issues only) | Review workflow permissions in every PR that touches .github/ | M0 | Open (Test Verified 12/18/2026, ci.yml - contents:read, deploy.yml - pages:write, token_id:write)|

## 5. Did we do a good job?
Accepted risks: many-IP bots can still exhaust the daily cap (tutor goes offline); npm audit misses unreported malware.
Open questions: is a Turnstile check worth it?
Revisit: end of M4 and before the M7 release.
