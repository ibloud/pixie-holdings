# PIXIE Holdings brand and onboarding guidelines

Owner direction: Dominique, 28 October 2026. This document applies to Holdings. Canonical ecosystem governance remains in ibloud/ibloud.github.io; individual products retain their own implementation authority.

## Identity and audience

PIXIE is one companion with complementary aspects. Guiding Star expresses orientation; Winged Spark expresses creative movement; PIXIE Cameo expresses personal presence. These directions were approved together; placement remains contextual and is not a fabricated chronological sequence. No replacement image assets are introduced by this onboarding preview.

Holdings addresses business people who use command-led interaction to inspect the results of Creator OS work on the Atmosphere. Creator OS prepares work; Holdings is the intended review lens; Made-Sick provides its own community/join flow. These are owner-directed roles, not evidence of implemented cross-site authentication or automatic report transfer.

## Brand foundation

Midnight #071923; velvet plum #211823; blue slate #354955; mist gray #93999F; parchment #F2E5CE; aged gold #D5AB68; glacial teal #A9E2E5. Midnight/parchment/gold anchor the identity, plum provides depth and teal signals guidance. Semantic contrast pairs may require adjusted surface variants. Avoid bright beige fields, compressed negative heading tracking, cramped text and oversized empty panels.

Use Material 3 foundations for color roles, typography hierarchy, states, shape and adaptive layouts. Adapt them to this brand; do not claim exact stock-component conformance. Body text is readable system type; commands and record excerpts use monospace. Headings and labels are semantic and sentence case. Controls and navigation need visible focus and generous targets. New controls use a 48px minimum target. Legacy surfaces still require further accessibility work.

## One presentation authority

public/styles.css is the only main stylesheet for all public HTML surfaces. Legacy page rules are explicitly scoped by html[data-holdings-surface] while keeping existing route behavior. Shared onboarding components use the approved palette. The page attributes select a surface, not a competing user theme.

Static style attributes, page style blocks and injected style blocks have been consolidated. JS may control window position, open state and canvas sizing; these are interaction geometry, not alternate design systems. Future work must first reuse semantic tokens and components, then add only the smallest justified surface exception. Legacy hard-coded colors and type remain migration debt inside the same file; consolidation is not a claim of full brand harmonization.

## Onboarding and copy

A person should understand their role and try one review before being asked to join. Show result → evidence → next action. Demonstrate a fictional report openly. Give the command names and accessible button equivalents. Keep community joining at https://made-sick.org/join.html with no identity/consent query parameters. Opening a link does not transfer a report or create Holdings membership.

The sample review console is browser-only. Its help/review/sources/next/clear commands are demo controls, not a shipped CLI or MCP catalog. Connected Creator OS intake and authenticated Atmosphere review are still to be designed and verified. Existing synthetic market/game material remains secondary and available; external market data must never mutate the synthetic ledger.

## References and lineage

Dominique identifies https://www.aetheros.computer as the original design reference. It is lineage, not shared product identity or runtime evidence. Its live contents did not render into a usable audit capture during this review. Preserve this distinction.

Material: https://m3.material.io/ . Onboarding comparison: https://userpilot.com/blog/user-onboarding-teardowns/ (retrieved 28 October 2026). The relevant patterns are a short first task, demonstration content, contextual help and visible progress; no analytics vendor or profiling is required.

World@Meta, 3 July 2023: https://medium.com/@worldatmetateam/the-metaverse-a-business-owners-guide-to-the-future-of-digital-commerce-f7d534d3a79f . Treat as historical business-experience context, not proof that the AT Protocol Atmosphere is a VR/metaverse product or that Holdings has commerce integrations.

## Change record — review branch only

28 October 2026: proposed business-facing entry and sample console; existing test bench retained below a disclosure; explicit Made-Sick and Creator OS handoffs. Static presentation consolidated into one scoped stylesheet; desktop taskbar button colors specified and notice moved away from the working window. Existing 44 tests pass. Review is not approval to merge or deploy production.

## Persistent PIXIE amendment — 9 November 2026

PR #61 is merged (`1b23162`), so this amendment uses a focused follow-up review
branch stacked on the existing, unmerged privacy PR #60 (`a9ca912`). The privacy
branch remains a separate dependency; its query/referrer protections are retained.
No canonical guideline, other product, synthetic economy or production setting is
changed by this amendment.

