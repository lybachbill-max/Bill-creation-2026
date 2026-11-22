---
name: cbam-compliance-assessment
description: "Use for a first CBAM screen of a product, P.O., supplier or department for A.R.E.N.A. Vietnam: is it a CBAM good (Annex I CN), does EU CBAM apply in this market (EU-27 only; GB/NI, EEA-3, CH, CA, US handled), who does what (Ally declarant vs supplier vs A.R.E.N.A. drafts on written Ally request only), 50 t de minimis, key dates, and the COM(2025) 989 downstream watch. Hands off to cbam-default-value-po-cost for every number (default values, certificates, EUR per piece, Communication file, default-to-actual). Triggers: CBAM, carbon border adjustment, is this CBAM, CBAM scope, CBAM CN code, CBAM declarant, CBAM 50 tonnes, CBAM deadline, CBAM downstream 2028, UK CBAM, embedded emissions screen, CBAM phạm vi."
---

# CBAM screen — scope, role, dates (rev 3.1, 22 Nov 2026)

> **Role (ARENA rulebook rev. c2 §2 — wins over this skill):** A.R.E.N.A. Vietnam is a pure sourcing office and **not a party to the sale**.
> It is **never** the CBAM declarant, registrant, importer or payer, and has **no standing CBAM mandate**.
> On the Ally's **written request, case by case**, it compiles supplier CN and embedded-emissions data and **drafts** the report.
> EU: the Ally's authorised CBAM declarant (or its indirect customs representative) submits. UK: UK CBAM is an HMRC tax on the UK importer, who registers, files and pays.
> CBAM is **not** an SRC gate item and adds no G1–G5 gate.

**This skill screens only. It carries no default values, benchmarks or prices.** Every figure comes from
`cbam-default-value-po-cost` (master — fetches IR (EU) 2025/2621 as corrected by IR (EU) 2026/1740 and IR (EU) 2025/2620 at run time).

## Status rule
Dates and thresholds below are **snapshots checked 22 Nov 2026 against the OJ** (consolidated Reg. 2023/956 as at 20.10.2025; Directive 2003/87/EC; COM(2025) 989 annexes) **and GOV.UK / legislation.gov.uk**, except where marked VERIFY. Before citing: ARENA Regulatory Register (V ≤ 30 days) → otherwise live check on EUR-Lex/OJ (GB: legislation.gov.uk / GOV.UK HMRC). Items marked **VERIFY** must be confirmed in the OJ before going into a deliverable.

## Step 1 — Market split
| Destination | Answer |
|---|---|
| EU-27 | EU CBAM (Reg. (EU) 2023/956 as amended by Reg. (EU) 2025/2083) applies → Step 2 |
| EEA-3 (NO, IS, LI), CH | Not in EU CBAM scope (EU ETS linked). Say so and stop |
| GB | **UK CBAM** — HMRC tax, "comes into effect on 1 January 2027" (Finance Act 2026 Part 5; SIs 2026/802, /809, /830, /994, /995). Liable person = the importer in whose name the customs declaration is made. Sectors: aluminium, cement, fertiliser, hydrogen, iron and steel. £50,000 registration threshold; registration opens 1 Jan 2028; first period = 2027, first return/payment 31 May 2028 (VERIFY against the HMRC table). Not covered by the master skill; drafts only on written Ally request |
| NI | **UK CBAM applies** ("across the whole of the UK, including Northern Ireland"; NI-specific relief for Union goods re-imported within 3 years and EU outward processing). Whether EU CBAM also reaches NI goods is **not addressed** by GOV.UK — VERIFY with the Ally before any EU-CBAM statement |
| CA, US | No CBAM. Say so and stop |

## Step 2 — Is it a CBAM good?
- A good is in scope only if its **CN code is listed in Annex I** of Reg. 2023/956 (as amended). Use the master skill's Step 4 screen (the "Other Countries and Territories" table, prefix match) — not memory.
- Typical A.R.E.N.A. in-scope headings (snapshot, VERIFY per line): iron/steel Ch. 72, 7301–7311, **7318** (screws, bolts, nuts, washers), **7326** (articles n.e.s.); aluminium 7601, 7603–7614, **7616**; cement 2523.
- Typical **out of scope today** (no CBAM cost; keep visible on the pack): 7314 mesh, 7315 chain, 7317 nails, 7320 springs, 7323 household articles, 7325 cast articles, 6810 concrete articles, Ch. 94 furniture/lighting, 82 tools. Several of these are in the 2028 proposal — see Step 5.
- The **document's own CN wins**. A CN proposed by IQA is marked **PROPOSED** and goes to the supplier/Ally as an open item.

