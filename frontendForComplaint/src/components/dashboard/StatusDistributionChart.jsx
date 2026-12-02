import React from 'react';
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from 'recharts';
import Card from '../common/Card';
import { STATUS_CONFIG } from '../../utils/status';
import { COMPLAINT_STATUS } from '../../utils/constants';

export default function StatusDistributionChart({ statistics }) {
  const data = [
    {
      name: 'Pending',
      value: statistics?.pending || 0,
      color: STATUS_CONFIG[COMPLAINT_STATUS.PENDING].chartColor,
    },
    {
      name: 'In Progress',
      value: statistics?.inProgress || 0,
      color: STATUS_CONFIG[COMPLAINT_STATUS.IN_PROGRESS].chartColor,
    },
    {
      name: 'Resolved',
      value: statistics?.resolved || 0,
      color: STATUS_CONFIG[COMPLAINT_STATUS.RESOLVED].chartColor,
    },
  ].filter((item) => item.value > 0);

  const total = statistics?.total || 0;

  const CustomTooltip = ({ active, payload }) => {
    if (active && payload && payload.length) {
      const { name, value, color } = payload[0].payload;
      const percentage = total > 0 ? ((value / total) * 100).toFixed(1) : 0;
      return (
        <div className="bg-slate-900 text-white text-xs p-3 rounded-xl shadow-xl border border-slate-800 space-y-1">
          <div className="flex items-center gap-2 font-semibold">
            <span
              className="w-2.5 h-2.5 rounded-full"
              style={{ backgroundColor: color }}
            />
            <span>{name}</span>
          </div>
          <p className="text-slate-300">
            {value} complaints ({percentage}%)
          </p>
        </div>
      );
    }
    return null;
  };

  return (
    <Card padding="default" className="flex flex-col justify-between">
      <div>
        <h3 className="text-base font-bold text-slate-900">
          Status Distribution
        </h3>
        <p className="text-xs text-slate-500 mt-0.5">
          Proportion of complaints by resolution status
        </p>
      </div>

      <div className="h-64 w-full my-3">
        {total === 0 || data.length === 0 ? (
          <div className="h-full flex items-center justify-center text-xs text-slate-400">
            No complaint data to display
          </div>
        ) : (
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={data}
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={85}
                paddingAngle={4}
                dataKey="value"
              >
                {data.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip content={<CustomTooltip />} />
              <Legend
                verticalAlign="bottom"
                iconType="circle"
                iconSize={8}
                formatter={(value) => (
                  <span className="text-xs text-slate-600 font-medium ml-1">
                    {value}
                  </span>
                )}
              />
            </PieChart>
          </ResponsiveContainer>
        )}
      </div>

      <div className="pt-3 border-t border-slate-100 grid grid-cols-3 gap-2 text-center text-xs">
        <div>
          <span className="block text-slate-400 text-2xs">Pending</span>
          <span className="font-bold text-amber-600">
            {statistics?.pending || 0}
          </span>
        </div>
        <div>
          <span className="block text-slate-400 text-2xs">In Progress</span>
          <span className="font-bold text-blue-600">
            {statistics?.inProgress || 0}
          </span>
        </div>
        <div>
          <span className="block text-slate-400 text-2xs">Resolved</span>
          <span className="font-bold text-emerald-600">
            {statistics?.resolved || 0}
          </span>
        </div>
      </div>
    </Card>
  );
}
