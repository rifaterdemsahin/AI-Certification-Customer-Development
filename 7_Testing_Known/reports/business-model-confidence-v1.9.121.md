# Business Model Confidence Report — v1.9.121

**Date:** 2026-11-29  
**Repo:** [AI-Certification-Customer-Development](https://github.com/rifaterdemsahin/AI-Certification-Customer-Development)  
**Produced by:** the `business-model-sanity-check` skill

**What changed vs. v1.9.120:**
1. **Sole trader vs Ltd strategy check** appended to the November report (`#sole-trader-vs-ltd-check`); full working in `7_Testing_Known/reports/uk-tax-structure-sanity-check-v1.0.0.md`. Verdicts: losses reduce tax as sole trader ⚠️; Ltd can't ✅; reduces inside-IR35 tax ⚠️ (income tax only); losses "become a director loan" ❌; "19% discount" ❌; sole trader wins ⚠️ (loss stage); training has no liability ❌.
2. **H33** gets a dated note (structure decision kept: sole trader for the validation stage). No status emoji moved; `HYPOTHESIS.md` 1.362.0 → 1.363.0.
3. **Score holds 49 / 100.**

> Previous version: [v1.9.120](business-model-confidence-v1.9.120.md)

## Overall Score

# 49 / 100 — Low-moderate confidence (band 30–54)

```
overall = round(0.7 × 36.25 + 0.3 × 80.0) = round(25.38 + 24.00) = 49
```

| Sub-score | v1.9.120 | v1.9.121 (this run) |
|---|---|---|
| Hypothesis Validation Score | 36.3 / 100 | **36.3 / 100** |
| Site Integrity Score | 80.0 / 100 | **80.0 / 100** |
| **Overall** | **49 / 100** | **49 / 100** |

## Hypothesis Validation — 36.3 / 100

Unchanged: 17 × 55 + 18 × 20 + 1 × 10 = 1305 / 36 = 36.25 (0 table/entry mismatches).

| ID | Hypothesis | Status | Score |
|---|---|---|---|
| H1 | Rising AI skills expectations | 🟡 Partially validated | 55 |
| H2 | Animated content beats standard formats | 🟡 In Testing | 55 |
| H3 | Audience will pay for cert prep | 🟡 In Progress | 55 |
| H4 | YouTube funnel → 1% paid membership conversion | 🟡 In Testing | 55 |
| H5 | Cohorts sell out organically (live streaming/community, not a guarantee) | 🟡 In Testing | 55 |
| H6 | TAM/SAM/SOM market sizing | ⚠️ Claimed, unverified, now partially grounded | 10 |
| H7 | Funnel CTR/conversion rates | ⚪ Hypothesized | 20 |
| H8 | Cohort delivers exam-ready PMF (no outcome guaranteed) | ⚪ Hypothesized (both blockers cleared — cert confirmed real, guarantee liability resolved) | 20 |
| H9 | $10k Stage 2 exit gate, now a 2-launch repeat gate → second job, not full-time (revised) | ⚪ Hypothesized/Decided | 20 |
| H10 | >40% retention = MVP video-quality metric (confirmed) | 🟡 In Testing | 55 |
| H11 | $100k ARR → hiring threshold | ⚪ Hypothesized | 20 |
| H12 | IT consulting/gov-contractor firms as B2B channel (now under Stage 3) | ⚪ Planned | 20 |
| H13 | 1,000x subscriber growth per video (new, Stage 3 primary metric) | ⚪ Planned | 20 |
| H14 | Multi-certification market expansion (Nvidia/Azure/AWS) (new) | ⚪ Planned | 20 |
| H15 | Founder transitions to full-time at Stage 4 (new) | ⚪ Hypothesized/Decided | 20 |
| H16 | Paid advertisement viable only post-validation, CAC/LTV-gated (new) | ⚪ Planned | 20 |
| H17 | Onsite Cambridge + corporate pilot with Marianna (onsite Cambridge: 10 × £20 Eventbrite tickets) | 🟡 In Testing (onsite half; corporate pilot pending) | 55 |
| H18 | International onsite delivery (UK/Europe/USA) for corporate customers (new) | ⚪ Planned | 20 |
| H19 | Stage timeline estimates, cross-stage (new) | ⚪ Planned | 20 |
| H20 | MAOT: crossing the delight threshold predicts organic referral (new) | ⚪ Planned | 20 |
| H21 | $29 Exam Prep Bundle is a viable entry SKU (new) | ⚪ Planned | 20 |
| H22 | Certified-talent delivery placement (FDE model), Stage 4 vision (new) | ⚪ Planned | 20 |
| H23 | 4DX weekly accountable rhythm overcomes whirlwind (new) | 🟡 In Testing | 55 |
| H24 | Emotional pain drivers (fear, greed, insecurity) behind cert interest | 🟡 In Testing | 55 |
| H25 | Cert value bifurcation: judgement-verifying certs rise, trivia certs decline (new) | ⚪ Planned/Claimed | 20 |
| H27 | Practice exam & question bank gap is a critical value blocker | 🟡 In Testing | 55 |
| H28 | YouTube engagement rate benchmark (likes/comments/shares) (new) | 🟡 In Testing | 55 |
| H29 | Listen more than you speak: founder-as-listener and audience cocreation (new) | 🟡 In Testing | 55 |
| H30 | Delivery Pilot Career Transformation Roadmap (Training → Cert → FDE / IT Contractor) | 🟡 In Testing | 55 |
| H31 | AI Job Creation Multiplier vs Job Apocalypse (Human Learning & Jevons Paradox) (new) | 🟡 In Testing | 55 |
| H32 | Priestley five-step path (apprenticeship → CHAOS → seven-figure KPI) (new) | 🟡 In Testing | 55 |
| H33 | £100k GBP pure-time pivot (4 courses £40k + founder time £60k; Skool charge-back or pivot) (new) | ⚪ Hypothesized/Decided | 20 |
| H34 | Collaborative Video Production: members co-produce the next course cut via a three-door Courses living hub (new) | 🟡 In Testing | 55 |
| H35 | Repo-count badge ladder (Cadet → Delivery Rainmaker) drives real-skill showcasing inside the Delivery Pilot Program (new) | ⚪ Hypothesized/Proposed | 20 |
| H36 | Free for students, symbolic £1 support from professionals; ~5,840 members cover running cost (law of large numbers) (new) | 🟡 In Testing | 55 |
| H37 | Local AI video studio (Flux + Kokoro on one GPU) closes the Skool video gap; 12-GPU rig only after the demo (new) | ⚪ Planned | 20 |

## Site Integrity — 80.0 / 100

- Acidity F2/F11 STILL OPEN: −10. F3/F7/F9/F12 PARTIALLY ADDRESSED: −10 (carried forward).
- Uncommitted work 0 (pushed this run); broken links 0; orphaned pages 0; HYPOTHESIS table mismatches 0; numeric contradictions 0.
- Advisory carried from v1.9.120: links to the never-committed `customer-discovery-b-interview-v1.0.0.md` (no deduction; separate task suggested).

## What would move the score

The structure check is compliance housekeeping and moves no hypothesis. Next movers are unchanged:
1. **H5 / H9:** first cleared $10/mo or $250–$500 payment.
2. **H37:** 1-GPU demo + first locally made Skool video.
3. **H17:** Marianna corporate pilot.
4. **H36:** monthly member counts toward ~5,840.
5. **F7:** fee model across tiers (the Eventbrite 10% is now known).
