import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Corporate Bonds vs FD | Grip Invest",
  description:
    "Skip the banks from your FD and invest directly in corporate bonds. Understand the returns, payouts, risks, ratings, tenure, and how Grip helps you invest.",
};

const comparisonRows = [
  {
    label: "Where your money goes",
    fd: "To a bank. The bank lends it onward.",
    bond: "To a company that issued the bond.",
  },
  {
    label: "Return",
    fd: "Usually fixed upfront.",
    bond: "Fixed upfront if you hold till maturity. Shown as YTM.",
  },
  {
    label: "Payout",
    fd: "Monthly, quarterly, or maturity depending on the FD.",
    bond: "Scheduled interest payments, usually monthly, quarterly, or at maturity.",
  },
  {
    label: "Safety",
    fd: "Bank deposit risk, with DICGC insurance up to Rs 5 lakh.",
    bond: "Issuer credit risk. Secured bonds may have collateral, but are not bank deposits.",
  },
  {
    label: "Early exit",
    fd: "Usually possible with a penalty.",
    bond: "Possible only if another buyer is available, and the price can move.",
  },
  {
    label: "Best use",
    fd: "Capital preservation and simple savings.",
    bond: "Predictable income for money you can hold for the bond tenure.",
  },
];

const gripSteps = [
  {
    step: "01",
    title: "Choose a bond",
    body: "Compare return, tenure, rating, payout frequency, and whether the bond is secured.",
  },
  {
    step: "02",
    title: "Complete KYC and pay",
    body: "Use PAN, Aadhaar, bank account, and a digital payment flow. No branch paperwork.",
  },
  {
    step: "03",
    title: "Bond lands in demat",
    body: "The bond is a market security held in your demat account, not a wallet balance.",
  },
  {
    step: "04",
    title: "Receive scheduled payouts",
    body: "Interest and principal are paid as per the bond schedule, subject to issuer payment.",
  },
];

const bondTerms = [
  {
    term: "YTM",
    meaning:
      "Your expected annual return if you buy at the shown price and hold till maturity.",
  },
  {
    term: "Rating",
    meaning:
      "A credit opinion from agencies like CRISIL, ICRA, or CARE. AAA is stronger than BBB.",
  },
  {
    term: "Tenure",
    meaning: "How long your money is expected to stay invested before maturity.",
  },
  {
    term: "Secured",
    meaning:
      "The issuer has pledged assets or cover. This helps recovery, but does not remove risk.",
  },
  {
    term: "Payout frequency",
    meaning: "How often interest is paid: monthly, quarterly, semi-annual, or at maturity.",
  },
  {
    term: "Minimum investment",
    meaning: "The smallest amount needed to buy that bond on the platform.",
  },
];

const exampleBonds = [
  {
    rating: "AA+",
    title: "Short-tenure income",
    ytm: "8.2%",
    tenure: "1 month",
    min: "Rs 1,000",
    payout: "At maturity",
    bestFor: "Testing bonds with a small amount",
  },
  {
    rating: "Sovereign",
    title: "Government-backed bond",
    ytm: "7.0%",
    tenure: "7 months",
    min: "Rs 102",
    payout: "Periodic",
    bestFor: "Lower credit risk expectations",
  },
  {
    rating: "BBB",
    title: "Higher-yield corporate",
    ytm: "11.5%",
    tenure: "10 months",
    min: "Rs 10,000",
    payout: "Monthly",
    bestFor: "Higher income with higher issuer risk",
  },
];

const goodFit = [
  "You already use FDs and want to understand the next step in fixed income.",
  "You can keep money invested for the stated tenure.",
  "You prefer scheduled income over stock-market ups and downs.",
  "You are willing to read the rating, issuer, payout, and risk details before investing.",
];

const notFit = [
  "You need FD-like insurance or guaranteed repayment.",
  "You may need the money at any time with no price uncertainty.",
  "You do not want to take issuer credit risk.",
  "You are investing emergency money that must remain instantly available.",
];

const risks = [
  {
    title: "Credit risk",
    body: "The issuer may delay or fail to pay interest or principal. Ratings reduce uncertainty, but do not eliminate it.",
  },
  {
    title: "Liquidity risk",
    body: "If you sell before maturity, there may not be an immediate buyer or the price may be lower than expected.",
  },
  {
    title: "Interest-rate risk",
    body: "Bond prices can fall when interest rates rise. This matters most if you exit before maturity.",
  },
  {
    title: "Not FD insurance",
    body: "Corporate bonds are securities, not bank deposits. DICGC deposit insurance does not apply.",
  },
];

const faqs = [
  {
    question: "Are corporate bond returns guaranteed?",
    answer:
      "No. The rate is fixed at purchase if you hold till maturity, but payment depends on the issuer paying on time.",
  },
  {
    question: "What happens at maturity?",
    answer:
      "The issuer repays the principal as per the schedule, assuming there is no default or delay.",
  },
  {
    question: "Can I sell before maturity?",
    answer:
      "You may be able to sell through the secondary market, but exit depends on buyer demand and market price.",
  },
  {
    question: "How is a secured bond different from an FD?",
    answer:
      "A secured bond may have collateral behind it. An FD is a bank deposit and may have deposit insurance up to eligible limits.",
  },
];