## Step 3 — Who does what
| Party | CBAM role |
|---|---|
| Ally (EU importer) or its indirect customs representative | Authorised CBAM declarant: authorisation, method choice, annual declaration, certificate purchase and surrender, cost |
| Supplier / installation | Provides CN, origin, net steel/alu mass, process and precursor data (official Communication Template v2.1.1), verified actual data if route C |
| Steel / aluminium mill | Verified SEE (and SEFA) of the precursor for route C |
| A.R.E.N.A. (IQA / QS) | **Only on written Ally request:** collect supplier data, build the draft cost pack and pre-filled Communication file (master skill), list open items. No submission, no payment, no shipment blocking |
| Cost sharing | Commercial decision supplier ↔ Ally. CBAM sits next to FOB, never inside it |

No written Ally request → offer to draft the request email and stop.

## Step 4 — Threshold and dates (Ally context — snapshot)
| Item | Position | Status |
|---|---|---|
| De minimis | **≤ 50 t net mass**, "aggregated per importer and per calendar year" over all CN codes (Art. 2a, Annex VII point 1); not for electricity/hydrogen. Exceeding it → **all** imports of that year are in scope (Art. 2a(2)). Exemption is declared in the customs declaration. Only the Ally knows its total — record its figure, never assume | OJ ✔ |
| Authorisation | Customs "shall not allow the importation of goods by any person other than an authorised CBAM declarant", without prejudice to the 50 t exemption (Art. 25(1)). Applicants by **31 Mar 2026** "may provisionally continue to import" pending decision; if refused, emissions from 1 Jan 2026 are set at default values for penalties (Art. 17(7a)) | OJ ✔ |
| Transitional period | Ended 31 Dec 2025 | — |
| First annual declaration + surrender (2026 imports) | **30 Sep 2027** — "By 30 September of each year, and for the first time in 2027 for the year 2026" (Art. 6(1), Art. 22(1)) | OJ ✔ |
| Certificate sales | "From 1 February 2027" on the common central platform (Art. 20(1)) | OJ ✔ |
| Quarterly holding | From 2027: ≥ **50 %** of year-to-date embedded emissions (defaults without mark-up, or prior-year surrender), free-allocation adjustment taken into account (Art. 22(2)) | OJ ✔ |
| CBAM year | Follows **EU customs release date**, not ETD | — |
| Default mark-up | +10 % 2026 · +20 % 2027 · +30 % 2028 on (steel, aluminium, cement) | master skill |
| Carbon price paid at origin (Art. 9) | Deductible only if effectively paid and documented. Vietnam: pilot ETS (Decree 119/2025/ND-CP; steel, cement, thermal power) with **free allocation, no auctioning** reported → treat as no carbon price paid unless the producer documents a payment. Secondary sources only (Vietnamese official sites not reachable 22 Nov 2026) | VERIFY |
| Penalty, certificates not surrendered | Per certificate = ETS excess-emissions penalty: **EUR 100/tCO₂e**, increased with the European consumer price index (Art. 26(1); Directive 2003/87/EC Art. 16(3)–(4)). Current indexed figure: VERIFY | OJ ✔ (base) |
| Penalty, import without authorisation | **3 to 5 ×** the Art. 26(1) penalty per certificate not surrendered (Art. 26(2)). Above 50 t without authorisation: applied to the **entire year's** embedded emissions; may be reduced if the threshold is exceeded by ≤ 10 % or in the Art. 17(7a) case, never below the Art. 26(1) level (Art. 26(2a)) | OJ ✔ |

