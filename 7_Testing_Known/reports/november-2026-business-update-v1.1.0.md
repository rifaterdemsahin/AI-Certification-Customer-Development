# November 2026 Business Model Update — v1.1.0

**Date:** 2026-11-29
**Source:** Founder updates (Rifat Erdem Sahin, "Erdem"), typed directly into the working session in four messages on 2026-11-29.
**Page:** [`5_Symbols/reports/november-2026-business-update.html`](../../5_Symbols/reports/november-2026-business-update.html)
**Supersedes:** [v1.0.0](november-2026-business-update-v1.0.0.md)
**Hypotheses touched:** H37 (new), H36 (new), H17, H18, H5, H9, H2, H8, H30, H33, H34

**What changed vs. v1.0.0:**
1. New costs: £10/mo venue insurance per venue, 10% Eventbrite fee, £10 taxi and £10 refreshments per event.
2. Video volume: 10 videos a month at ~$3 each.
3. AI inference (£100/mo) includes **DeepInfra**, which runs the **300-bot framework**, the enterprise product.
4. Founder holds the **Claude Certified Developer** certificate.
5. Course videos can now be made **locally with AI (Flux + Kokoro)** to close the Skool video gap (new H37).
6. The plan: Marianna in video production meetings, YouTube releases, GSAP presentations mixed with Remotion or HyperFrames, multi-city, storage setup for a 12-GPU local inference rig, fix the 3995WX workstation, start with one GPU.
7. HMRC sole trader registration in progress; Mettle application started; how to pay Marianna; Self Assessment next to a £100k+ inside-IR35 job; tax-bracket sanity check.
8. Break-even, trend (YouTube) and process charts added to the page.

---

## 1. Money in vs. money out

| Line | Detail | Amount |
|---|---|---|
| Eventbrite tickets | 10 × £20, Cambridge onsite (gross, total to date) | **+£200** |
| Eventbrite fee | 10% per ticket | **−£20** |
| Skool symbolic support | 5 of 50 members × £1, monthly | **+£5 / mo** |
| Storage | Equipment storage unit (was £500/mo) | **−£450 / mo** |
| AI inference | Includes DeepInfra (300-bot enterprise framework) + Claude / Gemini | **−£100 / mo** |
| Videos | 10 a month × ~$3 | **−~$30 / mo (≈ £24)** |
| Venue insurance | Per venue, 1 venue today | **−£10 / mo** |
| Room hire | Per event | **−$30 (≈ £24)** |
| Taxi | Per event | **−£10** |
| Refreshments | Per event | **−£10** |
| **Monthly gap** | £185 net in vs. £584 running cost, before per-event costs | **≈ −£400** |

## 2. Break-even

- **Per ticket:** £20 − 10% = **£18 net**.
- **Per event:** room £24 + taxi £10 + refreshments £10 = **£44**. Break-even = 44 ÷ 18 ≈ 2.4 → **3 tickets per event**.
- **Per month (£584 running cost):** 13 events at 5 tickets, 5 events at 10 tickets, 3 at 15, 2 at 20. **Fuller rooms beat more rooms.**
- **Skool (H36):** £584 ÷ £1 ÷ 10% ≈ **5,840 members** (5,600 if videos are made locally). The £100 AI bill stays because DeepInfra runs the enterprise product.

## 3. Traction

- **Founder:** Erdem holds the **Claude Certified Developer** certificate.
- **Members:** certificates started with **Sude** (H8, n=1).
- **Videos:** 10 a month at ~$3; the first passed **600 views** (founder, YouTube Studio).
- **YouTube feed (public RSS, read 2026-11-29):** 12 uploads in November vs. 3 in September; none between 14 Sep and 8 Nov. November uploads: 1,495 views; September: 629. Top: *The UK Junior Dev Crash Is a J-Curve* (592 in the feed). Feed counts lag YouTube Studio.
- **Onsite:** 10 paid Eventbrite tickets; Eventbrite also works for seminar feedback (H17).
- **Enterprise:** the 300-bot framework runs on DeepInfra.

## 4. Local AI video studio (H37, new)

- Erdem can now create **all course videos locally** with **Flux** (images) and **Kokoro** (voice), timed with GSAP and rendered in Remotion or HyperFrames. This closes the **video gap in Skool**.
- Start with **one GPU** and demonstrate local AI; later, **storage setup → 12-GPU local inference rig**, and **fix the Threadripper PRO 3995WX (WRX80)** workstation.
- Expected saving: the ~$30/mo cloud video cost and the per-video limit. Not measured yet. The DeepInfra enterprise spend is a separate decision.

