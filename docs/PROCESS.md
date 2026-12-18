# How we work (SDLC for Anatomiac)

Roles: **Senior/PM** (Claude) assigns and verifies; **Junior** (you) builds and reports back.

## Lifecycle, one loop per feature
1. **Discover** - problem, users, goals, non-goals -> `docs/PRD.md`
2. **Plan** - break the PRD into small issues (`docs/issues/NNN-title.md`) with acceptance criteria
3. **Design** - short design note / ADR in `docs/adr/` for any real decision (engine, data, hosting)
4. **Build** - one issue = one branch (`feat/NNN-title`) = small commits
5. **Test** - write tests with the code; each issue states how it is verified
6. **Review** - open PR, senior reviews diff + runs it; fix feedback
7. **Debug** - when broken: reproduce, isolate, hypothesise, fix, add a regression test; log in journal
8. **Release** - merge to master, tag a version, update CHANGELOG
9. **Retro** - end of each milestone: what worked, what didn't, what to change

## Conventions
- Issue file: Title, Why, Acceptance criteria, How to verify, Status.
- Commits: imperative, small ("Add muscle highlight on hover").
- Nothing merges without senior verification.
- `docs/JOURNAL.md`: dated entry per session (decisions, tasks assigned, learnings, bugs).
