"use client";

import { ReactNode, useEffect, useState } from "react";

type FlowNode = {
  label: string;
  name: ReactNode;
  icon: ReactNode;
};

function PersonIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none">
      <circle cx="12" cy="8" r="4" />
      <path d="M4 21v-1a8 8 0 0 1 16 0v1" />
    </svg>
  );
}

function BankIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none">
      <path d="M3 10h18M5 10v9M19 10v9M3 21h18M12 3 3 8h18z" />
    </svg>
  );
}

function ChartIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none">
      <path d="M3 3v18h18" />
      <path d="M7 14l4-4 3 3 5-7" />
    </svg>
  );
}

function ShieldIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none">
      <path d="M12 2 4 6v6c0 5 3.5 9 8 10 4.5-1 8-5 8-10V6z" />
      <path d="m9 12 2 2 4-4" />
    </svg>
  );
}

function CompanyIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none">
      <path d="M3 21V7l9-4 9 4v14" />
      <path d="M9 9h.01M15 9h.01M9 13h.01M15 13h.01M9 17h.01M15 17h.01" />
    </svg>
  );
}

function prefersReducedMotion() {
  return (
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
}

const nodes: FlowNode[] = [
  { label: "01", name: "You", icon: <PersonIcon /> },
  {
    label: "02",
    name: (
      <>
        Your bank
        <br />
        (UPI / netbanking)
      </>
    ),
    icon: <BankIcon />,
  },
  {
    label: "03",
    name: (
      <>
        NSE Clearing
        <br />
        Corporation
      </>
    ),
    icon: <ChartIcon />,
  },
  {
    label: "04",
    name: (
      <>
        SEBI-registered
        <br />
        trustee
      </>
    ),
    icon: <ShieldIcon />,
  },
  { label: "05", name: "The company", icon: <CompanyIcon /> },
];

export function TrustFlow() {
  const [activeStep, setActiveStep] = useState(() =>
    prefersReducedMotion() ? nodes.length - 1 : 0,
  );

  useEffect(() => {
    if (prefersReducedMotion()) {
      return;
    }
    const id = window.setInterval(() => {
      setActiveStep((step) => (step + 1) % nodes.length);
    }, 1400);
    return () => window.clearInterval(id);
  }, []);

  return (
    <div className="flow" aria-label="Money movement through regulated rails">
      {nodes.map((node, index) => (
        <div className="flow-group" key={node.label}>
          <div className={`flow-node${activeStep === index ? " active" : ""}`}>
            <div className="flow-icon">{node.icon}</div>
            <div className="flow-label">{node.label}</div>
            <div className="flow-name">{node.name}</div>
          </div>
          {index < nodes.length - 1 ? (
            <div className={`flow-arrow${activeStep > index ? " lit" : ""}`} />
          ) : null}
        </div>
      ))}
    </div>
  );
}
