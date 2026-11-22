---
name: "cbam-default-value-po-cost"
description: "Use to turn an uploaded P.O., P.I. or supplier offer into the A.R.E.N.A. CBAM cost workbook (cost per line and per piece at default values; route A vs B vs C) AND the pre-filled official CBAM Communication Template v2.1.1 for the supplier's installation, with the bilingual default-to-actual guideline (data checklist mapped to template cells, break-even mill SEE). Triggers: CBAM cost per PO/PI/offer, CBAM default value, CBAM actual value, CBAM communication file, CBAM surcharge next to FOB, default to actual, chi phí CBAM theo PO."
---

# CBAM cost + Communication file from a P.O. / P.I. / offer — default (A), mixed (B), actual (C) — v3.2 (22 Nov 2026)

> **Role (ARENA rulebook rev. c2 §2):** A.R.E.N.A. Vietnam is a pure sourcing office. It is **never** the CBAM declarant, importer, registrant or payer.
> It prepares CBAM drafts **only on the Ally's written request, case by case**. The Ally's authorised CBAM declarant (or its indirect customs
> representative) decides the method, declares and surrenders certificates. Every output is a **DRAFT for Ally review**.
> EU CBAM only: the destination must be EU-27. CH, CA, US: CBAM does not apply — say so and stop. EEA-3: not in EU CBAM scope (EU ETS linked) — say so and stop. GB: UK CBAM (HMRC tax on the UK importer, who registers, files and pays) is **not covered by this skill**; drafts only on written Ally request, case by case (rulebook §2) — say so and stop. NI: VERIFY with the Ally before building.

## When to use
- "How much CBAM do we pay on this P.O./P.I./offer", "CBAM cost per piece / per line", "CBAM surcharge next to FOB", "fill the CBAM communication file",
  "compare default vs supplier data", "how do we move from default to actual values".
- Input: P.O., P.I. or supplier offer (xlsx/csv export, or PDF) for CBAM goods shipped to an EU-27 Ally.

## Outputs (always, per request)
| # | File | Granularity | Content |
|---|---|---|---|
| 1 | `ARENA-CBAM-DV-<Ally>-<PO>-Rev<n>.xlsx` — **CBAM cost workbook, compact (4 visible sheets)** | one per P.O. / P.I. / offer | `1_Summary` (gate, prices/FX, per-P.O. t / certificates / € / €-per-pc range / % FOB / € if released 2027 or 2028, 50 t check) · `2_Lines` · `3_Open_Items` (grouped, owner, due) · `4_Default_to_Actual` (guideline + calculator) |
| 2 | `CBAM_Communication_<Supplier>_<Year>_PREFILLED_DRAFT.xlsx` — **official Communication Template v2.1.1, pre-filled** | one per installation × reporting year (several P.O.s of one factory share one file) | Period, goods category, process, products (CN + name), proposed precursors at DEFAULT; supplier-only cells blank/`[___]`, coral, commented = the data request to the supplier |
| 3 (only with supplier data) | `CBAM_Communication_<Supplier>_<PO>_RouteB/C_DRAFT.xlsx` + `4B_Route_Compare` | per installation | Filled template with the supplier's process data (B) and the mill's verified SEE (C); A/B/C comparison |

Why output 2 is a pre-filled data request under route A: template v2.1.1 accepts default values **only for purchased precursors** (`E_PurchPrec`: 'Measured' / 'Default' / 'Unknown'); the SEE of the finished good is always calculated from the installation's process data. Under route A the declarant uses the Annex I default of the finished good directly (Art. 7(2)(b) Reg. 2023/956) — that is what output 1 computes. The Commission's communication page still lists the 18 Dec 2024 template as current (checked 21 Nov 2026).

