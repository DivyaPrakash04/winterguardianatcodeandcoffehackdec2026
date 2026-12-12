# Winter Guardian

**A human-supervised decision-support demo for voluntary pre-storm check-ins.** Winter Guardian helps a community coordinator review a fictional scenario, understand what factors may merit attention, and prepare a privacy-limited outreach draft for human review.

> **Demo safeguards:** Mary Thompson and every resident detail are fictional; winter scenarios are synthetic. No data is stored, no messages are sent, no volunteers are notified, and no service is dispatched. Winter Guardian is not an emergency service, clinical assessment, public help marketplace, or volunteer matching system.

## Why This Matters

Winter weather can make everyday challenges harder. Community coordinators need a respectful way to notice when a voluntary check-in may be useful, understand why a situation is being surfaced, and keep residents' choices and privacy central.

## Vision

Winter Guardian supports human decision-making before winter weather worsens existing challenges. It explains a deterministic, illustrative concern assessment and helps a coordinator prepare a privacy-limited outreach draft. It does not automate care: a human reviews every suggestion, and no communication or service action occurs in this prototype.

## What the demo shows

- Three selectable synthetic winter scenarios for Providence, Lincoln, and Cumberland area labels.
- A transparent heuristic with plain-language factors, not a validated risk score or forecast.
- A clearly labeled fictional resident profile for Mary Thompson, shown as scannable synthetic fact cards. No address, phone, email, exact location, or living-situation field is shown; private context is omitted from outreach drafts.
- An unchecked-by-default sharing preference. Without explicit selection, no outreach draft is available.
- An editable general check-in draft and simulated approve/reject actions. They change only local UI state; nothing is sent.
- Prominent human-review and demo-mode status throughout the interface.
- A visual workflow that traces context → concern → suggested next step → coordinator draft → human review → not sent.

## Screenshots

These screenshots show the fictional, local-only demo. No real resident information is included.

<details>
<summary>View the desktop overview</summary>

![Winter Guardian desktop overview showing the fictional resident profile, concern review, and suggested next step](public/screenshots/winter-guardian-overview.png)

</details>

<details>
<summary>View simulated draft review</summary>

![Winter Guardian draft review with the fictional sharing preference selected; nothing is sent](public/screenshots/winter-guardian-draft-review.png)

</details>

<details>
<summary>View the mobile layout</summary>

![Winter Guardian mobile layout showing the fictional resident profile and coordinator review](public/screenshots/winter-guardian-mobile.png)

</details>

The prototype has no resident-facing help marketplace or public volunteer access. It does not contact residents or volunteers, assign helpers, verify identities, approve assistance, authorize services, or dispatch anyone. Future verified organizations, coordinator accounts, role-based visibility, and authorized communication channels are not implemented.

## Run the demo

Requirements: Node.js 20.9 or newer.

```bash
npm install
npm run dev
```

Open the local URL printed by Next.js (normally `http://localhost:3000`). The demo runs without a backend, model API, live weather, or external service.

## Demo path

1. Point out the header status: “Human Reviewed,” “Demo Mode,” and “Nothing Sent Automatically.”
2. Select a fictional weather scenario and explain that its factors are illustrative, not a prediction.
3. Review the anonymized context and possible check-in suggestion.
4. Show that the sharing preference starts unchecked and that a draft is blocked until explicitly selected.
5. Prepare and edit the sample draft; approve or reject it in demo mode, emphasizing that no person or service was contacted.
6. Explain that real deployment would require verified organizations and coordinators, access controls, resident consent, and authorized communication.

## Architecture and limits

Next.js App Router with React and TypeScript. Scenario selection, deterministic explanatory content, the explicit demo sharing toggle, and draft review run in browser state. There is no database, authentication, model call, weather API, messaging, voice intake, or durable storage. Refreshing the page resets the demo. The scenario heuristic is not clinically or operationally validated and must not be used to decide real eligibility or care.

See [context.md](context.md) for product boundaries, trust requirements, and future production considerations. See [CHANGELOG.md](CHANGELOG.md) for implementation history.
