# Winter Guardian — Project Context

## Product purpose

Winter Guardian is a human-supervised coordinator assistant. It helps a community coordinator consider whether a voluntary pre-storm check-in may be appropriate by explaining a deterministic concern assessment and preparing a privacy-limited outreach draft for human review.

The product supports human decision-making. It does not automate care, dispatch volunteers, contact residents, make decisions, approve assistance, assign helpers, authorize services, or claim help is on the way.

## Problem statement

Winter weather can make existing challenges harder. Community coordinators need a respectful, explainable way to notice possible concerns early and consider a voluntary check-in without treating a score as a decision or exposing unnecessary personal information.

**Hackathon problem statement:** A community coordinator needs help reviewing resident-approved context and synthetic winter conditions so they can decide whether to offer a voluntary pre-storm check-in.

## Trust boundary

The coordinator is responsible for deciding whether a concern is valid, whether a draft is appropriate, and whether to pursue any real follow-up through an authorized process. The system only organizes the fictional scenario and suggests language. A draft being prepared or approved in the demo never means that an outreach happened or assistance was authorized.

The prototype is not a public help marketplace, volunteer matching system, emergency dispatch platform, identity-verification system, or production care service.

## Privacy and anti-scam safeguards

The UI must not display exact home addresses, apartment numbers, personal phone numbers, personal email, financial or emergency-contact information, or live location. The current profile is **“Mary Thompson · Fictional resident · [area] Sample Neighborhood”** and must never be paired with exact or identifying location/contact details. Limited health and access context (for example, a fictional medication supply and cane use) is shown only to explain the concept as concise, synthetic profile facts; omit it from outreach drafts. Do not show a living-situation field in the demo. The scenario uses no real weather data.

There is no public volunteer access. Do not imply that a helper is vetted, approved, assigned, available, or on the way. Use language such as **“Coordinator review recommended,” “Outreach draft ready,” “Human review required,”** and **“Follow-up may be appropriate.”**

Sharing consent is explicit and never assumed. In the demo, the sharing preference starts unchecked. A general outreach draft is unavailable until the user explicitly selects the fictional consent control. The demo preference is not real consent and does not authorize communication.

## Demo disclosures

Keep these visible in the header and draft-review area:

- Demo mode; fictional resident context and synthetic winter scenarios.
- No data stored.
- No messages sent.
- No volunteer notifications.
- No service dispatch.
- Human review required; nothing sent automatically.

The demo runs in local browser state. Refreshing resets the scenario and draft. No backend, model, authentication, persistent storage, live forecast, communications channel, or voice service is connected.

## Assessment behavior

Use a deterministic, illustrative heuristic, and show its factors in plain language. Do not present a numerical score, clinical assessment, eligibility decision, or validated prediction. Show uncertainty and describe outputs as possible concerns to review. Scenario values are invented solely to make the UI behavior easy to demonstrate; they are not local forecasts or medically grounded thresholds.

Age or living alone alone must never raise concern. Keep recommendations conditional, voluntary, and clearly incomplete. A suggested check-in is not a completed action. Any fictional medication or access context must be explicitly labeled and must never appear in the outreach draft.

## Coordinator workflow

1. Select one of the clearly labeled synthetic weather scenarios and broad demo area.
2. Review a scannable fictional resident profile and the plain-language factors behind the possible concern. The name and all details are synthetic.
3. Decide whether the suggested voluntary check-in is worth considering.
4. Explicitly select the demo sharing preference before preparing a privacy-limited draft. If permission is absent, no draft is available.
5. Edit, reject, or approve the sample draft. All actions are simulated local UI state; no one is contacted and nothing is sent.

There is no resident request marketplace, open volunteer pool, helper assignment, or service dispatch workflow.

## Future production requirements

A real service would require verified organizations (such as community organizations, senior centers, municipal programs, or faith-based organizations), verified coordinator accounts, role-based access and limited visibility, meaningful resident control over consent and correction/removal, secure data handling, and an authorized communication channel. None of these capabilities is implemented. Do not present the prototype as ready for real resident information.

Future voice intake may offer an accessible way to share context, but it must read the interpreted request back, allow correction or human assistance, explain what would be shared, and require explicit confirmation. Voice AI is not in this demo.

## Judge trust test

After the demo, a judge should be able to answer:

- Who makes decisions? **The human coordinator.**
- Who is contacted by this prototype? **Nobody.**
- Is resident consent important? **Yes; it is explicit and never assumed.**
- Can volunteers see resident information? **No; there is no volunteer access.**
- Is anything sent automatically? **No.**
- Is this a live service or forecast? **No; it uses synthetic demo data.**

If the interface creates doubt about any answer, revise the experience before adding features.

## Demo story

“Winter Guardian helps a community coordinator consider a respectful check-in before winter weather makes existing challenges harder. This demo uses fictional context and synthetic scenarios. It explains why a situation may merit review and prepares a limited draft only after an explicit sharing choice. The coordinator remains in control. Nothing is sent, no volunteer is notified, and no service is dispatched.”
