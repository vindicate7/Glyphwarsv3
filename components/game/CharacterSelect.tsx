import { Circle, Triangle, Square, Pentagon, Star, Hexagon } from 'lucide-react';

interface CharacterSelectProps {
  onSelect: (glyphType: string) => void;
  onBack: () => void;
}

const glyphs = [
  {
    id: 'circle',
    name: 'The Circle',
    icon: Circle,
    ability: 'Shield Spin',
    description: 'Defense +2, can deflect attacks',
  },
  {
    id: 'triangle',
    name: 'The Triangle',
    icon: Triangle,
    ability: 'Pierce Strike',
    description: 'Attack +3, critical hits',
  },
  {
    id: 'square',
    name: 'The Square',
    icon: Square,
    ability: 'Solid Foundation',
    description: 'HP +4, steady damage',
  },
  {
    id: 'pentagon',
    name: 'The Pentagon',
    icon: Pentagon,
    ability: 'Balanced Form',
    description: 'All stats +1, versatile',
  },
  {
    id: 'star',
    name: 'The Star',
    icon: Star,
    ability: 'Radiant Burst',
    description: 'AoE damage, low defense',
  },
  {
    id: 'hexagon',
    name: 'The Hexagon',
    icon: Hexagon,
    ability: 'Honeycomb Shield',
    description: 'HP regen, support skills',
  },
];

export function CharacterSelect({ onSelect, onBack }: CharacterSelectProps) {
  return (
    <div className="w-full max-w-4xl px-8 space-y-8">
      <div className="text-center space-y-2">
        <h2 className="text-neutral-100 tracking-wider">CHOOSE YOUR GLYPH</h2>
        <p className="text-neutral-400 text-sm tracking-wide">Each form grants unique power</p>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
        {glyphs.map((glyph) => {
          const Icon = glyph.icon;
          return (
            <button
              key={glyph.id}
              onClick={() => onSelect(glyph.id)}
              className="p-6 bg-neutral-800 border-2 border-neutral-700 hover:border-neutral-400 transition-colors group"
            >
              <div className="flex flex-col items-center gap-4">
                <Icon 
                  className="w-16 h-16 text-neutral-300 group-hover:text-neutral-100 transition-colors" 
                  strokeWidth={1.5}
                />
                <div className="space-y-1 text-center">
                  <h3 className="text-neutral-100 text-sm tracking-wide">{glyph.name}</h3>
                  <p className="text-neutral-500 text-xs">{glyph.ability}</p>
                  <p className="text-neutral-600 text-xs">{glyph.description}</p>
                </div>
              </div>
            </button>
          );
        })}
      </div>

      <div className="text-center">
        <button
          onClick={onBack}
          className="px-6 py-2 bg-neutral-800 text-neutral-400 border border-neutral-700 hover:border-neutral-500 transition-colors text-sm tracking-wide"
        >
          BACK
        </button>
      </div>
    </div>
  );
}
