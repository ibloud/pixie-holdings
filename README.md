# PIXIE Holdings

## Repository instructions and contribution entry

Start with [AGENTS.md](AGENTS.md), explicitly read the
[shared ecosystem instructions](https://github.com/ibloud/ibloud.github.io/blob/main/docs/ECOSYSTEM_INSTRUCTIONS.md), then follow the local sources and existing
issues/PRs identified there. The shared update was merged in portfolio PR #59;
a link does not load instructions automatically. Project-specific canon, privacy,
security, licensing and release gates remain in this repository.


## Loptr Lab mission and participation

Loptr Lab is a pre-seed, people-over-profit, accessibility-first venture working toward a self-sustaining model within a capitalist economy. Money sustains the work; meaningful change for people is its purpose. We accept funding only on terms that keep people and accessibility first. Our long-term vision includes universal basic income. We aim to bring change to life and leave a transparent record of what we tried, what worked, and what failed so others can carry it forward. This mission governs our projects, funding decisions, and partnerships; it is not a temporary marketing position.

Current open review and contribution opportunities are voluntary and unpaid. Before work begins, agree in writing on scope, time, what will be public, credit preferences, and an exit path. You can stop at any point. Participation does not promise employment, ownership, revenue share, academic credit, or future pay. Any paid commission or other formal arrangement requires a separate signed agreement before work begins. External assistance or benefits belong to the participant and are not compensation from Loptr Lab.

Financial support is optional and sustains infrastructure, maintenance, accessibility work, and documented development. Paying does not buy contributor status, canon authority, approvals, ownership, or employment. Participation and accessibility are not sponsorship rewards. Project-specific licenses and existing signed agreements continue to apply.

Owner-designated support destinations include [Buy Me a Coffee](https://buymeacoffee.com/loptrlab), [Patreon](https://www.patreon.com/LoptrLab/) and [PayPal.me/ibloud](https://paypal.me/ibloud). GitHub Sponsors is listed as unavailable in the [Mayhem public support disclosure](https://loptrlab.com/mayhem/) read 10 December 2026; provider approval has not been independently verified. Platform-specific tiers and terms remain on their respective provider pages; they are not a unified Mayhem membership ladder. See [Funding and Entity Status](docs/FUNDING-AND-ENTITY-STATUS.md) and [Issue #74](https://github.com/ibloud/pixie-holdings/issues/74) for the separate pending evidence-backed entity, recipient, and tax-reporting review. No entity-level financial statements or reconciled payout records are established in the public materials reviewed; this does not determine whether private records or a legal entity exist.

[Full mission and participation terms](https://github.com/ibloud/ibloud.github.io/blob/main/MISSION.md).

The business-facing landing includes a community sustainability review: cost coverage, shortfalls, asset reuse, decision accountability and evidence status. It references Mayhem rather than duplicating a membership or financial model. It does not establish actual receipts, a budget, valuations or a legal ownership structure.

The [Mayhem business-model research white paper](docs/MAYHEM-BUSINESS-MODEL-RESEARCH.md) sets out a proposed hosted DUET test, its illustrative costs, and separate grant and investment readiness criteria. It is not a funding offer or a record of sales.

**Open-source prototype created for the Build, Ship, Shape: Amazon Developer Hackathon.**

PIXIE Holdings is an accessible portfolio-economics game. The player stewards three fictionalized Loptr Lab holdings while balancing cash, human capacity, accessibility, rights, trust, and system pressure.

The project demonstrates a deliberately different kind of embodied assistant:
- **Alexa+ is the voice** through a self-hosted MCP endpoint.
- **PIXIE is the consent and consequence steward.**
- **AT Protocol is the portable public evidence layer.**
- **Narrative Provenance for Obsidian remains the private creator-controlled memory.**

## Contributor launchpad

**Run it. Test it. Tell us what breaks.**

Start with [CONTRIBUTING.md](CONTRIBUTING.md). Good first contributions include accessibility testing, MCP/Alexa+ interoperability, documentation, provenance, UX, tests, and ecosystem mapping.

The [Ecosystem Handoff](docs/ECOSYSTEM-HANDOFF.md) explains how this hackathon prototype fits into the wider Loptr Lab / PIXIE architecture without treating future Gamer OS capabilities as already shipped.

## Obsidian vault contract

The prototype includes an additive, Obsidian-compatible project structure in [obsidian-vault](obsidian-vault/README.md). PIXIE may propose an inbox-to-project move, but it must show the source path, destination path, reason, and rollback receipt before changing anything. Original filenames and attachments are preserved.

## Run

Requires Node.js 22 or later.

```bash
npm install
npm start
```
Open `http://localhost:3000`. The MCP endpoint is `POST /mcp`; health is `GET /health`.

```bash
npm test
```

## Market reference layer

The Holdings market surface uses server-side provider credentials for external reference data. Production GitHub Pages receives a generated static snapshot at `public/market-data.json`; the Node server retains `/api/market` for local/server deployments:
- Financial Modeling Prep (`FMP_API_KEY`) for equities, ETFs, and crypto quotes.
- Federal Reserve Bank of St. Louis FRED (`FRED_API_KEY`) for macroeconomic observations.

Set keys in deployment secrets; never commit them or place them in browser code. External records are `referenceOnly: true` and cannot mutate synthetic game state.

## GitHub Pages deployment

The public site is built from `public/`, including the generated market snapshot.
The [Pages workflow](.github/workflows/static.yml) uploads one run-attempt-specific
artifact, verifies it is visible before deploying, and passes the exact name to
the deployment action. The existing job and environment are preserved, including
market-data secret scope. This follows the
[GitHub Pages custom workflow guidance](https://docs.github.com/en/pages/getting-started-with-github-pages/using-custom-workflows-with-github-pages).

If the artifact is temporarily unavailable after the bounded visibility check,
retry the corrected workflow; the new run attempt uses a distinct artifact name. Do not retry an old single-job workflow if it already uploaded an
artifact: the duplicate-name failure can prevent publication. See the
[December 22 deployment incident](https://github.com/ibloud/pixie-holdings/actions/runs/51120328010).
The existing scheduled refresh remains in place. Confirm the current Pages run
and the actual public URL before reporting a release; green application CI does
not prove publication. Never change DNS, provider credentials, or the site design
to work around an artifact error.

## Alexa+ MCP

The server implements the MCP JSON-RPC surface needed for the prototype: `initialize`, `tools/list`, and `tools/call`. Tools include `list_holdings`, `evaluate_allocation`, `preview_file_action`, `prepare_media_package`, and `prepare_public_receipt`. Receipts are previews only; they do not publish, spend, order, diagnose, or transmit private information.

## Hardware and infrastructure research

- [Hardware Research](docs/HARDWARE-RESEARCH.md) — public sources and validation protocol
- [Refurbished Network Hardware & DIY Hosting Partnership Log](docs/REFURBISHED-NETWORK-HARDWARE-PARTNERSHIP-LOG.md) — dated market observations, DIYer criteria, and potential local refurbisher outreach

The partnership log is research only. No reseller partnership, endorsement, discount, purchase, or outreach is established.

## Training pathway

The [Loptr Lab training pathway](docs/TRAINING-PATHWAY.md) routes visitors by creative interest and present capacity. Job-loss context remains device-local and is never included in the public PDS-record preview.

## Rights boundary

The playable prototype uses original Loptr Lab names and mechanics. Third-party works may be discussed as commentary or inspiration but are not included as characters, branding, endorsements, or licensed properties. Economic figures are synthetic scenario data, not valuations, investment advice, financial statements, or offers of securities.

## Project links

- [Loptr Lab](https://loptrlab.com/)
- [PIXIE Device Stewardship](https://github.com/ibloud/pixie-device-stewardship)
- [Narrative Provenance](https://github.com/ibloud/narrative-provenance)
- [Break the Grid](https://github.com/ibloud/inpatient-corridors-review)
- [Veiled Dominion Engine](https://github.com/Loptr-Lab/veiled-dominion-engine)

## Attribution

Concept, architecture, writing, and direction: Dominique Devereaux / Loptr Lab. Development assistance: OpenAI Codex. Tool assistance does not transfer authorship or ownership.

## PIXIE Control Plane — concept validation and delivery

**Breadcrumb:** [PIXIE Holdings](README.md) → Control Plane → [Creator OS](https://github.com/ibloud/pixie-creator-os) → [PIXIE Ecosystem Guide](https://github.com/Loptr-Lab/pixie-ecosystem-guide).

Holdings is the hardware-aware stewardship and decision surface in the proposed PIXIE control plane. It must not imply device access that has not been granted or tested. The first review slice should surface discovered hardware, capability evidence, permission state, connection status, and user-approved actions—with clear local, adapter-ready, connected, blocked, and unverified states. Hardware access stays behind explicit browser/native capability checks and consent.

The coordinated concept has three distinct ownership planes:
- **Holdings / device stewardship:** hardware and resource context, capability and permission boundaries, safety/consent decisions, and evidence of what was actually tested.
- **Creator OS:** project and creative-work coordination, curated app/service directory, reviewed handoffs, and user-controlled launch/connection preferences. Discovery is not installation; launch is not authorization; a listing is not an integration.
- **My PIXIE / Companion:** private identity, project index, user consent, and private persistence. Portable PDS records are optional interoperability, not private file storage.

Every registry entry records provenance, discovery/last-checked dates, confidence, capabilities, compatibility, and validation status. Use **Discovered → Evaluated → Verified → Adapter available → User connected** without collapsing states. No integration/hardware support is claimed until tested.


## Stewardship desk — financial records review

The proposed [financial records lab](docs/FINANCIAL-RECORDS-LAB.md) links existing ecosystem workstreams to a fictional, balanced production journal, cash timing, cost-center register and waterfall. It reuses the Anti-Gekko game premise and original market artwork. The separate actual entity and receipt review remains open under issue #74; no private records or account connections are in this public fixture.
