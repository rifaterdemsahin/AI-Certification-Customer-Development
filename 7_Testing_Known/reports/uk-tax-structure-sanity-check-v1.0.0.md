# UK Tax & Legal Sanity Check: Sole Trader vs. Ltd — v1.0.0

**Date:** 2026-11-29
**Tax year assumed:** 2026/27 (England / Wales / NI income tax bands; Scotland differs)
**Context:** Founder works an inside-IR35 contract paying £100k+ through PAYE; runs the AI Certification / Delivery Pilot training business on the side; the old company is in liquidation; HMRC sole trader registration in progress; Mettle application started.
**Page:** [`5_Symbols/reports/november-2026-business-update.html#sole-trader-vs-ltd-check`](../../5_Symbols/reports/november-2026-business-update.html)
**Linked hypothesis:** H33 (cost and time ledger)

> General guidance based on UK rules for 2026/27 as understood on 29 Nov 2026. Not tax or legal advice. Rates and thresholds change; verify with a qualified UK accountant.

## Chat log checked

> In the soletrader route any loses can be used to reduce your tax
> You can not do this with the ltd
> can soletrader reduce my inside ir35 tax ?
> As the loses just become.a.director loan and you dont pay Corp tax on it
> So it is 19% discount on the ltd vs reducing your high tax bracket
> So the sole trader route wins
> And as it if just presenting training there is not any liability issues that you get with delivering for a client

## Claim-by-claim verdict

| # | Claim | Verdict |
|---|---|---|
| 1 | Sole trader: any losses reduce your tax | ⚠️ Partly right: conditions and caps apply; income tax only |
| 2 | Can't do this with a Ltd | ✅ Mostly right: company losses stay in the company |
| 3 | Sole trader can reduce inside-IR35 tax | ⚠️ Yes for income tax via Self Assessment; no NIC refund |
| 4 | Losses "become a director loan", no Corp tax | ❌ Confuses a tax loss with the director's loan account |
| 5 | "19% discount on the Ltd vs reducing your high tax bracket" | ❌ Misleading: compares a profit rate with a loss; ignores dividend tax |
| 6 | Sole trader route wins | ⚠️ Usually true for a loss-making validation stage, for different reasons |
| 7 | Training has no liability issues | ❌ Wrong |

## 1. Sole trader loss relief vs. inside-IR35 income

**How inside IR35 works.** Inside-IR35 pay is employment income for income tax whatever the route:
- **Umbrella company:** you are its employee; PAYE income tax, employee Class 1 NIC (8% / 2%). Employer NIC (15% above £5,000) and the apprenticeship levy are usually funded from the assignment rate. From 6 April 2026, agencies (or the end client where there is no agency) are jointly and severally liable for an umbrella's unpaid PAYE.
- **Agency payroll / deemed employer:** PAYE, as above.
- **Your own Ltd (PSC) with a medium/large client:** the fee-payer makes a "deemed direct payment" under the off-payroll rules (ITEPA Ch 10), deducting PAYE and NIC. The PSC excludes that receipt from its taxable profits. For small clients the PSC applies Ch 8 itself (deemed employment payment). Either way it is the worker's employment income.

**What a sole trader loss can do.**
- **Sideways relief (ITA 2007 s64):** a trading loss is set against total income of the loss year and/or the previous year, employment income included. It reduces taxable income, so PAYE income tax already paid is refunded through Self Assessment. It can also restore personal allowance lost in the £100k–£125,140 taper, giving relief worth up to 60% on that slice.
- **Early-years relief (s72):** losses in the first 4 tax years of a trade can be carried back against total income of the 3 previous years, earliest first. Condition: the trade is commercial and profits could reasonably be expected within a reasonable time (s74).
- **Carry forward (s83)** against future profits of the same trade; **terminal loss relief** on cessation.
- **Claim deadline (s64):** within 12 months after the 31 January filing date for the loss year (2026/27 loss → by 31 January 2029).

**Limits.**
- **Commercial basis (s66):** the trade must be carried on commercially with a view to profit. Free-for-students plus £1 symbolic pricing needs a credible written route to profit (paid cohorts, $10/mo tier, enterprise).
- **Non-active trader cap (s74A):** under an average 10 hours a week personally engaged → sideways/early-years relief capped at £25,000 a year.
- **General cap on reliefs (s24A):** the greater of £50,000 or 25% of adjusted total income.
- **Tax-avoidance arrangements (s74ZA):** relief denied for losses from arrangements with a tax-avoidance main purpose.
- **NIC:** no refund of Class 1 NIC. A trading loss can be carried forward against future Class 4 profits only.
- **Trading allowance:** claiming the £1,000 trading allowance rules out expenses and loss relief.
- **Cash basis** (default since 2024/25): the old restriction on sideways relief for cash-basis losses was removed from 2024/25. Equipment is generally deductible when paid for (less private use).

**Edge:** the contract income itself cannot be moved into the sole trader trade. The training business must be a separate, genuine trade.

## 2. Ltd losses vs. the director's loan account (DLA)

- **Company losses (CTA 2010):** set against the company's total profits of the same period (s37), carried back 12 months, or carried forward against future total profits (s45A; deductions allowance £5m). A new company with no other income just carries the loss forward. It never reduces the director's personal tax.
- **Narrow personal exception:** share loss relief (ITA s131) for subscribed shares in a qualifying unquoted trading company that are disposed of or become of negligible value. SEIS / EIS are unlikely to apply to a 100%-owned founder company.
- **DLA is not a loss.** It records money between director and company.
  - *Director lends to the company (credit balance):* repayable tax-free, but gives no relief.
  - *Director takes money out of a loss-making company:* a dividend is unlawful without distributable profits (Companies Act 2006 s830). The withdrawal becomes an **overdrawn DLA**:
    - **s455 charge** at 33.75% if not repaid within 9 months of the year end (refundable after repayment). The rate has historically matched the dividend upper rate; check whether it moved with the April 2026 dividend changes.
    - **Benefit-in-kind** (plus Class 1A NIC) on loans over £10,000 at below the official rate.
    - **Write-off** taxed on the director as income (with NIC issues).
    - **Insolvency:** a liquidator can recover an overdrawn DLA.
