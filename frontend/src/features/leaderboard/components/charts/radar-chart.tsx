"use client";

import { motion } from "framer-motion";

export interface RadarSeries {
  name: string;
  color: string; // CSS color
  /** Normalised values 0..1, one per axis. */
  values: number[];
}

interface RadarChartProps {
  axes: string[];
  series: RadarSeries[];
  size?: number;
  className?: string;
}

/** Lightweight SVG radar/spider chart supporting multiple overlaid series. */
export function RadarChart({
  axes,
  series,
  size = 280,
  className,
}: RadarChartProps) {
  const center = size / 2;
  const radius = center - 38;
  const n = axes.length;
  const levels = 4;

  const pointAt = (axisIndex: number, value: number) => {
    const angle = (Math.PI * 2 * axisIndex) / n - Math.PI / 2;
    return {
      x: center + radius * value * Math.cos(angle),
      y: center + radius * value * Math.sin(angle),
    };
  };

  const toPolygon = (values: number[]) =>
    values.map((v, i) => {
      const p = pointAt(i, v);
      return `${p.x.toFixed(1)},${p.y.toFixed(1)}`;
    }).join(" ");

  return (
    <svg
      viewBox={`0 0 ${size} ${size}`}
      className={className}
      style={{ width: "100%", maxWidth: size }}
      role="img"
      aria-label="Karşılaştırma radarı"
    >
      {/* Grid rings */}
      {Array.from({ length: levels }).map((_, level) => {
        const r = ((level + 1) / levels);
        const pts = toPolygon(Array.from({ length: n }, () => r));
        return (
          <polygon
            key={level}
            points={pts}
            fill="none"
            stroke="currentColor"
            strokeWidth={1}
            className="text-border"
          />
        );
      })}

      {/* Spokes + labels */}
      {axes.map((label, i) => {
        const outer = pointAt(i, 1);
        const labelPos = pointAt(i, 1.18);
        return (
          <g key={label}>
            <line
              x1={center}
              y1={center}
              x2={outer.x}
              y2={outer.y}
              stroke="currentColor"
              strokeWidth={1}
              className="text-border"
            />
            <text
              x={labelPos.x}
              y={labelPos.y}
              textAnchor="middle"
              dominantBaseline="middle"
              className="fill-muted-foreground text-[10px] font-medium"
            >
              {label}
            </text>
          </g>
        );
      })}

      {/* Series */}
      {series.map((s, idx) => (
        <motion.polygon
          key={s.name}
          points={toPolygon(s.values)}
          fill={s.color}
          fillOpacity={0.18}
          stroke={s.color}
          strokeWidth={2}
          initial={{ opacity: 0, scale: 0.6 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: idx * 0.15, ease: "easeOut" }}
          style={{ transformOrigin: "center" }}
        />
      ))}
    </svg>
  );
}
