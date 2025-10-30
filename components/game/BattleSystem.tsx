import { useState, useEffect } from 'react';
import { Entity, Inventory } from './GameEngine';
import { Glyph } from './Glyph';
import { getSpellInfo } from './SpellSystem';
import { SpellEffect } from './SpellEffects';
import { Sword, Shield, Sparkles, Flame } from 'lucide-react';

interface BattleSystemProps {
  player: Entity;
  enemy: Entity;
  inventory: Inventory;
  onBattleEnd: (playerWon: boolean, updatedPlayer: Entity, defeatedEnemy?: Entity, updatedInventory?: Inventory) => void;
}

type BattleMode = 'actions' | 'spells';

export function BattleSystem({ player, enemy, inventory, onBattleEnd }: BattleSystemProps) {
  const [playerHp, setPlayerHp] = useState(player.hp);
  const [enemyHp, setEnemyHp] = useState(enemy.hp);
  const [currentInventory, setCurrentInventory] = useState(inventory);
  const [turn, setTurn] = useState<'player' | 'enemy'>('player');
  const [battleLog, setBattleLog] = useState<string[]>(['Battle begins!']);
  const [animating, setAnimating] = useState(false);
  const [mode, setMode] = useState<BattleMode>('actions');
  const [activeSpellEffect, setActiveSpellEffect] = useState<{ type: string; target: 'caster' | 'enemy' } | null>(null);

  const addLog = (message: string) => {
    setBattleLog(prev => [...prev.slice(-3), message]);
  };

  useEffect(() => {
    if (enemyHp <= 0) {
      addLog('Victory! Enemy defeated!');
      setTimeout(() => {
        onBattleEnd(true, { ...player, hp: playerHp }, enemy, currentInventory);
      }, 1500);
    } else if (playerHp <= 0) {
      addLog('Defeated...');
      setTimeout(() => {
        onBattleEnd(false, { ...player, hp: 0 }, undefined, currentInventory);
      }, 1500);
    }
  }, [playerHp, enemyHp]);

  useEffect(() => {
    if (turn === 'enemy' && enemyHp > 0 && playerHp > 0) {
      setTimeout(() => {
        enemyAttack();
      }, 1000);
    }
  }, [turn]);

  const playerAttack = () => {
    if (animating || turn !== 'player') return;

    setAnimating(true);
    const damage = Math.max(1, player.attack - enemy.defense);
    const newEnemyHp = Math.max(0, enemyHp - damage);
    
    addLog(`You strike for ${damage} damage!`);
    setEnemyHp(newEnemyHp);

    setTimeout(() => {
      setAnimating(false);
      if (newEnemyHp > 0) {
        setTurn('enemy');
      }
    }, 500);
  };

  const playerDefend = () => {
    if (animating || turn !== 'player') return;

    setAnimating(true);
    addLog('You brace for impact!');
    
    setTimeout(() => {
      setAnimating(false);
      setTurn('enemy');
    }, 500);
  };

  const castSpell = (glyphType: string, isRune: boolean) => {
    if (animating || turn !== 'player') return;

    const spell = getSpellInfo(glyphType);
    if (!spell) return;

    // If using consumable, remove it from inventory
    if (!isRune) {
      const glyphIndex = currentInventory.glyphs.indexOf(glyphType);
      if (glyphIndex === -1) return;
      
      const newGlyphs = [...currentInventory.glyphs];
      newGlyphs.splice(glyphIndex, 1);
      setCurrentInventory({
        ...currentInventory,
        glyphs: newGlyphs,
      });
    }

    setAnimating(true);
    
    // Show spell animation
    const target = result.targetHpChange && result.targetHpChange < 0 ? 'enemy' : 'caster';
    setActiveSpellEffect({ type: glyphType, target });
    
    // Execute spell effect after animation starts
    setTimeout(() => {
      const result = spell.execute(player, enemy);
      
      let newPlayerHp = playerHp;
      let newEnemyHp = enemyHp;

      if (result.casterHpChange) {
        newPlayerHp = Math.max(0, Math.min(player.maxHp, playerHp + result.casterHpChange));
        setPlayerHp(newPlayerHp);
      }

      if (result.targetHpChange) {
        newEnemyHp = Math.max(0, enemyHp + result.targetHpChange);
        setEnemyHp(newEnemyHp);
      }

      const prefix = isRune ? '⟡ ' : '✦ ';
      addLog(prefix + result.message);

      setTimeout(() => {
        setActiveSpellEffect(null);
        setAnimating(false);
        setMode('actions');
        if (newEnemyHp > 0 && newPlayerHp > 0) {
          setTurn('enemy');
        }
      }, 400);
    }, 200);
  };

  const enemyAttack = () => {
    const damage = Math.max(1, enemy.attack - player.defense);
    const newPlayerHp = Math.max(0, playerHp - damage);
    
    addLog(`Enemy attacks for ${damage} damage!`);
    setPlayerHp(newPlayerHp);

    setTimeout(() => {
      if (newPlayerHp > 0) {
        setTurn('player');
      }
    }, 500);
  };

  const playerHpPercent = (playerHp / player.maxHp) * 100;
  const enemyHpPercent = (enemyHp / enemy.maxHp) * 100;

  // Get unique glyph types with counts
  const glyphCounts = currentInventory.glyphs.reduce((acc, glyph) => {
    acc[glyph] = (acc[glyph] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);
  const availableGlyphs = Object.keys(glyphCounts);

  return (
    <div className="w-full h-full flex items-center justify-center bg-neutral-950">
      <div className="max-w-4xl w-full px-8">
        {/* Battle Arena */}
        <div className="grid grid-cols-2 gap-8 mb-8">
          {/* Player */}
          <div className="flex flex-col items-center gap-4">
            <div className="text-neutral-400 text-sm tracking-wide">YOU</div>
            <div className={`relative transition-transform duration-200 ${turn === 'player' && animating ? 'scale-110' : 'scale-100'}`}>
              <Glyph type={player.type} size={120} color="player" />
              {activeSpellEffect && activeSpellEffect.target === 'caster' && (
                <SpellEffect 
                  type={activeSpellEffect.type} 
                  target="caster"
                  onComplete={() => setActiveSpellEffect(null)}
                />
              )}
            </div>
            <div className="w-full bg-neutral-800 border border-neutral-700 p-3">
              <div className="flex items-center justify-between mb-2">
                <span className="text-neutral-400 text-xs tracking-wide">HP</span>
                <span className="text-neutral-300 text-sm">
                  {playerHp}/{player.maxHp}
                </span>
              </div>
              <div className="w-full h-3 bg-neutral-900 border border-neutral-700 overflow-hidden">
                <div
                  className="h-full bg-neutral-400 transition-all duration-300"
                  style={{ width: `${playerHpPercent}%` }}
                />
              </div>
            </div>
          </div>

          {/* Enemy */}
          <div className="flex flex-col items-center gap-4">
            <div className="text-neutral-500 text-sm tracking-wide">ENEMY</div>
            <div className={`relative transition-transform duration-200 ${turn === 'enemy' ? 'scale-110' : 'scale-100'}`}>
              <Glyph type={enemy.type} size={120} color="enemy" />
              {activeSpellEffect && activeSpellEffect.target === 'enemy' && (
                <SpellEffect 
                  type={activeSpellEffect.type} 
                  target="enemy"
                  onComplete={() => setActiveSpellEffect(null)}
                />
              )}
            </div>
            <div className="w-full bg-neutral-800 border border-neutral-700 p-3">
              <div className="flex items-center justify-between mb-2">
                <span className="text-neutral-500 text-xs tracking-wide">HP</span>
                <span className="text-neutral-400 text-sm">
                  {enemyHp}/{enemy.maxHp}
                </span>
              </div>
              <div className="w-full h-3 bg-neutral-900 border border-neutral-700 overflow-hidden">
                <div
                  className="h-full bg-neutral-600 transition-all duration-300"
                  style={{ width: `${enemyHpPercent}%` }}
                />
              </div>
            </div>
          </div>
        </div>

        {/* Battle Log */}
        <div className="bg-neutral-800 border border-neutral-700 p-4 mb-4 min-h-[4rem]">
          {battleLog.map((log, i) => (
            <p key={i} className="text-neutral-400 text-sm tracking-wide">
              {log}
            </p>
          ))}
        </div>

        {/* Action Selection */}
        {turn === 'player' && playerHp > 0 && enemyHp > 0 && (
          <>
            {mode === 'actions' && (
              <div className="space-y-3">
                <div className="grid grid-cols-3 gap-4">
                  <button
                    onClick={playerAttack}
                    disabled={animating}
                    className="bg-neutral-800 border-2 border-neutral-700 hover:border-neutral-400 disabled:border-neutral-700 disabled:opacity-50 p-4 transition-colors"
                  >
                    <div className="flex flex-col items-center gap-2">
                      <Sword className="w-6 h-6 text-neutral-300" />
                      <span className="text-neutral-300 text-sm tracking-wide">ATTACK</span>
                    </div>
                  </button>

                  <button
                    onClick={playerDefend}
                    disabled={animating}
                    className="bg-neutral-800 border-2 border-neutral-700 hover:border-neutral-400 disabled:border-neutral-700 disabled:opacity-50 p-4 transition-colors"
                  >
                    <div className="flex flex-col items-center gap-2">
                      <Shield className="w-6 h-6 text-neutral-300" />
                      <span className="text-neutral-300 text-sm tracking-wide">DEFEND</span>
                    </div>
                  </button>

                  <button
                    onClick={() => setMode('spells')}
                    disabled={animating || (availableGlyphs.length === 0 && currentInventory.learnedRunes.length === 0)}
                    className="bg-neutral-800 border-2 border-neutral-700 hover:border-neutral-400 disabled:border-neutral-700 disabled:opacity-50 p-4 transition-colors"
                  >
                    <div className="flex flex-col items-center gap-2">
                      <Sparkles className="w-6 h-6 text-neutral-300" />
                      <span className="text-neutral-300 text-sm tracking-wide">SPELLS</span>
                    </div>
                  </button>
                </div>
              </div>
            )}

            {mode === 'spells' && (
              <div className="space-y-3">
                {/* Learned Runes */}
                {currentInventory.learnedRunes.length > 0 && (
                  <div className="bg-neutral-900 border border-neutral-700 p-3">
                    <div className="flex items-center gap-2 mb-3">
                      <Sparkles className="w-4 h-4 text-neutral-400" />
                      <span className="text-neutral-400 text-xs tracking-wide">RUNES (UNLIMITED)</span>
                    </div>
                    <div className="grid grid-cols-3 gap-2">
                      {currentInventory.learnedRunes.map((rune, index) => {
                        const spell = getSpellInfo(rune);
                        return (
                          <button
                            key={`${rune}-${index}`}
                            onClick={() => castSpell(rune, true)}
                            disabled={animating}
                            className="bg-neutral-800 border border-neutral-700 hover:border-neutral-500 disabled:opacity-50 p-2 transition-colors"
                          >
                            <div className="flex flex-col items-center gap-1">
                              <Glyph type={rune} size={24} color="rune" />
                              <span className="text-neutral-400 text-xs capitalize">{spell?.name}</span>
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}

                {/* Consumable Glyphs */}
                {availableGlyphs.length > 0 && (
                  <div className="bg-neutral-900 border border-neutral-700 p-3">
                    <div className="flex items-center gap-2 mb-3">
                      <Flame className="w-4 h-4 text-neutral-400" />
                      <span className="text-neutral-400 text-xs tracking-wide">GLYPHS (CONSUME)</span>
                    </div>
                    <div className="grid grid-cols-3 gap-2">
                      {availableGlyphs.map((glyphType) => {
                        const spell = getSpellInfo(glyphType);
                        const count = glyphCounts[glyphType];
                        return (
                          <button
                            key={glyphType}
                            onClick={() => castSpell(glyphType, false)}
                            disabled={animating}
                            className="bg-neutral-800 border border-neutral-700 hover:border-neutral-500 disabled:opacity-50 p-2 transition-colors relative"
                          >
                            <div className="flex flex-col items-center gap-1">
                              <Glyph type={glyphType} size={24} color="player" />
                              <span className="text-neutral-400 text-xs capitalize">{spell?.name}</span>
                              <span className="text-neutral-600 text-xs">x{count}</span>
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}

                <button
                  onClick={() => setMode('actions')}
                  className="w-full bg-neutral-800 border border-neutral-700 hover:border-neutral-500 p-2 text-neutral-400 text-sm tracking-wide transition-colors"
                >
                  BACK
                </button>
              </div>
            )}
          </>
        )}

        {turn === 'enemy' && playerHp > 0 && enemyHp > 0 && (
          <div className="text-center py-6">
            <p className="text-neutral-500 text-sm tracking-wide">Enemy's turn...</p>
          </div>
        )}
      </div>
    </div>
  );
}
