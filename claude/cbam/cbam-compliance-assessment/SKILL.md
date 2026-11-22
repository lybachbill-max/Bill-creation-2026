---
name: cbam-compliance-assessment
description: "Use for a first CBAM screen of a product, P.O., supplier or department for A.R.E.N.A. Vietnam: is it a CBAM good (Annex I CN), does EU CBAM apply in this market (EU-27 only; GB/NI, EEA-3, CH, CA, US handled), who does what (Ally declarant vs supplier vs A.R.E.N.A. drafts on written Ally request only), 50 t de minimis, key dates, and the COM(2025) 989 downstream watch. Hands off to cbam-default-value-po-cost for every number (default values, certificates, EUR per piece, Communication file, default-to-actual). Triggers: CBAM, carbon border adjustment, is this CBAM, CBAM scope, CBAM CN code, CBAM declarant, CBAM 50 tonnes, CBAM deadline, CBAM downstream 2028, UK CBAM, embedded emissions screen, CBAM phạm vi."
---

# CBAM screen — scope, role, dates (rev 3.0, 22 Nov 2026)

> **Role (ARENA rulebook rev. c2 §2 — wins over this skill):** A.R.E.N.A. Vietnam is a pure sourcing office and **not a party to the sale**.
> It is **never** the CBAM declarant, registrant, importer or payer, and has **no standing CBAM mandate**.
> On the Ally's **written request, case by case**, it compiles supplier CN and embedded-emissions data and **drafts** the report.
> EU: the Ally's authorised CBAM declarant (or its indirect customs representative) submits. UK: UK CBAM is an HMRC tax on the UK importer, who registers, files and pays.
> CBAM is **not** an SRC gate item and adds no G1–G5 gate.

**This skill screens only. It carries no default values, benchmarks or prices.** Every figure comes from
`cbam-default-value-po-cost` (master — fetches IR (EU) 2025/2621 as corrected by IR (EU) 2026/1740 and IR (EU) 2025/2620 at run time).

## Status rule
Dates and thresholds below are **snapshots (checked 22 Nov 2026, secondary sources)**. Before citing: ARENA Regulatory Register (V ≤ 30 days) → otherwise live check on EUR-Lex/OJ (GB: legislation.gov.uk / GOV.UK HMRC). Items marked **VERIFY** must be confirmed in the OJ before going into a deliverable.

## Step 1 — Market split
| Destination | Answer |
|---|---|
| EU-27 | EU CBAM (Reg. (EU) 2023/956 as amended by Reg. (EU) 2025/2083) applies → Step 2 |
| EEA-3 (NO, IS, LI), CH | Not in EU CBAM scope (EU ETS linked). Say so and stop |
| GB | **UK CBAM** (Finance Act 2026 Part 5 + SIs; from 1 Jan 2027 — VERIFY in register). Not covered by the master skill; drafts only on written Ally request |
| NI | **VERIFY** with the Ally and the register (Windsor Framework treatment) before any statement |
| CA, US | No CBAM. Say so and stop |

## Step 2 — Is it a CBAM good?
- A good is in scope only if its **CN code is listed in Annex I** of Reg. 2023/956 (as amended). Use the master skill's Step 4 screen (the "Other Countries and Territories" table, prefix match) — not memory.
- Typical A.R.E.N.A. in-scope headings (snapshot, VERIFY per line): iron/steel Ch. 72, 7301–7311, **7318** (screws, bolts, nuts, washers), **7326** (articles n.e.s.); aluminium 7601, 7603–7614, **7616**; cement 2523.
- Typical **out of scope** (no CBAM cost; keep visible on the pack): 7314 mesh, 7315 chain, 7317 nails, 7320 springs, 7323 household articles, 7325 cast articles, 6810 concrete articles, Ch. 94 furniture/lighting.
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
| De minimis | **≤ 50 t net mass per importer per calendar year** (all CBAM goods except electricity/hydrogen) → no declaration, authorisation or certificates. Only the Ally knows its total — record its figure, never assume | Reg. 2025/2083 |
| Authorisation | Required above 50 t from 1 Jan 2026; applications filed by 31 Mar 2026 allowed imports to continue pending authorisation. Customs representatives acting as declarant need authorisation regardless | VERIFY |
| Transitional period | Ended 31 Dec 2025 | — |
| First annual declaration + surrender (2026 imports) | **30 Sep 2027** (moved from 31 May by the Omnibus) | VERIFY |
| CBAM year | Follows **EU customs release date**, not ETD | — |
| Default mark-up | +10 % 2026 · +20 % 2027 · +30 % 2028 on (steel, aluminium, cement) | master skill |
| Carbon price paid at origin (Art. 9) | Deductible only if effectively paid and documented. Vietnam: none recorded — VERIFY in register (pilot ETS status) | VERIFY |
| Penalty, certificates not surrendered | €100/tCO₂e indexed (Art. 26(1)) | VERIFY |
| Penalty, import without authorisation | Art. 26 as amended | VERIFY |

## Step 5 — Downstream watch (WATCH, not in force)
COM(2025) 989 proposes extending CBAM to selected downstream steel/aluminium products from 1 Jan 2028. **Proposal only.** Do not state that a specific A.R.E.N.A. family (e.g. steel/alu garden furniture) is covered until the adopted annex lists its CN. Practical step: keep net steel/alu mass per piece on the BOM/QSD so a screen can be run quickly if adopted.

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
| 3.0 | 2026-11-22 | Reduced to a screen (≈ 650 → ≈ 90 lines); all values handed off to `cbam-default-value-po-cost` v3.1. Corrected: role per rulebook rev. c2 §2 (no standing data-provider mandate, no declarant branch, no shipment blocking, SRC gate removed); de minimis €2,500/consignment → 50 t/year; 31 May 2027 → 30 Sep 2027 (VERIFY); penalty 3× → €100 indexed (VERIFY); removed wrong default values (7318 "4.91", aluminium "8–12 t incl. indirect"), certificate formula without SEFA, non-Annex I headings 7315/7317/7320/7325/6810; markets split EU-27 / EEA-3 / CH / GB / NI / CA / US. Removed unrelated content: Mermaid boilerplate, hard-coded supplier examples, own data-request form (superseded by Communication Template v2.1.1), wrong companion paths. |
| 2.0 | 2026-05 | Split from eu-horizontal-compliance-assessment. |
| 1.0 | 2025-01 | Initial release. |
