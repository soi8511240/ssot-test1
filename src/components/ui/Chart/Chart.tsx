import type * as React from "react";
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Legend,
  Line,
  LineChart,
  Pie,
  PieChart,
  PolarAngleAxis,
  PolarGrid,
  Radar,
  RadarChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

import { cn } from "@/lib/utils";

// 바깥 상자(div)에 그대로 넘기는 속성: id·aria-*·data-*·배치용 className 등
type ChartRootProps<P> = Omit<React.ComponentProps<"div">, "children" | keyof P>;

type ChartContainerOptions = {
  children: React.ReactNode;
  height?: number;
};

type ChartContainerProps = ChartContainerOptions & ChartRootProps<ChartContainerOptions>;

type ChartSeries = {
  dataKey: string;
  name?: string;
  color?: string;
  strokeWidth?: number;
};

type ChartLineOptions<T extends Record<string, unknown>> = {
  data: T[];
  xKey: keyof T & string;
  series: ChartSeries[];
  height?: number;
  showGrid?: boolean;
  showLegend?: boolean;
  yDomain?: [number, number] | ["auto", "auto"];
};

type ChartLineProps<T extends Record<string, unknown>> = ChartLineOptions<T> &
  ChartRootProps<ChartLineOptions<T>>;

// Recharts can't resolve its TypedDataKey<T> for an unresolved generic T,
// so widen our (already type-checked) key to a plain string at the boundary.
const asDataKey = <T,>(key: keyof T & string): string => key;

type ChartAreaProps<T extends Record<string, unknown>> = ChartLineProps<T>;

type ChartBarOptions<T extends Record<string, unknown>> = {
  data: T[];
  xKey: keyof T & string;
  series: ChartSeries[];
  height?: number;
  showGrid?: boolean;
  showLegend?: boolean;
};

type ChartBarProps<T extends Record<string, unknown>> = ChartBarOptions<T> &
  ChartRootProps<ChartBarOptions<T>>;

type ChartPieSeries = {
  dataKey: string;
  nameKey?: string;
  innerRadius?: number;
  outerRadius?: number;
};

type ChartPieOptions<T extends Record<string, unknown>> = {
  data: T[];
  series: ChartPieSeries;
  colors?: string[];
  height?: number;
  showLegend?: boolean;
};

type ChartPieProps<T extends Record<string, unknown>> = ChartPieOptions<T> &
  ChartRootProps<ChartPieOptions<T>>;

type ChartRadarOptions<T extends Record<string, unknown>> = {
  data: T[];
  angleKey: keyof T & string;
  series: ChartSeries[];
  height?: number;
  showLegend?: boolean;
};

type ChartRadarProps<T extends Record<string, unknown>> = ChartRadarOptions<T> &
  ChartRootProps<ChartRadarOptions<T>>;

function ChartContainer({
  children,
  height = 280,
  className,
  style,
  ...props
}: ChartContainerProps) {
  return (
    <div
      data-slot="chart"
      className={cn(
        "rounded-sm border border-border-subtle bg-bg-canvas p-3",
        className,
      )}
      style={{ ...style, height }}
      {...props}
    >
      <ResponsiveContainer width="100%" height="100%">
        {children}
      </ResponsiveContainer>
    </div>
  );
}

function ChartLine<T extends Record<string, unknown>>({
  data,
  xKey,
  series,
  height = 280,
  showGrid = true,
  showLegend = true,
  yDomain,
  ...props
}: ChartLineProps<T>) {
  return (
    <ChartContainer height={height} {...props}>
      <LineChart data={data}>
        {showGrid ? <CartesianGrid strokeDasharray="3 3" /> : null}
        <XAxis dataKey={asDataKey<T>(xKey)} />
        <YAxis domain={yDomain} />
        <Tooltip />
        {showLegend ? <Legend /> : null}
        {series.map((item) => (
          <Line
            key={item.dataKey}
            type="monotone"
            dataKey={item.dataKey}
            name={item.name}
            stroke={item.color ?? "var(--color-icon-brand)"}
            strokeWidth={item.strokeWidth ?? 2}
            dot={false}
          />
        ))}
      </LineChart>
    </ChartContainer>
  );
}

