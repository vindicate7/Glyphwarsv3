import { useState, useEffect, useCallback } from 'react';
import { Level } from './Level';
import { GameUI } from './GameUI';
import { BattleSystem } from './BattleSystem';
import { saveGame, GameSnapshot } from './SaveSystem';
import { toast } from 'sonner@2.0.3';

interface GameEngineProps {
  playerGlyphType: string;
  onGameOver: () => void;
  initialSnapshot?: GameSnapshot | null;
}

export interface Position {
  x: number;
  y: number;
}

export interface Entity {
  id: string;
  type: string;
  position: Position;
  hp: number;
  maxHp: number;
  attack: number;
  defense: number;
  isPlayer?: boolean;
}

export interface Rune {
  id: string;
  type: string;
  position: Position;
}

export interface LevelData {
  width: number;
  height: number;
  tiles: ('floor' | 'wall')[][];
  enemies: Entity[];
  runes: Rune[];
}

export interface Inventory {
  glyphs: string[]; // consumable glyphs
  learnedRunes: string[]; // permanent spell knowledge
}

const GRID_SIZE = 20;
const CELL_SIZE = 32;

export function GameEngine({ playerGlyphType, onGameOver, initialSnapshot }: GameEngineProps) {
  const [level, setLevel] = useState<LevelData | null>(null);
  const [player, setPlayer] = useState<Entity | null>(null);
  const [enemies, setEnemies] = useState<Entity[]>([]);
  const [runes, setRunes] = useState<Rune[]>([]);
  const [inventory, setInventory] = useState<Inventory>({ glyphs: [], learnedRunes: [] });
  const [levelNumber, setLevelNumber] = useState(1);
  const [inBattle, setInBattle] = useState(false);
  const [battleEnemy, setBattleEnemy] = useState<Entity | null>(null);
  const [message, setMessage] = useState<string>('');
  const [characterPoints, setCharacterPoints] = useState(0);
  const [baseStats, setBaseStats] = useState({ hp: 0, attack: 0, defense: 0 });
  const [upgrades, setUpgrades] = useState({ hp: 0, attack: 0, defense: 0 });

  // Initialize from snapshot if provided
  useEffect(() => {
    if (initialSnapshot) {
      setInventory(initialSnapshot.inventory);
      setLevelNumber(initialSnapshot.levelNumber);
      setCharacterPoints(initialSnapshot.characterPoints);
      setBaseStats(initialSnapshot.baseStats);
      setUpgrades(initialSnapshot.upgrades);
    }
  }, []);

  // Generate initial level
  useEffect(() => {
    generateLevel();
  }, [levelNumber]);

  const generateLevel = useCallback(() => {
    const tiles: ('floor' | 'wall')[][] = [];
    
    // Generate semi-random level
    for (let y = 0; y < GRID_SIZE; y++) {
      tiles[y] = [];
      for (let x = 0; x < GRID_SIZE; x++) {
        if (x === 0 || y === 0 || x === GRID_SIZE - 1 || y === GRID_SIZE - 1) {
          tiles[y][x] = 'wall';
        } else {
          // Random walls with noise
          const noise = Math.sin(x * 0.3 + levelNumber) * Math.cos(y * 0.3 + levelNumber);
          tiles[y][x] = noise > 0.6 && Math.random() > 0.7 ? 'wall' : 'floor';
        }
      }
    }

    // Ensure starting area is clear
    for (let y = 1; y < 4; y++) {
      for (let x = 1; x < 4; x++) {
        tiles[y][x] = 'floor';
      }
    }

    // Generate enemies
    const enemyTypes = ['triangle', 'square', 'circle', 'pentagon', 'star', 'hexagon'];
    const numEnemies = Math.min(3 + levelNumber, 8);
    const newEnemies: Entity[] = [];

    for (let i = 0; i < numEnemies; i++) {
      let pos: Position;
      let attempts = 0;
      do {
        pos = {
          x: Math.floor(Math.random() * (GRID_SIZE - 4)) + 2,
          y: Math.floor(Math.random() * (GRID_SIZE - 4)) + 2,
        };
        attempts++;
      } while ((tiles[pos.y][pos.x] === 'wall' || (pos.x < 4 && pos.y < 4)) && attempts < 50);

      if (attempts < 50) {
        const enemyType = enemyTypes[Math.floor(Math.random() * enemyTypes.length)];
        newEnemies.push({
          id: `enemy-${i}`,
          type: enemyType,
          position: pos,
          hp: 5 + levelNumber * 2,
          maxHp: 5 + levelNumber * 2,
          attack: 2 + Math.floor(levelNumber * 0.5),
          defense: 1 + Math.floor(levelNumber * 0.3),
        });
      }
    }

    // Generate runes (1-2 per level)
    const numRunes = Math.random() > 0.5 ? 2 : 1;
    const newRunes: Rune[] = [];
    const runeTypes = ['circle', 'triangle', 'square', 'pentagon', 'star', 'hexagon'];

    for (let i = 0; i < numRunes; i++) {
      let pos: Position;
      let attempts = 0;
      do {
        pos = {
          x: Math.floor(Math.random() * (GRID_SIZE - 4)) + 2,
          y: Math.floor(Math.random() * (GRID_SIZE - 4)) + 2,
        };
        attempts++;
      } while ((tiles[pos.y][pos.x] === 'wall' || (pos.x < 4 && pos.y < 4) || 
                newEnemies.some(e => e.position.x === pos.x && e.position.y === pos.y)) && 
                attempts < 50);

      if (attempts < 50) {
        const runeType = runeTypes[Math.floor(Math.random() * runeTypes.length)];
        newRunes.push({
          id: `rune-${levelNumber}-${i}`,
          type: runeType,
          position: pos,
        });
      }
    }

    setLevel({
      width: GRID_SIZE,
      height: GRID_SIZE,
      tiles,
      enemies: newEnemies,
      runes: newRunes,
    });

    setEnemies(newEnemies);
    setRunes(newRunes);

    // Initialize player stats based on glyph type + upgrades
    const stats = getGlyphStats(playerGlyphType);
    
    // Store base stats on first level
    if (levelNumber === 1 && !initialSnapshot) {
      setBaseStats(stats);
    }
    
    const finalStats = initialSnapshot ? {
      hp: initialSnapshot.baseStats.hp + initialSnapshot.upgrades.hp * 2,
      attack: initialSnapshot.baseStats.attack + initialSnapshot.upgrades.attack,
      defense: initialSnapshot.baseStats.defense + initialSnapshot.upgrades.defense,
    } : {
      hp: stats.hp + upgrades.hp * 2,
      attack: stats.attack + upgrades.attack,
      defense: stats.defense + upgrades.defense,
    };

    const playerPos = initialSnapshot?.playerPosition || { x: 2, y: 2 };
    const playerHp = initialSnapshot?.playerHp || finalStats.hp;

    setPlayer({
      id: 'player',
      type: playerGlyphType,
      position: playerPos,
      hp: playerHp,
      maxHp: finalStats.hp,
      attack: finalStats.attack,
      defense: finalStats.defense,
      isPlayer: true,
    });

    setMessage(`Level ${levelNumber} - Defeat all enemies!`);
  }, [levelNumber, playerGlyphType, upgrades, initialSnapshot]);

  const getGlyphStats = (type: string) => {
    const stats = {
      circle: { hp: 12, attack: 3, defense: 4 },
      triangle: { hp: 10, attack: 6, defense: 2 },
      square: { hp: 16, attack: 4, defense: 3 },
      pentagon: { hp: 13, attack: 4, defense: 3 },
      star: { hp: 8, attack: 7, defense: 1 },
      hexagon: { hp: 14, attack: 3, defense: 3 },
    };
    return stats[type as keyof typeof stats] || stats.square;
  };

  const movePlayer = useCallback((dx: number, dy: number) => {
    if (!player || !level || inBattle) return;

    const newX = player.position.x + dx;
    const newY = player.position.y + dy;

    // Check boundaries and walls
    if (
      newX < 0 || newX >= level.width ||
      newY < 0 || newY >= level.height ||
      level.tiles[newY][newX] === 'wall'
    ) {
      return;
    }

    // Check for enemy collision
    const enemy = enemies.find(e => e.position.x === newX && e.position.y === newY);
    if (enemy) {
      setInBattle(true);
      setBattleEnemy(enemy);
      return;
    }

    // Check for rune pickup
    const rune = runes.find(r => r.position.x === newX && r.position.y === newY);
    if (rune) {
      collectRune(rune);
    }

    // Move player
    setPlayer({ ...player, position: { x: newX, y: newY } });
  }, [player, level, enemies, inBattle]);

  // Keyboard controls
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (inBattle) return;

      switch (e.key) {
        case 'ArrowUp':
        case 'w':
          e.preventDefault();
          movePlayer(0, -1);
          break;
        case 'ArrowDown':
        case 's':
          e.preventDefault();
          movePlayer(0, 1);
          break;
        case 'ArrowLeft':
        case 'a':
          e.preventDefault();
          movePlayer(-1, 0);
          break;
        case 'ArrowRight':
        case 'd':
          e.preventDefault();
          movePlayer(1, 0);
          break;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [movePlayer, inBattle]);

  const collectRune = (rune: Rune) => {
    setRunes(prev => prev.filter(r => r.id !== rune.id));
    
    if (inventory.learnedRunes.includes(rune.type)) {
      setMessage('You already know this rune.');
    } else {
      setInventory(prev => ({
        ...prev,
        learnedRunes: [...prev.learnedRunes, rune.type],
      }));
      setMessage(`Learned ${rune.type} rune! You can now cast it freely.`);
    }
  };

  const addGlyphToInventory = (glyphType: string) => {
    setInventory(prev => ({
      ...prev,
      glyphs: [...prev.glyphs, glyphType],
    }));
  };

  const useGlyph = (glyphType: string) => {
    const index = inventory.glyphs.indexOf(glyphType);
    if (index > -1) {
      setInventory(prev => ({
        ...prev,
        glyphs: prev.glyphs.filter((_, i) => i !== index),
      }));
      return true;
    }
    return false;
  };

  const handleBattleEnd = (playerWon: boolean, updatedPlayer: Entity, defeatedEnemy?: Entity, updatedInventory?: Inventory) => {
    setInBattle(false);
    setBattleEnemy(null);

    if (!playerWon) {
      setMessage('Defeated... Your quest ends here.');
      setTimeout(() => onGameOver(), 2000);
      return;
    }

    setPlayer(updatedPlayer);
    
    if (updatedInventory) {
      setInventory(updatedInventory);
    }

    if (defeatedEnemy) {
      const updatedEnemies = enemies.filter(e => e.id !== defeatedEnemy.id);
      setEnemies(updatedEnemies);

      // Award character point for defeating enemy
      setCharacterPoints(prev => prev + 1);

      // Random chance to drop a glyph (50% chance)
      if (Math.random() > 0.5) {
        addGlyphToInventory(defeatedEnemy.type);
        setMessage(`Enemy defeated! +1 Point, Gained ${defeatedEnemy.type} glyph. ${updatedEnemies.length} remaining.`);
      } else {
        setMessage(`Enemy defeated! +1 Point. ${updatedEnemies.length} remaining.`);
      }

      if (updatedEnemies.length === 0) {
        // Bonus points for clearing level
        setCharacterPoints(prev => prev + 3);
        setTimeout(() => {
          setMessage('Level cleared! +3 Bonus Points! Advancing...');
          setTimeout(() => {
            setLevelNumber(prev => prev + 1);
          }, 1500);
        }, 1000);
      }
    }
  };

  const handleSaveGame = () => {
    if (!player || inBattle) {
      toast.error('Cannot save during battle!');
      return;
    }

    const snapshot: GameSnapshot = {
      version: '1.0',
      timestamp: Date.now(),
      playerType: player.type,
      playerHp: player.hp,
      playerMaxHp: player.maxHp,
      playerAttack: player.attack,
      playerDefense: player.defense,
      playerPosition: player.position,
      inventory,
      levelNumber,
      characterPoints,
      baseStats,
      upgrades,
    };

    if (saveGame(snapshot)) {
      toast.success('Game saved successfully!');
    } else {
      toast.error('Failed to save game');
    }
  };

  const handleUpgradeStat = (stat: 'hp' | 'attack' | 'defense') => {
    const cost = upgrades[stat] + 1;
    if (characterPoints < cost) {
      toast.error('Not enough points!');
      return;
    }

    setCharacterPoints(prev => prev - cost);
    setUpgrades(prev => ({ ...prev, [stat]: prev[stat] + 1 }));
    
    // Update player stats
    if (player) {
      const newPlayer = { ...player };
      if (stat === 'hp') {
        newPlayer.maxHp += 2;
        newPlayer.hp = Math.min(newPlayer.hp + 2, newPlayer.maxHp);
      } else if (stat === 'attack') {
        newPlayer.attack += 1;
      } else if (stat === 'defense') {
        newPlayer.defense += 1;
      }
      setPlayer(newPlayer);
    }

    toast.success(`Upgraded ${stat.toUpperCase()}!`);
  };

  if (!level || !player) {
    return (
      <div className="text-neutral-400 tracking-wide">
        Generating realm...
      </div>
    );
  }

  return (
    <div className="relative w-full h-full">
      {!inBattle ? (
        <>
          <Level 
            level={level}
            player={player}
            enemies={enemies}
            runes={runes}
            cellSize={CELL_SIZE}
          />
          <GameUI 
            player={player}
            levelNumber={levelNumber}
            enemyCount={enemies.length}
            inventory={inventory}
            message={message}
            characterPoints={characterPoints}
            upgrades={upgrades}
            onQuit={onGameOver}
            onSave={handleSaveGame}
            onUpgrade={handleUpgradeStat}
          />
        </>
      ) : battleEnemy && (
        <BattleSystem
          player={player}
          enemy={battleEnemy}
          inventory={inventory}
          onBattleEnd={handleBattleEnd}
        />
      )}
    </div>
  );
}
