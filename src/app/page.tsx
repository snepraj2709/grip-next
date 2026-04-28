import { ReturnsCalculator } from "@/components/Calculator";
import { HeroAnimation } from "@/components/HeroAnimation";
import { ParallelDiagram } from "@/components/ParallelDiagram";
import { TrustFlow } from "@/components/TrustFlow";
import Link from "next/link";

const products = [
  {
    returns: "9 - 11%",
    title: "Loans to large companies",
    body: "You lend to credit-rated firms like Shriram, IIFL and NeoGrowth that need working capital.",
    tech: "corporate bonds",
    href: "/corporatebonds",
  },
  {
    returns: "10 - 12%",
    title: "Slices of an income stream",
    body: "A pool of car loans, lease rentals or invoices packaged so you get a share of monthly inflows.",
    tech: "SDIs",
  },
  {
    returns: "8 - 9%",
    title: "FDs from new-age banks",
    body: "Curated higher-yield FDs from small finance and partner banks, DICGC-insured up to ₹5L.",
    tech: "fixed deposits",
  },
];

const gettingStarted = [
  {
    step: "Step 01",
    title: "Verify in 5 minutes",
    body: "PAN + Aadhaar + bank account. No paperwork, no branch visit.",
    screen: "verify",
  },
  {
    step: "Step 02",
    title: "Browse curated deals",
    body: "Filter by tenure or risk. Or pick a Basket, a pre-built starter mix.",
    screen: "browse",
  },
  {
    step: "Step 03",
    title: "Invest from ₹1,000",
    body: "pay and securities land in your demat account on T+1",
    screen: "pay",
  },
  {
    step: "Step 04",
    title: "Get paid every month",
    body: "Auto-credited. Reinvest with one tap, or take it as income.",
    screen: "payout",
  },
];

function MiniScreen({ kind }: { kind: string }) {
  if (kind === "verify") {
    return (
      <div className="mini-screen verify-screen" aria-hidden="true">
        <div className="mini-top">
          <span />
          <span />
        </div>
        <div className="mini-title">KYC</div>
        <div className="mini-field wide" />
        <div className="mini-field" />
        <div className="mini-button" />
      </div>
    );
  }

  if (kind === "browse") {
    return (
      <div className="mini-screen browse-screen" aria-hidden="true">
        <div className="mini-filter-row">
          <span />
          <span />
          <span />
        </div>
        <div className="deal-row">
          <b>11.2%</b>
          <span>Shriram</span>
        </div>
        <div className="deal-row">
          <b>10.8%</b>
          <span>IIFL</span>
        </div>
        <div className="deal-row">
          <b>9.9%</b>
          <span>Basket</span>
        </div>
      </div>
    );
  }

  if (kind === "pay") {
    return (
      <div className="mini-screen pay-screen" aria-hidden="true">
        <div className="pay-card">
          <span>Amount</span>
          <b>₹10,000</b>
        </div>
        <div className="rail">
          <span>UPI</span>
          <span>NSE</span>
          <span>Demat</span>
        </div>
        <div className="mini-button" />
      </div>
    );
  }

  return (
    <div className="mini-screen payout-screen" aria-hidden="true">
      <div className="success-circle">₹</div>
      <b>₹100 credited</b>
      <span>Next payout: 01 May</span>
      <div className="payout-bars">
        <i />
        <i />
        <i />
      </div>
    </div>
  );
}

function Header() {
  return (
    <nav className="nav">
      <div className="wrap nav-inner">
        <Link href="/" className="brand" aria-label="Grip home">
          <span className="brand-mark">G</span>
          <span>Grip</span>
        </Link>
        <div className="nav-links" aria-label="Primary navigation">
          <Link href="/corporatebonds">Corporate bonds</Link>
          <a href="#how">How it works</a>
          <a href="#decide">Compare</a>
          <a href="#risk">Risks</a>
          <a href="#proof">Investors</a>
          <a href="#" className="nav-cta">
            Sign in
          </a>
        </div>
      </div>
    </nav>
  );
}

