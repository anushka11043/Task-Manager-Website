import React from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  Cell,
} from "recharts";

const PRIORITY_COLORS = {
  Low: "#00BC7D",
  Medium: "#FE9900",
  High: "#FF1F57",
};

const CustomTooltip = ({ active, payload }) => {
  const task = payload?.[0]?.payload;

  if (!active || !task) return null;

  return (
    <div className="p-2 bg-white border border-gray-300 rounded-lg shadow-md">
      <p className="mb-1 text-xs font-semibold text-purple-800">
        {task.priority}
      </p>
      <p className="text-sm text-gray-600">
        Count:{" "}
        <span className="font-medium text-gray-900">{task.count}</span>
      </p>
    </div>
  );
};

const CustomBarChart = ({ data = [] }) => {
  return (
    <div className="mt-6 bg-white">
      <ResponsiveContainer width="100%" height={300}>
        <BarChart data={data}>
          <XAxis
            dataKey="priority"
            tick={{ fontSize: 12, fill: "#555" }}
            axisLine={false}
            tickLine={false}
          />
          <YAxis
            allowDecimals={false}
            tick={{ fontSize: 12, fill: "#555" }}
            axisLine={false}
            tickLine={false}
          />

          <Tooltip content={<CustomTooltip />} cursor={false} />

          <Bar dataKey="count" radius={[10, 10, 0, 0]}>
            {data.map(({ priority }) => (
              <Cell
                key={priority}
                fill={PRIORITY_COLORS[priority] ?? PRIORITY_COLORS.Low}
              />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};

export default CustomBarChart;