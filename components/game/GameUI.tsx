import { Entity, Inventory } from './GameEngine';
import { Heart, Sword, Shield, MapPin, X, Backpack, Save, TrendingUp } from 'lucide-react';
import { InventoryPanel } from './InventoryPanel';
import { UpgradePanel } from './UpgradePanel';
import { useState } from 'react';

interface GameUIProps {
  player: Entity;
  levelNumber: number;
  enemyCount: number;
  inventory: Inventory;
  message: string;
  characterPoints: number;
  upgrades: { hp: number; attack: number; defense: number };
  onQuit: () => void;
  onSave: () => void;
  onUpgrade: (stat: 'hp' | 'attack' | 'defense') => void;
}

export function GameUI({ player, levelNumber, enemyCount, inventory, message, characterPoints, upgrades, onQuit, onSave, onUpgrade }: GameUIProps) {
  const [showInventory, setShowInventory] = useState(false);
  const [showUpgrades, setShowUpgrades] = useState(false);
  const hpPercent = (player.hp / player.maxHp) * 100;

  return (
    <div className="absolute inset-0 pointer-events-none">
      {/* Top bar */}
      <div className="absolute top-0 left-0 right-0 p-4 bg-gradient-to-b from-neutral-900/90 to-transparent">
        <div className="flex items-center justify-between max-w-4xl mx-auto">
          <div className="flex items-center gap-4 pointer-events-auto">
            {/* HP Bar */}
            <div className="flex items-center gap-2 bg-neutral-800/90 px-3 py-2 border border-neutral-700">
              <Heart className="w-4 h-4 text-neutral-300" />
              <div className="w-32 h-3 bg-neutral-900 border border-neutral-700 overflow-hidden">
                <div
                  className="h-full bg-neutral-400 transition-all duration-300"
                  style={{ width: `${hpPercent}%` }}
                />
              </div>
              <span className="text-neutral-300 text-sm tracking-wide min-w-[3rem]">
                {player.hp}/{player.maxHp}
              </span>
            </div>

            {/* Stats */}
            <div className="flex items-center gap-3 bg-neutral-800/90 px-3 py-2 border border-neutral-700">
              <div className="flex items-center gap-1">
                <Sword className="w-4 h-4 text-neutral-400" />
                <span className="text-neutral-300 text-sm">{player.attack}</span>
              </div>
              <div className="flex items-center gap-1">
                <Shield className="w-4 h-4 text-neutral-400" />
                <span className="text-neutral-300 text-sm">{player.defense}</span>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-4">
            {/* Character Points */}
            <button
              onClick={() => setShowUpgrades(!showUpgrades)}
              className="pointer-events-auto bg-neutral-800/90 px-3 py-2 border border-neutral-700 hover:border-neutral-500 transition-colors relative"
            >
              <TrendingUp className="w-4 h-4 text-neutral-400" />
              {characterPoints > 0 && (
                <span className="absolute -top-1 -right-1 w-4 h-4 bg-neutral-500 border border-neutral-400 rounded-full text-neutral-100 text-xs flex items-center justify-center">
                  {characterPoints}
                </span>
              )}
            </button>

            {/* Inventory button */}
            <button
              onClick={() => setShowInventory(!showInventory)}
              className="pointer-events-auto bg-neutral-800/90 px-3 py-2 border border-neutral-700 hover:border-neutral-500 transition-colors relative"
            >
              <Backpack className="w-4 h-4 text-neutral-400" />
              {inventory.glyphs.length > 0 && (
                <span className="absolute -top-1 -right-1 w-4 h-4 bg-neutral-600 border border-neutral-500 rounded-full text-neutral-200 text-xs flex items-center justify-center">
                  {inventory.glyphs.length}
                </span>
              )}
            </button>

            {/* Save button */}
            <button
              onClick={onSave}
              className="pointer-events-auto bg-neutral-800/90 px-3 py-2 border border-neutral-700 hover:border-neutral-500 transition-colors"
            >
              <Save className="w-4 h-4 text-neutral-400" />
            </button>

            {/* Level info */}
            <div className="bg-neutral-800/90 px-4 py-2 border border-neutral-700">
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-neutral-400" />
                <span className="text-neutral-300 text-sm tracking-wide">
                  LEVEL {levelNumber}
                </span>
              </div>
            </div>

            {/* Quit button */}
            <button
              onClick={onQuit}
              className="pointer-events-auto bg-neutral-800/90 px-3 py-2 border border-neutral-700 hover:border-neutral-500 transition-colors"
            >
              <X className="w-4 h-4 text-neutral-400" />
            </button>
          </div>
        </div>
      </div>

      {/* Bottom info */}
      <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-neutral-900/90 to-transparent">
        <div className="max-w-4xl mx-auto">
          {/* Message */}
          {message && (
            <div className="bg-neutral-800/90 px-4 py-2 border border-neutral-700 mb-3 text-center">
              <p className="text-neutral-300 text-sm tracking-wide">{message}</p>
            </div>
          )}

          {/* Enemy count */}
          <div className="flex items-center justify-between">
            <div className="bg-neutral-800/90 px-4 py-2 border border-neutral-700">
              <span className="text-neutral-400 text-sm tracking-wide">
                ENEMIES: <span className="text-neutral-300">{enemyCount}</span>
              </span>
            </div>

            {/* Controls hint */}
            <div className="bg-neutral-800/90 px-4 py-2 border border-neutral-700">
              <span className="text-neutral-500 text-xs tracking-wide">
                WASD / ARROWS TO MOVE
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Inventory Panel */}
      {showInventory && (
        <InventoryPanel 
          inventory={inventory}
          onClose={() => setShowInventory(false)}
        />
      )}

      {/* Upgrade Panel */}
      {showUpgrades && (
        <UpgradePanel
          player={player}
          characterPoints={characterPoints}
          upgrades={upgrades}
          onUpgrade={onUpgrade}
          onClose={() => setShowUpgrades(false)}
        />
      )}
    </div>
  );
}