Current canonical sources inspected: `ibloud/ibloud.github.io` at
`6286726ca8b9443a328337877a039b985e1857fc`, especially
`docs/ECOSYSTEM_ARCHITECTURE.md`, `docs/PORTFOLIO_DESIGN.md`, the continuity audit,
`assets/portfolio-foundation.css`, and the existing ecosystem/Violet's Revenge
PIXIE launchers. Canonical project-specific colors and contextual symbol variants
remain distinct. Holdings retains its business-review/desktop identity and the
Gods of Mayhem name; this is not a site-wide palette replacement.

The exact approved `assets/pixie-companion-sigil.png` is copied without editing to
`public/pixie-companion-sigil.png`. SHA-256:
`8900781e2d0c5f8873ccc975395253fb5c609a92077a74940af121c9317eed12`.
It is the existing gold/teal guidance sigil, not a generated replacement, generic
chat icon or emoji. The desktop's PIXIE icon uses the same asset. Winged Spark,
Cameo and evolved/shimmer artwork are not substituted into an unrelated role.

`public/styles.css` remains the sole stylesheet. Shared semantic PIXIE surface,
text, accent, focus and geometry tokens implement the approved midnight/parchment/
gold/teal roles. The persistent control uses a 40px mark, at least 64px hit area,
fixed 16px edge gutter plus safe-area insets, normal tracking, visible focus and
system type. Root-scoped component selectors avoid legacy page resets silently
changing its size or padding. The image's approved seven-second opacity breathing
pattern is reused from Companion (`pixie-sigil-breathe`); reduced motion disables
it. No new illustration, stylesheet, theme or dependency is introduced.

`pixie-guide.js` provides one persistent launcher per top-level Holdings experience.
Wrapper pages leave it to their desktop iframe; nested desktop/market windows do
not create duplicate launchers. Its stacking stays above windows/notices, and a
ResizeObserver supplies only the measured taskbar height as runtime geometry.
Taskbar safe-area padding, horizontal scrolling and 48px buttons preserve mobile
operation. Standalone pages link directly to the canonical Project Companion
with no query or referrer. Desktop pages open the existing scripted local PIXIE
window, focus its input, and return focus to the launcher on Escape. The local
window explicitly discloses its simulated behavior. Control-room views whose
legacy desktop is hidden use the existing external Companion route instead.

The new discovery card, existing sitemap and seeded Projects window expose Gods
of Mayhem at `https://loptrlab.com/mayhem/`, with its 2013 lineage, competitive/
community role, free starter-kit and developing four-player game boundaries.
Business report review and desktop guidance offer explicit return to discovery.
The Threshold remains owned by Training. No published standalone reader was found
in its current source, so the interim route names Mayhem's introduction and the
Training entrance honestly, without opening raw Markdown for general readers.
PIXIE pckt identity/article discovery remains inactive: the proposed website and
verification endpoint were unretrieved, and standard handle resolution returned
"Unable to resolve handle". This does not prove the publication is absent. No
newsletter, membership, publishing scope, remote importer or new application is
introduced.

See the dated amendment section in `HOLDINGS_ONBOARDING_REVIEW_2026-10-28.md` for
before/after captures, exact browser states, destination verification and remaining
physical-device acceptance gates. Source and local/browser checks are separate
from any preview or production release.

### Embedded experience correction — 9 November 2026

The persistent guide belongs to the active experience, not simultaneously to its
background page and foreground desktop. Opening the landing's desktop overlay
hides the background launcher; closing it restores that launcher. The desktop
retains its approved sigil and safe-area/taskbar placement. The separate demo
launch action is inline, not a competing fixed bottom-right control. No new symbol,
assistant, stylesheet, theme or asset is introduced. See the embedded-launch
correction in the onboarding review for the owner's Safari finding and corrected
before/after evidence. Direct-entry checks alone are not end-to-end acceptance.


## Threshold reading-circle release — 10 November 2026

The Threshold now links directly to Training’s own human-readable reader at
`https://loptr-lab.github.io/training/threshold.html`, from both Holdings project
discovery and the desktop Projects window. The old interim Mayhem fallback is
removed from the reading card; Gods of Mayhem retains its separate identity and
entry. The reading practice is fifteen minutes a day with seven existing titles,
library-first access, optional written questions and original-work proposals.
Training owns its reader, notebook and facilitator handbook; Holdings only
provides discovery. See Training’s `THRESHOLD_BOOK_CLUB.md` for contribution roles,
facilitation and review boundaries. No scheduled group or automatic membership
is implied.

