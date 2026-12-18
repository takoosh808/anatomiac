# Anatomiac PRD (DRAFT v1)

## 1. Problem
Curious college students look through textbooks and 3D apps, but these are just static pictures. They can't see where the muscle originates from, where it inserts into, and the action and how the action force moves bone.

## 2. Users
Primary Users: College-level students
Secondary Users: Instructors who want to have a free demo tool
Tertiary Users: Gym goers who want to know more about their muscles

## 3. Goals / success metrics
- MVP (M1-M4): 5 real students try it; success: when 4 or more students can correctly explain how a bicep functions without prior knowledge(names that it bends elbow and turns palm face up)
- Performance: >= 30 fps on a mid-range laptop; model < 20 MB.


## 4. Non-goals (MVP, M1-M4)
Optional quizzes, nerves/organs, mobile and touch, multiple languages, VR headsets

## 5. Core user stories
As a student, I want to be able to fully rotate around a 3D model of a shoulder or upper arm so I understand the spatial layout

As a student, I want to be able to click a muscle and see its name and other facts about it: origin. insertion, action, and nerves

As a student, I want to be able to move a slider and watch the muscle contract and the bone move

(M5) As a student, I want to see contraction backed by real physics, so forces and joint torques are visible and realistic to a real body

(M6) As a student, I want to be able to rotate and grab muscles touch free with my hand through motion detecting and computer visualization

(M7) As a student, I want to be able to ask an AI tutor to explain the different muscles and their functions.

## 6. Scope
| Milestone | Content |
|---|---|
| M0 | Repo, Vite+React+TS, lint, Vitest, Playwright, GitHub Actions CI, Pages deploy |
| M1 | Open-licensed model renders and orbits |
| M2 | Click-select muscle, info panel from cited JSON (shoulder/upper arm: deltoid, biceps, triceps, brachialis) |
| M3 | Slider-driven contraction (kinematic), student test |
| M4 | MVP polish, release v0.1, retro |
| M5 | Physics-based contraction (rigid body + muscle force/torque) |
| M6 | Webcam hand tracking (e.g. MediaPipe) for touchless control |
| M7 | AI tutor (Claude API; needs a key-safe backend/proxy: decision pending) |

## 7. Content & data
Content: Open-licensed 3D model (candidates + licenses to be researched, ADR-001) 
Data: Muscle facts in JSON, each entry cites a source (e.g. OpenStax)

## 8. Platform & constraints
Platform: Desktop browsers, mouse/keyboard (webcam from M6) 
Hosting: GitHub Pages Public MIT repo 
Team: ~40 h/week, solo 
Stack: TypeScript, Vite, React, three.js via @react-three/fiber + drei 
Testing: tests Vitest + RTL + Playwright; GitHub Issues/Projects; GitHub Actions.

## 9. Risks & open questions
- Does a free model have separable, correctly named muscles? (research)
- Physics: rapier, as close to real as possible, ADR
- Hand tracking accuracy/latency/privacy
- AI tutor: API key cannot live in a static site; needs a proxy; cost and accuracy guardrails
- Medical accuracy: not for clinical use; disclaimer

## 11. Functional requirements (MVP)
FR1 orbit/zoom/pan; FR2 hover highlight; FR3 click select; FR4 info panel with source citation; FR5 isolate/hide muscles; FR6 contraction control; FR7 reset view; FR8 keyboard-reachable muscle list (accessibility + stable test target)

## 12. Non-functional requirements
30 fps on mid-range laptop; first load < 5 s at 20 Mbps; model < 20 MB; WCAG 2.1 AA; latest Chrome/Firefox/Safari/Edge; clear message if WebGL2 missing; >= 80% coverage on logic code except 3D

## 13. Physics (M5)
Rapier via @react-three/rapier (upgrade path left open, ADR-00x): bones = rigid bodies, hinge joints at shoulder/elbow, muscle = force along origin->insertion line. Labelled an educational approximation; test: simulated biceps torque at 90 deg elbow within 5% of hand calculation

## 14. AI tutor (M7)
Claude API key only in a serverless proxy, CloudFlare worker: per-IP rate limit, hard daily spend cap, allowed-origin check. Answers anatomy only, grounded in the cited muscle JSON + selected muscle; "educational, not medical advice"; no conversations stored; no personal data sent

Limits (estimate: 100 users per day, Claude Haiku 5.5, ~2,000 input tokens per question): 35 questions/day per browser session (signed token issued after a Turnstile check); 4,000/day per IP (campus Wi-Fi shares one IP); $2 daily spend cap (~$62/month worst case); `max_tokens: 500` with concise answers requested. Expected ~$1.58/day at 3,500 questions. Re-check token counts against real `usage` and `stop_reason` in M7.

## 15. Security & network safety
- CI: npm audit, Dependabot, secret scanning; lockfile committed; GitHub Actions pinned by SHA; no secrets in repo
- HTTPS only; strict Content-Security-Policy; self-host model and MediaPipe files (no third-party CDNs)
- Webcam video processed only in the browser; permission asked only when hand tracking is enabled; visible "camera on" indicator + off switch
- No analytics or cookies in MVP
- One-page STRIDE threat model (`docs/security/threat-model.md`) in M0; senior security reviews at end of M4 and before M7 release

## 10. Timeline
7 milestones, ~40 h/week; retro after each Dates set in M0 planning
