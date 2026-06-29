import React from "react";

interface RiskBadgeProps {
  level: "Low" | "Medium" | "High";
}

export default function RiskBadge({ level }: RiskBadgeProps) {
  const styles = {
    Low: {
      bg: "bg-emerald-500/10 border-emerald-500/20 text-emerald-400",
      dot: "bg-emerald-400",
      shadow: "shadow-emerald-500/5",
    },
    Medium: {
      bg: "bg-amber-500/10 border-amber-500/20 text-amber-400",
      dot: "bg-amber-400",
      shadow: "shadow-amber-500/5",
    },
    High: {
      bg: "bg-rose-500/10 border-rose-500/20 text-rose-400",
      dot: "bg-rose-400",
      shadow: "shadow-rose-500/5",
    },
  };

  const current = styles[level] || styles.Medium;

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-semibold tracking-wide shadow-sm uppercase ${current.bg} ${current.shadow}`}
    >
      <span className={`h-1.5 w-1.5 rounded-full animate-pulse ${current.dot}`} />
      {level} Risk
    </span>
  );
}
