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
  light: ['#FF2157', '#5EA500', '#2C7FFF', '#EFB200', '#ff7300', '#8884d8'],
  dark: ['#FF2157', '#5EA500', '#2C7FFF', '#EFB200', '#ff7300', '#8b5cf6']
};

// Helper function to format numbers for financial charts
const formatValue = (value: number): string => {
  if (value >= 1000000000) {
    return `$${(value / 1000000000).toFixed(1)}B`;
  }
  if (value >= 1000000) {
    return `$${(value / 1000000).toFixed(1)}M`;
  }
  if (value >= 1000) {
    return `$${(value / 1000).toFixed(0)}K`;
  }
  return `$${value.toLocaleString()}`;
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

  // Scale font sizes and dimensions based on chart dimensions
  const baseFontSize = Math.min(width, height) / 28; // Balanced font scaling
  const tickFontSize = Math.max(9, Math.min(12, baseFontSize));
  const legendFontSize = Math.max(9, Math.min(11, baseFontSize));
  const strokeWidth = Math.max(1, Math.min(3, Math.floor(baseFontSize / 3)));
  const dotRadius = Math.max(2, Math.min(5, Math.floor(baseFontSize / 2)));

  const commonProps = {
    width,
    height,
    data,
    margin: { top: 15, right: 15, left: 15, bottom: 15 }
  };

  const renderLineChart = () => (
    <ResponsiveContainer width="100%" height={height}>
      <LineChart {...commonProps}>
        <CartesianGrid strokeDasharray="3 3" stroke={gridColor} />
        <XAxis
          dataKey={Object.keys(data[0] || {})[0]}
          tick={{ fill: textColor, fontSize: tickFontSize }}
          axisLine={{ stroke: gridColor }}
        />
        <YAxis
          tick={{ fill: textColor, fontSize: tickFontSize }}
          axisLine={{ stroke: gridColor }}
          tickFormatter={(value) => template.category === 'financial' ? formatValue(value) : value}
        />
        <Tooltip
          contentStyle={{
            backgroundColor: theme === 'dark' ? '#1f2937' : '#ffffff',
            border: `1px solid ${gridColor}`,
            color: textColor
          }}
          formatter={(value, name) => [
            template.category === 'financial' && typeof value === 'number' ? formatValue(value) : value,
            name
          ]}
        />
        <Legend
          wrapperStyle={{ fontSize: `${Math.max(8, tickFontSize - 2)}px` }}
        />
        {Object.keys(data[0] || {}).slice(1).map((key, index) => (
          <Line
            key={key}
            type="monotone"
            dataKey={key}
            stroke={colors[index % colors.length]}
            strokeWidth={strokeWidth}
            dot={{ r: dotRadius }}
            activeDot={{ r: dotRadius + 1 }}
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
          tick={{ fill: textColor, fontSize: tickFontSize }}
          axisLine={{ stroke: gridColor }}
        />
        <YAxis
          tick={{ fill: textColor, fontSize: tickFontSize }}
          axisLine={{ stroke: gridColor }}
          tickFormatter={(value) => template.category === 'financial' ? formatValue(value) : value}
        />
        <Tooltip
          contentStyle={{
            backgroundColor: theme === 'dark' ? '#1f2937' : '#ffffff',
            border: `1px solid ${gridColor}`,
            color: textColor
          }}
          formatter={(value, name) => [
            template.category === 'financial' && typeof value === 'number' ? formatValue(value) : value,
            name
          ]}
        />
        <Legend
          wrapperStyle={{ fontSize: `${Math.max(8, tickFontSize - 2)}px` }}
        />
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
          tick={{ fill: textColor, fontSize: tickFontSize }}
          axisLine={{ stroke: gridColor }}
        />
        <YAxis
          tick={{ fill: textColor, fontSize: tickFontSize }}
          axisLine={{ stroke: gridColor }}
          tickFormatter={(value) => template.category === 'financial' ? formatValue(value) : value}
        />
        <Tooltip
          contentStyle={{
            backgroundColor: theme === 'dark' ? '#1f2937' : '#ffffff',
            border: `1px solid ${gridColor}`,
            color: textColor
          }}
          formatter={(value, name) => [
            template.category === 'financial' && typeof value === 'number' ? formatValue(value) : value,
            name
          ]}
        />
        <Legend
          wrapperStyle={{ fontSize: `${Math.max(8, tickFontSize - 2)}px` }}
        />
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
          tick={{ fill: textColor, fontSize: Math.max(8, tickFontSize - 1) }}
        />
        <PolarRadiusAxis
          tick={{ fill: textColor, fontSize: Math.max(7, tickFontSize - 2) }}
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
            strokeWidth={strokeWidth}
          />
        ))}
        <Legend
          wrapperStyle={{ fontSize: `${Math.max(8, tickFontSize - 2)}px` }}
        />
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
          <XAxis type="number" tick={{ fill: textColor, fontSize: tickFontSize }} />
          <YAxis
            type="category"
            dataKey="stage"
            tick={{ fill: textColor, fontSize: tickFontSize }}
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