import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, Cell, LabelList
} from 'recharts';

const COLORS = [
  '#00f5d4', '#00d4b7', '#39ff14', '#2979ff', '#b06ef3'
];

const CustomTooltip = ({ active, payload }) => {
  if (!active || !payload?.length) return null;
  const d = payload[0].payload;
  return (
    <div style={{
      background: 'var(--bg-card)',
      border: '1px solid var(--border-accent)',
      borderRadius: 10,
      padding: '10px 16px',
    }}>
      <div style={{ color: 'var(--accent-cyan)', fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 15 }}>
        {d.city}
      </div>
      <div style={{ color: 'var(--text-secondary)', fontSize: 11, fontFamily: 'var(--font-mono)' }}>
        {d.country}
      </div>
      <div style={{ color: 'var(--text-primary)', fontSize: 13, marginTop: 4, fontFamily: 'var(--font-mono)' }}>
        Demand: <strong style={{ color: 'var(--accent-cyan)' }}>{d.demandScore}</strong>/100
        &nbsp;·&nbsp;
        <span style={{ color: 'var(--accent-green)' }}>{d.growth}</span>
      </div>
    </div>
  );
};

export default function CityChart({ cities }) {
  if (!cities || !cities.length) return null;

  return (
    <ResponsiveContainer width="100%" height={260}>
      <BarChart
        data={cities}
        layout="vertical"
        margin={{ top: 0, right: 60, bottom: 0, left: 10 }}
        barSize={20}
      >
        <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" horizontal={false} />
        <XAxis
          type="number"
          domain={[0, 100]}
          tick={{ fill: 'var(--text-muted)', fontFamily: 'Space Mono', fontSize: 10 }}
          axisLine={false}
          tickLine={false}
        />
        <YAxis
          type="category"
          dataKey="city"
          width={110}
          tick={{ fill: 'var(--text-secondary)', fontFamily: 'Space Mono', fontSize: 12 }}
          axisLine={false}
          tickLine={false}
        />
        <Tooltip content={<CustomTooltip />} cursor={{ fill: 'rgba(255,255,255,0.02)' }} />
        <Bar dataKey="demandScore" radius={[0, 6, 6, 0]}>
          {cities.map((entry, index) => (
            <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
          ))}
          <LabelList
            dataKey="growth"
            position="right"
            style={{ fill: 'var(--accent-green)', fontFamily: 'Space Mono', fontSize: 11 }}
          />
        </Bar>
      </BarChart>
    </ResponsiveContainer>
  );
}
