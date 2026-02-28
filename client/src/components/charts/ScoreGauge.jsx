import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from 'recharts';

const RADIAN = Math.PI / 180;

function needle(value, cx, cy, iR, oR, color) {
  const ang = 180 - (value / 100) * 180;
  const length = (iR + 2 * (oR - iR)) / 3;
  const sin = Math.sin(-RADIAN * ang);
  const cos = Math.cos(-RADIAN * ang);
  const r = 5;
  const x0 = cx;
  const y0 = cy;
  const xba = x0 + r * sin;
  const yba = y0 - r * cos;
  const xbb = x0 - r * sin;
  const ybb = y0 + r * cos;
  const xp = x0 + length * cos;
  const yp = y0 + length * sin;

  return (
    <g>
      <circle cx={x0} cy={y0} r={r} fill={color} stroke="none" />
      <path d={`M ${xba} ${yba} L ${xbb} ${ybb} L ${xp} ${yp} Z`} fill={color} />
    </g>
  );
}

const COLORS = ['#ff3860', '#ff6b35', '#00f5d4', '#39ff14'];

export default function ScoreGauge({ score }) {
  const data = [
    { name: 'Low', value: 25 },
    { name: 'Medium', value: 25 },
    { name: 'High', value: 25 },
    { name: 'Very High', value: 25 },
  ];

  const cx = 160;
  const cy = 150;
  const iR = 70;
  const oR = 120;

  return (
    <div style={{ width: '100%', height: 200 }}>
      <ResponsiveContainer width="100%" height="100%">
        <PieChart>
          <Pie
            data={data}
            cx={cx}
            cy={cy}
            startAngle={180}
            endAngle={0}
            innerRadius={iR}
            outerRadius={oR}
            paddingAngle={2}
            dataKey="value"
          >
            {data.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={COLORS[index]} opacity={0.85} />
            ))}
          </Pie>
          {needle(score, cx, cy, iR, oR, '#e8f0fe')}
          <text x={cx} y={cy + 28} textAnchor="middle" fill="#e8f0fe" fontFamily="Syne" fontSize={36} fontWeight={800}>
            {score}
          </text>
          <text x={cx} y={cy + 50} textAnchor="middle" fill="#8892a4" fontFamily="Space Mono" fontSize={10} letterSpacing={2}>
            / 100
          </text>
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
}
