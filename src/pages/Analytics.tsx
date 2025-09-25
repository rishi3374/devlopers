import React, { useState } from 'react';
import { BarChart3, TrendingUp, Users, Eye, Heart, MessageCircle, Download, Filter, Calendar } from 'lucide-react';

interface Metric {
  label: string;
  value: number;
  change: number;
  changeType: 'increase' | 'decrease';
  icon: React.ComponentType<any>;
  color: string;
}

interface ChartData {
  name: string;
  value: number;
  color: string;
}

const mockMetrics: Metric[] = [
  {
    label: 'Total Views',
    value: 12543,
    change: 12.5,
    changeType: 'increase',
    icon: Eye,
    color: 'text-blue-600'
  },
  {
    label: 'Active Users',
    value: 2847,
    change: 8.2,
    changeType: 'increase',
    icon: Users,
    color: 'text-green-600'
  },
  {
    label: 'Engagement',
    value: 92.3,
    change: -2.1,
    changeType: 'decrease',
    icon: Heart,
    color: 'text-red-600'
  },
  {
    label: 'Comments',
    value: 156,
    change: 15.7,
    changeType: 'increase',
    icon: MessageCircle,
    color: 'text-purple-600'
  }
];

const mockChartData: ChartData[] = [
  { name: 'Jan', value: 4000, color: '#3B82F6' },
  { name: 'Feb', value: 3000, color: '#10B981' },
  { name: 'Mar', value: 5000, color: '#F59E0B' },
  { name: 'Apr', value: 4500, color: '#EF4444' },
  { name: 'May', value: 6000, color: '#8B5CF6' },
  { name: 'Jun', value: 5500, color: '#06B6D4' }
];

const mockTopPages = [
  { page: '/dashboard', views: 2847, bounceRate: 32.1, avgTime: '2:34' },
  { page: '/projects', views: 1923, bounceRate: 28.5, avgTime: '3:12' },
  { page: '/profile', views: 1654, bounceRate: 45.2, avgTime: '1:45' },
  { page: '/settings', views: 1234, bounceRate: 38.7, avgTime: '2:18' },
  { page: '/messages', views: 987, bounceRate: 41.3, avgTime: '1:56' }
];

const mockTrafficSources = [
  { source: 'Direct', visitors: 45.2, color: '#3B82F6' },
  { source: 'Search', visitors: 28.7, color: '#10B981' },
  { source: 'Social', visitors: 15.3, color: '#F59E0B' },
  { source: 'Referral', visitors: 10.8, color: '#EF4444' }
];