## Step 5 — Downstream watch (WATCH, not in force)
COM(2025) 989 final (17 Dec 2025, procedure 2025/0419(COD)) — **proposal, status "Ongoing"** (EP amendments 15 Sep 2026; no Council position or adoption shown on EUR-Lex). Proposed application 1 Jan 2028 (VERIFY Art. 2). About 180 additional CN codes. Proposed Annex I (read from the Commission's annex text, 22 Nov 2026) — headings relevant to A.R.E.N.A.:

| Department | Proposed additions |
|---|---|
| GARDEN | **9401 79 00** seats with metal frames · **ex-9403 20** other metal furniture containing steel/alu · 7314 31 00 / 39 00 / 41 00 / 49 00 fencing, grill, netting · ex-9406 90 90 prefabricated buildings |
| DIY / BUILDING | **7317 00** nails, staples · ex-7415 10 00 copper-headed nails · **ex-8302 42 00 / ex-8302 49 00** base-metal fittings (furniture and other) · 7312 10 stranded wire/ropes · 7320 20 89, 7320 90 90 springs · 7325 cast articles · 8425 31/39/42 winches and jacks |
| DECO / household | **7323 94 00, 7323 99 00** household articles · 9403 10 office metal furniture · ex-8309 90 90 caps and lids |
| AUTO | 8708 40 / 70 / 80 parts (gear boxes, road wheels, suspension) · 8716 90 90 trailer parts |
| Not in the proposal | 8201–8205 hand tools, 9405 lighting, 7315 chain, 7616 / 7610 (already Annex I) |

Say **WATCH** — never "in scope" — until adopted. Practical step now: record net steel/alu mass per piece and CN on BOM/QSD for these families so the screen can run the day it is adopted.

## Step 6 — Hand-off
| Need | Go to |
|---|---|
| CBAM € per line / per piece, certificates, route A/B/C, Communication file, default-to-actual | `cbam-default-value-po-cost` |
| CN classification of P.O./P.I. lines | `po-pi-hs-cn-classifier` (if loaded) |
| CBAM watch-out line in a QSD | `qsd-generator` |
| EUDR (no A.R.E.N.A. role) | `eudr-compliance-assessment` |
| Packaging | `ppwr-doc-generator` |
| Batteries | `battery-regulation-compliance` |

## Output (short — no .docx unless the user asks)
1. Verdict line per market (GB and NI separate): IN SCOPE / OUT OF SCOPE / VERIFY.
2. One table: line | CN (document or PROPOSED) | Annex I? | origin | action | owner.
3. Max 5 open items (action, owner, due). Then offer the master skill run if the Ally has requested it in writing.
Bilingual EN (top) / VN (below) when the output goes to the QS team.

## Example
**"Swisstec wood screws to PEVEX (HR) — CBAM?"** → EU-27 → CN 7318 12 90 (PROPOSED if not on the P.I.) is Annex I iron/steel → in scope. PEVEX is the declarant; 50 t check needs PEVEX's annual total. A.R.E.N.A. acts only on PEVEX's written request → master skill builds cost pack + pre-filled Communication file for Swisstec.

**"Steel nails (7317) to HGB?"** → Not Annex I → no CBAM cost. Keep the line visible as out of scope.

## Revision history
| Rev | Date | Change |
|---|---|---|
| 3.1 | 2026-11-22 | VERIFY items checked against OJ text (consolidated 2023/956, Directive 2003/87/EC Art. 16), COM(2025) 989 annexes and GOV.UK/legislation.gov.uk: 30 Sep, 1 Feb 2027 sales, 50 % holding, 50 t, Art. 17(7a), Art. 25(1), Art. 26 penalties confirmed; UK CBAM facts and NI (UK CBAM applies) added; downstream proposal list by department. Still VERIFY: indexed penalty figure, Vietnam ETS (no official source reachable), EU CBAM in NI, COM(2025) 989 Art. 2 date, HMRC return table. |
| 3.0 | 2026-11-22 | Reduced to a screen (≈ 650 → ≈ 90 lines); all values handed off to `cbam-default-value-po-cost` v3.1. Corrected: role per rulebook rev. c2 §2 (no standing data-provider mandate, no declarant branch, no shipment blocking, SRC gate removed); de minimis €2,500/consignment → 50 t/year; 31 May 2027 → 30 Sep 2027 (VERIFY); penalty 3× → €100 indexed (VERIFY); removed wrong default values (7318 "4.91", aluminium "8–12 t incl. indirect"), certificate formula without SEFA, non-Annex I headings 7315/7317/7320/7325/6810; markets split EU-27 / EEA-3 / CH / GB / NI / CA / US. Removed unrelated content: Mermaid boilerplate, hard-coded supplier examples, own data-request form (superseded by Communication Template v2.1.1), wrong companion paths. |
| 2.0 | 2026-05 | Split from eu-horizontal-compliance-assessment. |
| 1.0 | 2025-01 | Initial release. |