This change adds no theme, asset, stylesheet, assistant, runtime dependency or
identity-bearing URL. `public/styles.css`, the approved PIXIE sigil, single
persistent control and PR #60 privacy protections remain in place. Owner
authorized release after rollout documentation and verification on November 10;
release evidence is recorded in `docs/THRESHOLD_RELEASE.md`.

## Product explanation alignment — review 15 November 2026

PR #61 (business onboarding) and privacy PR #60 are merged. This is a focused
follow-up, not an update to those closed review branches or a duplicate assignment.
Existing onboarding, sample commands/buttons, desktop, shared public/styles.css,
brand assets and no-identity-in-URLs protections are preserved. The same landing
now explains Johnson's pre-hire producer-fit role, Companion's scoped assistance,
Creator's preparation/clearance requirements, Holdings' business-facing review
and Device Stewardship's repair/reuse goal. No second onboarding or product map
is created. The sample visibly marks sharing unavailable; it has no verifier or
publishing control. No live intake, clearance approval, contact, payment or data
transfer is introduced. Charlie J's unapproved services concept remains separate
from fictional Charlie/NIGHT BUS. 

## Provider explanation correction — owner direction, 15 November 2026

PIXIE remains the product and user-facing assistant; OpenAI is preferred. The
public sample review console is deterministic and contacts no provider. Existing
legacy server code in src/ai/gemini.js and its optional route in src/lib/app.js
were inspected, not activated, replaced or represented as a newly approved
fallback. No evidence for changing the preferred provider was established in this
copy review. That legacy endpoint requires a separately reviewed provider/permission
decision before treating it as the intended connected PIXIE assistant. No new
hosting, credential, authentication, model dependency or provider integration is
introduced. A compatible API shape is not verified provider acceptance.

## Adaptive participation and repair research — 15 November 2026

Existing sample console and discovery sections now explain adaptive work and the fictional teenage instrument case. No live AI provider, purchase, funding determination, contact or data collection is added. Resource ownership stays with Made-Sick; Training owns lessons and Device Stewardship owns hardware safety. Source/date/uncertainty travel with the guidance. Buttons focus the existing result region; table containment uses only public/styles.css. Approved assets, ethnic representation, single persistent launcher and PR #60 protections are preserved. Professional work is distinguished from voluntary learning and playtesting; movement-data consent is separate from public participation.


## Organizational support and financial-status disclosure — 22 November 2026

The Holdings landing page now exposes the four owner-designated Loptr Lab support routes as optional ways to sustain shared work. They are not Holdings or Mayhem access tiers, contributor ranks, governance privileges, or a claim that PIXIE Holdings is a formed legal holding company. Platform-specific terms remain at each provider. The linked funding/status record distinguishes intended use from verified receipts, accounting, entity formation, and tax reporting. No private payment accounts, tax records, or bank records are represented as inspected. The public page uses the existing discovery-card presentation and preserves the shared stylesheet and responsive layout.

## Collective production research — review 18 November 2026

Adds a sourced collective-production and full-cost review section to the existing landing, with a navigation anchor. NOT A TOY is a creative collective; provider descriptions are attributed and no identities are inferred from a photo. Made-Sick retains resource ownership and 50 Ways retains the learning exercise. Related additions are labelled pending release. No new console commands, intake, contact, purchase, artwork, CSS, dependencies or automatic cross-site handoff. The remote studio and zero-additional-cash direction remains; unknown costs are not zero. Source checks, tests, preview readiness and physical-device acceptance remain separate.

## Community sustainability alignment — review 10 December 2026

PR #70 is extended in place on the current main baseline, preserving the November funding disclosure and existing desktop, launcher, privacy and single stylesheet. The landing links to Mayhem as the authority for participation and financial planning, adds full-cost, shortfall, asset reuse and decision evidence review, and distinguishes planning from verified financials. No duplicated tier schedule, membership, new governance, account or runtime is created. Mayhem's public disclosure says GitHub Sponsors is unavailable; Holdings does not assert provider approval. Issue #74 remains open; no private records inspected. Existing accessibility and release gates apply.

