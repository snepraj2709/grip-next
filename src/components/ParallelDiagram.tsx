"use client";

import { useEffect, useState } from "react";

function UserGlyph() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none">
      <circle cx="12" cy="8.8" r="3.4" fill="currentColor" />
      <path
        d="M5.5 19.5c.9-4 4.2-5.2 6.5-5.2s5.6 1.2 6.5 5.2"
        fill="none"
        stroke="currentColor"
        strokeLinecap="round"
        strokeWidth="2.3"
      />
    </svg>
  );
}

function prefersReducedMotion() {
  return (
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
}

export function ParallelDiagram() {
  const [tick, setTick] = useState(() => (prefersReducedMotion() ? 3 : 0));

  useEffect(() => {
    if (prefersReducedMotion()) {
      return;
    }
    const id = window.setInterval(() => setTick((value) => value + 1), 1800);
    return () => window.clearInterval(id);
  }, []);

  const phase = tick % 4;
  const leftLit = phase === 1 || phase === 2 || phase === 3;
  const rightLit = phase === 3;

  return (
    <div className="parallel-diagram" aria-label="Institutions and retail investors access similar fixed income instruments">
      <div className="pd-side pd-left">
        <div className="pd-tag">Institutional investors</div>
        <div className="pd-card">
          <div className="pd-logo-grid">
            <div className="pd-logo">HDFC</div>
            <div className="pd-logo">SBI</div>
            <div className="pd-logo">ICICI</div>
            <div className="pd-logo">AXIS</div>
          </div>
        </div>
      </div>

      <div className={`pd-arrow pd-arrow-left${leftLit ? " lit" : ""}`}>
        <div className="pd-line" />
        <div className="pd-pulse" key={`left-${tick}`} />
        <div className="pd-chip">₹</div>
      </div>

      <div className="pd-center">
        <div className="pd-center-card">
          <div className="pd-center-title">Same bonds &amp; SDIs</div>
          <div className="pd-issuer-row">
            <span className="pd-issuer">Shriram</span>
            <span className="pd-issuer">IIFL</span>
            <span className="pd-issuer">NeoGrowth</span>
          </div>
        </div>
        <div className="pd-foot">
          <span className="pd-bulb">●</span>
          <span>Institutions invested ₹10 lakh Cr in similar instruments last year</span>
        </div>
      </div>

      <div className={`pd-arrow pd-arrow-right${rightLit ? " lit" : ""}`}>
        <div className="pd-line" />
        <div className="pd-pulse" key={`right-${tick}`} />
        <div className="pd-chip">₹</div>
      </div>

      <div className="pd-side pd-right">
        <div className="pd-tag">You &amp; other investors</div>
        <div className="pd-card">
          <div className="pd-people-grid">
            <div className="pd-person person-a"><UserGlyph /></div>
            <div className="pd-person person-b"><UserGlyph /></div>
            <div className="pd-person person-c"><UserGlyph /></div>
            <div className="pd-person person-d"><UserGlyph /></div>
          </div>
        </div>
      </div>
    </div>
  );
}