function ProductCard({ product }: { product: (typeof products)[number] }) {
  const content = (
    <>
      <div className="yield-label">Returns</div>
      <div className="yield tnum">{product.returns}</div>
      <h4>{product.title}</h4>
      <p>
        {product.body}{" "}
        <span className="tech">
          Also called <em>{product.tech}</em>.
        </span>
      </p>
    </>
  );

  if (product.href) {
    return (
      <Link className="product product-link" href={product.href}>
        {content}
      </Link>
    );
  }

  return <div className="product">{content}</div>;
}

function Hero() {
  return (
    <section className="hero">
      <div className="wrap">
        <div className="hero-grid">
          <div>
            <div className="eyebrow">SEBI-regulated · NSE-settled</div>
            <h1 className="h1">
              Earn more than your FD. <em>Without</em> the stock market.
            </h1>
            <p className="lede">
              Earn 9–12% a year. Paid monthly. Backed by real businesses, regulated by SEBI.
Start with ₹1,000.
            </p>
            <div className="cta-row">
              <a href="#how" className="btn btn-primary">
                See how it works
                <span aria-hidden="true">→</span>
              </a>
              <a href="#decide" className="btn btn-ghost">
                See live opportunities
                <span aria-hidden="true">→</span>
              </a>
            </div>
            <div className="stats-ribbon">
              <span className="stat-item">
                <span className="star">★</span>
                <b className="tnum">6 lakh+</b> investors
              </span>
              <span className="sep">·</span>
              <span className="stat-item">
                <b className="tnum">₹2,500 Cr+</b> deployed
              </span>
              <span className="sep">·</span>
              <span className="stat-item">
                Settled on <b>NSE</b>
              </span>
            </div>
          </div>
          <HeroAnimation />
        </div>
      </div>
    </section>
  );
}

function HowItWorks() {
  return (
    <section className="section" id="how">
      <div className="wrap">
        <div className="section-label">How it works</div>
        <h2 className="section-title">
          Skip the bank. Lend directly to companies that need to grow.
        </h2>
        <p className="section-sub">
          A bank takes your deposit and lends it out at a higher rate, pocketing
          the difference. Here, you skip that middle step.
        </p>

        <ParallelDiagram />

        <div className="steps">
          <div className="step">
            <div className="step-num tnum">1</div>
            <h3>
              You give <span className="step-amount">₹10,000</span> to a
              company
            </h3>
            <p>
              Through a regulated marketplace, you become a lender to a vetted,
              credit-rated company.
            </p>
          </div>
          <div className="step">
            <div className="step-num tnum">2</div>
            <h3>
              They pay you <span className="step-amount">₹100</span> every
              month
            </h3>
            <p>
              Like rent on your money. Credited straight to your bank account,
              on a fixed schedule.
            </p>
          </div>
          <div className="step">
            <div className="step-num tnum">3</div>
            <h3>
              At the end, you get <span className="step-amount">₹10,000</span>{" "}
              back
            </h3>
            <p>
              Your principal returns on the maturity date. The monthly payouts
              were your earnings.
            </p>
          </div>
        </div>

        <div className="explainer">
          <h4>Wait, isn&apos;t this what a bank does?</h4>
          <div>
            <p>
              Almost. A bank takes your <b>FD</b>, lends it to companies at{" "}
              <b>10-12%</b>, and pays you <b>6-7%</b>. The difference is the
              bank&apos;s margin.
            </p>
            <p>
              Here, you cut that step. You lend directly to the same companies,
              on the same regulated infrastructure the bank uses, and keep the
              spread the bank used to keep.
            </p>
          </div>
        </div>

        <div className="products">
          {products.map((product) => (
            <ProductCard product={product} key={product.title} />
          ))}
        </div>
      </div>
    </section>
  );
}

