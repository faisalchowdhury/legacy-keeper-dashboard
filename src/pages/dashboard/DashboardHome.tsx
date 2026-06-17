import { useState } from "react";
import {
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  AreaChart,
  Area,
} from "recharts";
import { TrendingUp, Users, CreditCard, DollarSign, Calendar } from "lucide-react";
import { useGetDashboardStatsQuery } from "../../redux/features/dashboard/dashboardApi";

type Period = "daily" | "weekly" | "monthly";

const DashboardHome = () => {
  const [period, setPeriod] = useState<Period>("daily");
  const { data, isLoading } = useGetDashboardStatsQuery(period);

  const stats = data?.data?.stats;
  const chartData = data?.data?.chartData || [];
  const growthReport = data?.data?.growthReport || [];

  const getYAxisDomain = () => {
    if (!chartData.length) return [0, 1000];
    const max = Math.max(...chartData.map((d: any) => d.revenue));
    return [0, Math.ceil(max * 1.2) || 1000];
  };

  const formatYAxis = (value: number) => {
    if (value >= 1000) return `$${(value / 1000).toFixed(0)}k`;
    return `$${value}`;
  };

  const formatCurrency = (value: number) => {
    return `$${value.toLocaleString()}`;
  };

  const formatNumber = (value: number) => {
    return value.toLocaleString();
  };

  const statCards = [
    {
      label: "Total Revenue",
      value: stats ? formatCurrency(stats.totalRevenue) : "--",
      change: stats?.revenueChange || "0%",
      icon: <DollarSign />,
      color: "emerald",
    },
    {
      label: "Transactions",
      value: stats ? formatNumber(stats.totalTransactions) : "--",
      change: stats?.txChange || "0%",
      icon: <CreditCard />,
      color: "blue",
    },
    {
      label: "Active Users",
      value: stats ? formatNumber(stats.activeUsers) : "--",
      change: stats?.userChange || "0%",
      icon: <Users />,
      color: "purple",
    },
  ];

  const growthColors = ["emerald", "blue", "purple"];

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      {/* Welcome Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Dashboard Overview</h1>
          <p className="text-gray-500 mt-1">Good morning! Here's what's happening today.</p>
        </div>
        <div className="hidden md:flex items-center gap-3 bg-white p-2 rounded-2xl border border-gray-100 shadow-sm">
          <div className="p-2 bg-blue-50 text-blue-600 rounded-xl">
            <Calendar size={18} />
          </div>
          <div className="pr-4">
            <p className="text-[10px] text-gray-400 font-bold uppercase tracking-wider leading-none">Today's Date</p>
            <p className="text-sm font-semibold text-gray-700">{new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}</p>
          </div>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {statCards.map((stat, i) => (
          <div key={i} className="bg-white rounded-3xl shadow-sm p-6 border border-gray-100 hover:shadow-md transition-shadow group">
            <div className="flex items-center justify-between mb-4">
              <div className={`p-3 rounded-2xl bg-${stat.color}-50 text-${stat.color}-600 group-hover:scale-110 transition-transform`}>
                {stat.icon}
              </div>
              <span className={`text-xs font-bold px-2 py-1 rounded-lg ${stat.change.startsWith("+") ? "bg-emerald-50 text-emerald-600" : "bg-red-50 text-red-600"}`}>
                {stat.change}
              </span>
            </div>
            <div>
              <p className="text-gray-400 text-sm font-medium">{stat.label}</p>
              <p className="text-3xl font-bold text-gray-900 mt-1">
                {isLoading ? (
                  <span className="inline-block w-32 h-9 bg-gray-100 rounded-lg animate-pulse" />
                ) : (
                  stat.value
                )}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* Chart Section */}
      <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="p-6 border-b border-gray-50 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h3 className="text-lg font-bold text-gray-900">Revenue Analytics</h3>
            <p className="text-sm text-gray-500">Track your earnings over time.</p>
          </div>
          <div className="flex items-center gap-1 bg-gray-50 p-1 rounded-xl border border-gray-100">
            {(["daily", "weekly", "monthly"] as Period[]).map((p) => (
              <button
                key={p}
                onClick={() => setPeriod(p)}
                className={`px-5 py-2 rounded-lg text-xs font-bold capitalize transition-all ${
                  period === p
                    ? "bg-white text-blue-600 shadow-sm"
                    : "text-gray-400 hover:text-gray-600"
                }`}
              >
                {p}
              </button>
            ))}
          </div>
        </div>

        <div className="p-6 h-[400px]">
          {isLoading ? (
            <div className="w-full h-full flex items-center justify-center">
              <div className="w-8 h-8 border-4 border-blue-200 border-t-blue-600 rounded-full animate-spin" />
            </div>
          ) : (
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart
                data={chartData}
                margin={{ top: 20, right: 10, left: -20, bottom: 0 }}
              >
                <defs>
                  <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#2563eb" stopOpacity={0.1}/>
                    <stop offset="95%" stopColor="#2563eb" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis
                  dataKey="label"
                  axisLine={false}
                  tickLine={false}
                  tick={{ fontSize: 12, fill: '#94a3b8', fontWeight: 500 }}
                  dy={10}
                />
                <YAxis
                  axisLine={false}
                  tickLine={false}
                  tick={{ fontSize: 12, fill: '#94a3b8', fontWeight: 500 }}
                  domain={getYAxisDomain()}
                  tickFormatter={formatYAxis}
                />
                <Tooltip
                  contentStyle={{
                    borderRadius: '16px',
                    border: 'none',
                    boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)',
                    padding: '12px'
                  }}
                  formatter={(value: any) => [`$${value.toLocaleString()}`, "Revenue"]}
                />
                <Area
                  type="monotone"
                  dataKey="revenue"
                  stroke="#2563eb"
                  strokeWidth={3}
                  fillOpacity={1}
                  fill="url(#colorRevenue)"
                  animationDuration={1500}
                />
              </AreaChart>
            </ResponsiveContainer>
          )}
        </div>
      </div>

      {/* Bottom Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 pb-8">
        <div className="bg-white rounded-3xl shadow-sm border border-gray-100 p-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-bold text-gray-900 flex items-center gap-2">
              <TrendingUp size={20} className="text-emerald-500" />
              Growth Report
            </h3>
            <button className="text-sm font-semibold text-blue-600 hover:text-blue-700">View All</button>
          </div>
          <div className="space-y-4">
            {(isLoading ? [
              { label: "Insurance Signups", value: 0 },
              { label: "Notary Appointments", value: 0 },
              { label: "Funeral Plans", value: 0 },
            ] : growthReport).map((item: any, i: number) => (
              <div key={i} className="space-y-2">
                <div className="flex justify-between text-sm font-medium">
                  <span className="text-gray-600">{item.label}</span>
                  <span className="text-gray-900">{item.value}%</span>
                </div>
                <div className="h-2 w-full bg-gray-100 rounded-full overflow-hidden">
                  <div
                    className={`h-full bg-${growthColors[i] || "blue"}-500 rounded-full transition-all duration-1000`}
                    style={{ width: `${item.value}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gray-900 rounded-3xl shadow-lg shadow-gray-200 p-8 text-white relative overflow-hidden">
          <div className="relative z-10">
            <h3 className="text-2xl font-bold mb-2">Ready to expand?</h3>
            <p className="text-gray-400 mb-6">Upgrade to Premium to access advanced analytics and automated reports.</p>
            <button className="bg-white text-gray-900 px-6 py-3 rounded-2xl font-bold hover:bg-gray-100 transition-colors">
              Upgrade Now
            </button>
          </div>
          <div className="absolute top-0 right-0 -mr-12 -mt-12 w-64 h-64 bg-blue-600 rounded-full blur-3xl opacity-20" />
          <div className="absolute bottom-0 left-0 -ml-12 -mb-12 w-48 h-48 bg-purple-600 rounded-full blur-3xl opacity-20" />
        </div>
      </div>
    </div>
  );
};

export default DashboardHome;
