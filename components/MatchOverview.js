import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from 'recharts';

const data = {
  teams: ['Chelsea', 'Wolves'],
  stats: {
    possession: [64, 36],
    shots: [18, 9],
    onTarget: [8, 3],
    corners: [7, 4],
    cards: [2, 3],
  },
};

const COLORS = ['#034694', '#FDB913'];

export default function MatchOverview() {
  const renderPie = (label, values) => (
    <div className="w-full md:w-1/2 p-4">
      <h3 className="text-xl font-semibold mb-2 text-center">{label}</h3>
      <ResponsiveContainer width="100%" height={250}>
        <PieChart>
          <Pie dataKey="value" data={[
            { name: 'Chelsea', value: values[0] },
            { name: 'Wolves', value: values[1] },
          ]} cx="50%" cy="50%" outerRadius={80} label>
            {values.map((_, i) => (
              <Cell key={i} fill={COLORS[i]} />
            ))}
          </Pie>
          <Tooltip />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 bg-white/10 rounded-2xl p-6">
      {Object.entries(data.stats).map(([key, val]) =>
        renderPie(key.charAt(0).toUpperCase() + key.slice(1), val)
      )}
    </div>
  );
}