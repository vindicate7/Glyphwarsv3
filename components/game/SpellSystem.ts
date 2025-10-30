import { Entity } from './GameEngine';

export interface SpellEffect {
  name: string;
  description: string;
  execute: (caster: Entity, target: Entity) => {
    damage?: number;
    healing?: number;
    message: string;
    casterHpChange?: number;
    targetHpChange?: number;
  };
}

export const GLYPH_SPELLS: Record<string, SpellEffect> = {
  circle: {
    name: 'Orbital Shield',
    description: 'Heal 6 HP and gain temporary defense',
    execute: (caster, target) => {
      const healing = 6;
      return {
        healing,
        casterHpChange: healing,
        message: `Orbital Shield restores ${healing} HP!`,
      };
    },
  },
  triangle: {
    name: 'Piercing Lance',
    description: 'Deal massive damage ignoring defense',
    execute: (caster, target) => {
      const damage = 10;
      return {
        damage,
        targetHpChange: -damage,
        message: `Piercing Lance strikes for ${damage} damage!`,
      };
    },
  },
  square: {
    name: 'Stone Wall',
    description: 'Reflect 50% of damage back to attacker',
    execute: (caster, target) => {
      const reflect = Math.floor(target.attack * 0.5);
      return {
        damage: reflect,
        targetHpChange: -reflect,
        message: `Stone Wall reflects ${reflect} damage!`,
      };
    },
  },
  pentagon: {
    name: 'Harmonic Pulse',
    description: 'Balanced damage and healing',
    execute: (caster, target) => {
      const damage = 5;
      const healing = 3;
      return {
        damage,
        healing,
        casterHpChange: healing,
        targetHpChange: -damage,
        message: `Harmonic Pulse deals ${damage} and heals ${healing}!`,
      };
    },
  },
  star: {
    name: 'Supernova',
    description: 'Devastating damage, but hurts caster',
    execute: (caster, target) => {
      const damage = 15;
      const selfDamage = 3;
      return {
        damage,
        casterHpChange: -selfDamage,
        targetHpChange: -damage,
        message: `Supernova explodes for ${damage} damage!`,
      };
    },
  },
  hexagon: {
    name: 'Honeycomb Heal',
    description: 'Strong healing over time',
    execute: (caster, target) => {
      const healing = 8;
      return {
        healing,
        casterHpChange: healing,
        message: `Honeycomb Heal restores ${healing} HP!`,
      };
    },
  },
};

export function getSpellInfo(glyphType: string): SpellEffect | null {
  return GLYPH_SPELLS[glyphType] || null;
}
