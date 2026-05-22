<!doctype html>
<html lang="pt-BR">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Dice System 3D</title>
    <script type="module" crossorigin src="/assets/index-B1-HGniB.js"></script>
    <link rel="stylesheet" crossorigin href="/assets/index-Ba-Mr76t.css">
  </head>
  <body>
    <div id="app">
      <main class="stage">
        <canvas id="dice-canvas" aria-label="Mesa 3D de rolagem de dados"></canvas>

        <section class="roller-panel" aria-label="Rolador de dados">
          <div class="panel-header">
            <div>
              <p class="eyebrow">Dice System</p>
              <h1>Dados 3D</h1>
            </div>
            <button id="toggle-overlay" class="icon-button" type="button" aria-expanded="true" aria-label="Recolher painel">
              -
            </button>
          </div>

          <div class="panel-body">
            <form id="roll-form" class="roll-form">
              <label for="formula">Formula</label>
              <div class="formula-row">
                <input id="formula" name="formula" value="1d20+2d6+5" autocomplete="off" />
                <button type="submit">Rolar</button>
              </div>
            </form>

            <div class="quick-rolls" aria-label="Rolagens rapidas">
              <button data-formula="1d4">d4</button>
              <button data-formula="1d6">d6</button>
              <button data-formula="1d8">d8</button>
              <button data-formula="1d10">d10</button>
              <button data-formula="1d12">d12</button>
              <button data-formula="1d20">d20</button>
              <button data-formula="1d20+2d6+5">atk</button>
              <button data-formula="1d8+1d4+3">dmg</button>
            </div>

            <div class="settings">
              <label>
                Tema
                <select id="theme">
                  <option value="arcane">Arcano</option>
                  <option value="ruby">Rubi</option>
                  <option value="shadow">Sombra</option>
                  <option value="emerald">Esmeralda</option>
                </select>
              </label>
              <label>
                Som
                <input id="sound" type="checkbox" checked />
              </label>
            </div>

            <div class="advanced-settings" aria-label="Controles de fisica e visual">
              <label>
                Material
                <select id="material-style">
                  <option value="plastic">Plastico</option>
                  <option value="glass">Vidro</option>
                  <option value="metal">Metal</option>
                  <option value="stone">Pedra</option>
                </select>
              </label>
              <label>
                Textura
                <select id="texture-style">
                  <option value="clean">Lisa</option>
                  <option value="speckled">Pontilhada</option>
                  <option value="marbled">Marmorizada</option>
                </select>
              </label>
              <label>
                Forca
                <input id="throw-force" type="range" min="0.7" max="1.8" step="0.05" value="1.15" />
              </label>
              <label>
                Velocidade
                <input id="animation-speed" type="range" min="0.7" max="1.6" step="0.05" value="1" />
              </label>
            </div>
          </div>

          <div id="result" class="result" aria-live="polite">
            <span>Total</span>
            <strong>--</strong>
          </div>
        </section>

        <aside class="history-panel">
          <h2>Historico</h2>
          <ol id="history"></ol>
        </aside>

        <div id="roll-event" class="roll-event" aria-live="polite"></div>
      </main>
    </div>
  </body>
</html>
