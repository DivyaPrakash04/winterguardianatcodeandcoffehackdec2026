# Winter Guardian

**A human-supervised decision-support demo for voluntary pre-storm check-ins.** Winter Guardian helps a community coordinator review a fictional scenario, understand what factors may merit attention, and prepare a privacy-limited outreach draft for human review.

## Live demo

<p align="center">
  <a href="https://winterguardianatcodeandcoffehackdec2026.netlify.app/"><strong>Open Winter Guardian</strong></a><br />
  <img src="image.png" alt="QR code linking to the Winter Guardian live demo" width="200" />
</p>

Scan the QR code to open the public demo. The code links to the same Netlify URL above.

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

This is the exact flow shown by the current prototype. It opens with a preloaded fictional resident profile; it does not include resident login, resident-submitted intake, or a request queue.

1. Open the live demo and point out the “Demo Mode · Human reviewed · Nothing sent” status.
2. Keep or select **Providence** as the fictional demo area. Say that it is only a broad sample label, not a resident's location.
3. Leave **Winter storm** selected. Show Mary Thompson's fictional fact cards and explain that the weather and resident details are synthetic.
4. Point out **Higher concern**, then name the visible factors. Clarify that this is illustrative review guidance, not a validated score or forecast.
5. Read the suggested next step as an option for a coordinator to consider. Emphasize “No action taken.”
6. Show that the sharing preference starts unchecked and that the draft is intentionally unavailable.
7. Select the fictional sharing preference, choose **Prepare sample draft**, and review the general wording. Optionally edit one sentence.
8. Choose **Approve draft (demo only)** and point to the status confirming **Not sent**. No one is contacted.
9. For an extra trust check, uncheck the preference to remove the draft, or choose **Reject draft**. Refreshing the page resets the local demo.

### Six-minute hackathon showcase

The event asks each project to give a five-to-ten-minute showcase with a demo and a brief tech-stack overview. Aim for about six minutes, leaving room for transitions and judge questions.

| Time | What to say and show |
| --- | --- |
| 0:00–0:40 | **Hook and winter theme.** “Winter weather can turn everyday barriers into harder problems. Winter Guardian explores how a community coordinator might consider a respectful check-in before a storm.” State that the demo uses fictional resident context and synthetic weather. |
| 0:40–1:20 | **Problem and user.** “The user is a community coordinator. They need to understand why a situation may merit review and consider a voluntary next step without treating an automated score as a decision.” |
| 1:20–3:50 | **Live demo.** Open the Providence sample area and winter storm scenario. Show Mary’s fictional fact cards, the visible concern factors, and the optional suggested next step. Explain that the assessment is deterministic and illustrative, not a forecast or validated risk score. |
| 3:50–5:00 | **Consent and human review.** Show the unchecked sharing preference and draft-unavailable state. Select it, prepare the general draft, make a small edit, and approve the draft in demo mode. Point out that the status says “Not sent.” Optionally uncheck the preference to remove the draft. |
| 5:00–5:40 | **How it is built.** “The interface uses Next.js App Router, React, and TypeScript. The scenario logic and draft workflow run in browser state. The app is hosted on Netlify. This prototype has no database, AI model, live weather API, or messaging integration.” |
| 5:40–6:10 | **Utility, originality, close.** “The useful idea is a small, explainable workflow that keeps coordinators in control and makes a possible check-in easier to review. Winter Guardian doesn’t decide who needs help. It helps community coordinators consider respectful pre-storm check-ins using clear reasoning and human review. This prototype uses fictional resident context and synthetic weather scenarios, and nothing is sent automatically.” |

**If you have extra time:** show the alternate snow scenario to demonstrate that factors and suggestions change, then return to the winter storm scenario. Do not spend the live presentation reading every safeguard; point to the compact demo notice and keep the focus on the coordinator workflow.

**Judge criteria to make clear:**

- **Theme relevance:** winter conditions are central to the demo scenarios and the timing of the proposed check-in.
- **Originality:** transparent, deterministic reasoning is paired with explicit human review and a privacy-limited draft.
- **Utility:** the intended user is a community coordinator reviewing possible voluntary outreach.
- **Presentation:** show the full path from fictional context to “Not sent,” and name the tech stack.

### Slide cues

1. **The problem:** Coordinators need a respectful, explainable way to consider possible pre-storm check-ins.
2. **The product:** A human-supervised workflow that organizes a fictional scenario, explains contributing factors, and prepares a draft for review.
3. **The walkthrough:** Resident context → concern factors → optional next step → draft → human review → not sent.
4. **Trust boundaries:** Synthetic data, explicit demo sharing choice, local-only state, no messaging or dispatch.
5. **What comes next:** Validate with community organizations and residents; explore accessible voice-assisted intake only as a future idea, with read-back, correction, and explicit confirmation.

Do not present resident-submitted intake, a coordinator request queue, voice AI, live forecasts, or real outreach as current features. They are not implemented in this prototype.

## Architecture and limits

Next.js App Router with React and TypeScript. Scenario selection, deterministic explanatory content, the explicit demo sharing toggle, and draft review run in browser state. There is no database, authentication, model call, weather API, messaging, voice intake, or durable storage. Refreshing the page resets the demo. The scenario heuristic is not clinically or operationally validated and must not be used to decide real eligibility or care.

See [context.md](context.md) for product boundaries, trust requirements, and future production considerations. See [CHANGELOG.md](CHANGELOG.md) for implementation history.
