import { FIGMA_EMBED_URL } from './data/slides';

export function App() {
  return (
    <div className="app--deck">
      <a href="#main-content" className="skip-link">
        Skip to content
      </a>

      <main id="main-content" className="figma-embed-wrap">
        <iframe
          title="AeroFill Figma Deck"
          src={FIGMA_EMBED_URL}
          className="figma-embed-frame"
          allowFullScreen
        />
      </main>
    </div>
  );
}

export default App;
