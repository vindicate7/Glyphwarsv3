interface GlyphProps {
  type: string;
  size: number;
  color: 'player' | 'enemy' | 'rune';
}

export function Glyph({ type, size, color }: GlyphProps) {
  const strokeColor = color === 'player' ? '#e5e5e5' : color === 'rune' ? '#d4d4d4' : '#737373';
  const fillColor = color === 'player' ? '#a3a3a3' : color === 'rune' ? '#737373' : '#525252';
  const shadowColor = color === 'player' ? '#525252' : color === 'rune' ? '#404040' : '#262626';

  const renderShape = () => {
    const padding = size * 0.1;
    const innerSize = size - padding * 2;

    switch (type) {
      case 'circle':
        return (
          <g>
            {/* Shadow */}
            <circle
              cx={size / 2 + 2}
              cy={size / 2 + 2}
              r={innerSize / 2}
              fill={shadowColor}
            />
            {/* Main shape */}
            <circle
              cx={size / 2}
              cy={size / 2}
              r={innerSize / 2}
              fill={fillColor}
              stroke={strokeColor}
              strokeWidth="2"
            />
          </g>
        );

      case 'triangle':
        const triPoints = `${size / 2},${padding} ${size - padding},${size - padding} ${padding},${size - padding}`;
        return (
          <g>
            {/* Shadow */}
            <polygon
              points={triPoints}
              fill={shadowColor}
              transform={`translate(2, 2)`}
            />
            {/* Main shape */}
            <polygon
              points={triPoints}
              fill={fillColor}
              stroke={strokeColor}
              strokeWidth="2"
            />
          </g>
        );

      case 'square':
        return (
          <g>
            {/* Shadow */}
            <rect
              x={padding + 2}
              y={padding + 2}
              width={innerSize}
              height={innerSize}
              fill={shadowColor}
            />
            {/* Main shape */}
            <rect
              x={padding}
              y={padding}
              width={innerSize}
              height={innerSize}
              fill={fillColor}
              stroke={strokeColor}
              strokeWidth="2"
            />
          </g>
        );

      case 'pentagon':
        const pentPoints = Array.from({ length: 5 }, (_, i) => {
          const angle = (i * 2 * Math.PI) / 5 - Math.PI / 2;
          const x = size / 2 + (innerSize / 2) * Math.cos(angle);
          const y = size / 2 + (innerSize / 2) * Math.sin(angle);
          return `${x},${y}`;
        }).join(' ');
        return (
          <g>
            {/* Shadow */}
            <polygon
              points={pentPoints}
              fill={shadowColor}
              transform={`translate(2, 2)`}
            />
            {/* Main shape */}
            <polygon
              points={pentPoints}
              fill={fillColor}
              stroke={strokeColor}
              strokeWidth="2"
            />
          </g>
        );

      case 'star':
        const starPoints = Array.from({ length: 10 }, (_, i) => {
          const angle = (i * Math.PI) / 5 - Math.PI / 2;
          const radius = i % 2 === 0 ? innerSize / 2 : innerSize / 4;
          const x = size / 2 + radius * Math.cos(angle);
          const y = size / 2 + radius * Math.sin(angle);
          return `${x},${y}`;
        }).join(' ');
        return (
          <g>
            {/* Shadow */}
            <polygon
              points={starPoints}
              fill={shadowColor}
              transform={`translate(2, 2)`}
            />
            {/* Main shape */}
            <polygon
              points={starPoints}
              fill={fillColor}
              stroke={strokeColor}
              strokeWidth="2"
            />
          </g>
        );

      case 'hexagon':
        const hexPoints = Array.from({ length: 6 }, (_, i) => {
          const angle = (i * Math.PI) / 3;
          const x = size / 2 + (innerSize / 2) * Math.cos(angle);
          const y = size / 2 + (innerSize / 2) * Math.sin(angle);
          return `${x},${y}`;
        }).join(' ');
        return (
          <g>
            {/* Shadow */}
            <polygon
              points={hexPoints}
              fill={shadowColor}
              transform={`translate(2, 2)`}
            />
            {/* Main shape */}
            <polygon
              points={hexPoints}
              fill={fillColor}
              stroke={strokeColor}
              strokeWidth="2"
            />
          </g>
        );

      default:
        return (
          <g>
            <circle
              cx={size / 2}
              cy={size / 2}
              r={innerSize / 2}
              fill={fillColor}
              stroke={strokeColor}
              strokeWidth="2"
            />
          </g>
        );
    }
  };

  return (
    <svg width={size} height={size} className="drop-shadow-lg">
      {renderShape()}
    </svg>
  );
}
