import ludoBoard from '../assets/ludo-board.jpg';

export default function HomePage() {
  return (
    <div className="home">
      {/* Hero - simple, confident, with atmospheric board game background */}
      <section className="hero-wrapper">
        <div
          className="hero-bg"
          style={{ backgroundImage: `url(${ludoBoard})` }}
          aria-hidden="true"
        />
        <div className="hero">
          <h1>Where Minds Thrive</h1>
          <p>
            We make games for people who love to think. Cozy puzzles.
            Clever wordplay. The warmth of a good board game,
            in your pocket.
          </p>
        </div>
      </section>

      {/* Philosophy - laid out like cards on a table */}
      <section className="philosophy">
        <div className="philosophy-card">
          <span className="card-marker">What we believe</span>
          <h2>Play should feel good</h2>
          <p>
            Not frantic. Not extractive. We make games that respect your time
            and reward your attention. The kind of games you come back to
            because they make you feel clever, not because they demand it.
          </p>
        </div>

        <div className="philosophy-card">
          <span className="card-marker">How we work</span>
          <h2>Board game heart, mobile craft</h2>
          <p>
            We take what makes tabletop games special — the tactile satisfaction,
            the gentle pacing, the feeling of pieces falling into place —
            and translate it for screens.
          </p>
        </div>
      </section>

      {/* Games - like tiles spread on a surface */}
      <section className="games-section">
        <div className="section-intro">
          <span className="card-marker">Our games</span>
          <h2>Things we've made</h2>
        </div>

        <div className="game-tiles">
          <article className="game-tile game-tile--green">
            <div className="game-tile-mark">W</div>
            <div className="game-tile-content">
              <h3>Wordington</h3>
              <p>Words and home renovation. Find the right letters, fix up the house, uncover the story.</p>
            </div>
          </article>

          <article className="game-tile game-tile--coral">
            <div className="game-tile-mark">H</div>
            <div className="game-tile-content">
              <h3>Hell's Kitchen</h3>
              <p>Kitchen chaos with Gordon Ramsay. Quick hands, good timing, satisfying service.</p>
            </div>
          </article>

          <article className="game-tile game-tile--blue">
            <div className="game-tile-mark">M</div>
            <div className="game-tile-content">
              <h3>Word Mansion</h3>
              <p>Puzzles in a grand old house. Each word unlocks a room, each room tells a piece.</p>
            </div>
          </article>
        </div>
      </section>

      {/* Approach - single thoughtful card */}
      <section className="approach">
        <blockquote>
          "We transform board game concepts into mobile experiences
          by combining what works on phones with what makes
          tabletop games feel so good."
        </blockquote>
        <cite>— Our guiding principle</cite>
      </section>

      {/* Audience - who we make games for */}
      <section className="audience-section">
        <div className="section-intro">
          <span className="card-marker">Who we make games for</span>
          <h2>Thinkers, not grinders</h2>
          <p>
            Adults who enjoy a good puzzle. People who remember the satisfaction
            of board game nights. Players who want to feel clever,
            not just busy.
          </p>
        </div>

        <div className="audience-traits">
          <div className="trait">
            <span>35+</span>
            <p>Players who know what they like</p>
          </div>
          <div className="trait">
            <span>Casual</span>
            <p>Sessions that fit real life</p>
          </div>
          <div className="trait">
            <span>Thoughtful</span>
            <p>Depth without complexity</p>
          </div>
        </div>
      </section>

      {/* News - simple, understated */}
      <section className="news-section">
        <div className="section-intro">
          <span className="card-marker">Recent news</span>
          <h2>What's happening</h2>
        </div>

        <div className="news-items">
          <article className="news-item">
            <time>November 2024</time>
            <h3>Q3 2024 Interim Report</h3>
          </article>
          <article className="news-item">
            <time>October 2024</time>
            <h3>Partnership expansion announced</h3>
          </article>
          <article className="news-item">
            <time>September 2024</time>
            <h3>Annual General Meeting notice</h3>
          </article>
        </div>
      </section>

      {/* Closing - quiet confidence */}
      <section className="closing">
        <p>
          Qiiwi Games is a Swedish game studio. We're publicly traded,
          quietly ambitious, and focused on making things that last.
        </p>
        <div className="closing-links">
          <a href="/investor-relations">Investor Relations</a>
          <a href="/contact">Get in touch</a>
        </div>
      </section>
    </div>
  );
}
