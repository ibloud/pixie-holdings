# Hardware research and reverse-engineering protocol

**Breadcrumb:** [PIXIE Holdings](../README.md) → [Public sitemap](../public/sitemap.html) → [Hardware research map](../public/hardware-research.html) → Hardware validation.

## Purpose

Use public legacy-platform source code and documentation as a comparative engineering map for discovering device capabilities, understanding build and interface boundaries, and developing reproducible PIXIE adapters. This is a research protocol—not a claim that PIXIE currently has privileged access, hardware support, or a working device integration.

## Reference corpora

- **Android / CyanogenMod:** archived device trees, manifests, framework, kernel and recovery code. Start with the organization and identify a specific device tree before drawing device-level conclusions.
- **LineageOS:** community successor; useful for current maintenance patterns and device support documentation. A device being supported by LineageOS does not imply PIXIE compatibility.
- **iOS jailbreak history:** The Apple Wiki's open-source tool index and historical project repositories document independent research, alternate software environments and security-boundary investigations. Use them for architectural history and research context; this page does not provide exploit instructions.
- **Official platform and hardware documentation:** prioritize specifications, developer interfaces, vendor documentation, and source code for the exact model and version.
- **Repair and safety documentation:** use qualified repair guidance to identify safety limits. Never infer safe handling from a device being unplugged.

## Research sequence

1. **Identify** exact model, revision, chipset, OS/firmware version, ownership and intended test scope.
2. **Gather** public specifications, official documentation, source repositories, device trees, kernel configuration, build manifests and release history.
3. **Map** boot, OS, firmware, drivers, user-space APIs, physical interfaces and toolchain. Mark undocumented details as hypotheses.
4. **Establish access** from least privilege: public/read-only information → normal user diagnostics → authorized developer tools → privileged analysis only where necessary and lawful.
5. **Build reproducibly** in an isolated environment, recording versions, manifests, commands, hashes and outputs. Avoid untrusted binaries and secrets.
6. **Validate** with safe, reversible, read-only tests first. Use an emulator or spare device when appropriate; preserve a recovery route before firmware changes.
7. **Document evidence**: what was observed, method, permissions, device/version, test result, limitations, source, timestamp and confidence.
8. **Promote** a capability only after evidence supports it; publish adapter boundaries and failure/recovery states.

## PIXIE evidence states

- **Discovered** — a source or device suggests the capability.
- **Evaluated** — requirements, permissions and risks reviewed.
- **Verified** — reproducible test on named hardware/software, evidence linked.
- **Adapter available** — PIXIE implementation exists and passes its adapter tests.
- **User connected** — the user explicitly connected the target through the supported flow.

Do not collapse states. A source listing, jailbreak, root method, specification, emulator or mock does not itself prove PIXIE capability.

## Access and safety boundaries

- Test only devices owned by the researcher or for which explicit authorization exists.
- No bypassing third-party access controls, extracting another person's data, or undisclosed testing.
- Do not request root, bootloader unlock, firmware flashing, or invasive access by default.
- Treat firmware, binaries, scripts, and downloaded artifacts as untrusted; inspect and isolate them.
- Firmware and bootloader modifications can brick hardware, erase data, or void support. Require backups, model-specific recovery documentation, a spare/test device, and explicit user approval.
- Mains-powered electronics, CRTs, batteries, and stored-energy components require qualified safety procedures and supervision.
- Keep credentials, serial numbers, private dumps, and personal data out of public evidence.

## First proof of concept

The first slice should be a **read-only device profile**: exact model/version, available standard interfaces, permissions, detected capabilities, source links, and test evidence. No flashing, writes, privileged actions, or private data collection. Only after this is verified should we implement one narrow adapter in Holdings/Creator OS.

## Bibliography and source provenance

See the public [Hardware Research Bibliography](../public/hardware-research.html). References are starting points, not endorsements. Repository availability, branches, support status, and platform compatibility can change; verify the exact source and revision before using it. Research citations should record the date checked and the specific file or documentation section used.

## Applied research: accessible live-event participation (14 December 2026)