## Hard rules
1. **Never estimate a regulatory value.** Default values and benchmarks come from the OJ text fetched at run time (Step 2). If a value cannot be read, write `VERIFY` and stop that line. The snapshot table below is only a cross-check and must be labelled as such.
2. **Never invent supplier data.** Supplier, factory, installation, address fields stay `[___]` (rulebook §6). CN code, origin, kg per piece, quantities, release date, production t, direct emissions, precursor tonnes and mill country come from the document, the BOM or the supplier — if missing, list them as open items and ask. A CN proposed by IQA (`--cn-rule`) or an assumed origin (`--origin`) is written as **PROPOSED / ASSUMPTION** with a cell comment and an open item.
3. **Default value = `total emissions` column + mark-up.** IR 2026/1740 Annex I: *"For the calculation of the number of CBAM certificates, the default values of the column 'total emissions' shall be selected and increased"* — cement, iron & steel, aluminium, hydrogen +10 % (2026), +20 % (2027), +30 % (2028 onwards); fertilisers +1 %. Country not listed, '–', or no value for the CN → table **"Other Countries and Territories"** (e.g. Cambodia has no iron/steel or aluminium rows).
4. **Free allocation adjustment with defaults** (IR 2025/2620, Annex point 4, Equation 6): SEFA = CBAM factor × CSCF × **BMg (Column B)** for the production route shown in the default table, looked up by the **full CN of the good** (country tables are often at 4–6 digits, benchmarks at 8). Never use BMg* (Column A, process-only) on the default route.
5. **Certificates** = MAX(0, tonnes × (default × (1 + mark-up) − SEFA) − carbon price effectively paid at origin ÷ certificate price). 1 certificate = 1 tCO₂e.
6. **De minimis** (Reg. (EU) 2025/2083): if the Ally's total CBAM imports in the calendar year (all suppliers, all CBAM sectors except electricity/hydrogen) are **≤ 50 t net mass**, nothing is payable. Only the Ally knows its total — record the Ally's figure, never assume it.
7. **Price**: 2026 = one price per quarter of EU customs release (Q1 €75.36, Q2 €75.28, Q3 €82.32; Q4 published 4 Jan 2027 — re-check the Commission CBAM price page each run). From 2027 the price is weekly (enter per line in `2_Lines` col AB, price override). Where no published price applies, use the planning price and flag the line **ESTIMATE**.
8. **CBAM sits next to FOB, never inside it** — FOB is the basis of the customs value. Cost-sharing (surcharge vs supplier concession) is a commercial decision between supplier and Ally; A.R.E.N.A. only shows the numbers.
9. **Default route needs a documented justification and a named Ally authoriser** (ways-of-working rule). The gate shows `OPEN` until the request ref., authoriser and date are filled, and `STOP` if the destination does not start with 'EU-27'.
10. **Actual values (route C)** (IR 2025/2620 Eq. 2–5): SEE = (direct emissions of the process + Σ precursor t × precursor SEE) ÷ t produced, **no mark-up**; SEFA = factor × CSCF × BMg* (Col. A, the good's own process) + Σ m_i × SEFA_i, where m_i = t of precursor i per t of good and SEFA_i = the producer's verified SEFA, else factor × CSCF × BMg (Col. B) of the precursor CN/route. Actual data is declarable **only when verified** by an accredited verifier (Reg. 2023/956 Art. 8, IR 2025/2546); unverified actual inputs fall back to the default and the pack says "NOT declarable".
11. **Release date**: CBAM year, factor, mark-up and price follow the EU customs release, not ETD. If the document has ETD only, set the release date = **ETD + transit** (forwarder schedule; if none, 35 days Asia → EU sea as **ASSUMPTION**) and pass it with `--release`, flagged with a cell comment. **When ETD + transit crosses 31 Dec, the headline (`1_Summary`, reply table) uses the next CBAM year** (factor, mark-up, planning price); the earlier year stays as the sensitivity. Never count such a P.I. in the earlier year's 50 t total without saying so.
12. Bilingual EN (top) / VN (below) on guidance and labels; the official template stays in English. Plan first, wait for approval (rulebook §10); never overwrite a user file — work on copies, always write new files.

## Route ladder (explained to users in `4_Default_to_Actual`)
| Supplier data available | Route | Output |
|---|---|---|
| None, or not verified | **A — final-good default** (Art. 7(2)(b) Reg. 2023/956) | Cost workbook + pre-filled Communication file (= data request) |
| Installation's own process data (production t, direct emissions) but **not** its steel/aluminium mill's data | **B — actual process + precursor defaults** (IR 2025/2547 Art. 15) | Cost workbook **with** `4B_Route_Compare` + filled Communication Template |
| Installation's process data **and** the mill's verified SEE (and SEFA if available) | **C — actual values** (Art. 7(1); IR 2025/2620 Eq. 2–5) | `4B_Route_Compare` (A/B/C, per-line €/pc, break-even mill SEE) + filled template with precursors as "Measured" |

Route C beats A only when the actual SEE is low enough: the break-even mill SEE (per import year) is the key negotiation figure with the supplier. Route B is **not always cheaper**: a Vietnamese fabricator using Chinese HR coil at its default (3.187 × 1.1) can exceed the Viet Nam final-good default (2.37 × 1.1). Always show the comparison; the declarant chooses. The template's old "precursors < 20 %" guidance was a transitional-period rule; IR 2025/2547 Art. 15 sets no such limit.

## Declarant calendar (context for the Ally — not an A.R.E.N.A. obligation; OJ-checked 22 Nov 2026)
- Annual CBAM declaration + certificate surrender: **30 Sep** of the following year, first **30 Sep 2027** for 2026 (Reg. 2023/956 Art. 6(1), 22(1) as amended by 2025/2083).
- Certificate sales from **1 Feb 2027** (Art. 20(1)); from 2027 the declarant holds ≥ 50 % of year-to-date embedded emissions at each quarter end (Art. 22(2)).
- 50 t net mass per importer per calendar year, all CN codes aggregated; above it, all that year's imports count (Art. 2a). Applicants by 31 Mar 2026 may import pending authorisation (Art. 17(7a)).
- Penalties: certificates not surrendered = EUR 100/tCO₂e indexed to EU CPI (Art. 26(1); Dir. 2003/87/EC Art. 16(3)–(4); indexed figure VERIFY). Import without authorisation = 3–5 × that, per certificate (Art. 26(2)); above 50 t without authorisation = on the whole year's emissions (Art. 26(2a)).
- Vietnam (Art. 9): pilot ETS with free allocation reported → no carbon price effectively paid unless documented (VERIFY — secondary sources only).

## Workflow
**Step 0 — Gate G0 (request).** Confirm: Ally name, the Ally's written request reference/date, EU Member State, declarant. If no written request → stop and offer to draft the request email. Show the user a short plan and wait for approval.

**Step 1 — Scripts.** Load in this order: (1) the skill's own `scripts/` folder (bundled copies, listed in `scripts/MANIFEST.md` with SHA-256); (2) the Project "CBAM" docs `claude/cbam-default-value-po-cost/*.py` with `project_read`; (3) files attached by the user. Copy them to a work folder, e.g. `/home/claude/cbam/scripts/`. If a bundled file's hash differs from the manifest, or the Project copy is newer, use the Project copy and say so. If none is available: say so, run only `scripts/regression_check.py` (independent route-A cross-check, snapshot values, not a deliverable) and ask the user to attach the scripts — never rewrite them from memory. Requires `openpyxl`, `pandas`, `lxml`, `pycountry` (`pip install --break-system-packages` if missing). Copy every upload to its own work folder first and run Python with `-I`.

**Step 2 — Fetch the official values (every run).** `python3 -I oj_defaults.py fetch <ojdir>` downloads IR (EU) 2026/1740 and IR (EU) 2025/2620 and parses them into `oj_data.json`. EUR-Lex answers scripts with a bot challenge (HTTP 202, AWS WAF) — the script then uses the Publications Office **Cellar API** (`https://publications.europa.eu/resource/celex/32026R1740` and `32025R2620`, `Accept: application/xhtml+xml`, `Accept-Language: eng`); same OJ text, verified identical on 21 Nov 2026. Never try to solve or bypass the challenge. If both fail, say so, ask the user to attach the OJ HTML, and do not fall back silently to the snapshot. Spot-check with `python3 -I oj_defaults.py lookup <ojdir> 73269098 VN 2026` (must give 2.37, BMg 1.491); if it differs from the snapshot, the OJ fetch wins — tell the user a newer correction may exist and check for amendments to IR 2025/2621 after 31 Jul 2026.

**Step 3 — Read the document.**
- xlsx/csv: `python3 -I po_reader.py <file> case_<PO>.json --ally HGB --po <no> --ally-name "..." --member-state DE [--origin VN] [--cn-rule "REGEX=CN8" ...] [--release YYYY-MM-DD] [--sheet NAME] [--lines-csv lines.csv]`
  - Picks the item sheet automatically (ARENA P.I. formats, outdoor and non-outdoor: 'Supplier Ref', 'Description', 'SKU Net Weight', 'Order Qty', 'Unit Price (after discount)', 'Shipment ETD', 'Total Gross Weight'); key-priority mapping (so 'Packing pcs/' is not read as quantity); stops at the Total row (footer text is ignored).
  - Reports every field that is not on the document; checks net weight × qty against the line gross weight (flags, keeps the higher net figure); offer without quantity → qty 1 → cost per piece only.
  - CN: the document's own code wins. Otherwise IQA proposes per product family with `--cn-rule` (e.g. wood screws `VIJAK=73181290`, drywall screws `GIPS=73181499`, steel article n.e.s. `CADDY=73269098`), all PROPOSED. Say when candidate codes share the same default and BMg (cost unaffected); a stainless or different heading would change it.
  - Line notes in the case JSON (`notes` per line: F CN, G origin, H qty, I mass, J price, K date) become cell comments; add any extra note (e.g. two price sheets on one P.I.) by editing the JSON.
- PDF: extract text (pdfplumber), then write the case JSON (or `lines.csv`) by hand with the same fields: `ally, po_no, line, item_ref, description, cn8, origin, qty_pcs, kg_per_pc, fob_usd_pc, eu_release_date` (+ optional `carbon_price_paid_eur`, `price_override_eur`). `origin` = country of origin of the **good**; `kg_per_pc` = net mass of the CBAM material (steel/aluminium) in one piece, without packaging or non-CBAM parts; `eu_release_date` = actual or expected EU customs release (ETA + clearance).

**Step 4 — Scope screen.** A CN is a CBAM good only if the "Other Countries and Territories" table of Annex I lists it (prefix match). Out-of-scope lines (e.g. 7314 mesh, 7317 nails, 7323 household articles, 9401/9403 furniture) carry no cost; keep them visible as "Out of CBAM scope — no cost". Mention COM(2025) 989 as **WATCH** (proposal, from 1 Jan 2028 if adopted) where the line is in its annex: e.g. 7314 fencing/mesh, 7317 nails, 7323 9x household articles, ex-8302 fittings, 9401 79 00 metal-frame seats, ex-9403 20 metal furniture (see cbam-compliance-assessment Step 5). 82 hand tools and 9405 lighting are not in the proposal.

**Step 5 — Cost workbook (output 1).** Build the Communication file first (Step 6): its `_open_items.json` feeds `3_Open_Items`.
`python3 -I build_template.py <ojdir> ARENA-CBAM-DV-TEMPLATE-Rev3.xlsx` builds the blank compact template (hidden `_Param`, `_Defaults` = all 122 Annex I country tables × 260 CN rows with the Other-table fallback pre-applied, `_Bench` by CN|route, `_Countries` ISO2 → Annex I name, `_Scope`; A4 landscape, one page wide). Then
`python3 -I fill_lines.py ARENA-CBAM-DV-TEMPLATE-Rev3.xlsx case_<PO>.json ARENA-CBAM-DV-<Ally>-<PO>-Rev0.xlsx [<comm>_open_items.json ...]` writes the gate (semantic keys: ally, request_ref, destination, declarant, po, justification, authorised_by, authorised_date), lines A–I with comments, the P.O. list, the de minimis rows, the calculator rows (proposed precursor) and a grouped `3_Open_Items` list — one row per issue type (CN, origin, mass, NW/GW, release date, price, Communication file, gate, de minimis), not per line (≤ 200 lines per pack; split above). Before sending: update the price block in `1_Summary` (H6:I11) from the Commission page and the agreed USD/€ rate (default 1.1256 = ASSUMPTION).

**Step 6 — Communication file (output 2), one per installation × year.** Write `comm_<Supplier>.json`:
```json
{"label":"SWISSTEC","year":2026,"ally":"PEVEX","country_hint":"Vietnam (seller address)","justification":"Data gaps",
 "process_name":"Cold heading, thread rolling, heat treatment and coating of steel screws",
 "cases":["case_PI-03Aug2026.json","case_PI-26102026.json"],
 "product_names":{"73181290":"Wood screws, steel, not stainless"},"precursor_origin":{}}
```
`python3 -I build_communication.py "CBAM Communication template for installations_en_20241213.xlsx" <ojdir> comm_<Supplier>.json CBAM_Communication_<Supplier>_<Year>_PREFILLED_DRAFT.xlsx`
- Use the bundled template `scripts/CBAM Communication template for installations_en_20241213.xlsx` (official v2.1.1 + A.R.E.N.A. `CBAM_Fill_Guide` sheet, owner-confirmed; SHA-256 in `scripts/MANIFEST.md`), else the Project copy. Copy it, never edit the original. The `CBAM_Fill_Guide` sheet is internal guidance — delete it from the copy before the file is sent to a supplier only if the Ally asks for a clean Commission file. One goods category per file (split steel and aluminium).
- Blue = pre-filled by A.R.E.N.A.; coral = supplier fills (A_InstData I19–I32, I26, F102…; D_Processes L16/L27/L41/L54; E_PurchPrec L(b+3)/L(b+14)/L(b+24) per block). Precursor SEE is filled only when the mill country is known; otherwise its comment lists default × mark-up for VN / CN / IN / ID / Other. Writes `<out>_open_items.json`.
- Precursors are PROPOSED from `precursors.py`: screws/bolts → wire rod 7213 91 49 or drawn wire 7217 10 39; wire articles → drawn wire; sheet articles (7326, 7323) → CR sheet 7209 17 90, HR coil 7208 39 00, galvanised 7210 49 00, tube 7306 30 77; structures → HR coil / tube; tubes → HR coil; aluminium → profiles 7604 29 90 or unwrought 7601 20. The supplier confirms from BOM / purchase invoices / mill certificates.

**Step 7 — Routes B and C (output 3, only with supplier data).** Write `route_b.json` (same file for C). For route C give, per precursor, `"basis":"actual","see_actual":<verified SEE>,"sefa_actual":<verified SEFA or null>,"verified":true,"verifier":"...","source":"..."`, and in `process` `"verified":true`. Never enter an unverified figure as verified.
```json
{"period":{"start":"2026-01-01","end":"2026-12-31"},
 "installation":{"country_iso2":"VN","name":"[___]"},
 "process":{"name":"Cutting, welding and coating of steel articles","production_t":120,"for_market_t":120,"direct_emissions_tco2e":6.0,
            "electricity_mwh":null},
 "precursors":[{"name":"Hot-rolled steel coil","cn8":"72083900","origin":"CN","purchased_t":130,"consumed_t":128,"other_t":2}],
 "products":[{"cn8":"73269098","name":"Steel garden frame"}],
 "justification":"Data gaps","apply_markup_to_precursor_defaults":true}
```
- `python3 -I fill_template.py <template v2.1.1> route_b.json <ojdir> CBAM_Communication_<Supplier>_<PO>_RouteB_DRAFT.xlsx`
- For the `4B_Route_Compare` sheet run the v1 pack builder with `lines.csv` (from `po_reader.py --lines-csv`) and a `config.json` containing `"route":"B"` or `"C"` and `"route_b":"route_b.json"`:
```json
{"ally":"HGB","ally_request_ref":"[___]","declarant":"[___]","supplier":"[___]","installation":"[___]",
 "justification":"Data gaps","justification_detail":"[___]","authorised_by":"[___]","authorised_date":"[___]",
 "prepared_by":"IQA, A.R.E.N.A. Vietnam","rev":"0","oj_checked":"YYYY-MM-DD",
 "fx_usd_per_eur":1.1256,"fx_note":"ASSUMPTION — replace with agreed rate","planning_price":82.32,
 "quarterly_prices":{"2026-Q1":[75.36,"2026-04-07"],"2026-Q2":[75.28,"2026-07-06"],"2026-Q3":[82.32,"2026-10-05"],"2026-Q4":[null,"due 2027-01-04"]},
 "ally_other_tonnes":null,"route":"B","route_b":"route_b.json"}
```
  `python3 -I build_pack.py lines.csv config.json <ojdir> ARENA-CBAM-DV-<Ally>-<PO>-RouteB-Rev<n>.xlsx` (note: the v1 gate formula checks the wrong cells — rely on the v3 cost workbook's gate in `1_Summary` B5–B13).
- `direct_emissions_tco2e` must come from the supplier; if missing the cell stays `[___]` and route B cannot be finalised.
- Mark-up on precursor defaults: applied by default (conservative reading of the Annex I preamble) — flag it as VERIFY with the declarant's verifier.
- Route C precursors are written as `Measured` with the verified SEE and no mark-up; template v2.1.1 has no SEFA field, so the precursor SEFA lives only in `4B_Route_Compare` and must be passed to the declarant with the pack.
- Steel/aluminium: indirect emissions are not counted in the definitive period; leave electricity blank unless the declarant asks.

**Step 8 — Validate before sending.**
- Recalculate each cost workbook with the xlsx skill's `recalc.py`: must report 0 errors.
- Every in-scope line in `2_Lines` col R shows `OK` or `OK — ESTIMATE`; the rest appear in `3_Open_Items`. Hand-check one line: tonnes × (default × (1 + mark-up) − factor × CSCF × BMg) × price.
- `2_Lines` col AG (grouped) shows the Annex I table used for each line; no blank value on an in-scope line. MINIFS/MAXIFS are written as `_xlfn.MINIFS` / `_xlfn.MAXIFS` (otherwise #NAME?).
- Communication files: open in **Excel** and press Ctrl+Alt+F9. LibreOffice shows false `#N/A` from `COUNTIF(range,NA())` in A_InstData N/AG columns — not data errors. Control cells must be 0: D_Processes L42, E_PurchPrec L39. With supplier data, Summary_Products I10 must equal the `4B_Route_Compare` SEE of the route filled (B or C).
- openpyxl drops some conditional-format extensions of the official template (visual only); say so when delivering the template.

**Step 9 — Deliver.** Send the cost workbooks recalculated (cached values show in phone previews) and the Communication files as written by openpyxl. Reply per the template below.

## Cost workbook sheets (v3 compact — keep the output short and practical)
- `1_Summary`: gate B5–B12 (Ally, request ref., destination starting 'EU-27', declarant, P.O., justification, authoriser, date) → B13 READY / OPEN / STOP; price & FX block H6:I11; P.O. table rows 16–25 (lines, in scope, CBAM t, certificates, €, €/pc min–max, % of P.O. FOB, € if released 2027 / 2028 at planning price, flags, status) + TOTAL; de minimis rows 30–32.
- `2_Lines`: inputs A–I (P.O., item ref, description, CN, origin, qty, steel/alu kg/pc, FOB, EU release date); results J–R (in scope, CBAM t, SEE used, adj./t, certificates, €, €/pc, % FOB, status); steps and look-ups grouped and collapsed in S–AP (year, default, mark-up, BMg, factor, CSCF, price, carbon price paid AA and price override AB as inputs, CN clean, Annex I country, key, scope, table used, benchmark CN, route, BMg, € 2026/2027/2028 at planning price, USD/pc, FOB value).
- `3_Open_Items`: ≤ 20 grouped rows — #, item, what is missing, action, owner, due (supplier items before the earliest ETD; gate items before Rev0), status OPEN/CLOSED.
- `4_Default_to_Actual` (bilingual, one page): A/B/C in one paragraph; 5 steps (check pay-off → Ally written request → supplier fills the Communication file → mill's verified SEE → verification, IQA re-run, declarant chooses); 10-line data checklist mapped to template cells; calculator (6 rows): line no., input CN (PROPOSED), mill country, m, direct emissions per t → cert./t A, cert./t B, **break-even mill SEE = (cert./t A + SEFA − d) ÷ m**, result text. SEE B = d + m × input default × (1 + mark-up, VERIFY); SEFA = f × CSCF × (BMg* good + m × BMg input).
- Removed in v3 (redundant): `0_Guide` text (now one line in `1_Summary`), `6_DV_Communication` (duplicates the Communication file), `7_Projection` (replaced by the 2027/2028 columns).

## Template v2.1.1 cell map (verified with openpyxl on the 20241213 file, 21 Nov 2026)
| Sheet | Cells | Content |
|---|---|---|
| A_InstData | I9 / L9 | Reporting period start / end (dates) |
| A_InstData | I19–I32 (merged I:N) | Installation name, English name, street, activity, post code, P.O. box, city, **I26 country (list CNTR_ListCountriesName, e.g. "Vietnam")**, UNLOCODE, lat, lon, representative, email, phone |
| A_InstData | E62 / I62 | Aggregated goods category ("Iron or steel products", "Aluminium products") / route ("All production routes") |
| A_InstData | E83 / F83 / L83 | Process P1 category / included goods / process name |
| A_InstData | E102 / F102 / G102 / L102 (+1 row per precursor) | Purchased precursor category / ISO2 country / route / name ("Unwrought aluminium" routes: "Primary (electrolytic) smelting", "Secondary melting (recycling)") |
| D_Processes (P1 block rows 11–75; next block +65) | L16, L27, L41, L42 control, K50/L50, L54, L65–L67 | Production t, for market t, non-CBAM t, control (= 0), heat / waste gas flags, **directly attributable emissions**, electricity MWh / EF / source |
| E_PurchPrec (block k starts at row b = 14 + 44·(k−1)) | L(b+3), L(b+14), L(b+24), L(b+25) control, **L(b+35)**, M(b+35), K(b+40) | Purchased t, consumed in P1, other use, control (= 0), **SEE direct** (default or verified actual), 'Measured' / 'Default' / 'Unknown' (CONST_MeasDefaultUnknown), justification ('Unreasonable costs for more accurate monitoring' / 'Data gaps' / 'Other') |
| Summary_Products | D10 / F10 / H10 (+1 row per product) | Process name / CN code / product name; results I10 SEE direct, K10 SEE total, M10 default share |
| Parameters_Constants | B1 → "Transitional" (hidden) | Do **not** change hidden sheets; note that the file predates the definitive period |

## Verified snapshot — default totals (tCO₂e/t, before mark-up) and benchmarks
Source: IR (EU) 2026/1740 Annex I (OJ L 31.7.2026, applies from 1 Jan 2026) and IR (EU) 2025/2620 point 5.3; read 10 Nov 2026 (EUR-Lex) and 21 Nov 2026 (Cellar). Cross-check only — the run-time fetch wins. Cambodia has no iron/steel or aluminium rows → "Other Countries and Territories".

| CN | Goods | VN | IN | CN | ID | KH / Other | Route | BMg (Col. B) | BMg* (Col. A) |
|---|---|---|---|---|---|---|---|---|---|
| 7326 90 98 | Articles of iron/steel n.e.s. | 2.370 | 4.910 | 3.076 | 8.250 | 4.151 | (C) | 1.491 | 0.112 |
| 7326 20 00 | Articles of steel wire | 2.350 | 4.910 | 3.076 | 8.230 | 4.051 | (C) | 1.397 | 0.071 |
| 7308 90 98 | Structures & parts n.e.s. | 2.840 | 5.930 | 6.035 | 8.250 | 5.064 | (C) | 1.491 | 0.112 |
| 7318 15 88 | Hex/threaded bolts | 2.750 | 5.720 | 6.375 | 8.230 | 4.801 | (C) | 1.364 | 0.038 |
| 7318 16 99 | Nuts | 2.960 | 5.140 | 5.045 | 8.540 | 4.693 | (C) | 1.364 | 0.038 |
| 7318 22 00 | Washers | 2.410 | 5.140 | 4.555 | 8.540 | 4.322 | (C) | 1.364 | 0.038 |
| 7318 12 90 / 7318 14 91 / 7318 14 99 | Wood / spaced-thread / self-tapping screws, non-stainless | 2.350 | 4.270 | 2.738 | 8.230 | 3.962 | (C) | 1.364 | 0.038 |
| 7306 30 77 | Welded tubes, circular | 2.370 | 4.320 | 3.565 | 8.250 | 4.141 | (C) | 1.491 | 0.112 |
| 7616 99 90 | Articles of aluminium n.e.s. | 2.480 | 4.126 | 5.559 | 2.510 | 3.891 | VN (L) · others (K) | VN 0.148 · others 1.485 | 0.056 |
| 7610 90 90 | Aluminium structures | 2.040 | 3.444 | 4.896 | 2.070 | 3.212 | VN (L) · others (K) | VN 0.152 · others 1.493 | 0.060 |
| 7604 29 90 | Aluminium profiles | 2.040 | 3.444 | 4.881 | 2.070 | 3.251 | VN (L) · others (K) | VN 0.152 · others 1.493 | 0.060 |
| 7208 39 00 | HR coil < 3 mm (precursor) | 2.350 | 4.280 | 3.187 | 8.230 | 4.049 | (C) | 1.370 | 0.044 |
| 7209 17 90 | CR sheet (precursor) | 2.370 | 4.280 | 3.205 | 8.250 | 4.101 | (C) | 1.458 | 0.079 |
| 7210 49 00 | Galvanised sheet (precursor) | 2.370 | 4.280 | 3.205 | 8.250 | 4.101 | (C) | 1.491 | 0.112 |
| 7213 91 10 / 91 49, 7217 10 39 | Wire rod / drawn wire (precursor) | 2.350 | 4.270 | 3.169 | 8.230 | 3.996 | (C) | 1.364 | 0.038 |

**Phase-in** (Directive 2003/87/EC Art. 10a(1a); CSCF: Commission Implementing Decision (EU) 2026/1862 = 100 % for 2026–2030):

| Year | 2026 | 2027 | 2028 | 2029 | 2030 | 2031 | 2032 | 2033 | 2034 |
|---|---|---|---|---|---|---|---|---|---|
| CBAM factor | 97.5 % | 95 % | 90 % | 77.5 % | 51.5 % | 39 % | 26.5 % | 14 % | 0 % |
| CSCF | 100 % | 100 % | 100 % | 100 % | 100 % | VERIFY | VERIFY | VERIFY | n/a |
| Default mark-up | 10 % | 20 % | 30 % | 30 % | 30 % | 30 % | 30 % | 30 % | 30 % |

Stainless-steel benchmarks carry two values: (1) production years 2026–27, (2) 2028–30 — the workbook picks by year.

## Worked example (route A, checked 10 and 21 Nov 2026)
Steel garden frame, CN 7326 90 98, origin Viet Nam, 1,200 pcs × 8.5 kg, EU release 15 Aug 2026 (Q3, €82.32):
- Mass 10.2 t · SEE used 2.37 × 1.10 = 2.607 · SEFA 0.975 × 1.00 × 1.491 = 1.4537 tCO₂e/t
- Certificates 10.2 × (2.607 − 1.4537) = **11.763** · cost **€968.36** · **€0.807 per piece** (≈ 4.9 % of a USD 18.50 FOB at 1.1256 USD/€)
- Same item in 2028 at the same price: €1.217 per piece; in 2034: €2.156 per piece.

## Worked example (routes B and C, ILLUSTRATIVE mill data)
Same frame; factory made 120 t, own direct emissions 6 tCO₂e, used 128 t HR coil (China) with an assumed verified mill SEE 2.10, no mill SEFA:
- SEE (6 + 128 × 2.10) ÷ 120 = 2.290 · m = 1.0667 · SEFA 0.975 × (0.112 + 1.0667 × 1.370) = 1.534
- Certificates 0.756 per t · **€0.529 per piece** (route A €0.807; route B with the coil at default 2.255 cert./t = €1.578)
- Break-even mill SEE (C = A): 2.47 (2026), 2.69 (2027), 2.91 (2028) tCO₂e/t of coil — the `4_Default_to_Actual` calculator reproduces 2.472.

## Test runs
- **21 Nov 2026** — DIHAFO → HGB P.O. 4500004675 (steel plant caddies) and Swisstec → PEVEX P.I. 03 Aug 2026 / 26102026 (first versions): Swisstec 12.774 t / €1,319.79 and 36.045 t / €3,724.19 (ESTIMATE; ≈ €4,523 if released in 2027); DIHAFO P.I. has no weight → open item; 18 lines of P.I. 26102026 had net × qty > gross weight. These versions carried no CN and no origin.
- **22 Nov 2026 (regression)** — Swisstec → PEVEX **revised** P.I.s (`…PI-03.Aug.2026_revised.xlsx`, `…PI-26102026_3_CONTS-Revised.xlsx`), recomputed independently with `scripts/regression_check.py`: identical results (64 + 78 lines; 12.774 t / 16.03 cert. / €1,319.79; 36.045 t / 45.24 cert. / €3,724.19 at 2026, €4,522.68 at 2027; 18 NW × qty > GW lines). The revised P.I.s print **origin "Viet Nam"** (document value, no longer an assumption); CN still absent → PROPOSED (132 lines 7318 12 90, 10 lines 7318 14 99, same default/BMg). P.I. 26102026 ETD 16 Dec 2026 → release 2027 under rule 11 → headline **€4,522.68**; PEVEX 2026 total from Swisstec then 12.774 t, not 48.8 t. Pipeline scripts not available in that session → workbook/Communication outputs not re-tested.

**Regression expectations** (`python3 -I scripts/regression_check.py <PI files>` must reproduce): 12.774 t / €1,319.79 and 36.045 t / €3,724.19 (2026) / €4,522.68 (2027). Any difference means a rule or snapshot changed — find out which before delivering.

## Reply template (short and practical — the files carry the detail)
1. Verdict line: scope, PASS / PENDING ACTIONS / FAIL.
2. One table: P.O. | CBAM t | € | €/pc range | % FOB | € if 2027 | status.
3. At most 5 numbered findings (action, owner, due) — the full list is in `3_Open_Items`; do not repeat it.
4. The files, one line of context. No method recap; sources only when a value changed.

## Scripts (Project "CBAM" › `claude/cbam-default-value-po-cost/`)
| Script | Purpose |
|---|---|
| `oj_defaults.py` | Fetch/parse OJ defaults and benchmarks (EUR-Lex → Cellar fallback); `lookup <ojdir> <CN> <ISO2> [year]` |
| `po_reader.py` | P.O. / P.I. / offer → case JSON (+ optional lines.csv) with notes and open items |
| `precursors.py` | Precursor library (PROPOSED precursors per finished-good CN) |
| `build_template.py` | Blank cost workbook template (Rev3 compact: 4 visible sheets + hidden reference tables) |
| `fill_lines.py` | Case JSON → cost workbook |
| `build_communication.py` | Case JSON(s) → pre-filled Communication Template per installation × year |
| `fill_template.py` | Routes B/C: route_b.json → filled Communication Template |
| `build_pack.py` | v1 pack builder; used for `4B_Route_Compare` with route_b.json |
| `regression_check.py` | Independent route-A cross-check (no pipeline dependency; snapshot values for 7318 VN only) — test tool, never a deliverable |

Bundled copies live in the skill's `scripts/` folder and are versioned with this file (`scripts/MANIFEST.md` holds the SHA-256 of each; the Project copy wins if they differ). The skill zip must be rebuilt whenever a script changes.

## Change log
- v3.2 (22 Nov 2026): rule 11 — release = ETD + transit; headline uses the next CBAM year when it crosses 31 Dec; test-run notes updated for the revised Swisstec P.I.s (origin on document); scripts bundled in `scripts/` (load order skill → Project → attachment, SHA-256 manifest) + `regression_check.py` with expected results.
- v3.1a (22 Nov 2026): declarant calendar OJ-checked (Art. 2a, 6, 17(7a), 20, 22, 25, 26; Dir. 2003/87/EC Art. 16); COM(2025) 989 WATCH list by CN in Step 4.
- v3.1 (22 Nov 2026): master CBAM skill (cbam-compliance-assessment rev 3.0 now hands off here for all values); title/version aligned; stale sheet references fixed (`2_Lines` col AB, `1_Summary` gate); EEA-3 / GB / NI wording aligned to rulebook rev. c2 §2; declarant calendar added (30 Sep deadline, 50 t, penalties — VERIFY). No calculation change.
- v3 (22 Nov 2026): compact output — 4 visible sheets (Summary, Lines, Open items, Default→actual), reference tables hidden, steps grouped; grouped open-items list incl. Communication-file cells; € if released 2027/2028 per P.O.; semantic gate keys; landscape print; short reply template. Same calculations (worked examples unchanged).
- v2 (21 Nov 2026): outputs = cost workbook + pre-filled Communication file (+ B/C file with supplier data); `8_Default_to_Actual` guideline and calculator; full Annex I table in the workbook (any CN/origin, longest-prefix match); BMg by full CN and route; Cellar fallback for EUR-Lex bot challenge; ARENA P.I. reader with NW/GW check and ETD-proxy flag; offers supported; gate checks request ref. + authoriser + date (v1 checked the Ally and justification cells by mistake); destination free text; one Communication file per installation × year; scripts held in the Project.
- v1 (10 Nov 2026): default-value pack per P.O./P.I.; route B/C template fill; inline scripts.