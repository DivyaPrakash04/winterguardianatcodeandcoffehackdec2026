"use client";

import { useState } from "react";

type ScenarioKey = "winter-storm" | "snow-showers" | "light-flurries";

const scenarios: Record<ScenarioKey, {
  title: string;
  forecast: string;
  concern: string;
  concernDetail: string;
  residentFacts: { title: string; detail: string }[];
  factors: { title: string; detail: string }[];
  suggestion: string;
}> = {
  "winter-storm": {
    title: "Winter storm",
    forecast: "Illustrative scenario · 12 in. snow",
    concern: "Higher concern",
    concernDetail: "Coordinator review recommended",
    residentFacts: [
      { title: "Winter mobility", detail: "Uses a cane; avoids icy paths" },
      { title: "Medication remaining", detail: "2 days · resident-reported" },
      { title: "Last social contact", detail: "10 days ago · resident-reported" },
      { title: "Check-in preference", detail: "Voluntary check-ins are welcome" },
    ],
    factors: [
      { title: "Medication supply", detail: "Resident-reported sample: 2 days remaining." },
      { title: "Winter mobility", detail: "Uses a cane; prefers to avoid icy paths." },
      { title: "Social connection", detail: "Last contact was 10 days ago, by choice." },
      { title: "Check-in preference", detail: "Has said a voluntary check-in is welcome." },
    ],
    suggestion: "Offer a voluntary check-in about medication access before the storm.",
  },
  "snow-showers": {
    title: "Snow showers",
    forecast: "Illustrative scenario · 4 in. snow",
    concern: "Factors to review",
    concernDetail: "Coordinator judgment needed",
    residentFacts: [
      { title: "Winter mobility", detail: "Uses a cane; avoids icy paths" },
      { title: "Medication remaining", detail: "7 days · resident-reported" },
      { title: "Last social contact", detail: "3 days ago · resident-reported" },
      { title: "Check-in preference", detail: "Voluntary check-ins are welcome" },
    ],
    factors: [
      { title: "Winter access", detail: "A sample resident-shared note says snow can make errands harder." },
      { title: "Scenario conditions", detail: "The fictional outlook includes light snow." },
      { title: "Check-in preference", detail: "The demo profile is open to a voluntary check-in." },
    ],
    suggestion: "Offer a voluntary check-in about winter errands before snowfall.",
  },
  "light-flurries": {
    title: "Light flurries",
    forecast: "Illustrative scenario · 1 in. snow",
    concern: "Fewer factors to review",
    concernDetail: "Coordinator judgment needed",
    residentFacts: [
      { title: "Winter mobility", detail: "Uses a cane; avoids icy paths" },
      { title: "Medication remaining", detail: "14 days · resident-reported" },
      { title: "Last social contact", detail: "1 day ago · resident-reported" },
      { title: "Check-in preference", detail: "Voluntary check-ins are welcome" },
    ],
    factors: [
      { title: "Winter access", detail: "A sample resident-shared note says snow can make errands harder." },
      { title: "Scenario conditions", detail: "The fictional outlook includes light flurries." },
      { title: "Check-in preference", detail: "The demo profile is open to a voluntary check-in." },
    ],
    suggestion: "Consider a general winter-readiness check-in if useful.",
  },
};

const scenarioButtons: { key: ScenarioKey; icon: string }[] = [
  { key: "winter-storm", icon: "❄" },
  { key: "snow-showers", icon: "☁" },
  { key: "light-flurries", icon: "☼" },
];

