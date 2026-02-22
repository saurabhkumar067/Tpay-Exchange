import { LineChart, Line, XAxis, ResponsiveContainer } from "recharts";

export default function SparklineChart({data}) {
  return (
    <div className="w-full h-50">
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={data}>
          {/* X Axis */}
          <XAxis
            dataKey="day"
            axisLine={false}
            tickLine={false}
            tick={{ fill: "#9CA3AF", fontSize: 12 }}
          />

          {/* Line */}
          <Line
            type="monotone"
            dataKey="value"
            stroke="#60A5FA"
            strokeWidth={2}
            dot={false}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
