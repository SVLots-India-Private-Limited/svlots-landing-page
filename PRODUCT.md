# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

- **Developers** about to commit money to land for a plotted or built project. They hold a survey number and a few papers, and an owner is asking for an advance.
- **Landowners** who want to sell, enter a joint development, or develop their own land, and need to know what a buyer will find before the buyer finds it.
- **Lenders** (banks, housing finance companies) who lend against property and must check each one before disbursal, then keep watching it. This is the next segment after developers and landowners and should be given real weight.

All three are business visitors. Direct-to-consumer is out of scope.

## Product Purpose

SVLots answers one question before money moves against a piece of land: what do the records say, what does the ground say, what do the rules allow, and what must happen next. Success is a visitor requesting a land check on a real property.

## Positioning

Decided by the founder on 23 Nov 2026, replacing the earlier "verified record with a named professional behind it" line, which he judged made SVLots look like a consultancy.

SVLots is a product that does the hard work on a property. Give it a survey number: it reads every document, tests every combination of them against each other and against the map, and builds one property graph of what is known, what conflicts and what is missing. The work happens in the background, on every property.

Supporting lines the founders use: "From Property Records to Property Outcomes" and "One property. One record. Every action connected."

What the landing page must not do:

- Walk through the steps of a check, or show a procedure.
- Present people (surveyors, advocates, reviewers, signatures) as the thing being sold.
- Sound like fact-checking or verification as a service.

## Vision: end to end

Decided by the founder: the site presents SVLots as a **software company** for a property's whole life. Nothing on the site is framed as consulting or as a service. **Write for the customer, not about our employees:** say what the customer gets ("your record", "survey data on your record"), not what our people do. Field teams appear only as the source of insights and data from the ground, when the customer wants them. (Founder, 22 Dec 2026.)

Source: "SVLots – 5 Modules for the Complete Property Life Cycle" (16 Dec 2026). Five modules, in order, on one record:

1. **Documentation and Planning**: SVLots Record360. A complete file against a checklist by property type, plus the plan for what it needs. Gate: file complete.
2. **Field Insights and Data** (never "Consultancy"): insights and data from field teams, on SVLots Platform; becomes the DPR. Gate: DPR approved.
3. **Development and Construction**: SVLots Build (`/build`, build.svlots.com). Never "Field App". Stage checks on the ground if the customer wants them. Gate: work done.
4. **Marketing and Sales**: SVLots Sales (`/crm`, crm.svlots.com). Gate: registered.
5. **Ownership and Care** (never "Property Maintain"): SVLots Platform. Handover file and renewal reminders; site checks if the customer wants them. A resale or rental goes back to Module 4.

The page is `/end-to-end` (copy in `content/lifecycle.ts`); the home page carries a short band (`#lifecycle`) linking to it. The Services page is retired: `/services` redirects permanently to `/end-to-end`. The header button is "Book a demo". Left out on purpose: people's names, internal statuses, KPIs, the launch plan, risks, geography, and any guarantee on title, approvals or returns.

## Operating Context

The workflow, kept generic (no named geography):

1. Intake: survey number, village, available papers; one property record is opened.
2. Instant map check: road right of way, streams, water bodies, access, zone, usable area.
3. Record collection: revenue records, mutation history, encumbrance, deeds, survey sketch, village map.
4. Discrepancy check: every document compared against the others and against the map.
5. Field verification where paper cannot settle it: a measured boundary from a surveyor.
6. Pathway: which conversion and approval route applies, confirmed by a professional.
7. Readiness report: usable area, records held and missing, open issues, route, owners of each task.
8. Carry forward: the same record feeds approvals, plot sales and construction.

Capabilities built around the record: verified property record with signed facts, field work network of surveyors and advocates, tamper-evident evidence capture, land watch (continuous monitoring), outcome history, and lender panel tools.

## Capabilities and Constraints

- Decision by the founder (22 Nov 2026): the landing page presents all of the above as what SVLots does, without marking any part as upcoming.
- The landing page must not be only about the workflow; it also has to carry the record, the people behind it, and the audiences.
- No geography is named in marketing copy. The registered office address remains a company fact on contact surfaces.
- Main action: request a land check, which leads to the contact form.
- The Sales CRM (still named Bhoomi CRM in code) is live and keeps its own page at `/crm`. SVLots Build has its own page at `/build`.
- Scope of the 2026-11 redesign: home page, header, footer, site metadata. Services, Projects, Property Models, Gallery and Insights pages stay reachable and are not rewritten.
- Site rules in AGENTS.md hold: Tailwind v4 tokens in `app/globals.css`, motion primitives in `components/motion/`, copy in `content/`, `next/image`, `next/link`.

## Brand Commitments

- Name: SV Lots (wordmark set as live type), legal name SV Lots India Pvt Ltd.
- Logo mark: `assets/images/brand/mark.png`. Kept.
- Look (decided by the founder on 23 Nov 2026, after seeing a blue "survey sheet" redesign): keep the original theme. That means the slate ink and gold palette, Playfair Display for headings and Inter for text, pill buttons, and the dusk photograph in the hero. New content and drawings are to be set in that theme, not in a new one.
- Motion: the founder wants generous zoom-in, zoom-out, fade-in and fade-out animation wherever it applies. His reference for the idea is fluidcloud.com: one continuous scroll-driven camera journey with short product statements. It is a reference for the idea only; SVLots must not look like a copy of it.

## Evidence on Hand

- Over three decades of civil engineering and property development experience (Managing Director).
- A live Sales CRM at crm.svlots.com.
- No customer names, testimonials, case counts, lender acceptances, accuracy figures or prices exist. None may be invented. Any example property data shown on the page is illustrative and must be labelled so.

## Product Principles

1. The software does the work; the customer brings a survey number.
2. One property, one record: nothing is re-entered between stages.
3. Every document is checked against every other, and against the map.
4. What is missing is shown as plainly as what is known.
5. Example data on the page is always labelled as an example.
