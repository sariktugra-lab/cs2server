"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

export interface DonutSegment {
  label: string;
  value: number;
  color: string; // CSS color
}

interface DonutChartProps {
  segments: DonutSegment[];
  size?: number;
  strokeWidth?: number;
  centerLabel?: string;
  centerSub?: string;
  className?: string;
}

/** Animated donut chart. Each slice draws itself in from its start angle. */
export function DonutChart({
  segments,
  size = 160,
  strokeWidth = 18,
  centerLabel,
  centerSub,
  className,
}: DonutChartProps) {
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const total = segments.reduce((sum, s) => sum + s.value, 0) || 1;

  let accAngle = 0;

  return (
    <div
      className={cn("relative inline-grid place-items-center", className)}
      style={{ width: size, height: size }}
    >
      <svg width={size} height={size}>
        <g>
          {segments.map((seg) => {
            const fraction = seg.value / total;
            const segLen = fraction * circumference;
            const startAngle = (accAngle / total) * 360 - 90;
            accAngle += seg.value;
            return (
              <motion.circle
                key={seg.label}
                cx={size / 2}
                cy={size / 2}
                r={radius}
                fill="none"
                stroke={seg.color}
                strokeWidth={strokeWidth}
                strokeLinecap="butt"
                strokeDasharray={`${segLen} ${circumference}`}
                transform={`rotate(${startAngle} ${size / 2} ${size / 2})`}
                initial={{ strokeDasharray: `0 ${circumference}` }}
                whileInView={{ strokeDasharray: `${segLen} ${circumference}` }}
                viewport={{ once: true }}
                transition={{ duration: 0.9, ease: "easeOut" }}
              />
            );
          })}
        </g>
      </svg>
      {(centerLabel || centerSub) && (
        <div className="absolute flex flex-col items-center">
          {centerLabel && (
            <span className="text-xl font-black tabular-nums">{centerLabel}</span>
          )}
          {centerSub && (
            <span className="text-[11px] uppercase tracking-wider text-muted-foreground">
              {centerSub}
            </span>
          )}
        </div>
      )}
    </div>
  );
}