export default function Home() {
  const [scenarioKey, setScenarioKey] = useState<ScenarioKey>("winter-storm");
  const [area, setArea] = useState("Providence");
  const [sharingAllowed, setSharingAllowed] = useState(false);
  const [draft, setDraft] = useState("");
  const [draftReady, setDraftReady] = useState(false);
  const [status, setStatus] = useState("No draft prepared");
  const scenario = scenarios[scenarioKey];

  function prepareDraft() {
    if (!sharingAllowed) return;
    setDraft(`A resident in the ${area} sample neighborhood may appreciate a voluntary pre-storm check-in. A coordinator can follow up to ask whether any plans or essentials need attention. No personal details are included.`);
    setDraftReady(true);
    setStatus("Draft prepared for human review · Not sent");
  }

  function chooseScenario(key: ScenarioKey) {
    setScenarioKey(key);
    setDraftReady(false);
    setDraft("");
    setStatus("Scenario changed · Review the suggestion before preparing a draft");
  }

  return (
    <>
      <a className="skip-link" href="#main">Skip to main content</a>
      <header className="topbar">
        <a className="brand" href="#main" aria-label="Winter Guardian home">
          <span className="brand-mark" aria-hidden="true">❄</span>
          <span>Winter <strong>Guardian</strong></span>
        </a>
        <div className="trust-status" aria-label="Trust and demo status">
          <span>🔒 Demo Mode · Human reviewed · Nothing sent</span>
        </div>
      </header>

      <main id="main" className="shell redesigned-shell">
        <section className="intro" aria-labelledby="page-title">
          <div>
            <p className="eyebrow">COMMUNITY WINTER READINESS</p>
            <h1 id="page-title">Help coordinators notice what may need attention.</h1>
            <p className="intro-copy">A coordinator workspace for reviewing possible concerns before winter weather makes things harder.</p>
          </div>
          <div className="area-control">
            <label htmlFor="area">Fictional demo area</label>
            <select id="area" value={area} onChange={(event) => { setArea(event.target.value); setDraftReady(false); setDraft(""); setStatus("Area changed · Review the draft before preparing"); }}>
              <option>Providence</option><option>Lincoln</option><option>Cumberland</option>
            </select>
          </div>
        </section>

        <section className="demo-notice safeguards-banner" aria-label="Demo mode notice">
          <span aria-hidden="true">🔒</span>
          <div><strong>Fictional scenario · Nothing is sent</strong><span>Human coordinators make every decision. This page stores no data and contacts no one.</span></div>
        </section>

        <details className="safeguards-details">
          <summary>View demo safeguards</summary>
          <ul><li>All resident details and winter scenarios are fictional.</li><li>No data is stored; refreshing resets this demo.</li><li>No messages are sent, volunteers notified, or services dispatched.</li><li>This is not an emergency service, clinical assessment, or public help marketplace.</li></ul>
        </details>

        <ol className="story-flow" aria-label="How Winter Guardian supports a coordinator">
          <li><span>1</span>Resident context</li><li><span>2</span>Understand concern</li><li><span>3</span>Suggested next step</li><li><span>4</span>Coordinator draft</li><li><span>5</span>Human approval</li><li><span>6</span>Not sent</li>
        </ol>

        <section className="scenario-bar" aria-labelledby="scenario-title">
          <div className="scenario-heading"><div><p className="eyebrow">EXPLORE A FICTIONAL WINTER SCENARIO</p><h2 id="scenario-title">What conditions should the coordinator consider?</h2></div><span className="scenario-caption">Not a live forecast</span></div>
          <div className="scenario-options" role="group" aria-label="Fictional winter scenario">
            {scenarioButtons.map(({ key, icon }) => <button key={key} className={`scenario-button ${scenarioKey === key ? "active" : ""}`} type="button" aria-pressed={scenarioKey === key} onClick={() => chooseScenario(key)}>
              <span className={`scenario-icon ${key === "winter-storm" ? "snow" : key === "snow-showers" ? "cloud" : "sun"}`} aria-hidden="true">{icon}</span>
              <span><strong>{scenarios[key].title}</strong><small>{scenarios[key].forecast}</small></span><span className="radio-dot" aria-hidden="true" />
            </button>)}
          </div>
        </section>

        <div className="redesigned-grid">
          <section className="card resident-context" aria-labelledby="resident-heading">
            <div className="card-heading"><div><p className="eyebrow">1 · REVIEW RESIDENT CONTEXT</p><h2 id="resident-heading">Mary Thompson</h2></div><span className="sample-label">FICTIONAL RESIDENT</span></div>
            <p className="resident-location"><span aria-hidden="true">⌖</span> {area} Sample Neighborhood</p>
            <p className="fictional-caption">Fictional resident profile <span aria-hidden="true">·</span> Synthetic, resident-reported demo context</p>
            <div className="resident-story-facts">{scenario.residentFacts.map((fact) => <div key={fact.title}><span>{fact.title}</span><strong>{fact.detail}</strong></div>)}</div>
            <div className="context-note"><span className="context-icon" aria-hidden="true">i</span><p>Fictional demo details only. No address, phone, email, exact location, or live location is shown.</p></div>
            <p className="coordinator-only">Coordinator review only · No public volunteer access</p>
          </section>

          <section className="card assessment-card redesigned-assessment" aria-labelledby="assessment-heading">
            <div className="card-heading"><div><p className="eyebrow">2 · UNDERSTAND THE CONCERN</p><h2 id="assessment-heading">Coordinator review</h2></div><span className="demo-label">Illustrative</span></div>
            <div className={`concern-summary ${scenarioKey}`} aria-live="polite" aria-atomic="true"><span className="concern-icon" aria-hidden="true">!</span><div><strong>{scenario.concern}</strong><span className="concern-detail">{scenario.concernDetail}</span><p>{scenario.forecast}. Illustrative review guidance only; not a validated risk score.</p></div></div>
            <h3 className="subheading">Factors to consider</h3>
            <ul className="reason-list">{scenario.factors.map((factor) => <li key={factor.title}><strong>{factor.title}</strong><span>{factor.detail}</span></li>)}</ul>
            <div className="recommendation next-step"><span className="recommendation-mark" aria-hidden="true">↗</span><div><span className="fact-label">3 · SUGGESTED NEXT STEP · OPTIONAL</span><p>{scenario.suggestion}</p><span className="not-done">Coordinator decides whether to follow up · No action taken</span></div></div>
            <label className="consent-choice redesigned-consent"><input type="checkbox" checked={sharingAllowed} onChange={(event) => { setSharingAllowed(event.target.checked); setDraftReady(false); setDraft(""); setStatus(event.target.checked ? "Sharing preference selected for this fictional demo" : "Sharing preference not given · Draft unavailable"); }} /><span><strong>Sharing preference for this fictional scenario</strong><small>The resident permits discussing a general check-in request without their name or exact location. This choice is not assumed. Uncheck to withdraw permission and remove the draft.</small></span></label>
          </section>
        </div>

        <section className="card draft-review" aria-labelledby="draft-heading">
          <div className="draft-section-heading"><div><p className="eyebrow">4 · REVIEW SUGGESTED OUTREACH</p><h2 id="draft-heading">Coordinator draft</h2><p>Prepare a privacy-limited message only after confirming the sharing preference above.</p></div><span className="human-review">5 · 🔒 Human approval required</span></div>
          {!sharingAllowed ? <div className="draft-locked" role="status"><strong>Draft not created yet</strong><span>Sharing permission is currently off. Select the fictional sharing preference above to preview a coordinator draft. This changes only local demo state; nothing will be sent.</span></div> : <>
            {draftReady ? <>
              <label className="draft-label" htmlFor="outreach-draft">Suggested general message <span>Editable before review</span></label>
              <textarea id="outreach-draft" className="draft-textarea" rows={4} value={draft} onChange={(event) => { setDraft(event.target.value); setStatus("Draft edited · Not sent · Human review required"); }} />
            </> : <p className="draft-placeholder">No message has been prepared yet. Review the scenario and decide whether to prepare a draft.</p>}
            <div className="draft-actions redesigned-actions">
              <button type="button" className="submit-request" disabled={!sharingAllowed} onClick={prepareDraft}>Prepare sample draft</button>
              {draftReady && <>
                <button type="button" className="approve-button" disabled={!draft.trim()} onClick={() => setStatus("Approved in demo · Not sent · No person or service was contacted")}>Approve draft (demo only)</button>
                <button type="button" className="discard-button" onClick={() => { setDraft(""); setDraftReady(false); setStatus("Draft rejected · Nothing was sent"); }}>Reject draft</button>
              </>}
              <span role="status" aria-live="polite">{status}</span>
            </div>
          </>}
          <div className="draft-safeguard"><strong>6 · Nothing sent.</strong> Preparing, editing, approving, or rejecting here only changes local demo state. No resident or volunteer is contacted; no helper is assigned; no service is authorized or dispatched.</div>
        </section>

        <section className="future-model" aria-labelledby="future-heading"><p className="eyebrow">FUTURE PRODUCTION REQUIREMENTS</p><h2 id="future-heading">A real service needs trusted people and clear permissions.</h2><p>Verified organizations and coordinators, role-based access, resident control over sharing, and an authorized communication channel are not implemented in this prototype.</p></section>
        <footer className="footer"><span><strong>Winter Guardian</strong> · Human-supervised decision support demo</span><span>Not an emergency service, clinical assessment, or volunteer marketplace.</span></footer>
      </main>
    </>
  );
}
