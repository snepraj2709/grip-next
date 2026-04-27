"use client";

import { useEffect, useState } from "react";

type Payout = {
  key: string;
  amount: number;
  date: string;
  issuer?: string;
  maturity?: boolean;
};

const issuers = [
  "NeoGrowth Finance",
  "Shriram Finance",
  "Vivriti Capital",
  "Five Star Finance",
  "Aye Finance",
  "IIFL Finance",
];

const months = [
  "01 Feb 25",
  "01 Mar 25",
  "01 Apr 25",
  "01 May 25",
  "01 Jun 25",
  "01 Jul 25",
  "01 Aug 25",
  "01 Sep 25",
  "01 Oct 25",
  "01 Nov 25",
  "01 Dec 25",
  "01 Jan 26",
  "01 Feb 26",
  "01 Mar 26",
  "01 Apr 26",
  "01 May 26",
  "01 Jun 26",
  "01 Jul 26",
  "01 Aug 26",
  "01 Sep 26",
  "01 Oct 26",
  "01 Nov 26",
  "01 Dec 26",
  "01 Jan 27",
];

const totalPayouts = 24;
const payoutAmount = 1000;
const principalAmount = 100000;
const fdMaturityAmount = 114000;

function formatInr(n: number) {
  return n.toLocaleString("en-IN");
}

function prefersReducedMotion() {
  return (
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
}

function allPayouts(): Payout[] {
  return [
    ...months.map((date, index) => ({
      key: `static-${date}`,
      amount: payoutAmount,
      issuer: issuers[index % issuers.length],
      date,
    })),
    {
      key: "static-maturity",
      amount: principalAmount,
      date: "01 Jan 27",
      maturity: true,
    },
  ];
}

function PhoneStatusBar() {
  return (
    <div className="phone-statusbar">
      <span>9:41</span>
      <span>•••</span>
    </div>
  );
}

function GripPhone({ payouts }: { payouts: Payout[] }) {
  const visible = payouts.slice(-4);
  const monthlyCount = payouts.filter((payout) => !payout.maturity).length;
  const total = payouts.reduce((sum, payout) => sum + payout.amount, 0);

  return (
    <div className="phone active">
      <div className="phone-screen">
        <div className="phone-notch" />
        <PhoneStatusBar />
        <div className="phone-header">
          <div className="phone-app">
            <span className="dot" />
            Grip
          </div>
          <div className="phone-yield">12% / year</div>
        </div>
        <div className="total-card">
          <div className="total-label">Total received</div>
          <div className="total-val tnum">₹{formatInr(total)}</div>
          <div className="total-foot tnum">
            {monthlyCount} of {totalPayouts} monthly payouts
          </div>
        </div>
        <div className="notif-feed">
          {visible.map((payout) => (
            <div
              className={`notif${payout.maturity ? " maturity" : ""}`}
              key={payout.key}
            >
              <div className="notif-icon">{payout.maturity ? "✓" : "₹"}</div>
              <div className="notif-body">
                <div className="notif-meta">
                  <span className="bank">Your Bank</span>
                  <span>{payout.date}</span>
                </div>
                <div className="notif-amount tnum">
                  <span className="credit">₹{formatInr(payout.amount)}</span>{" "}
                  credited
                </div>
                <div className="notif-from">
                  {payout.maturity
                    ? "Principal returned"
                    : `From ${payout.issuer}`}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function FdPhone({ showMaturity }: { showMaturity: boolean }) {
  const total = showMaturity ? fdMaturityAmount : 0;

  return (
    <div className="phone muted">
      <div className="phone-screen">
        <div className="phone-notch" />
        <PhoneStatusBar />
        <div className="phone-header">
          <div className="phone-app">
            <span className="dot" />
            FD
          </div>
          <div className="phone-yield">7% / year</div>
        </div>
        <div className="total-card">
          <div className="total-label">Total received</div>
          <div className="total-val tnum">₹{formatInr(total)}</div>
          <div className="total-foot tnum">0 of 24 months</div>
        </div>
        <div className="notif-feed">
          {showMaturity ? (
            <div className="notif maturity">
              <div className="notif-icon">✓</div>
              <div className="notif-body">
                <div className="notif-meta">
                  <span className="bank">Your Bank</span>
                  <span>01 Jan 27</span>
                </div>
                <div className="notif-amount tnum">
                  <span className="credit">₹{formatInr(fdMaturityAmount)}</span>{" "}
                  credited
                </div>
                <div className="notif-from">FD maturity</div>
              </div>
            </div>
          ) : (
            <div className="empty-feed">
              <div className="empty-icon">—</div>
              <div>
                NO PAYOUTS
                <br />
                UNTIL MATURITY
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export function HeroAnimation({ intervalMs = 250 }: { intervalMs?: number }) {
  const [payouts, setPayouts] = useState<Payout[]>(() =>
    prefersReducedMotion() ? allPayouts() : [],
  );
  const [showFdMaturity, setShowFdMaturity] = useState(() =>
    prefersReducedMotion(),
  );
  const [taglineVisible, setTaglineVisible] = useState(() =>
    prefersReducedMotion(),
  );

  useEffect(() => {
    if (prefersReducedMotion()) {
      return;
    }

    let cancelled = false;
    let index = 0;
    const timers: ReturnType<typeof setTimeout>[] = [];

    const reset = () => {
      setPayouts([]);
      setShowFdMaturity(false);
      setTaglineVisible(false);
      index = 0;
      timers.push(setTimeout(tick, intervalMs));
    };

    const finish = () => {
      if (cancelled) return;
      setPayouts((previous) => [
        ...previous,
        {
          key: `maturity-${Date.now()}`,
          amount: principalAmount,
          maturity: true,
          date: "01 Jan 27",
        },
      ]);
      setShowFdMaturity(true);
      setTaglineVisible(true);
      timers.push(setTimeout(reset, 4500));
    };

    const tick = () => {
      if (cancelled) return;
      if (index < totalPayouts) {
        const nextIndex = index;
        setPayouts((previous) => [
          ...previous,
          {
            key: `payout-${nextIndex}-${Date.now()}`,
            amount: payoutAmount,
            issuer: issuers[nextIndex % issuers.length],
            date: months[nextIndex],
          },
        ]);
        index += 1;
        timers.push(setTimeout(tick, intervalMs));
      } else {
        timers.push(setTimeout(finish, intervalMs * 1.4));
      }
    };

    timers.push(setTimeout(tick, 400));

    return () => {
      cancelled = true;
      timers.forEach(clearTimeout);
    };
  }, [intervalMs]);

  return (
    <div className="phones-stage" aria-label="Monthly payout comparison">
      <GripPhone payouts={payouts} />
      <FdPhone showMaturity={showFdMaturity} />
      <div className={`phones-tagline${taglineVisible ? " show" : ""}`}>
        Grip earned <em>₹10,000 more</em> and paid you every month.
      </div>
    </div>
  );
}
