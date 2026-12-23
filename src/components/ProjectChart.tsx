import { useState } from "react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import type { Project } from "../data/portfolio";

const SERIES = "#6366f1"; // validated: contrast and lightness pass on white
const GRID = "#e2e8f0";
const AXIS_TEXT = "#64748b";

type Props = { chart: Project["chart"] };

function ChartTooltip({ active, payload, label, unit }: any) {
  if (!active || !payload?.length) return null;
  return (
    <div className="rounded-md border border-slate-200 bg-white px-3 py-2 text-xs shadow-sm">
      <p className="font-medium text-slate-900">{label}</p>
      <p className="text-slate-600">
        {payload[0].value} {unit}
      </p>
    </div>
  );
}

export default function ProjectChart({ chart }: Props) {
  const [showTable, setShowTable] = useState(false);
  const axis = { fontSize: 11, fill: AXIS_TEXT };

  return (
    <div className="rounded-lg bg-slate-50 p-4">
      <div className="mb-2 flex items-center justify-between">
        <p className="text-xs font-medium text-slate-700">{chart.title}</p>
        <button
          onClick={() => setShowTable((s) => !s)}
          className="text-xs font-medium text-accent hover:underline"
        >
          {showTable ? "Show chart" : "Show data"}
        </button>
      </div>

      {showTable ? (
        <div className="h-44 overflow-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-slate-200 text-slate-500">
                <th className="py-1 font-medium">Label</th>
                <th className="py-1 text-right font-medium">Value ({chart.unit})</th>
              </tr>
            </thead>
            <tbody>
              {chart.data.map((d) => (
                <tr key={d.label} className="border-b border-slate-100 text-slate-700">
                  <td className="py-1">{d.label}</td>
                  <td className="py-1 text-right tabular-nums">{d.value}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <div className="h-44" role="img" aria-label={chart.title}>
          <ResponsiveContainer width="100%" height="100%">
            {chart.kind === "line" ? (
              <LineChart data={chart.data} margin={{ top: 8, right: 8, left: -20, bottom: 0 }}>
                <CartesianGrid stroke={GRID} vertical={false} />
                <XAxis dataKey="label" tick={axis} tickLine={false} axisLine={{ stroke: GRID }} interval="preserveStartEnd" />
                <YAxis tick={axis} tickLine={false} axisLine={false} />
                <Tooltip content={<ChartTooltip unit={chart.unit} />} cursor={{ stroke: AXIS_TEXT, strokeDasharray: "3 3" }} />
                <Line isAnimationActive={false} type="monotone" dataKey="value" stroke={SERIES} strokeWidth={2} dot={false} activeDot={{ r: 5, stroke: "#fff", strokeWidth: 2 }} />
              </LineChart>
            ) : (
              <BarChart data={chart.data} margin={{ top: 8, right: 8, left: -20, bottom: 0 }}>
                <CartesianGrid stroke={GRID} vertical={false} />
                <XAxis dataKey="label" tick={axis} tickLine={false} axisLine={{ stroke: GRID }} />
                <YAxis tick={axis} tickLine={false} axisLine={false} />
                <Tooltip content={<ChartTooltip unit={chart.unit} />} cursor={{ fill: "rgba(100,116,139,0.08)" }} />
                <Bar isAnimationActive={false} dataKey="value" fill={SERIES} radius={[4, 4, 0, 0]} maxBarSize={36} />
              </BarChart>
            )}
          </ResponsiveContainer>
        </div>
      )}
    </div>
  );
}
