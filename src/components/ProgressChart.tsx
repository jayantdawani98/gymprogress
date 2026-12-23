import { useId } from "react";
import {
  Area,
  Bar,
  CartesianGrid,
  ComposedChart,
  Legend,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import type { DayPoint } from "../types";

const volumeColor = "#0f8b77";
const compactNumber = new Intl.NumberFormat(undefined, { notation: "compact" });
const weightNumber = new Intl.NumberFormat(undefined, { maximumFractionDigits: 2 });

function formatDay(iso: string): string {
  const d = new Date(iso + "T00:00:00");
  return d.toLocaleDateString(undefined, { month: "short", day: "numeric" });
}

export function ProgressChart({ data, color }: { data: DayPoint[]; color: string }) {
  const fillId = useId();
  if (data.length === 0) {
    return (
      <div className="chart-empty">
        Log a set to see your top set and volume.
      </div>
    );
  }

  return (
    <div className="chart-wrap">
      <ResponsiveContainer width="100%" height={220}>
        <ComposedChart data={data} margin={{ top: 10, right: 0, left: 0, bottom: 0 }}>
          <defs>
            <linearGradient id={fillId} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={color} stopOpacity={0.35} />
              <stop offset="100%" stopColor={color} stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid yAxisId="weight" strokeDasharray="3 3" stroke="var(--border)" />
          <XAxis
            dataKey="date"
            tickFormatter={formatDay}
            tick={{ fontSize: 12 }}
            tickLine={false}
            axisLine={false}
          />
          <YAxis
            yAxisId="weight"
            tick={{ fontSize: 12 }}
            tickLine={false}
            axisLine={false}
            width={48}
            tickFormatter={(v: number) => `${weightNumber.format(v)} kg`}
          />
          <YAxis
            yAxisId="volume"
            orientation="right"
            tick={{ fontSize: 12 }}
            tickLine={false}
            axisLine={false}
            width={48}
            tickFormatter={(v: number) => `${compactNumber.format(v)} kg`}
          />
          <Tooltip
            formatter={(value, _name, item) => [
              `${weightNumber.format(Number(value))} kg`,
              item.dataKey === "volume" ? "Volume" : "Top set",
            ]}
            contentStyle={{ backgroundColor: "var(--card)", borderColor: "var(--border)" }}
            itemStyle={{ color: "var(--text)" }}
          />
          <Legend
            wrapperStyle={{ fontSize: 12 }}
            formatter={(label) => <span style={{ color: "var(--text)" }}>{label}</span>}
          />
          <Bar
            yAxisId="volume"
            dataKey="volume"
            name="Volume (right)"
            fill={volumeColor}
            fillOpacity={0.65}
            maxBarSize={24}
            radius={[4, 4, 0, 0]}
          />
          <Area
            yAxisId="weight"
            type="monotone"
            dataKey="weight"
            name="Top set (left)"
            legendType="line"
            stroke={color}
            strokeWidth={3}
            fill={`url(#${fillId})`}
            dot={{ r: 3, fill: color }}
            activeDot={{ r: 5 }}
          />
        </ComposedChart>
      </ResponsiveContainer>
    </div>
  );
}
