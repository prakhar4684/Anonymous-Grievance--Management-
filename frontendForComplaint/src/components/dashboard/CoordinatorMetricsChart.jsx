import React from 'react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from 'recharts';
import Card from '../common/Card';
import { STATUS_CONFIG } from '../../utils/status';
import { COMPLAINT_STATUS } from '../../utils/constants';

export default function CoordinatorMetricsChart({ coordinators = [] }) {
  const chartData = coordinators.map((c) => ({
    name: (c.coordinatorEmail || 'Unknown').split('@')[0],
    email: c.coordinatorEmail,
    Pending: c.pending || 0,
    'In Progress': c.inProgress || 0,
    Resolved: c.resolved || 0,
    total: c.total || 0,
  }));

  const CustomTooltip = ({ active, payload }) => {
    if (active && payload && payload.length) {
      const dataItem = payload[0].payload;
      return (
        <div className="bg-[#224248] text-white text-xs p-3 rounded-xl shadow-xl border border-[#325E6A] space-y-1.5 min-w-[160px]">
          <p className="font-bold text-[#d7eff1] truncate">{dataItem.email}</p>
          <div className="space-y-1 pt-1 border-t border-[#325E6A]">
            <div className="flex justify-between text-[#FF9A00]">
              <span>Pending:</span>
              <span className="font-semibold">{dataItem.Pending}</span>
            </div>
            <div className="flex justify-between text-[#44A1A4]">
              <span>In Progress:</span>
              <span className="font-semibold">{dataItem['In Progress']}</span>
            </div>
            <div className="flex justify-between text-emerald-400">
              <span>Resolved:</span>
              <span className="font-semibold">{dataItem.Resolved}</span>
            </div>
            <div className="flex justify-between text-white font-bold pt-1 border-t border-[#325E6A]">
              <span>Total:</span>
              <span>{dataItem.total}</span>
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
          Coordinator Workload
        </h3>
        <p className="text-xs text-[#325E6A] mt-0.5">
          Complaints assigned and status progress by coordinator
        </p>
      </div>

      <div className="h-64 w-full my-3">
        {chartData.length === 0 ? (
          <div className="h-full flex items-center justify-center text-xs text-slate-400">
            No coordinator data to display
          </div>
        ) : (
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              data={chartData}
              margin={{ top: 10, right: 10, left: -20, bottom: 20 }}
            >
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
              <XAxis
                dataKey="name"
                tick={{ fontSize: 11, fill: '#325E6A' }}
                interval={0}
                angle={-20}
                textAnchor="end"
              />
              <YAxis
                allowDecimals={false}
                tick={{ fontSize: 11, fill: '#325E6A' }}
              />
              <Tooltip content={<CustomTooltip />} />
              <Legend
                verticalAlign="top"
                align="right"
                iconType="circle"
                iconSize={8}
                wrapperStyle={{ paddingBottom: '10px' }}
                formatter={(value) => (
                  <span className="text-xs text-[#325E6A] font-medium ml-1">
                    {value}
                  </span>
                )}
              />
              <Bar
                dataKey="Pending"
                stackId="a"
                fill={STATUS_CONFIG[COMPLAINT_STATUS.PENDING].chartColor}
                radius={[0, 0, 0, 0]}
              />
              <Bar
                dataKey="In Progress"
                stackId="a"
                fill={STATUS_CONFIG[COMPLAINT_STATUS.IN_PROGRESS].chartColor}
                radius={[0, 0, 0, 0]}
              />
              <Bar
                dataKey="Resolved"
                stackId="a"
                fill={STATUS_CONFIG[COMPLAINT_STATUS.RESOLVED].chartColor}
                radius={[4, 4, 0, 0]}
              />
            </BarChart>
          </ResponsiveContainer>
        )}
      </div>

      <div className="pt-2 text-2xs text-[#325E6A] text-right font-medium">
        Total Coordinators: {coordinators.length}
      </div>
    </Card>
  );
}
