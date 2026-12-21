import type { Metadata } from "next";
import { PathSwitcher } from "../path-switcher";

export const metadata: Metadata = {
  title: "Jarren · Trading",
  description:
    "Jarren trades onchain: a top 200 OpenSea wallet by trading volume, the #1 clan in FOMO’s inaugural week of clans, and top 3 on Vector’s weekly P&L leaderboard.",
  alternates: { canonical: "/trading" },
};

export default function Trading() {
  return (
    <div className="vbg-shell">
      <a className="vbg-skip-link" href="#main">
        Skip to content
      </a>
      <header className="vbg-header">
        <div className="vbg-masthead">
          <PathSwitcher current="/trading" />
        </div>
      </header>
      <main id="main" className="vbg-custom-page" tabIndex={-1}>
        <section className="vbg-custom-opening" aria-labelledby="trading-title">
          <div className="vbg-custom-group">
            <h1 id="trading-title" className="vbg-display">
              Trading is Jarren’s video game.
            </h1>
            <p>
              Jarren grew up on MapleStory, but it was Daisy Mae, the turnip
              seller in Animal Crossing, who first got him hooked and into day
              trading options.
            </p>
            <p>
              After leaving FAANG, he traded full-time for five years. He was
              trading so well that he passed on AI companies he should have
              joined. Now he knows what makes him happy: always being an
              engineer, and always trading. Playing his video game.
            </p>
          </div>
          <div className="vbg-custom-context">
            <p className="vbg-lede">
              Jarren trades as kwaji, his childhood nickname, and he isn’t
              siloed to one market. He has ranked at the top of
              OpenSea, FOMO, and Vector, and he has a platinum badge on
              Kalshi, which only a small group of top traders get. He has{" "}
              <a
                className="vbg-link"
                href="https://x.com/jarrensj/status/1680975746834251778"
                target="_blank"
                rel="noreferrer"
              >
                traded on Robinhood and thinkorswim
              </a>
              , and not only trades options and stocks, but has{" "}
              <a
                className="vbg-link"
                href="https://x.com/jarrensj/highlights"
                target="_blank"
                rel="noreferrer"
              >
                traded Pudgy Penguins and Bored Apes
              </a>
              , too.
            </p>
            <nav className="vbg-custom-links" aria-label="Jarren’s profiles">
              <a
                href="https://x.com/jarrensj"
                target="_blank"
                rel="noreferrer"
              >
                X
              </a>
              <a
                href="https://www.linkedin.com/in/jarrensanjose/"
                target="_blank"
                rel="noreferrer"
              >
                LinkedIn
              </a>
              <a
                className="vbg-custom-social-link"
                href="https://instagram.com/jarrensj"
                target="_blank"
                rel="noreferrer"
              >
                Instagram
              </a>
            </nav>
          </div>
        </section>

        <section className="vbg-custom-growth" aria-labelledby="record-title">
          <div className="vbg-custom-group">
            <h2 id="record-title" className="vbg-heading-24">
              Jarren’s trading record
            </h2>
            <p>Leaderboards, volume, and a community he still runs.</p>
          </div>
          <div className="vbg-custom-growth-evidence">
            <dl className="vbg-custom-metrics vbg-custom-metrics-2up">
              <div className="vbg-custom-metric">
                <dt className="vbg-label">OpenSea</dt>
                <dd className="vbg-heading-24">Top 200 by volume</dd>
                <dd>
                  <em>One of</em> his wallets was top 200 in OpenSea lifetime
                  trading volume.
                </dd>
              </div>
              <div className="vbg-custom-metric">
                <dt className="vbg-label">
                  <a
                    className="vbg-link"
                    href="https://x.com/Chubbicornstm/status/2089556630677619061"
                    target="_blank"
                    rel="noreferrer"
                  >
                    FOMO clans
                  </a>
                </dt>
                <dd className="vbg-heading-24">#1 clan</dd>
                <dd>
                  Chubbicorns was the top clan in the inaugural week of clans
                  on the trading app FOMO.
                </dd>
              </div>
              <div className="vbg-custom-metric">
                <dt className="vbg-label">
                  <a
                    className="vbg-link"
                    href="https://x.com/jarrensj/status/1869083949710152099"
                    target="_blank"
                    rel="noreferrer"
                  >
                    Vector
                  </a>
                </dt>
                <dd className="vbg-heading-24">Top 3 weekly P&amp;L</dd>
                <dd>
                  He placed top 3 on the weekly P&amp;L leaderboard on Vector,
                  the trading app acquired by Coinbase.
                </dd>
              </div>
              <div className="vbg-custom-metric">
                <dt className="vbg-label">
                  <a
                    className="vbg-link"
                    href="https://x.com/omakasemoney"
                    target="_blank"
                    rel="noreferrer"
                  >
                    Omaka$e
                  </a>
                </dt>
                <dd className="vbg-heading-24">Community</dd>
                <dd>
                  Omaka$e is his own community on Discord and Twitter. He grew
                  it and built trading tools for its members. Never left.
                </dd>
              </div>
            </dl>
          </div>
        </section>

        <section className="vbg-custom-screen" aria-label="Follow Jarren">
          <p>
            Follow Jarren on{" "}
            <a
              className="vbg-link"
              href="https://x.com/jarrensj"
              target="_blank"
              rel="noreferrer"
            >
              X
            </a>{" "}
            and{" "}
            <a
              className="vbg-link"
              href="https://instagram.com/jarrensj"
              target="_blank"
              rel="noreferrer"
            >
              Instagram
            </a>
            .
          </p>
        </section>
      </main>
    </div>
  );
}
