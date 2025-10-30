# Glyph Quest - Feature Documentation

## Overview
Glyph Quest is a classic-style tiny RPG featuring 2D geometric glyphs as characters, each with unique abilities based on their shape. The game features greyscale cel-shaded aesthetics and semi-randomly generated levels.

## Core Systems

### 1. Magic & Spellcasting System

#### Spell Types
Each glyph has a unique spell with specific effects:

- **Circle - Orbital Shield**: Heals 6 HP with defensive properties
- **Triangle - Piercing Lance**: Deals 10 damage, ignoring defense
- **Square - Stone Wall**: Reflects 50% of enemy attack damage
- **Pentagon - Harmonic Pulse**: Balanced 5 damage + 3 healing
- **Star - Supernova**: Devastating 15 damage but costs 3 HP
- **Hexagon - Honeycomb Heal**: Strong 8 HP restoration

#### Consumable Glyphs
- One-time use spell items that "burn" upon casting
- Dropped by defeated enemies (50% chance)
- Stored in backpack inventory
- Provides powerful tactical options in battle

#### Runes (Permanent Abilities)
- Found scattered throughout levels (1-2 per level)
- Marked with sparkle icon for easy identification
- Teaches permanent spell knowledge when collected
- Can be cast unlimited times once learned
- Displayed in separate inventory section

### 2. Save System

#### Snapshot-Based Saves
- Script-based tracking of complete game state
- Can only save when NOT in combat
- Saves to browser localStorage
- Preserves:
  - Player stats and position
  - Inventory (glyphs and learned runes)
  - Current level number
  - Character points
  - All upgrades

#### Save Management
- Continue from last saved game
- View save timestamp on main menu
- Delete save option available
- Automatic validation of save file version

### 3. Character Progression System

#### Character Points
Earn points through gameplay:
- **+1 Point** per enemy defeated
- **+3 Bonus Points** for clearing a level

#### Upgrades
Spend points to enhance your character:

| Stat | Effect | Cost Formula |
|------|--------|--------------|
| HP | +2 Max HP per upgrade | Current upgrades + 1 |
| Attack | +1 Attack per upgrade | Current upgrades + 1 |
| Defense | +1 Defense per upgrade | Current upgrades + 1 |

**Cost Scaling**: Each upgrade costs 1 more point than the previous
- First upgrade: 1 point
- Second upgrade: 2 points
- Third upgrade: 3 points
- etc.

### 4. Animated Spell Effects

Each spell features 2 unique animations:

#### Circle (Orbital Shield)
- Expanding orbital rings
- Converging healing particles

#### Triangle (Piercing Lance)
- Piercing beam strike
- Impact burst on hit

#### Square (Stone Wall)
- Forming stone barrier
- Reflecting damage particles

#### Pentagon (Harmonic Pulse)
- Radial pulse wave
- Balanced energy orbs

#### Star (Supernova)
- Explosive radius effect
- 8-directional star burst rays

#### Hexagon (Honeycomb Heal)
- Honeycomb pattern formation
- Rising healing sparkles

## UI Components

### Inventory Panel
- Backpack button in top-right (shows glyph count badge)
- **Learned Runes Section**: Permanent abilities
- **Consumable Glyphs Section**: One-time use items
- Displays spell names and descriptions
- Shows quantity for consumable glyphs

### Upgrade Panel
- Character points display
- Three upgrade categories with visual indicators
- Cost preview for each upgrade
- Current stat values with bonus indicators
- Disabled state when insufficient points

### Battle Interface
- **Actions Mode**: Attack, Defend, Spells
- **Spells Mode**: 
  - Runes (unlimited use)
  - Glyphs (consumable)
  - Back button to return to actions
- Spell effects rendered on appropriate target
- Battle log shows recent actions
- Visual indicators for rune (⟡) vs glyph (✦) casting

## Keyboard Controls
- **WASD / Arrow Keys**: Move player
- **Mouse**: Click UI buttons for actions

## Game Flow

1. **Main Menu**
   - Start new game
   - Continue from save (if exists)
   - Delete save

2. **Character Selection**
   - Choose glyph type
   - View abilities and stats

3. **Exploration**
   - Navigate procedurally generated levels
   - Collect runes for permanent abilities
   - Engage enemies to trigger battles
   - Save progress between battles

4. **Combat**
   - Turn-based battle system
   - Use basic attacks or cast spells
   - Earn character points for victories
   - Chance to obtain consumable glyphs

5. **Progression**
   - Level up through floors
   - Spend character points on upgrades
   - Build spell collection
   - Save and continue your journey

## Technical Details

### Save File Structure
```typescript
{
  version: "1.0",
  timestamp: number,
  playerType: string,
  playerHp: number,
  playerMaxHp: number,
  playerAttack: number,
  playerDefense: number,
  playerPosition: { x: number, y: number },
  inventory: {
    glyphs: string[],
    learnedRunes: string[]
  },
  levelNumber: number,
  characterPoints: number,
  baseStats: { hp, attack, defense },
  upgrades: { hp, attack, defense }
}
```

### Animation System
- Built with Motion (formerly Framer Motion)
- SVG-based particle effects
- Timed sequences for spell casting
- Completion callbacks for state management

## Tips & Strategy

1. **Collect Runes Early**: Permanent abilities provide unlimited tactical options
2. **Save Consumables**: Use glyph spells for tough encounters
3. **Balance Upgrades**: Don't over-invest in one stat
4. **Strategic Saving**: Save after clearing levels or obtaining rare runes
5. **Spell Combos**: Combine healing and damage spells for efficiency