## Financial-records review — 22 December 2026
The Stewardship Desk restores the original market-game question: does the decision protect a creator and the people who made the work, or turn their gift into collateral? Wall Street's Gekko, House of Lies' Marty Kaan and American Psycho's status performance are dramatic counterexamples, not aspirational casting. Cite actors and official sources as commentary; do not copy their imagery, logos or likenesses. Reuse the existing market-floor artwork without cropping or recoloring. The index-scoped page extends the approved midnight/parchment/gold/teal palette, uses public/styles.css only, one persistent PIXIE launcher, and the shared business navigation with a financial-records entry. Use semantic tables (local scroll only), 48px controls, readable status text and no autoplay. Separate fictional USD figures from actual accounting; preserve issue #74 evidence boundaries. No payment, collection, identity data, publication or live business action occurs here. See [Financial records lab](FINANCIAL-RECORDS-LAB.md).

### Business-entry action sizing — review, 31 December 2026

The four introductory actions share one adaptive grid, common inherited typography,
weight, line height and minimum 48px hit areas. Align equal-width controls in two
columns where space supports them; allow labels to wrap and stack at narrow widths
or enlarged text without shrinking fonts. Keep the gold primary action and existing
secondary palette. The native desktop button opens the same existing overlay, and
the three links keep their existing destinations. Scope this layout to the entry
action group in `public/styles.css`; do not change other action groups or add a
stylesheet. Source and review acceptance are separate from production and physical
iPad/VoiceOver testing.

The companion full-width Adaptive work and hardware case sections no longer
inherit the legacy 72px section padding or the 75ch paragraph cap on their
standalone prose. Keep the two-column entry and other intentional reading
measures intact. Sentence links in the hardware reading paragraph use natural
inline flow, without button-style padding; separate action/resource items retain
generous hit areas. Keep table scroll local, the professional-supervision
disclosure, and all links and commands unchanged. Allow long words or labels
to wrap when text is enlarged; the review terminal input and grid tracks can
shrink to their available width rather than forcing document-level overflow.

Local Chromium review: 320, 390, 768, 1024, 1363 and 1440 CSS px at 100% and
200% root text size (12 configurations) verified equal action widths, heights,
text metrics, 48px minimum targets, one loaded stylesheet, full-width paragraphs,
natural inline prose links and no document-level horizontal overflow. At
1363px the four hero targets measure about 288×49 CSS px at 18px type; at
320px/200% the container measures 240px and the enlarged 36px labels wrap in
one column. The hardware repair command and native desktop keyboard
open/close were exercised, and the three existing destinations checked.
Physical iPad/Safari and VoiceOver acceptance remain separate.

### Shared business navigation — correction, 22 December 2026

The 1363px live landing had a 134px-tall header: the brand occupied its own
line and ten peer links filled a second line. Adding another peer link in the
financial-records draft would increase wrapping. The cause is the shared
header's unbounded wrapping and flat information hierarchy, not a second
stylesheet.

Both business pages use the same ordered links and native **Review resources**
disclosure. Review, Financial records, Projects and Join Made-Sick stay visible;
Evidence, PIXIE journey, Legal & Rights, Adaptive work, Hardware, Production
costs and Sustainability remain under the disclosure. Keep the landing anchors
root-relative so they also work from the financial-records page. Mark the
current page, not a guessed state. The native summary works without scripting.

Maintain the existing site gutter and one `public/styles.css` authority. The
wide header has a compact brand/navigation row; at 960px and below the brand
and navigation stack. At 600px and below use two equal navigation columns with
the resources disclosure on its own full-width row. Never hide the navigation
or remove existing destinations to make it fit. Links and summary have at least
48px targets and visible keyboard focus. The resource panel opens within the
site gutter; on narrow screens it expands in the page flow.

For each new business route update both headers together, verify all local
anchors, keep one stylesheet, and run the navigation parity regression test.
Before owner release, visually check closed/open, selected-page, keyboard and
200% zoom reflow at 320, 768, 1024 and 1440 CSS pixels. Do not treat source
checks or a successful deployment as visual acceptance. Physical iPad and
VoiceOver remain separate tester work.

Local Chromium review of the corrected sources: both business pages at 320,
600, 768, 1024, 1363 and 1440 CSS px (12 rendered checks) had no document-level
horizontal overflow. Keyboard Enter opened and closed the resource disclosure;
all seven links and four primary links remained within the viewport with 48px
targets. At 1363px the corrected closed header measured 85px, down from the
observed live 134px. At 320px it uses two link columns and a full-width disclosure.
The native closed state also explicitly removes the panel from layout in the
shared stylesheet. No physical device or protected deployment was exercised.
