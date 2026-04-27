"use client";

import { useMemo, useState } from "react";

const amountOptions = [
  { value: 10000, label: "₹10,000" },
  { value: 50000, label: "₹50,000" },
  { value: 100000, label: "₹1,00,000" },
  { value: 500000, label: "₹5,00,000" },
  { value: 1000000, label: "₹10,00,000" },
];

const yearOptions = [
  { value: 1, label: "1 year" },
  { value: 2, label: "2 years" },
  { value: 3, label: "3 years" },
  { value: 5, label: "5 years" },
];

function formatInr(n: number) {
  return n.toLocaleString("en-IN");
}

export function ReturnsCalculator() {
  const [amount, setAmount] = useState(100000);
  const [years, setYears] = useState(2);

  const output = useMemo(() => {
    const rate = 0.11;
    return {
      total: Math.round(amount * rate * years),
      earlySell: Math.round(amount * rate * (years * 0.5)),
      reinvested: Math.round(amount * (Math.pow(1 + rate, years) - 1)),
    };
  }, [amount, years]);

  return (
    <div className="calc">
      <div className="calc-head">
        <span>If I invest</span>
        <select
          aria-label="Investment amount"
          className="calc-select tnum"
          value={amount}
          onChange={(event) => setAmount(Number(event.target.value))}
        >
          {amountOptions.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
        <span>for</span>
        <select
          aria-label="Investment duration"
          className="calc-select tnum"
          value={years}
          onChange={(event) => setYears(Number(event.target.value))}
        >
          {yearOptions.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
        <span className="ink">at 11% per year...</span>
      </div>
      <div className="calc-out">
        <div className="calc-cell highlight">
          <div className="calc-label">Total earnings</div>
          <div className="calc-val tnum">₹{formatInr(output.total)}</div>
          <div className="calc-foot">Paid out monthly to your bank</div>
        </div>
        <div className="calc-cell">
          <div className="calc-label">If I sell halfway</div>
          <div className="calc-val tnum">₹{formatInr(output.earlySell)}</div>
          <div className="calc-foot">Plus principal back via Sell Anytime</div>
        </div>
        <div className="calc-cell highlight">
          <div className="calc-label">With auto-reinvest</div>
          <div className="calc-val tnum">₹{formatInr(output.reinvested)}</div>
          <div className="calc-foot">Compounding on each payout</div>
        </div>
      </div>
    </div>
  );
}
