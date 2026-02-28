import {
  RadarChart, Radar, PolarGrid, PolarAngleAxis, ResponsiveContainer,
  Tooltip
} from 'recharts';

export default function TrendRadar({ data }) {
  const viralScore = { High: 90, Medium: 55, Low: 25 }[data.viralProbability] ?? 50;
  const riskInverse = { Low: 90, Medium: 55, High: 30, 'Very High': 10 }[data.riskLevel] ?? 50;

  const radarData = [
    { metric: 'Trend', score: data.trendScore },
    { metric: 'Viral', score: viralScore },
    { metric: 'Demand', score: data.topCities?.[0]?.demandScore ?? 70 },
    { metric: 'Safety', score: riskInverse },
    { metric: 'Competition', score: 100 - data.competitionScore },
  ];

  return (
    <ResponsiveContainer width="100%" height={220}>
      <RadarChart cx="50%" cy="50%" outerRadius="70%" data={radarData}>
        <PolarGrid stroke="rgba(255,255,255,0.07)" />
        <PolarAngleAxis
          dataKey="metric"
          tick={{ fill: 'var(--text-secondary)', fontFamily: 'Space Mono', fontSize: 11 }}
        />
        <Tooltip
          contentStyle={{
            background: 'var(--bg-card)',
            border: '1px solid var(--border-accent)',
            borderRadius: 10,
            fontFamily: 'Space Mono',
            fontSize: 12,
            color: 'var(--text-primary)',
          }}
        />
        <Radar
          name="Score"
          dataKey="score"
          stroke="var(--accent-cyan)"
          fill="var(--accent-cyan)"
          fillOpacity={0.12}
          strokeWidth={2}
          dot={{ fill: 'var(--accent-cyan)', r: 3 }}
        />
      </RadarChart>
    </ResponsiveContainer>
  );
}
