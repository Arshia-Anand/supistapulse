"use client";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  Cell,
} from "recharts";

type Region = {
  name: string;
  value: number;
  growth: number;
};

type RegionChartProps = {
  data: Region[];
  onSelectRegion?: (name: string) => void;
};

export default function RegionChart({
  data,
  onSelectRegion,
}: RegionChartProps) {
  return (
    <div className="w-full">

      <ResponsiveContainer width="100%" height={280}>
        <BarChart data={data}>
          <XAxis
            dataKey="name"
            stroke="#cbd5f5"
            tickLine={false}
            axisLine={false}
          />
          <YAxis
            stroke="#cbd5f5"
            tickLine={false}
            axisLine={false}
          />
          <Tooltip
            cursor={{ fill: "rgba(255,255,255,0.05)" }}
            contentStyle={{
              backgroundColor: "#020617",
              border: "1px solid #334155",
              borderRadius: "8px",
              color: "#e5e7eb",
            }}
            labelStyle={{ color: "#facc15" }}
          />

          <Bar dataKey="value" radius={[6, 6, 0, 0]}>
            {data.map((region) => (
              <Cell
                key={region.name}
                fill={region.growth >= 0 ? "#2563eb" : "#dc2626"}
                cursor="pointer"
                onClick={() => onSelectRegion?.(region.name)}
              />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>

      {/* Growth Details */}
      <div className="mt-4 grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
        {data.map((region) => (
          <div
            key={region.name}
            className="flex items-center justify-between rounded-lg border border-slate-700 bg-slate-900 px-3 py-2"
          >
            <span className="text-slate-300">{region.name}</span>
            <span
              className={`font-semibold ${
                region.growth >= 0
                  ? "text-green-400"
                  : "text-red-400"
              }`}
            >
              {region.growth >= 0 ? "+" : ""}
              {region.growth}%
            </span>
          </div>
        ))}
      </div>

    </div>
  );
}