function ChartArea<T extends Record<string, unknown>>({
  data,
  xKey,
  series,
  height = 280,
  showGrid = true,
  showLegend = true,
  yDomain,
  ...props
}: ChartAreaProps<T>) {
  return (
    <ChartContainer height={height} {...props}>
      <AreaChart data={data}>
        {showGrid ? <CartesianGrid strokeDasharray="3 3" /> : null}
        <XAxis dataKey={asDataKey<T>(xKey)} />
        <YAxis domain={yDomain} />
        <Tooltip />
        {showLegend ? <Legend /> : null}
        {series.map((item) => (
          <Area
            key={item.dataKey}
            type="monotone"
            dataKey={item.dataKey}
            name={item.name}
            stroke={item.color ?? "var(--color-icon-brand)"}
            fill={item.color ?? "var(--color-icon-brand)"}
            fillOpacity={0.2}
          />
        ))}
      </AreaChart>
    </ChartContainer>
  );
}

function ChartBar<T extends Record<string, unknown>>({
  data,
  xKey,
  series,
  height = 280,
  showGrid = true,
  showLegend = true,
  ...props
}: ChartBarProps<T>) {
  return (
    <ChartContainer height={height} {...props}>
      <BarChart data={data}>
        {showGrid ? <CartesianGrid strokeDasharray="3 3" /> : null}
        <XAxis dataKey={asDataKey<T>(xKey)} />
        <YAxis />
        <Tooltip />
        {showLegend ? <Legend /> : null}
        {series.map((item) => (
          <Bar
            key={item.dataKey}
            dataKey={item.dataKey}
            name={item.name}
            fill={item.color ?? "var(--color-icon-brand)"}
          />
        ))}
      </BarChart>
    </ChartContainer>
  );
}

function ChartPie<T extends Record<string, unknown>>({
  data,
  series,
  // 차트 전용 색 토큰이 정해질 때까지 상태 토큰을 빌려 씀 (docs/pending.md P23)
  colors = [
    "var(--color-status-info-base)",
    "var(--color-status-success-chart)",
    "var(--color-status-warning-base)",
    "var(--color-status-danger-base)",
    "var(--color-icon-subtle)",
  ],
  height = 280,
  showLegend = true,
  ...props
}: ChartPieProps<T>) {
  return (
    <ChartContainer height={height} {...props}>
      <PieChart>
        <Tooltip />
        {showLegend ? <Legend /> : null}
        <Pie
          data={data}
          dataKey={series.dataKey}
          nameKey={series.nameKey ?? "name"}
          innerRadius={series.innerRadius}
          outerRadius={series.outerRadius ?? 90}
          label
        >
          {data.map((_, index) => (
            <Cell key={`pie-cell-${index}`} fill={colors[index % colors.length]} />
          ))}
        </Pie>
      </PieChart>
    </ChartContainer>
  );
}

function ChartRadar<T extends Record<string, unknown>>({
  data,
  angleKey,
  series,
  height = 320,
  showLegend = true,
  ...props
}: ChartRadarProps<T>) {
  return (
    <ChartContainer height={height} {...props}>
      <RadarChart data={data}>
        <PolarGrid />
        <PolarAngleAxis dataKey={asDataKey<T>(angleKey)} />
        <Tooltip />
        {showLegend ? <Legend /> : null}
        {series.map((item) => (
          <Radar
            key={item.dataKey}
            dataKey={item.dataKey}
            name={item.name}
            stroke={item.color ?? "var(--color-icon-brand)"}
            fill={item.color ?? "var(--color-icon-brand)"}
            fillOpacity={0.2}
          />
        ))}
      </RadarChart>
    </ChartContainer>
  );
}

export { ChartArea, ChartBar, ChartContainer, ChartLine, ChartPie, ChartRadar };
export type {
  ChartAreaProps,
  ChartBarProps,
  ChartContainerProps,
  ChartLineProps,
  ChartPieProps,
  ChartRadarProps,
  ChartSeries,
};