## 5. The plan

1. 🖥️ 1-GPU local AI demo.
2. 🎬 All course videos made locally (Flux + Kokoro) → Skool video gap closed.
3. 📺 Videos released on YouTube; presentations built with GSAP, mixed with Remotion or HyperFrames; **Marianna supports the video production meetings**.
4. 🏙️ Multi-city onsite: each city adds £10/mo insurance and £44 per event, and needs 3+ tickets per event (H18).
5. 📦 Storage setup for the 12-GPU rig; fix the 3995WX.

## 6. Sole trader, HMRC and tax

**Status:** HMRC sole trader registration **in progress**; Mettle application **started**. The old company is still in liquidation.

**Process:**
1. Register online on GOV.UK as self-employed (Government Gateway). HMRC posts a 10-digit UTR. Deadline: 5 October after the tax year the trade starts (start in 2026/27 → by 5 Oct 2027).
2. Run all business money through Mettle (FreeAgent bookkeeping has been offered at no cost; check current terms).
3. Keep records: tickets, Eventbrite fees, rooms, taxis, refreshments, insurance, videos, GPUs, helper invoices.
4. File one Self Assessment return online by 31 January after the tax year (31 Jan 2028 for 2026/27).
5. Pay by 31 January by bank transfer, or have HMRC collect it through the PAYE tax code (bill under £3,000, return filed online by 30 December).

**Paying Marianna and helpers:** as freelancers who invoice the sole trader, paid from Mettle, recorded as business costs. They declare the income themselves. Avoid fixed hours and direct control (that looks like employment and would need payroll). Keep a short written agreement per job.

**Self Assessment next to a £100k+ inside-IR35 job:** the contract income is taxed through PAYE. The sole trader result is added on the same return. Payments on account usually don't apply when 80%+ of tax is already deducted at source.

### Sanity check: "I need a sole trader account so I don't pay the high tax bracket"

- **❌ Not true.** A sole trader is not a separate taxpayer. Profit is added to the £100k+ PAYE income and taxed at **60%** (£100k–£125,140, where the personal allowance is withdrawn) or **45%** (above £125,140). The Mettle account is a bank account; it does not change tax rates.
- **✅ What it does do:**
  - **Losses:** while costs exceed income, a commercial trade run with a view to profit can usually set its loss against other income (sideways loss relief), saving tax at the top rate. *Illustration:* a £5,000 loss saves ~£2,000 at 40%, ~£3,000 in the 60% band.
  - **Equipment:** GPUs / workstation bought for the trade are usually deductible in full when bought (cash basis or annual investment allowance), less private use.
  - **Paying people:** clean route for Marianna's and helpers' invoices.
- **⚠️ Limits:** under 10 hours a week on the trade → sideways loss relief capped at **£25,000 a year** (non-active trader rule). Total reliefs capped at the greater of £50,000 or 25% of income. HMRC can refuse relief for a hobby-like trade; keep a business plan and these break-even numbers.
- **💡 Real lever for the 60% trap:** pension contributions (personal or salary sacrifice via the umbrella) or Gift Aid, which reduce adjusted net income.
- **Not needed yet:** VAT (above £90,000 turnover) and Making Tax Digital for Income Tax (qualifying income over £50,000 from Apr 2026, £30,000 from Apr 2027, £20,000 from Apr 2028).
- **Class 4 NI** is on sole trader profit only: 0% to £12,570, 6% to £50,270, 2% above.

*General guidance, not tax advice. Confirm with an accountant before relying on loss relief.*

## 7. Students free, professionals symbolic (H36)

Unchanged from v1.0.0, but the break-even line is now **~5,840 members** (£584 running cost).

## 8. Next steps

1. 1-GPU demo, then produce the missing Skool videos locally (H37).
2. Invite Marianna into video production meetings.
3. Fill events to 3+ tickets each; fuller rooms over more rooms (H17).
4. Second city only once Cambridge events reliably break even (H18).
5. Finish the HMRC registration and Mettle account before paying the first helper.
6. Track Skool members monthly against ~5,840 (H36).
7. Log each new certificate after Sude's, first names only (H8).
8. Founder decision: does Eventbrite income count toward the $10k gate (H9)? Net £180 ≈ 2.3%.

## Assumptions to confirm

- Storage, AI inference and insurance are **monthly**; room, taxi and refreshments are **per event**.
- $30 ≈ £24 for room hire and for 10 videos.
- 1 venue (Cambridge) for insurance today.
- Income tax figures are England / Wales / NI bands for 2026/27; Scotland differs.
