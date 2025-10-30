import { Inventory } from './GameEngine';
import { Glyph } from './Glyph';
import { getSpellInfo } from './SpellSystem';
import { Sparkles, Package } from 'lucide-react';

interface InventoryPanelProps {
  inventory: Inventory;
  onClose: () => void;
}

export function InventoryPanel({ inventory, onClose }: InventoryPanelProps) {
  // Count glyphs by type
  const glyphCounts = inventory.glyphs.reduce((acc, glyph) => {
    acc[glyph] = (acc[glyph] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  const glyphTypes = Object.keys(glyphCounts);

  return (
    <div className="absolute top-16 right-4 w-80 max-h-[70vh] bg-neutral-800/95 border-2 border-neutral-700 pointer-events-auto overflow-hidden flex flex-col">
      {/* Header */}
      <div className="p-4 border-b border-neutral-700">
        <div className="flex items-center justify-between">
          <h3 className="text-neutral-200 tracking-wide flex items-center gap-2">
            <Package className="w-4 h-4" />
            BACKPACK
          </h3>
          <button
            onClick={onClose}
            className="text-neutral-500 hover:text-neutral-300 text-xs tracking-wide"
          >
            CLOSE
          </button>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto">
        {/* Learned Runes Section */}
        <div className="p-4 border-b border-neutral-700">
          <div className="flex items-center gap-2 mb-3">
            <Sparkles className="w-4 h-4 text-neutral-400" />
            <h4 className="text-neutral-400 text-sm tracking-wide">LEARNED RUNES</h4>
          </div>
          {inventory.learnedRunes.length === 0 ? (
            <p className="text-neutral-600 text-xs">No runes learned yet</p>
          ) : (
            <div className="grid grid-cols-2 gap-2">
              {inventory.learnedRunes.map((rune, index) => {
                const spell = getSpellInfo(rune);
                return (
                  <div
                    key={`${rune}-${index}`}
                    className="bg-neutral-900 border border-neutral-700 p-2"
                  >
                    <div className="flex items-center gap-2 mb-1">
                      <Glyph type={rune} size={20} color="rune" />
                      <span className="text-neutral-300 text-xs capitalize">{rune}</span>
                    </div>
                    {spell && (
                      <p className="text-neutral-600 text-xs">{spell.name}</p>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Consumable Glyphs Section */}
        <div className="p-4">
          <h4 className="text-neutral-400 text-sm tracking-wide mb-3">CONSUMABLE GLYPHS</h4>
          {glyphTypes.length === 0 ? (
            <p className="text-neutral-600 text-xs">No glyphs collected</p>
          ) : (
            <div className="space-y-2">
              {glyphTypes.map((glyphType) => {
                const count = glyphCounts[glyphType];
                const spell = getSpellInfo(glyphType);
                return (
                  <div
                    key={glyphType}
                    className="bg-neutral-900 border border-neutral-700 p-3"
                  >
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-2">
                        <Glyph type={glyphType} size={24} color="player" />
                        <div>
                          <p className="text-neutral-300 text-sm capitalize">{glyphType}</p>
                          <p className="text-neutral-600 text-xs">x{count}</p>
                        </div>
                      </div>
                    </div>
                    {spell && (
                      <div className="mt-2 pt-2 border-t border-neutral-800">
                        <p className="text-neutral-400 text-xs mb-1">{spell.name}</p>
                        <p className="text-neutral-600 text-xs">{spell.description}</p>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>

      {/* Footer hint */}
      <div className="p-3 border-t border-neutral-700 bg-neutral-900/50">
        <p className="text-neutral-600 text-xs text-center">
          Use glyphs & runes in battle
        </p>
      </div>
    </div>
  );
}
