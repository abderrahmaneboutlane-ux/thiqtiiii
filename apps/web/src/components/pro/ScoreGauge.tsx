import { scoreColor, scoreDashOffset } from "@/lib/pro";

export default function ScoreGauge({
  score,
  size = 44,
  stroke,
}: {
  score: number;
  size?: number;
  stroke?: string;
}) {
  return (
    <svg viewBox="0 0 44 44" style={{ width: size, height: size }}>
      <circle className="gauge-bg" cx="22" cy="22" r="17" />
      <circle
        className="gauge-fill"
        cx="22"
        cy="22"
        r="17"
        stroke={stroke ?? scoreColor(score)}
        strokeDasharray="107"
        strokeDashoffset={scoreDashOffset(score)}
        transform="rotate(-90 22 22)"
      />
    </svg>
  );
}