function TrustLayer() {
  return (
    <section className="section section-dark">
      <div className="wrap">
        <div className="section-label">Where your money actually goes</div>
        <h2 className="section-title light">Your money doesn&apos;t sit with us.</h2>
        <p className="section-sub light-sub">
          It moves on rails the banks built. We&apos;re just the interface.
        </p>
        <TrustFlow />
        <div className="trust-grid">
          <div className="trust-item">
            <h4>
              <span className="check" />
              SEBI-licensed
            </h4>
            <p>
              OBPP licence INZ000312836. Same regulator that oversees stock
              exchanges and mutual funds.
            </p>
          </div>
          <div className="trust-item">
            <h4>
              <span className="check" />
              Settled on NSE
            </h4>
            <p>
              Funds flow through NSE Clearing, not Grip&apos;s books, using the
              same RFQ rails large institutions use.
            </p>
          </div>
          <div className="trust-item">
            <h4>
              <span className="check" />
              Trustee-secured
            </h4>
            <p>
              An independent SEBI-registered trustee holds collateral and
              represents you if anything goes wrong.
            </p>
          </div>
          <div className="trust-item">
            <h4>
              <span className="check" />
              Demat credit
            </h4>
            <p>
              Your investment lands as a security in your demat account. Not an
              IOU on a fintech app.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

function DecisionSupport() {
  return (
    <section className="section" id="decide">
      <div className="wrap">
        <div className="section-label">Compare honestly</div>
        <h2 className="section-title">
          The ₹1,000 question: how does this stack up against what you already
          own?
        </h2>
        <p className="section-sub">
          No marketing arithmetic. Side-by-side, on the numbers that matter to
          you.
        </p>

        <div className="compare-grid">
          <div className="compare">
            <div className="compare-head">
              <div className="vs-grip">Grip</div>
              <div className="vs-other">Bank FD</div>
            </div>
            <div className="compare-label">Returns (pre-tax)</div>
            <div className="compare-row">
              <div className="strong tnum">9-12% / yr</div>
              <div className="tnum">6-7.5% / yr</div>
            </div>
            <div className="compare-label">Payouts</div>
            <div className="compare-row">
              <div className="strong">Monthly to your bank</div>
              <div>Quarterly or at maturity</div>
            </div>
            <div className="compare-label">Lock-in</div>
            <div className="compare-row">
              <div className="strong">2-month minimum, then sell anytime</div>
              <div>Penalty for early withdrawal</div>
            </div>
            <div className="compare-label">Protection</div>
            <div className="compare-row">
              <div className="strong">Asset-backed + SEBI trustee</div>
              <div>DICGC up to ₹5 lakh</div>
            </div>
          </div>

          <div className="compare">
            <div className="compare-head">
              <div className="vs-grip">Grip</div>
              <div className="vs-other">Equity Mutual Fund</div>
            </div>
            <div className="compare-label">Returns</div>
            <div className="compare-row">
              <div className="strong tnum">9-12%, fixed at purchase</div>
              <div className="tnum">~12%, but can be -20% in a bad year</div>
            </div>
            <div className="compare-label">Volatility</div>
            <div className="compare-row">
              <div className="strong">No daily market swings</div>
              <div>NAV moves with the market every day</div>
            </div>
            <div className="compare-label">Cash flow</div>
            <div className="compare-row">
              <div className="strong">Monthly bank credit</div>
              <div>Sell units to access</div>
            </div>
            <div className="compare-label">When to use</div>
            <div className="compare-row">
              <div className="strong">Income, short-medium horizon</div>
              <div>Wealth, 7+ year horizon</div>
            </div>
          </div>
        </div>

        <ReturnsCalculator />
      </div>
    </section>
  );
}

function GettingStarted() {
  return (
    <section className="section section-white" id="start">
      <div className="wrap">
        <div className="section-label">From sign-up to first payout</div>
        <h2 className="section-title">
          <span className="teal">Less time</span> than opening an FD.{" "}
          <span className="teal">Less paperwork</span> than a SIP.
        </h2>
        <p className="section-sub">
          A real walkthrough of the four screens between you and your first
          monthly payout.
        </p>

        <div className="stepper">
          {gettingStarted.map((step) => (
            <div className="stepper-card" key={step.step}>
              <div className="step-i tnum">{step.step}</div>
              <h4>{step.title}</h4>
              <p>{step.body}</p>
              <MiniScreen kind={step.screen} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Risks() {
  return (
    <section className="section section-darker" id="risk">
      <div className="wrap">
        <div className="section-label muted-light">What can go wrong</div>
        <h2 className="section-title light">
          Three things we won&apos;t pretend can&apos;t happen.
        </h2>
        <p className="section-sub light-sub">
          Most fintech sites bury this section. We put ours near the top because
          the only honest way to talk about returns is to talk about risk first.
        </p>

        <div className="risk-grid">
          <div className="risk-card">
            <span className="risk-tag">Risk 01</span>
            <h4>Credit risk</h4>
            <div className="risk-means">What it means</div>
            <p className="risk-plain">
              The company you lent to could fail to pay back.
            </p>
            <p>
              We list deals from credit-rated, mostly senior-secured borrowers
              and back most SDIs with collateral.
            </p>
          </div>
          <div className="risk-card">
            <span className="risk-tag">Risk 02</span>
            <h4>Liquidity risk</h4>
            <div className="risk-means">What it means</div>
            <p className="risk-plain">
              You may not always find a buyer if you sell early.
            </p>
            <p>
              After a 2-month hold, Sell Anytime matches your unit with another
              investor. Thin-market deals can take longer.
            </p>
          </div>
          <div className="risk-card">
            <span className="risk-tag">Risk 03</span>
            <h4>Platform risk</h4>
            <div className="risk-means">What it means</div>
            <p className="risk-plain">
              Even if Grip went away tomorrow, your investment doesn&apos;t.
            </p>
            <p>
              Your security sits in your demat account. The trustee represents
              you with the issuer until maturity.
            </p>
          </div>
        </div>

        <p className="risk-close">
          Every investment has risk, including FDs. <em>We want you to know exactly what kind of risk you&apos;re taking.</em>
        </p>
      </div>
    </section>
  );
}

function SocialProof() {
  return (
    <section className="section" id="proof">
      <div className="wrap">
        <div className="section-label">Six lakh investors are already here</div>
        <h2 className="section-title">Built quietly. Used widely.</h2>
        <p className="section-sub">
          No celebrity endorsements, no ad spectacle. The product compounds
          through people telling other people.
        </p>

        <div className="numbers-row">
          <div className="big-num accent">
            <div className="v tnum">₹2,500 Cr+</div>
            <div className="l">Deployed across bonds and SDIs since launch</div>
          </div>
          <div className="big-num">
            <div className="v tnum">6,00,000+</div>
            <div className="l">Investors, from ₹1,000 first-timers to larger tickets</div>
          </div>
          <div className="big-num accent">
            <div className="v tnum">100%</div>
            <div className="l">Sell Anytime match rate during the 2024 beta window</div>
          </div>
          <div className="big-num">
            <div className="v tnum">3.7 yrs</div>
            <div className="l">Average investor holding tenure across the platform</div>
          </div>
        </div>

        <div className="stories-grid">
          <div className="story">
            <p className="quote">
              &quot;I sold a position in three days when I needed funds for a
              home down payment. No FD I&apos;ve held has done that.&quot;
            </p>
            <div className="who">
              <div className="avatar">RM</div>
              <div>
                <div className="name">Rahul M.</div>
                <div className="meta">Pune · investing since 2023</div>
              </div>
            </div>
          </div>
          <div className="story">
            <p className="quote">
              &quot;Bonds felt like something only large institutions did. I
              started with ₹1,000 and now use the monthly credits as income.&quot;
            </p>
            <div className="who">
              <div className="avatar">PS</div>
              <div>
                <div className="name">Priya S.</div>
                <div className="meta">Bangalore · investing since 2024</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function FinalCta() {
  return (
    <section className="section section-dark final-cta" id="cta">
      <div className="wrap">
        <h2>
          Start with ₹1,000.
          <br />
          See your first payout next month.
        </h2>
        <p>SEBI-regulated · NSE-settled · Withdraw any time after 60 days.</p>
        <a href="#" className="btn btn-light">
          Open my account
          <span aria-hidden="true">→</span>
        </a>
        <a href="#" className="advisor">
          Investing ₹10L or more? Talk to an advisor →
        </a>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="foot">
      <div className="wrap foot-inner">
        <span>© 2026 Grip · SEBI OBPP INZ000312836 · NSE Member 90319</span>
        <span>
          Investments are subject to credit risk. Past performance is not
          indicative of future returns.
        </span>
      </div>
    </footer>
  );
}

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <HowItWorks />
        <TrustLayer />
        <DecisionSupport />
        <GettingStarted />
        <SocialProof />
        <Risks />
        <FinalCta />
      </main>
      <Footer />
    </>
  );
}
