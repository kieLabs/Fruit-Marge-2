'use client';

import { useEffect, useState } from 'react';

export default function Home() {
  const [ready, setReady] = useState(false);
  useEffect(() => { setReady(true); }, []);

  return (
    <main className="game-shell">
      <header className="topbar">
        <a className="brand" href="./" aria-label="GAMERKie home">GAMER<span>Kie</span></a>
        <span className="edition">FRUIT MERGE 2</span>
      </header>
      <section className="game-frame" aria-label="Fruit Merge 2 game">
        {!ready && <div className="loading">Loading game…</div>}
        <iframe
          title="Fruit Merge 2 playable game"
          src="fruit-merge.html"
          className="game-iframe"
          allow="fullscreen; autoplay"
          loading="eager"
        />
      </section>
      <footer>GAMERKie · Play More. Explore More. Game On!</footer>
    </main>
  );
}