[From Right to Repair to Right to Participate](https://atmosphere.loptrlab.com/field-notes/from-right-to-repair-to-right-to-participate/) is the canonical public Field Note; [Play It Forward Tour Resilience](https://loptr-lab.github.io/pay-it-forward/tour-resilience/#device-participation) owns the ticketing case study. Refer to the existing [shared hardware pathways](https://github.com/ibloud/pixie-device-stewardship/blob/main/docs/HARDWARE-PATHWAYS.md) rather than creating a competing compatibility table.

New reference evidence: [iFixit laptop repairability scores](https://www.ifixit.com/repairability/laptop-repairability-scores) (model and rubric dependent); [iFixit's October 15, 2026 modular laptop mainboard reuse article](https://www.ifixit.com/News/119691/why-isnt-everyone-turning-their-old-laptops-into-mini-desktop-pcs) (Framework/MNT examples, not a universal conversion); [AXS UK bot-detection troubleshooting](https://axssupportuk.axs.com/hc/en-gb/articles/14183854434460-The-website-has-identified-me-as-a-bot) (device/browser/network friction, not an established Wembley failure cause).

For an accessible discovery or booking test record exact model/revision, CPU architecture, memory/storage, firmware, supported OS/browser versions and patch status, Wi-Fi, display/input, battery condition, peripheral and assistive technology support. Compare existing hardware, repaired/refurbished hardware and a current-device baseline for the same tasks: page weight, completion/abandonment, keyboard and screen-reader operation, recovery, power, repair and maintenance cost. Compare candidate hosting nodes separately using throughput, uptime, power, backup and recovery evidence; see [refurbished infrastructure research](REFURBISHED-NETWORK-HARDWARE-PARTNERSHIP-LOG.md). Never publish private ticket or accommodation details; test with synthetic inventory, not live sale traffic. AXS remains the authorized transaction layer. No minimum hardware spec or validated savings claimed; compatibility and economic benefit remain PROPOSED until actual model-specific tests pass. No flashing, purchase, bypass or new service authorized.


## Applied research: healthy home workspace (31 December 2026)

Owner concept: a focused person can stay in their flow, choose a change of position or take a break. A familiar, user-selected song may accompany their own established ergonomic routine; a later gentle hydration/snack cue is optional. No remote bodily assessment or medical recommendation. The [public research card](../public/index.html#healthy-workspace) lists current indicative retail prices, sources and compatibility limits. **Evaluated proposal**, not built, verified or connected.

### Capability boundaries and candidate partners

- VIVO DESK-V001J ($99.99–109.99): [manual riser](https://vivo-us.com/collections/manual-desk-converter/products/desk-v001j) retains the original desk; check safe loading, surface support and accessibility. No actuator.
- FlexiSpot E7 ($299.99 frame listing): [frame](https://www.flexispot.com/flexispot-pro-standing-desk-e7) is a replacement base, not a universal electrical retrofit. Check actual model manual, top material, thickness, dimensions, load, mounting, clearance and warranty. Preserve the manufacturer's panel and safety functions. Obtain replacement-parts availability before deployment.
- LINAK [DPG](https://www.linak.com/products/controls/dpg-with-reminder) and [Desk Control](https://www.linak.com/products/controls/desk-control-app): strongest desk-component partner candidate; existing Bluetooth reminders and presets are documented. Manufacturer must identify exact supported control box, revision, safe upgrade, parts availability and permitted interface; price not verified. No unofficial wiring, relay bypass or modification of safety controls.
- Philips Hue [60W A19 two-pack](https://www.philips-hue.com/en-us/p/hue-white-ambiance-a60-e26-smart-bulb-810/046677590949), $48.99, [Bridge](https://www.philips-hue.com/en-us/p/hue-bridge/046677458478), $79.99. Reuse an appropriate compatible lamp; prefer manually operable steady lighting, without flashes or automatic dimming to unsafe visibility. [Home Assistant](https://www.home-assistant.io/integrations/hue/) documents local V2 Bridge events.
- Apple [HomePod mini 2](https://www.apple.com/shop/buy-homepod/homepod-mini) $149; existing personal playback device or compatible speaker first. Licensed existing playback only. Never copy a track; do not change someone's volume, microphone or current playback without their selected preference.
- Aqara [FP2](https://www.aqara.com/us/product/presence-sensor-fp2/) [listed $82.99](https://us.aqara.com/collections/smart-home-sensor). Camera-free presence sensing is not independently validated slouch detection or safety clearance. Optional, no sensor required initially. No camera/microphone, biometric analysis, raw telemetry retention or public health records by default.
- [Home Assistant Green](https://www.home-assistant.io/green/) $199 MSRP, or use existing suitable computing hardware. Local controls for approved non-mechanical routines are candidate integrations, not implemented. No new accounts, subscriptions or cloud storage required for the cue-only test.

Prices in USD observed 31 December 2026; estimates exclude tax, delivery, installation, training, support, repairs and any necessary top. Manual cue pilot $0; riser $99.99–109.99; frame + listed Hue bulbs + bridge $428.97 before extras. A different household might prefer seated movement or no environment control at all. No partnership or purchase is established.

### Proposed acceptance plan

1. User opts in separately to private timers, optional sensor, playback, lighting and any future actuator. Select quiet hours, cue intervals, accessibility mode, safe volume and skip/pause. Consent is revocable; do not require posture data. Prefer an already familiar routine, not exercise prescriptions. Do not pressure a person to stand or disrupt their work.
2. Simulated event offers keep working, optional transition, walk away, snooze or stop. No repeated prompt following decline. If the user chooses a transition, the physical manufacturer's control remains the first implementation. The audio cue and water/snack cues are independent; may all be declined.
3. Future furniture control requires a model-specific vendor-supported interface, qualified supervised test, physical hold-to-run and immediate stop, confirmed clear travel path, original controller/safety limits, cable clearance, and safe offline behavior. No motion on detection alone, unattended, on faults, after reconnect or when permission expires. Anti-collision is supplementary, not proof of safe surroundings. Do not remotely move a desk in this prototype.
4. Test simulated false detections, no response, decline, chosen seated alternative, quiet mode, cancellation, repeat suppression, loss of connectivity, and revoked consent. Only then test approved hardware under supervision, with no occupant in the travel path, followed by independent physical accessibility acceptance using participants' normal devices/settings. No camera feeds or personal records in public evidence. Measure whether a voluntary cue was useful and interruption burden, not compliance or productivity surveillance.
5. Record discovery date, exact manufacturer model/revision, repair source and parts support, permission, failure state, actual verification result. Advance evidence states only when observed; no actual integration has been tested here.