function CorporateBondsHeader() {
  return (
    <nav className="cb-nav">
      <div className="wrap cb-nav-inner">
        <Link href="/" className="brand" aria-label="Grip home">
          <span className="brand-mark">G</span>
          <span>Grip</span>
        </Link>
        <div className="cb-nav-links" aria-label="Corporate bonds navigation">
          <a href="#compare">Compare with FD</a>
          <a href="#how">How it works</a>
          <a href="#risks">Risks</a>
          <a href="#faq">FAQ</a>
          <a href="#start" className="nav-cta">
            Start
          </a>
        </div>
      </div>
    </nav>
  );
}

function SectionIntro({
  kicker,
  title,
  body,
}: {
  kicker: string;
  title: string;
  body: string;
}) {
  return (
    <div className="cb-section-intro">
      <div className="section-label">{kicker}</div>
      <h2>{title}</h2>
      <p>{body}</p>
    </div>
  );
}

export default function CorporateBondsPage() {
  return (
    <>
      <CorporateBondsHeader />
      <main className="cb-page">
        <section className="cb-hero">
          <div className="wrap cb-hero-grid">
            <div className="cb-hero-copy">
              <div className="eyebrow">Corporate Bonds</div>
              <h1>Corporate bonds, explained like an FD</h1>
              <p className="cb-lede">
                In an FD, a bank pays you interest. In a corporate bond, a
                company pays scheduled interest to bond holders. The return,
                tenure, and payout dates are visible before you invest.
              </p>
              <div className="cb-simple-box">
                <b>Skip the mediator:</b> you lend to a company, receive scheduled
                payouts, and get principal back at maturity. Unlike an FD, this
                is not bank-insured.
              </div>
              <div className="cta-row">
                <a href="#how" className="btn btn-primary">
                  See how it works
                  <span aria-hidden="true">→</span>
                </a>
                <a href="#compare" className="btn btn-ghost">
                  Compare with FD
                  <span aria-hidden="true">→</span>
                </a>
              </div>
              <div className="cb-fact-row" aria-label="Corporate bond facts">
                <span>
                  <b className="tnum">9.0-12.5%</b> pre-tax YTM
                </span>
                <span>
                  <b className="tnum">3-36</b> month tenures
                </span>
                <span>
                  Starts at <b className="tnum">Rs 1,000</b>
                </span>
              </div>
            </div>

            <div className="cb-ledger-card" aria-label="Example corporate bond payout">
              <div className="cb-ledger-top">
                <span>Example bond</span>
                <b>₹1,00,000</b>
              </div>
              <div className="cb-ledger-rate">
                <span>Sample annual return</span>
                <strong>10.8%</strong>
              </div>
              <div className="cb-ledger-list">
                <div className="cb-ledger-row">
                  <span>Day 1</span>
                  <b>- ₹1,00,000</b>
                  <em>You buy the bond</em>
                </div>
                <div className="cb-ledger-row positive">
                  <span>Every month</span>
                  <b>+ ₹900</b>
                  <em>Interest credited</em>
                </div>
                <div className="cb-ledger-row positive">
                  <span>Maturity</span>
                  <b>+ ₹1,00,000</b>
                  <em>Principal returned</em>
                </div>
              </div>
              <p>
                Numbers are simplified examples. Actual payouts depend on the
                listed bond schedule and issuer payment.
              </p>
            </div>
          </div>
        </section>

        <section className="cb-section cb-section-white" id="compare">
          <div className="wrap">
            <SectionIntro
              kicker="FD bridge"
              title="Same fixed-income language. Different product."
              body="Start with what you already know from FDs, then notice the differences that matter before investing."
            />
            <div className="cb-table-wrap">
              <table className="cb-compare-table">
                <thead>
                  <tr>
                    <th>Question</th>
                    <th>Bank FD</th>
                    <th>Corporate bond</th>
                  </tr>
                </thead>
                <tbody>
                  {comparisonRows.map((row) => (
                    <tr key={row.label}>
                      <th scope="row">{row.label}</th>
                      <td>{row.fd}</td>
                      <td>{row.bond}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        <section className="cb-section" id="how">
          <div className="wrap">
            <SectionIntro
              kicker="Corporate bond journey"
              title="Follow the money before you think about returns."
              body="A first-time investor should understand the path first: purchase, interest, maturity, and the risk that sits between them."
            />
            <div className="cb-journey">
              <div className="cb-journey-item">
                <span className="tnum">01</span>
                <h3>You buy a listed bond</h3>
                <p>
                  Your money moves through regulated payment and settlement
                  rails. The bond is credited to your demat account.
                </p>
              </div>
              <div className="cb-journey-item">
                <span className="tnum">02</span>
                <h3>The issuer pays interest</h3>
                <p>
                  Interest follows the schedule shown on the bond card. Some
                  bonds pay monthly, some quarterly, some at maturity.
                </p>
              </div>
              <div className="cb-journey-item">
                <span className="tnum">03</span>
                <h3>You hold till maturity</h3>
                <p>
                  At maturity, the issuer repays principal. If you sell early,
                  the market price and buyer availability matter.
                </p>
              </div>
            </div>

            <div className="cb-subsection-head">
              <h3>How Grip fits into this flow</h3>
              <p>
                Grip keeps the buying process readable while the bond remains a
                regulated market security in your demat account.
              </p>
            </div>
            <div className="cb-grip-steps">
              {gripSteps.map((step) => (
                <article className="cb-step-card" key={step.step}>
                  <div className="cb-step-num tnum">{step.step}</div>
                  <h3>{step.title}</h3>
                  <p>{step.body}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="cb-section cb-section-white" id="read-card">
          <div className="wrap cb-read-grid">
            <div>
              <SectionIntro
                kicker="What is a bond card?"
                title="What are Corporate Bonds"
                body="Do not start with the biggest return. Read these fields in order, then decide if the bond fits your money."
              />
              <div className="cb-sample-card">
                <div className="cb-rating">AA+</div>
                <h3>Sample Corporate Bond</h3>
                <div className="cb-metric-grid">
                  <div>
                    <span>YTM</span>
                    <b>9.8%</b>
                  </div>
                  <div>
                    <span>Tenure</span>
                    <b>18 months</b>
                  </div>
                  <div>
                    <span>Payout</span>
                    <b>Monthly</b>
                  </div>
                  <div>
                    <span>Minimum</span>
                    <b>Rs 1,000</b>
                  </div>
                </div>
              </div>
            </div>
            <div className="cb-term-list">
              {bondTerms.map((item) => (
                <div className="cb-term" key={item.term}>
                  <h3>{item.term}</h3>
                  <p>{item.meaning}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="cb-section" id="examples">
          <div className="wrap">
            <SectionIntro
              kicker="Examples"
              title="Example cards, not live listings."
              body="These cards show how different bonds can vary. Before investing, use the actual live card and offer document."
            />
            <div className="cb-bond-grid">
              {exampleBonds.map((bond) => (
                <article className="cb-bond-card" key={bond.title}>
                  <div className="cb-bond-head">
                    <span>{bond.rating}</span>
                    <b>{bond.title}</b>
                  </div>
                  <div className="cb-bond-stats">
                    <div>
                      <span>YTM</span>
                      <b>{bond.ytm}</b>
                    </div>
                    <div>
                      <span>Tenure</span>
                      <b>{bond.tenure}</b>
                    </div>
                    <div>
                      <span>Minimum</span>
                      <b>{bond.min}</b>
                    </div>
                    <div>
                      <span>Payout</span>
                      <b>{bond.payout}</b>
                    </div>
                  </div>
                  <p>{bond.bestFor}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="cb-section cb-section-white" id="fit">
          <div className="wrap">
            <SectionIntro
              kicker="Decision check"
              title="Should a first-time FD investor consider this?"
              body="The honest answer depends less on the return and more on how much uncertainty your money can handle."
            />
            <div className="cb-fit-grid">
              <div className="cb-fit-card">
                <h3>May fit you if</h3>
                <ul>
                  {goodFit.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
              <div className="cb-fit-card cb-fit-card-muted">
                <h3>May not fit you if</h3>
                <ul>
                  {notFit.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        <section className="cb-section cb-risk-section" id="risks">
          <div className="wrap">
            <SectionIntro
              kicker="Risks first"
              title="Higher fixed income is still not the same as an FD."
              body="A simpler page should not hide the tradeoff. Corporate bonds can offer higher pre-tax yield because you accept different risks."
            />
            <div className="cb-risk-grid">
              {risks.map((risk) => (
                <article className="cb-risk-card" key={risk.title}>
                  <h3>{risk.title}</h3>
                  <p>{risk.body}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="cb-section cb-section-white" id="faq">
          <div className="wrap cb-faq-grid">
            <div>
              <div className="section-label">FAQ</div>
              <h2>Questions first-time bond investors ask</h2>
            </div>
            <div className="cb-faq-list">
              {faqs.map((faq) => (
                <details className="cb-faq-item" key={faq.question}>
                  <summary>{faq.question}</summary>
                  <p>{faq.answer}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section className="cb-final" id="start">
          <div className="wrap cb-final-inner">
            <h2>Start by understanding one bond card.</h2>
            <p>
              Compare return, rating, tenure, payout, and risk before you put
              money in. Start small if you are moving beyond FDs for the first
              time.
            </p>
            <a href="#" className="btn btn-light">
              Open my account
              <span aria-hidden="true">→</span>
            </a>
          </div>
        </section>
      </main>
      <footer className="foot">
        <div className="wrap foot-inner">
          <span>© 2026 Grip · SEBI OBPP INZ000312836 · NSE Member 90319</span>
          <span>
            Corporate bonds are subject to credit, liquidity, and interest-rate
            risk. Read offer documents carefully.
          </span>
        </div>
      </footer>
    </>
  );
}
