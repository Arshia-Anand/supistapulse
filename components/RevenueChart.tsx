"use client";

import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

type RevenueItem = {
  date: string;
  value: number;
};

export default function RevenueChart({
  data,
}: {
  data: RevenueItem[];
}) {
  return (
    <div className="rounded-3xl bg-white/90 backdrop-blur p-6 shadow-lg">
      <h2 className="text-lg font-bold text-black mb-4">
        Revenue Trend
      </h2>

      <ResponsiveContainer width="100%" height={250}>
        <LineChart data={data}>
          <XAxis dataKey="date" />
          <YAxis />
          <Tooltip />
          <Line
            type="monotone"
            dataKey="value"
            stroke="#1e3a8a"
            strokeWidth={3}
            dot={{ r: 4 }}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
