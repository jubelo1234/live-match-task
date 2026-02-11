"use client";

import { memo } from "react";

interface StatComparisonProps {
  label: string;
  homeValue: number;
  awayValue: number;
  homeColor?: string;
  awayColor?: string;
  unit?: string;
}

const StatComparison = memo(function StatComparison({
  label,
  homeValue,
  awayValue,
  homeColor = "bg-gradient-to-r from-blue-500 to-blue-600",
  awayColor = "bg-gradient-to-r from-red-500 to-red-600",
  unit = "",
}: StatComparisonProps) {
  const total = homeValue + awayValue;
  const homePercent = total > 0 ? (homeValue / total) * 100 : 50;
  const awayPercent = total > 0 ? (awayValue / total) * 100 : 50;

  // Round values to whole numbers
  const roundedHomeValue = Math.round(homeValue);
  const roundedAwayValue = Math.round(awayValue);

  return (
    <div className="space-y-3">
      {/* Label Row */}
      <div className="flex items-center justify-between text-sm">
        <span className="font-bold text-blue-600">
          {roundedHomeValue}
          {unit}
        </span>
        <span className="font-semibold uppercase tracking-wide text-gray-600">
          {label}
        </span>
        <span className="font-bold text-red-600">
          {roundedAwayValue}
          {unit}
        </span>
      </div>

      {/* Split Bar with Glow Effect */}
      <div className="relative h-4 w-full overflow-hidden rounded-full bg-gray-100 shadow-inner">
        <div className="flex h-full">
          {/* Home Team Bar */}
          <div
            className={`${homeColor} relative transition-all duration-500 ease-out`}
            style={{ width: `${homePercent}%` }}
          >
            <div className="absolute inset-0 bg-gradient-to-t from-white/30 to-transparent" />
          </div>
          {/* Away Team Bar */}
          <div
            className={`${awayColor} relative transition-all duration-500 ease-out`}
            style={{ width: `${awayPercent}%` }}
          >
            <div className="absolute inset-0 bg-gradient-to-t from-white/30 to-transparent" />
          </div>
        </div>

        {/* Shine effect */}
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent" />
      </div>
    </div>
  );
});

export default StatComparison;
