import React from "react";

interface ScoreCardProps {
  score: number;
}

export default function ScoreCard({ score }: ScoreCardProps) {
  // SVG circular properties
  const radius = 60;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (score / 100) * circumference;

  // Determine colour theme based on score value
  let scoreColor = "from-blue-500 to-cyan-400";
  let glowColor = "rgba(6, 182, 212, 0.3)";
  let scoreLabel = "Optimal Fit";

  if (score < 50) {
    scoreColor = "from-rose-500 to-amber-500";
    glowColor = "rgba(244, 63, 94, 0.3)";
    scoreLabel = "Caution Recommended";
  } else if (score < 75) {
    scoreColor = "from-amber-500 to-yellow-400";
    glowColor = "rgba(245, 158, 11, 0.3)";
    scoreLabel = "Moderate Readiness";
  }

  return (
    <div className="flex flex-col items-center justify-center p-6 rounded-xl glass-panel relative overflow-hidden h-full">
      {/* Background glow */}
      <div 
        className="absolute h-32 w-32 rounded-full filter blur-3xl opacity-20 -z-10" 
        style={{ backgroundColor: glowColor }}
      />
      
      <div className="relative flex items-center justify-center">
        {/* SVG Circle Gauge */}
        <svg className="h-40 w-40 transform -rotate-90">
          {/* Background circle */}
          <circle
            cx="80"
            cy="80"
            r={radius}
            className="stroke-gray-800"
            strokeWidth="8"
            fill="transparent"
          />
          {/* Active track */}
          <circle
            cx="80"
            cy="80"
            r={radius}
            stroke="url(#scoreGradient)"
            strokeWidth="10"
            fill="transparent"
            strokeDasharray={circumference}
            strokeDashoffset={offset}
            strokeLinecap="round"
            className="transition-all duration-1000 ease-out"
          />
          
          <defs>
            <linearGradient id="scoreGradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" className="text-blue-500" stopColor="#3b82f6" />
              <stop offset="50%" className="text-cyan-400" stopColor="#06b6d4" />
              <stop offset="100%" className="text-purple-600" stopColor="#8b5cf6" />
            </linearGradient>
          </defs>
        </svg>
        
        {/* Inner Score Display */}
        <div className="absolute text-center">
          <span className="text-4xl font-extrabold tracking-tight text-white">{score}</span>
          <span className="text-gray-500 block text-xs font-medium uppercase mt-0.5">/ 100</span>
        </div>
      </div>

      <div className="mt-4 text-center">
        <h4 className="text-sm font-semibold text-gray-200 tracking-wide uppercase">
          AI Fit Score
        </h4>
        <p className="text-xs text-gray-400 mt-1 font-mono">
          {scoreLabel}
        </p>
      </div>
    </div>
  );
}
