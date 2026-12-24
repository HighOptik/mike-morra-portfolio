class BrutishPlayer extends HTMLElement {
  connectedCallback() {
    if (!this.firstElementChild) {
      this.innerHTML = `
        <div class="game-panel">
          <div class="game-bar">
            <strong>Brutish</strong>
            <button type="button" aria-label="Enter fullscreen" title="Enter fullscreen">
              <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" aria-hidden="true">
                <path d="M3 9V3h6M15 3h6v6M21 15v6h-6M9 21H3v-6"/>
              </svg>
            </button>
          </div>
          <iframe title="Brutish" src="https://bramble-brawl.ramble-rawl.workers.dev/" allowfullscreen></iframe>
        </div>`;
    }
    const panel = this.firstElementChild;
    const button = panel.querySelector('button');
    const frame = panel.querySelector('iframe');
    const update = (expanded) => {
      panel.classList.toggle('expanded', expanded);
      button.title = expanded ? 'Exit fullscreen' : 'Enter fullscreen';
      button.setAttribute('aria-label', button.title);
      button.querySelector('path').setAttribute('d', expanded
        ? 'M9 3v6H3M21 9h-6V3M15 21v-6h6M3 15h6v6'
        : 'M3 9V3h6M15 3h6v6M21 15v6h-6M9 21H3v-6');
    };
    this.events = new AbortController();
    const options = {signal: this.events.signal};
    document.addEventListener('fullscreenchange', () => update(document.fullscreenElement === panel), options);
    document.addEventListener('keydown', event => {
      if (event.key === 'Escape' && !document.fullscreenElement) update(false);
    }, options);
    button.onclick = async () => {
      if (document.fullscreenElement === panel) {
        await document.exitFullscreen();
      } else if (panel.classList.contains('expanded')) {
        update(false);
      } else {
        // Keep the iframe mounted when native fullscreen isn't available.
        update(true);
        if (document.fullscreenEnabled) {
          try { await panel.requestFullscreen({navigationUI:'hide'}); }
          catch { /* The panel already fills the visible viewport. */ }
        }
        frame.focus({preventScroll:true});
      }
    };
  }
  disconnectedCallback() { this.events.abort(); }
}
customElements.define('brutish-player', BrutishPlayer);