- **"No Corp tax"**: true only because a loss-making company has no taxable profit, not because of the loan.

**Verdict:** the speaker confused a company tax loss with an overdrawn DLA.

## 3. "19% discount on the Ltd vs reducing your high tax bracket"

- **Corporation Tax (FY2026):** 19% small profits rate up to £50,000; 25% main rate above £250,000; marginal relief between (≈26.5% marginal). Thresholds are divided between associated companies.
- **A loss saves CT only against company profits.** With no profits it is worth £0 now (carried forward).
- **Extraction.** 2026/27 dividend rates (Autumn Budget 2025; verify): 10.75% basic, 35.75% higher, 39.35% additional; £500 dividend allowance.
  - £10,000 profit, higher-rate taxpayer: CT £1,900 + dividend tax on £8,100 (35.75% × £7,600 ≈ £2,717) ≈ **£4,617 (≈46%)**.
  - Additional rate: £1,900 + 39.35% × £7,600 ≈ £2,991 → **≈£4,891 (≈49%)**. Higher still inside the £100k–£125,140 taper.
- **Sole trader profit:** 40% / 60% (taper) / 45% income tax. Class 4 NIC is on trading profit alone: 0% to £12,570, 6% to £50,270, 2% above.
- **Comparing losses:** a £10,000 sole trader loss next to £100k+ PAYE is worth ~£4,000 (40%), ~£4,500 (45%), or up to ~£6,000 (60% taper slice) now. The same loss in a Ltd is worth £0 now, or ~£1,900 later at 19%.

**Verdict:** the conclusion (losses are worth more as a sole trader here) is directionally right. The "19% discount" framing is wrong: it compares a profit rate with a loss and ignores the tax on taking profits out. A Ltd's advantage is deferral on retained profit, not on losses.

## 4. Liability when "just presenting training"

Training to paying attendees or clients carries real liability, whichever structure you use:
- **Contract & consumer law:** Consumer Rights Act 2015 (services with reasonable care and skill), Consumer Contracts Regulations 2013 (14-day cancellation for online / distance sales), refund and cancellation terms for events.
- **Negligent advice:** if attendees or enterprise clients rely on architecture or security guidance and suffer loss (negligent misstatement).
- **Marketing claims:** unfair commercial practices rules (DMCC Act 2024). No pass guarantees (already the site rule).
- **IP:** vendor exam content is under the candidate NDA (no brain-dump material); third-party images, music and trademarks (no implied endorsement); AI model licences (FLUX.1 [dev] non-commercial model licence vs FLUX.1 [schnell] / Kokoro-82M Apache-2.0).
- **Data protection (UK GDPR):** attendee data from Eventbrite and Skool, session recordings, filmed participants.
- **Confidentiality:** the VIP mutual NDA; client data seen in workshops.
- **Safeguarding:** sixth form college shoots and sessions; college policies, possible DBS check, parental consent for under-18s on camera.
- **Premises / injury:** public liability (venue insurance, £10/mo per venue).
- **Enterprise delivery:** the 300-bot framework is client delivery in the full sense (service levels, data, security).

**Structure:** a sole trader has **unlimited personal liability**. A Ltd limits it, but not for personal negligence or personal guarantees. Cover: public liability, professional indemnity, cyber. Employer's liability is compulsory only with employees, not freelancers.

**Verdict:** "no liability issues" is wrong.

## 5. Bottom line

**True:**
- While loss-making, sole trader losses can reduce income tax on £100k+ inside-IR35 pay (40–60% value), within the commercial-basis test and the £25k non-active cap.
- Ltd losses cannot reduce personal tax.

**Misleading or wrong:**
- "Any losses" (conditions apply; no NIC relief).
- Losses "become a director loan".
- The "19% discount" comparison.
- "No liability" for training.

**Edge cases that matter here:**
- Free-for-students pricing vs the commercial-basis test.
- Under 10 hours/week → £25k cap.
- **Old company in liquidation:** in a solvent MVL, the ITTOIA s396B anti-avoidance rule can tax the liquidation distribution as income if a similar trade starts within 2 years. Training may count as different from IT contracting, unless the old company also sold courses.
- The trading allowance rules out loss relief.
- AI model licences.
- Insurance.

**Strategy kept:** sole trader for the validation stage (HMRC registration in progress, Mettle started), with public liability and professional indemnity cover. Revisit incorporation once profit is steady or enterprise clients require a company (incorporation can use relief for transferring the trade).

### Questions for a qualified UK accountant

1. Does the training trade pass the commercial-basis / view-to-profit tests with free student access?
2. Sideways relief against current inside-IR35 pay, or early-years carry-back against the last 3 years: which gives the larger refund?
3. Am I a non-active trader (under 10 hrs/week)? How should I evidence hours?
4. Cash basis or accruals, and treatment of GPUs / the 12-GPU rig (private-use share, timing)?
5. Could the old company's liquidation trigger the 2-year anti-avoidance rule if I start a training trade?
6. Pension contributions / Gift Aid to bring adjusted net income below £100k: best mix with the umbrella?
7. At what profit level, or which client requirement, should I incorporate, and how do I transfer the trade tax-efficiently?
8. Is the course content clear of exam-NDA material and third-party IP, and are the AI model licences OK for paid use?
