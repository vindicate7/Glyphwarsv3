import { useState } from 'react';
import { GameEngine } from './components/game/GameEngine';
import { CharacterSelect } from './components/game/CharacterSelect';
import { loadGame, hasSavedGame, deleteSave, getSaveTimestamp } from './components/game/SaveSystem';
import { Toaster } from './components/ui/sonner';
import { Save, Trash2 } from 'lucide-react';

export default function App() {
  const [gameState, setGameState] = useState<'menu' | 'select' | 'playing'>('menu');
  const [selectedGlyph, setSelectedGlyph] = useState<string | null>(null);
  const [loadedSnapshot, setLoadedSnapshot] = useState<any>(null);

  const handleStartGame = (glyphType: string) => {
    setSelectedGlyph(glyphType);
    setLoadedSnapshot(null);
    setGameState('playing');
  };

  const handleLoadGame = () => {
    const snapshot = loadGame();
    if (snapshot) {
      setSelectedGlyph(snapshot.playerType);
      setLoadedSnapshot(snapshot);
      setGameState('playing');
    }
  };

  const handleDeleteSave = () => {
    if (confirm('Are you sure you want to delete your saved game?')) {
      deleteSave();
      window.location.reload();
    }
  };

  const handleBackToMenu = () => {
    setGameState('menu');
    setSelectedGlyph(null);
    setLoadedSnapshot(null);
  };

  const saveExists = hasSavedGame();
  const saveTime = getSaveTimestamp();

  return (
    <div className="w-screen h-screen bg-neutral-900 flex items-center justify-center overflow-hidden">
      <Toaster position="top-center" />
      
      {gameState === 'menu' && (
        <div className="text-center space-y-8">
          <div className="space-y-2">
            <h1 className="text-neutral-100 tracking-wider">GLYPH QUEST</h1>
            <p className="text-neutral-400 text-sm tracking-wide">A Geometric Adventure</p>
          </div>
          
          <div className="space-y-3">
            <button
              onClick={() => setGameState('select')}
              className="w-64 px-8 py-3 bg-neutral-800 text-neutral-100 border-2 border-neutral-600 hover:border-neutral-400 transition-colors tracking-wide"
            >
              NEW GAME
            </button>

            {saveExists && (
              <>
                <button
                  onClick={handleLoadGame}
                  className="w-64 px-8 py-3 bg-neutral-800 text-neutral-100 border-2 border-neutral-600 hover:border-neutral-400 transition-colors tracking-wide flex items-center justify-center gap-2"
                >
                  <Save className="w-4 h-4" />
                  CONTINUE
                </button>
                {saveTime && (
                  <p className="text-neutral-600 text-xs">
                    Last saved: {saveTime.toLocaleString()}
                  </p>
                )}
                <button
                  onClick={handleDeleteSave}
                  className="w-64 px-4 py-2 bg-neutral-900 text-neutral-500 border border-neutral-700 hover:border-neutral-600 transition-colors tracking-wide flex items-center justify-center gap-2 text-sm"
                >
                  <Trash2 className="w-3 h-3" />
                  DELETE SAVE
                </button>
              </>
            )}
          </div>
        </div>
      )}

      {gameState === 'select' && (
        <CharacterSelect 
          onSelect={handleStartGame}
          onBack={handleBackToMenu}
        />
      )}

      {gameState === 'playing' && selectedGlyph && (
        <GameEngine 
          playerGlyphType={selectedGlyph}
          onGameOver={handleBackToMenu}
          initialSnapshot={loadedSnapshot}
        />
      )}
    </div>
  );
}