export const Analytics: React.FC = () => {
  const [timeRange, setTimeRange] = useState('7d');
  const [selectedMetric, setSelectedMetric] = useState('views');

  const SimpleBarChart: React.FC<{ data: ChartData[] }> = ({ data }) => {
    const maxValue = Math.max(...data.map(d => d.value));
    
    return (
      <div className="flex items-end justify-between h-48 px-4">
        {data.map((item, index) => (
          <div key={index} className="flex flex-col items-center space-y-2">
            <div className="w-8 bg-secondary-200 dark:bg-secondary-700 rounded-t">
              <div
                className="rounded-t transition-all duration-500"
                style={{
                  height: `${(item.value / maxValue) * 100}%`,
                  backgroundColor: item.color
                }}
              />
            </div>
            <span className="text-xs text-secondary-600 dark:text-secondary-400">{item.name}</span>
          </div>
        ))}
      </div>
    );
  };

  const SimplePieChart: React.FC<{ data: { source: string; visitors: number; color: string }[] }> = ({ data }) => {
    const total = data.reduce((sum, item) => sum + item.visitors, 0);
    let cumulativePercentage = 0;

    return (
      <div className="relative w-32 h-32 mx-auto">
        <svg className="w-32 h-32 transform -rotate-90" viewBox="0 0 100 100">
          {data.map((item, index) => {
            const percentage = (item.visitors / total) * 100;
            const startAngle = (cumulativePercentage / 100) * 360;
            const endAngle = ((cumulativePercentage + percentage) / 100) * 360;
            cumulativePercentage += percentage;

            const startAngleRad = (startAngle * Math.PI) / 180;
            const endAngleRad = (endAngle * Math.PI) / 180;
            const largeArcFlag = percentage > 50 ? 1 : 0;

            const x1 = 50 + 40 * Math.cos(startAngleRad);
            const y1 = 50 + 40 * Math.sin(startAngleRad);
            const x2 = 50 + 40 * Math.cos(endAngleRad);
            const y2 = 50 + 40 * Math.sin(endAngleRad);

            const pathData = [
              `M 50 50`,
              `L ${x1} ${y1}`,
              `A 40 40 0 ${largeArcFlag} 1 ${x2} ${y2}`,
              'Z'
            ].join(' ');

            return (
              <path
                key={index}
                d={pathData}
                fill={item.color}
                className="transition-all duration-300 hover:opacity-80"
              />
            );
          })}
        </svg>
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="text-sm font-semibold text-secondary-900 dark:text-white">
            {total.toFixed(1)}%
          </span>
        </div>
      </div>
    );
  };

  return (
    <div className="max-w-7xl mx-auto py-8 px-4">
      <div className="mb-8">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold mb-2 text-primary-800 dark:text-white">Analytics</h1>
            <p className="text-secondary-600 dark:text-secondary-300">Track your performance and insights</p>
          </div>
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2">
              <Calendar className="h-5 w-5 text-secondary-500" />
              <select
                value={timeRange}
                onChange={(e) => setTimeRange(e.target.value)}
                className="px-3 py-2 border border-secondary-300 dark:border-secondary-600 rounded-lg bg-white dark:bg-secondary-700 text-secondary-900 dark:text-white"
              >
                <option value="24h">Last 24 hours</option>
                <option value="7d">Last 7 days</option>
                <option value="30d">Last 30 days</option>
                <option value="90d">Last 90 days</option>
              </select>
            </div>
            <button className="flex items-center space-x-2 px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors">
              <Download className="h-5 w-5" />
              <span>Export</span>
            </button>
          </div>
        </div>
      </div>

      {/* Metrics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {mockMetrics.map((metric, index) => (
          <div
            key={index}
            className="bg-white dark:bg-secondary-800 rounded-lg shadow-lg border border-secondary-200 dark:border-secondary-700 p-6"
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-secondary-600 dark:text-secondary-300">
                  {metric.label}
                </p>
                <p className="text-2xl font-bold text-secondary-900 dark:text-white">
                  {metric.value.toLocaleString()}
                  {metric.label === 'Engagement' && '%'}
                </p>
              </div>
              <div className={`p-3 rounded-lg bg-secondary-100 dark:bg-secondary-700 ${metric.color}`}>
                <metric.icon className="h-6 w-6" />
              </div>
            </div>
            <div className="mt-4 flex items-center">
              <TrendingUp
                className={`h-4 w-4 mr-1 ${
                  metric.changeType === 'increase' ? 'text-green-500' : 'text-red-500'
                }`}
              />
              <span
                className={`text-sm font-medium ${
                  metric.changeType === 'increase' ? 'text-green-600' : 'text-red-600'
                }`}
              >
                {metric.change > 0 ? '+' : ''}{metric.change}%
              </span>
              <span className="text-sm text-secondary-500 dark:text-secondary-400 ml-2">
                vs last period
              </span>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
        {/* Traffic Chart */}
        <div className="bg-white dark:bg-secondary-800 rounded-lg shadow-lg border border-secondary-200 dark:border-secondary-700 p-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-semibold text-secondary-900 dark:text-white">
              Traffic Overview
            </h3>
            <div className="flex items-center space-x-2">
              <Filter className="h-4 w-4 text-secondary-500" />
              <select className="text-sm border border-secondary-300 dark:border-secondary-600 rounded bg-white dark:bg-secondary-700 text-secondary-900 dark:text-white px-2 py-1">
                <option value="views">Views</option>
                <option value="users">Users</option>
                <option value="sessions">Sessions</option>
              </select>
            </div>
          </div>
          <SimpleBarChart data={mockChartData} />
        </div>

        {/* Traffic Sources */}
        <div className="bg-white dark:bg-secondary-800 rounded-lg shadow-lg border border-secondary-200 dark:border-secondary-700 p-6">
          <h3 className="text-lg font-semibold text-secondary-900 dark:text-white mb-6">
            Traffic Sources
          </h3>
          <div className="flex items-center justify-center mb-6">
            <SimplePieChart data={mockTrafficSources} />
          </div>
          <div className="space-y-3">
            {mockTrafficSources.map((source, index) => (
              <div key={index} className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div
                    className="w-3 h-3 rounded-full"
                    style={{ backgroundColor: source.color }}
                  />
                  <span className="text-sm font-medium text-secondary-900 dark:text-white">
                    {source.source}
                  </span>
                </div>
                <span className="text-sm text-secondary-600 dark:text-secondary-300">
                  {source.visitors}%
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Top Pages Table */}
      <div className="bg-white dark:bg-secondary-800 rounded-lg shadow-lg border border-secondary-200 dark:border-secondary-700">
        <div className="p-6 border-b border-secondary-200 dark:border-secondary-700">
          <h3 className="text-lg font-semibold text-secondary-900 dark:text-white">
            Top Pages
          </h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-secondary-50 dark:bg-secondary-700">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-secondary-500 dark:text-secondary-400 uppercase tracking-wider">
                  Page
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-secondary-500 dark:text-secondary-400 uppercase tracking-wider">
                  Views
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-secondary-500 dark:text-secondary-400 uppercase tracking-wider">
                  Bounce Rate
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-secondary-500 dark:text-secondary-400 uppercase tracking-wider">
                  Avg. Time
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-secondary-200 dark:divide-secondary-700">
              {mockTopPages.map((page, index) => (
                <tr key={index} className="hover:bg-secondary-50 dark:hover:bg-secondary-700">
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-secondary-900 dark:text-white">
                    {page.page}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-secondary-600 dark:text-secondary-300">
                    {page.views.toLocaleString()}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-secondary-600 dark:text-secondary-300">
                    {page.bounceRate}%
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-secondary-600 dark:text-secondary-300">
                    {page.avgTime}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
