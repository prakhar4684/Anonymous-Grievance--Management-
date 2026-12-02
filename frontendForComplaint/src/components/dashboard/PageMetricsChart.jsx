import React from 'react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';
import Card from '../common/Card';

export default function PageMetricsChart({ pages = [] }) {
  const chartData = pages.map((p) => ({
    name: p.pageName || p.name || 'General',
    total: p.total || 0,
    pending: p.pending || 0,
    inProgress: p.inProgress || 0,
    resolved: p.resolved || 0,
    coordinator: p.coordinatorEmail,
  }));

  const CustomTooltip = ({ active, payload }) => {
    if (active && payload && payload.length) {
      const dataItem = payload[0].payload;
      return (
        <div className="bg-[#224248] text-white text-xs p-3 rounded-xl shadow-xl border border-[#325E6A] space-y-1 min-w-[160px]">
          <p className="font-bold text-[#d7eff1]">{dataItem.name}</p>
          {dataItem.coordinator && (
            <p className="text-2xs text-[#44A1A4] truncate">
              {dataItem.coordinator}
            </p>
          )}
          <div className="pt-2 border-t border-[#325E6A] space-y-0.5 text-slate-200">
            <div className="flex justify-between">
              <span>Total Cases:</span>
              <span className="font-bold text-white">{dataItem.total}</span>
            </div>
            <div className="flex justify-between text-[#FF9A00]">
              <span>Pending:</span>
              <span>{dataItem.pending}</span>
            </div>
            <div className="flex justify-between text-[#44A1A4]">
              <span>In Progress:</span>
              <span>{dataItem.inProgress}</span>
            </div>
            <div className="flex justify-between text-emerald-400">
              <span>Resolved:</span>
              <span>{dataItem.resolved}</span>
            </div>
          </div>
        </div>
      );
    }
    return null;
  };

  return (
    <Card padding="default" className="flex flex-col justify-between border-[#224248]/15">
      <div>
        <h3 className="text-base font-bold text-[#224248]">
          Department / Category Breakdown
        </h3>
        <p className="text-xs text-[#325E6A] mt-0.5">
          Volume of submitted concerns across different pages
        </p>
      </div>

      <div className="h-64 w-full my-3">
        {chartData.length === 0 ? (
          <div className="h-full flex items-center justify-center text-xs text-slate-400">
            No page category data to display
          </div>
        ) : (
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              data={chartData}
              layout="vertical"
              margin={{ top: 5, right: 20, left: 20, bottom: 5 }}
            >
              <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#f1f5f9" />
              <XAxis
                type="number"
                allowDecimals={false}
                tick={{ fontSize: 11, fill: '#325E6A' }}
              />
              <YAxis
                type="category"
                dataKey="name"
                tick={{ fontSize: 11, fill: '#325E6A' }}
                width={90}
              />
              <Tooltip content={<CustomTooltip />} />
              <Bar dataKey="total" fill="#224248" radius={[0, 4, 4, 0]} />
            </BarChart>
          </ResponsiveContainer>
        )}
      </div>

      <div className="pt-2 text-2xs text-[#325E6A] text-right font-medium">
        Total Pages / Categories: {pages.length}
      </div>
    </Card>
  );
}
