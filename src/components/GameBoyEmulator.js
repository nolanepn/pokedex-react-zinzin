import React, { useEffect, useState } from 'react';
import { WasmBoy } from 'wasmboy';

const GameBoyEmulator = () => {
  const [error, setError] = useState(null);
  const [romLoaded, setRomLoaded] = useState(false);
  const [isInitialized, setIsInitialized] = useState(false);
  const [scale, setScale] = useState(3);
  const [isFullscreen, setIsFullscreen] = useState(false);

  useEffect(() => {
    initEmulator();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const initEmulator = async () => {
    try {
      const config = {
        headless: false,
        useGbcWhenOptional: true,
        isAudioEnabled: true,
        frameSkip: 1,
        audioBatchProcessing: true,
        timersBatchProcessing: false,
        audioAccumulateSamples: true,
        graphicsBatchProcessing: false,
        graphicsDisableScanlineRendering: false,
        tileRendering: true,
        tileCaching: true,
        enableBootROM: false,
      };

      await WasmBoy.config(config);

      setTimeout(() => {
        const canvas = document.getElementById('wasmboy-canvas');
        if (canvas) {
          WasmBoy.setCanvas(canvas);
          canvas.style.width = (160 * scale) + 'px';
          canvas.style.height = (144 * scale) + 'px';
          setIsInitialized(true);
          console.log('✅ WasmBoy initialisé avec succès !');
        }
      }, 100);

    } catch (err) {
      console.error('❌ Erreur initialisation WasmBoy:', err);
      setError('Erreur initialisation : ' + err.message);
    }
  };

  const loadRomFromFile = async (event) => {
    const file = event.target.files[0];
    if (!file) return;

    setError(null);
    setRomLoaded(false);

    try {
      console.log('📂 Chargement du fichier:', file.name);

      const arrayBuffer = await file.arrayBuffer();
      const uint8Array = new Uint8Array(arrayBuffer);
      
      console.log('✅ Fichier lu:', uint8Array.length, 'bytes');

      await WasmBoy.loadROM(uint8Array, {
        fileName: file.name
      });
      
      console.log('✅ ROM chargée !');

      setTimeout(async () => {
        await WasmBoy.play();
        console.log('✅ Jeu démarré !');
        setRomLoaded(true);
      }, 500);

    } catch (err) {
      console.error('❌ Erreur complète:', err);
      
      let errorMsg = 'Impossible de charger la ROM';
      
      if (err.message) {
        errorMsg += ' : ' + err.message;
      }
      
      if (err.stack) {
        console.error('Stack trace:', err.stack);
      }
      
      setError(errorMsg + '. Essaie avec une autre ROM ou vérifie que le fichier n\'est pas corrompu.');
    }
  };

  const changeScale = (newScale) => {
    setScale(newScale);
    const canvas = document.getElementById('wasmboy-canvas');
    if (canvas) {
      canvas.style.width = (160 * newScale) + 'px';
      canvas.style.height = (144 * newScale) + 'px';
    }
  };

  const toggleFullscreen = () => {
    const canvasWrapper = document.querySelector('.canvas-wrapper');
    
    if (!document.fullscreenElement) {
      canvasWrapper.requestFullscreen().then(() => {
        setIsFullscreen(true);
        changeScale(5);
      }).catch(err => {
        console.error('Erreur plein écran:', err);
      });
    } else {
      document.exitFullscreen().then(() => {
        setIsFullscreen(false);
        changeScale(3);
      });
    }
  };

  const pauseGame = () => {
    if (romLoaded) {
      WasmBoy.pause();
      console.log('⏸️ Jeu en pause');
    }
  };

  const resumeGame = () => {
    if (romLoaded) {
      WasmBoy.play();
      console.log('▶️ Jeu repris');
    }
  };

  const resetGame = () => {
    if (romLoaded) {
      WasmBoy.reset();
      console.log('🔄 Jeu réinitialisé');
    }
  };

  const saveState = async () => {
    if (romLoaded) {
      try {
        const saveState = await WasmBoy.saveState();
        localStorage.setItem('wasmboy-save', JSON.stringify(saveState));
        alert('💾 Partie sauvegardée !');
      } catch (err) {
        console.error('❌ Erreur sauvegarde:', err);
        alert('❌ Erreur lors de la sauvegarde');
      }
    }
  };

  const loadState = async () => {
    if (romLoaded) {
      try {
        const savedState = localStorage.getItem('wasmboy-save');
        if (savedState) {
          await WasmBoy.loadState(JSON.parse(savedState));
          alert('📥 Sauvegarde chargée !');
        } else {
          alert('❌ Aucune sauvegarde trouvée');
        }
      } catch (err) {
        console.error('❌ Erreur chargement sauvegarde:', err);
        alert('❌ Erreur lors du chargement');
      }
    }
  };

  return (
    <div className="emulator-container">
      <h1 className="emulator-title">🎮 ÉMULATEUR GAME BOY 🎮</h1>

      <div className="emulator-info">
        <p className="info-text">
          {isInitialized ? '✅ Émulateur prêt !' : '⏳ Initialisation...'}
          <br />
          Formats supportés : .gb (Game Boy) et .gbc (Game Boy Color)
          <br />
          <small style={{fontSize: '0.5rem'}}>
            Si une ROM ne fonctionne pas, essaie-en une autre ou vérifie qu'elle n'est pas corrompue
          </small>
        </p>
      </div>

      {error && (
        <div className="error-message">
          {error}
          <br />
          <small style={{fontSize: '0.5rem', marginTop: '10px', display: 'block'}}>
            Astuce : Télécharge une ROM homebrew gratuite sur <a href="https://gbhh.avivace.com/" target="_blank" rel="noopener noreferrer">gbhh.avivace.com</a> pour tester
          </small>
        </div>
      )}

      {romLoaded && (
        <div className="success-message">
          ✅ ROM chargée avec succès ! Utilise les contrôles ci-dessous.
        </div>
      )}

      <div className="emulator-main">
        <div className="canvas-wrapper">
          <canvas 
            id="wasmboy-canvas"
            className="gameboy-canvas"
            width="160"
            height="144"
          />
          {!romLoaded && (
            <div className="canvas-placeholder">
              <p>🎮</p>
              <p>Charge une ROM pour commencer</p>
            </div>
          )}
        </div>

        <div className="emulator-controls-panel">
          <h3>Charger une ROM</h3>
          
          <input
            type="file"
            accept=".gb,.gbc"
            onChange={loadRomFromFile}
            className="file-input"
            id="rom-input"
          />
          <label htmlFor="rom-input" className="file-label">
            📁 Choisir un fichier ROM
          </label>

          <div className="scale-controls">
            <h4>Taille de l'écran</h4>
            <div className="scale-buttons">
              <button 
                onClick={() => changeScale(2)} 
                className={`scale-button ${scale === 2 ? 'active-scale' : ''}`}
              >
                1x
              </button>
              <button 
                onClick={() => changeScale(3)} 
                className={`scale-button ${scale === 3 ? 'active-scale' : ''}`}
              >
                2x
              </button>
              <button 
                onClick={() => changeScale(4)} 
                className={`scale-button ${scale === 4 ? 'active-scale' : ''}`}
              >
                3x
              </button>
              <button 
                onClick={() => changeScale(5)} 
                className={`scale-button ${scale === 5 ? 'active-scale' : ''}`}
              >
                4x
              </button>
            </div>
            <button onClick={toggleFullscreen} className="fullscreen-button">
              {isFullscreen ? '🔲 Quitter plein écran' : '⛶ Plein écran'}
            </button>
          </div>

          <div className="control-buttons">
            <button onClick={pauseGame} className="control-button" disabled={!romLoaded}>
              ⏸️ Pause
            </button>
            <button onClick={resumeGame} className="control-button" disabled={!romLoaded}>
              ▶️ Reprendre
            </button>
            <button onClick={resetGame} className="control-button" disabled={!romLoaded}>
              🔄 Reset
            </button>
          </div>

          <div className="save-buttons">
            <button onClick={saveState} className="save-button" disabled={!romLoaded}>
              💾 Sauvegarder
            </button>
            <button onClick={loadState} className="save-button" disabled={!romLoaded}>
              📥 Charger sauvegarde
            </button>
          </div>

          <div className="controls-info">
            <h4>Contrôles :</h4>
            <ul>
              <li>⬆️ ⬇️ ⬅️ ➡️ : Flèches</li>
              <li>Z : Bouton A</li>
              <li>X : Bouton B</li>
              <li>Entrée : Start</li>
              <li>Shift : Select</li>
            </ul>
          </div>
        </div>
      </div>

      <div className="legal-notice">
        <h4>⚖️ Notice légale</h4>
        <p>
          Les ROMs de jeux commerciaux sont protégés par copyright.
          N'utilise que des ROMs que tu possèdes légalement.
          Cet émulateur est fourni à des fins éducatives uniquement.
        </p>
      </div>
    </div>
  );
};

export default GameBoyEmulator;
