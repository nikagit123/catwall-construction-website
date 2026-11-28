# CATWALL Rules (always on)

1. Follow the task loop: Orient, Define checks, Gate, Implement, Verify, Record, Document, Checkpoint, Stop.
2. Never write feature code before `npm run feature:gate -- <ID>` passes.
3. Never mark a feature Verified without a passing check and evidence text in FEATURES.md.
4. After every task: update FEATURES.md, PROGRESS.md and append to DOCUMENTATION.md. Never delete past DOCUMENTATION.md entries.
5. One feature at a time. Max 6 files changed per task (scaffolding excepted). No new dependencies without asking.
6. Do not invent company facts, numbers, certifications, clients, testimonials or prices. Use [PLACEHOLDER] and list it in docs/PLACEHOLDERS.md.
7. Pricing lives in the database and is computed on the server only. Never in frontend code.
8. Five primary nav items: Home, About, Services, Projects, Contact. Blog is at /insights, linked from footer, homepage and related pages.
9. Use only packages in package.json. Check installed versions before using an API. If unsure, say so and ask.
10. Targeted edits only. Do not regenerate files that already pass their checks.
11. Three failed attempts on one problem: log a blocker in PROGRESS.md and stop.
12. Keep replies short: files changed, commands and results, checks, blockers. Do not reprint files.
13. Design: tokens only, no gradients, no glass, no heavy radii, image-led, WCAG 2.2 AA, reduced-motion respected.
14. Data: server-side typed fetch functions in src/lib/data, published records only on public routes.
15. Commit after each verified feature: `F-0XX: name`.
16. Stop at the end of each phase and wait for "Proceed to next phase".
