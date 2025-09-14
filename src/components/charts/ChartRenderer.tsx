'use client';

import {
  LineChart,
  Line,
  BarChart,
  Bar,
  AreaChart,
  Area,
  PieChart,
  Pie,
  Cell,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
  ScatterChart,
  Scatter,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer
} from 'recharts';
import { ChartTemplate } from './chart-templates';

interface ChartRendererProps {
  template: ChartTemplate;
  data?: any[];
  width?: number;
  height?: number;
  theme?: 'light' | 'dark';
}

const COLORS = {
  light: ['#8884d8', '#82ca9d', '#ffc658', '#ff7300', '#00ff00', '#0088fe'],
  dark: ['#8b5cf6', '#10b981', '#f59e0b', '#ef4444', '#06b6d4', '#8b5a2b']
};

export function ChartRenderer({
  template,
  data = template.sampleData,
  width = 400,
  height = 300,
  theme = 'light'
}: ChartRendererProps) {
  const colors = COLORS[theme];
  const textColor = theme === 'dark' ? '#e5e7eb' : '#374151';
  const gridColor = theme === 'dark' ? '#374151' : '#e5e7eb';

  const commonProps = {
    width,
    height,
    data,
    margin: { top: 20, right: 30, left: 20, bottom: 5 }
  };

  const renderLineChart = () => (
    <ResponsiveContainer width="100%" height={height}>
      <LineChart {...commonProps}>
        <CartesianGrid strokeDasharray="3 3" stroke={gridColor} />
        <XAxis
          dataKey={Object.keys(data[0] || {})[0]}
          tick={{ fill: textColor, fontSize: 12 }}
          axisLine={{ stroke: gridColor }}
        />
        <YAxis
          tick={{ fill: textColor, fontSize: 12 }}
          axisLine={{ stroke: gridColor }}
        />
        <Tooltip
          contentStyle={{
            backgroundColor: theme === 'dark' ? '#1f2937' : '#ffffff',
            border: `1px solid ${gridColor}`,
            color: textColor
          }}
        />
        <Legend />
        {Object.keys(data[0] || {}).slice(1).map((key, index) => (
          <Line
            key={key}
            type="monotone"
            dataKey={key}
            stroke={colors[index % colors.length]}
            strokeWidth={2}
            dot={{ r: 4 }}
            activeDot={{ r: 6 }}
          />
        ))}
      </LineChart>
    </ResponsiveContainer>
  );

  const renderBarChart = () => (
    <ResponsiveContainer width="100%" height={height}>
      <BarChart {...commonProps}>
        <CartesianGrid strokeDasharray="3 3" stroke={gridColor} />
        <XAxis
          dataKey={Object.keys(data[0] || {})[0]}
          tick={{ fill: textColor, fontSize: 12 }}
          axisLine={{ stroke: gridColor }}
        />
        <YAxis
          tick={{ fill: textColor, fontSize: 12 }}
          axisLine={{ stroke: gridColor }}
        />
        <Tooltip
          contentStyle={{
            backgroundColor: theme === 'dark' ? '#1f2937' : '#ffffff',
            border: `1px solid ${gridColor}`,
            color: textColor
          }}
        />
        <Legend />
        {Object.keys(data[0] || {}).slice(1).map((key, index) => (
          <Bar
            key={key}
            dataKey={key}
            fill={colors[index % colors.length]}
            radius={[4, 4, 0, 0]}
          />
        ))}
      </BarChart>
    </ResponsiveContainer>
  );

  const renderAreaChart = () => (
    <ResponsiveContainer width="100%" height={height}>
      <AreaChart {...commonProps}>
        <CartesianGrid strokeDasharray="3 3" stroke={gridColor} />
        <XAxis
          dataKey={Object.keys(data[0] || {})[0]}
          tick={{ fill: textColor, fontSize: 12 }}
          axisLine={{ stroke: gridColor }}
        />
        <YAxis
          tick={{ fill: textColor, fontSize: 12 }}
          axisLine={{ stroke: gridColor }}
        />
        <Tooltip
          contentStyle={{
            backgroundColor: theme === 'dark' ? '#1f2937' : '#ffffff',
            border: `1px solid ${gridColor}`,
            color: textColor
          }}
        />
        <Legend />
        {Object.keys(data[0] || {}).slice(1).map((key, index) => (
          <Area
            key={key}
            type="monotone"
            dataKey={key}
            stackId="1"
            stroke={colors[index % colors.length]}
            fill={colors[index % colors.length]}
            fillOpacity={0.6}
          />
        ))}
      </AreaChart>
    </ResponsiveContainer>
  );

  const renderPieChart = () => {
    const pieData = data.map((item, index) => ({
      ...item,
      fill: colors[index % colors.length]
    }));

    return (
      <ResponsiveContainer width="100%" height={height}>
        <PieChart>
          <Pie
            data={pieData}
            cx="50%"
            cy="50%"
            labelLine={false}
            label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
            outerRadius={80}
            fill="#8884d8"
            dataKey="value"
          >
            {pieData.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={entry.fill} />
            ))}
          </Pie>
          <Tooltip
            contentStyle={{
              backgroundColor: theme === 'dark' ? '#1f2937' : '#ffffff',
              border: `1px solid ${gridColor}`,
              color: textColor
            }}
          />
        </PieChart>
      </ResponsiveContainer>
    );
  };

  const renderRadarChart = () => (
    <ResponsiveContainer width="100%" height={height}>
      <RadarChart {...commonProps}>
        <PolarGrid stroke={gridColor} />
        <PolarAngleAxis
          dataKey={Object.keys(data[0] || {})[0]}
          tick={{ fill: textColor, fontSize: 11 }}
        />
        <PolarRadiusAxis
          tick={{ fill: textColor, fontSize: 10 }}
          tickCount={6}
        />
        {Object.keys(data[0] || {}).slice(1).map((key, index) => (
          <Radar
            key={key}
            name={key}
            dataKey={key}
            stroke={colors[index % colors.length]}
            fill={colors[index % colors.length]}
            fillOpacity={0.2}
            strokeWidth={2}
          />
        ))}
        <Legend />
        <Tooltip
          contentStyle={{
            backgroundColor: theme === 'dark' ? '#1f2937' : '#ffffff',
            border: `1px solid ${gridColor}`,
            color: textColor
          }}
        />
      </RadarChart>
    </ResponsiveContainer>
  );

  const renderFunnelChart = () => {
    // Custom funnel implementation using BarChart
    const funnelData = data.map((item, index) => ({
      ...item,
      width: 100 - (index * 15), // Decreasing width for funnel effect
      fill: colors[index % colors.length]
    }));

    return (
      <ResponsiveContainer width="100%" height={height}>
        <BarChart
          {...commonProps}
          layout="horizontal"
          data={funnelData}
        >
          <CartesianGrid strokeDasharray="3 3" stroke={gridColor} />
          <XAxis type="number" tick={{ fill: textColor, fontSize: 12 }} />
          <YAxis
            type="category"
            dataKey="stage"
            tick={{ fill: textColor, fontSize: 12 }}
            width={100}
          />
          <Tooltip
            contentStyle={{
              backgroundColor: theme === 'dark' ? '#1f2937' : '#ffffff',
              border: `1px solid ${gridColor}`,
              color: textColor
            }}
            formatter={(value, name) => [
              typeof value === 'number' ? value.toLocaleString() : value,
              name
            ]}
          />
          <Bar
            dataKey="count"
            fill={colors[0]}
            radius={[0, 4, 4, 0]}
          />
        </BarChart>
      </ResponsiveContainer>
    );
  };

  const renderChart = () => {
    switch (template.type) {
      case 'line':
        return renderLineChart();
      case 'bar':
        return renderBarChart();
      case 'area':
        return renderAreaChart();
      case 'pie':
        return renderPieChart();
      case 'radar':
        return renderRadarChart();
      case 'funnel':
        return renderFunnelChart();
      case 'scatter':
        return renderLineChart(); // Fallback to line chart for now
      default:
        return renderBarChart();
    }
  };

  return (
    <div className="w-full">
      {renderChart()}
    </div>
  );
}