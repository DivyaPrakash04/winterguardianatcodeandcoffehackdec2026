# Winter Guardian Change Log

This file is a compact handoff for contributors and AI coding agents. Read `README.md` for how to run the app and `context.md` for product requirements. When docs and implementation differ, inspect the running app and update this log.

## 2026-12-12 — Final demo presentation polish

- Replaced the resident's presentation-script paragraph with a short fictional-profile caption and scannable fact cards.
- Removed the living-situation detail from the demo profile for consistency with the privacy review.
- Increased concern and suggested-next-step visual hierarchy while retaining the illustrative, non-validated framing.
- Reworded the consent-gated state as “Draft not created yet” and explained how to preview a local-only draft.
- Added desktop overview, draft-review, and mobile screenshots to the README.

## 2026-12-12 — Story-first UX refinement

### Changed

- Reintroduced a clearly labeled fictional resident story with synthetic, scenario-specific context so the demo has a memorable human narrative without real contact or exact location details.
- Elevated the suggested next step and made scenario concern levels easier to scan.
- Added a six-stage visual workflow from resident context through “Not sent.”
- Replaced the large safeguard inventory above the fold with a compact status banner and expandable safeguard details; human-review and no-send notices remain visible in the header and draft review.
- Replaced generic step labels with action-oriented stages.
- Updated README and context documentation to match the intended fictional story and revised trust disclosures.

### Safeguard

All resident details shown in this demo are synthetic and labeled fictional. Health-related context stays within the coordinator demo and is never added to the outreach draft. No exact address, contact information, or exact location is shown.

## 2026-12-12 — Fictional resident story update

- Changed the fictional profile to Mary Thompson and added the supplied narrative, including living situation, cane use, medication supply, and time since social contact.
- Kept these details explicitly fictional and limited to the coordinator demo; the outreach draft remains privacy-limited and excludes them.
- Clearly labeled the approaching winter storm as synthetic scenario content, not an actual forecast.

## 2026-12-12 — Coordinator-first privacy redesign

### Changed

- Replaced the resident help request and helper inbox story with a coordinator-first review of possible voluntary pre-storm check-ins.
- Removed the old static prototype and unused request intake/inbox components so an outdated, more identifying workflow is not left alongside the current app.
- Replaced named and health-related sample profile details with “Sample resident A,” a broad sample neighborhood, and limited fictional context.
- Added prominent “Human Reviewed,” “Demo Mode,” and “Nothing Sent Automatically” status in the header and repeated safeguards in the draft area.
- Added synthetic scenario selection, a readable illustrative assessment, an explicit unchecked-by-default sharing preference, and an editable privacy-limited draft.
- Changed the demo action to prepare, edit, approve, or reject local sample text. These actions do not send messages, contact anyone, assign helpers, or dispatch services.
- Updated README and context documentation to state the current trust boundaries and future production requirements.

### Product decisions

- A human coordinator makes decisions. The system explains and prepares; it does not automate care.
- The demo is not a public-facing help marketplace, volunteer matching system, emergency dispatch platform, or production service.
- Do not display real or identifying resident details, exact locations, contact information, medical conditions, financial details, emergency contacts, or live location.
- Sharing permission is never assumed. The draft stays unavailable until the explicit demo preference is selected.
- Scenario logic is deterministic and illustrative, not a validated risk assessment, forecast, clinical tool, or eligibility decision.
- Approval in the demo is a local UI state only. It does not mean a coordinator authorized assistance or that outreach occurred.
- Verified organizations/coordinators, role-based visibility, real consent management, persistent storage, communication, model integration, live weather, and voice intake are not implemented.

## Earlier prototype (superseded)

The first demo version included resident request intake and a helper-group queue. That workflow was removed because it did not match the revised coordinator decision-support vision and could suggest open volunteer access or real outreach. Its data and copy must not be reintroduced without revisiting the trust requirements in `context.md`.

## Guidance for future AI contributors

- Preserve the human decision boundary and the distinction between suggested, reviewed, and completed actions.
- Never imply that anyone is vetted, available, assigned, contacted, or on the way.
- Never present a mock interaction as real communication, completed care, or a validated assessment.
- Keep the consent choice explicit, optional, and unchecked by default.
- Keep `README.md`, `context.md`, and this changelog aligned with the implementation.
