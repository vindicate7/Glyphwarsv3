import { Entity } from './GameEngine';
import { Heart, Sword, Shield, TrendingUp, ChevronUp } from 'lucide-react';

interface UpgradePanelProps {
  player: Entity;
  characterPoints: number;
  upgrades: { hp: number; attack: number; defense: number };
  onUpgrade: (stat: 'hp' | 'attack' | 'defense') => void;
  onClose: () => void;
}

export function UpgradePanel({ player, characterPoints, upgrades, onUpgrade, onClose }: UpgradePanelProps) {
  const getCost = (currentUpgrades: number) => currentUpgrades + 1;

  const upgradableStats = [
    {
      id: 'hp' as const,
      name: 'Health Points',
      icon: Heart,
      current: player.maxHp,
      bonus: upgrades.hp * 2,
      upgradeAmount: '+2 HP',
      color: 'text-red-400',
    },
    {
      id: 'attack' as const,
      name: 'Attack Power',
      icon: Sword,
      current: player.attack,
      bonus: upgrades.attack,
      upgradeAmount: '+1 ATK',
      color: 'text-orange-400',
    },
    {
      id: 'defense' as const,
      name: 'Defense',
      icon: Shield,
      current: player.defense,
      bonus: upgrades.defense,
      upgradeAmount: '+1 DEF',
      color: 'text-blue-400',
    },
  ];

  return (
    <div className="absolute top-16 right-4 w-80 max-h-[70vh] bg-neutral-800/95 border-2 border-neutral-700 pointer-events-auto overflow-hidden flex flex-col">
      {/* Header */}
      <div className="p-4 border-b border-neutral-700">
        <div className="flex items-center justify-between">
          <h3 className="text-neutral-200 tracking-wide flex items-center gap-2">
            <TrendingUp className="w-4 h-4" />
            UPGRADES
          </h3>
          <button
            onClick={onClose}
            className="text-neutral-500 hover:text-neutral-300 text-xs tracking-wide"
          >
            CLOSE
          </button>
        </div>
        <div className="mt-2 flex items-center gap-2">
          <span className="text-neutral-400 text-sm">Available Points:</span>
          <span className="text-neutral-100 text-lg">{characterPoints}</span>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto p-4 space-y-3">
        {upgradableStats.map((stat) => {
          const cost = getCost(upgrades[stat.id]);
          const canAfford = characterPoints >= cost;
          const Icon = stat.icon;

          return (
            <div
              key={stat.id}
              className="bg-neutral-900 border border-neutral-700 p-3"
            >
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2">
                  <Icon className={`w-5 h-5 ${stat.color}`} />
                  <span className="text-neutral-300 tracking-wide">{stat.name}</span>
                </div>
                <div className="text-neutral-300">
                  {stat.current}
                  {stat.bonus > 0 && (
                    <span className="text-neutral-500 text-sm ml-1">
                      (+{stat.bonus})
                    </span>
                  )}
                </div>
              </div>

              <div className="flex items-center justify-between">
                <div className="text-neutral-500 text-xs">
                  Upgrades: {upgrades[stat.id]}
                </div>
                <button
                  onClick={() => onUpgrade(stat.id)}
                  disabled={!canAfford}
                  className={`flex items-center gap-1 px-3 py-1.5 border ${
                    canAfford
                      ? 'bg-neutral-800 border-neutral-600 hover:border-neutral-500 text-neutral-300'
                      : 'bg-neutral-900 border-neutral-800 text-neutral-600 cursor-not-allowed'
                  } transition-colors text-sm`}
                >
                  <ChevronUp className="w-3 h-3" />
                  <span>{stat.upgradeAmount}</span>
                  <span className="text-xs">({cost}pt)</span>
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Footer */}
      <div className="p-3 border-t border-neutral-700 bg-neutral-900/50">
        <p className="text-neutral-600 text-xs text-center">
          Defeat enemies to earn points
        </p>
      </div>
    </div>
  );
}
