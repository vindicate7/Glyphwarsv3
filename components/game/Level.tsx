import { Entity, LevelData, Rune } from './GameEngine';
import { Glyph } from './Glyph';
import { Sparkles } from 'lucide-react';

interface LevelProps {
  level: LevelData;
  player: Entity;
  enemies: Entity[];
  runes: Rune[];
  cellSize: number;
}

export function Level({ level, player, enemies, runes, cellSize }: LevelProps) {
  const viewportWidth = Math.min(window.innerWidth, level.width * cellSize);
  const viewportHeight = Math.min(window.innerHeight, level.height * cellSize);

  // Camera follows player
  const cameraX = Math.max(
    0,
    Math.min(
      player.position.x * cellSize - viewportWidth / 2,
      level.width * cellSize - viewportWidth
    )
  );
  const cameraY = Math.max(
    0,
    Math.min(
      player.position.y * cellSize - viewportHeight / 2,
      level.height * cellSize - viewportHeight
    )
  );

  return (
    <div className="w-full h-full overflow-hidden bg-neutral-900">
      <div
        className="relative"
        style={{
          width: level.width * cellSize,
          height: level.height * cellSize,
          transform: `translate(-${cameraX}px, -${cameraY}px)`,
          transition: 'transform 0.1s ease-out',
        }}
      >
        {/* Render tiles */}
        {level.tiles.map((row, y) =>
          row.map((tile, x) => (
            <div
              key={`${x}-${y}`}
              className={`absolute ${
                tile === 'wall'
                  ? 'bg-neutral-800 border border-neutral-700'
                  : 'bg-neutral-950 border border-neutral-900'
              }`}
              style={{
                left: x * cellSize,
                top: y * cellSize,
                width: cellSize,
                height: cellSize,
                boxShadow: tile === 'wall' ? 'inset 0 2px 4px rgba(0,0,0,0.5)' : 'none',
              }}
            />
          ))
        )}

        {/* Render runes */}
        {runes.map((rune) => (
          <div
            key={rune.id}
            className="absolute transition-all duration-200 flex items-center justify-center"
            style={{
              left: rune.position.x * cellSize,
              top: rune.position.y * cellSize,
              width: cellSize,
              height: cellSize,
            }}
          >
            <div className="relative">
              <Glyph type={rune.type} size={cellSize - 8} color="rune" />
              <Sparkles 
                className="absolute -top-1 -right-1 w-3 h-3 text-neutral-400 animate-pulse" 
                strokeWidth={2}
              />
            </div>
          </div>
        ))}

        {/* Render enemies */}
        {enemies.map((enemy) => (
          <div
            key={enemy.id}
            className="absolute transition-all duration-200"
            style={{
              left: enemy.position.x * cellSize,
              top: enemy.position.y * cellSize,
              width: cellSize,
              height: cellSize,
            }}
          >
            <Glyph type={enemy.type} size={cellSize - 4} color="enemy" />
          </div>
        ))}

        {/* Render player */}
        <div
          className="absolute transition-all duration-100 z-10"
          style={{
            left: player.position.x * cellSize,
            top: player.position.y * cellSize,
            width: cellSize,
            height: cellSize,
          }}
        >
          <Glyph type={player.type} size={cellSize - 4} color="player" />
        </div>
      </div>
    </div>
  );
}
