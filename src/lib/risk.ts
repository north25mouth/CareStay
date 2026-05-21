import { CheckIn, RiskLevel } from "./types";

export function calcRiskLevel(recentCheckIns: CheckIn[], openConsultations: number): RiskLevel {
  if (recentCheckIns.length === 0) return "green";

  const scores = recentCheckIns.slice(0, 3).map((c) => c.moodScore);
  const avg = scores.reduce((a, b) => a + b, 0) / scores.length;
  const allLow = scores.every((s) => s <= 2);

  if (allLow || openConsultations >= 2) return "red";
  if (avg <= 3 || openConsultations >= 1) return "yellow";
  return "green";
}
