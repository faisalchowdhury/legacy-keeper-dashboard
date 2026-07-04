import { useState, useEffect } from "react";
import { CreditCard, Search, Filter, Download, ExternalLink, MoreHorizontal, CheckCircle2, Clock, XCircle, RefreshCcw } from "lucide-react";
import { useGetPaymentsQuery } from "../../redux/features/payments/paymentsApi";

const PaymentOverview = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [statusFilter, setStatusFilter] = useState("");
  const [showFilter, setShowFilter] = useState(false);
  const itemsPerPage = 10;

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(searchTerm);
      setCurrentPage(1);
    }, 400);
    return () => clearTimeout(timer);
  }, [searchTerm]);

  const { data, isLoading, isFetching } = useGetPaymentsQuery({
    page: currentPage,
    limit: itemsPerPage,
    status: statusFilter,
    search: debouncedSearch,
  });

  const payments = data?.data?.payments || [];
  const stats = data?.data?.stats;
  const pagination = data?.data?.pagination;
  const totalData = pagination?.totalData || 0;
  const totalPages = pagination?.totalPage || 1;
  const startIndex = (currentPage - 1) * itemsPerPage;

  const formatAmount = (amount: number, _currency: string) => {
    return `$${(amount / 100).toFixed(2)}`;
  };

  const formatDate = (dateStr: string) => {
    return new Date(dateStr).toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    });
  };

  const getStatusStyle = (status: string) => {
    switch (status) {
      case "paid": return "bg-emerald-50 text-emerald-600 border-emerald-100";
      case "pending": return "bg-amber-50 text-amber-600 border-amber-100";
      case "failed": return "bg-rose-50 text-rose-600 border-rose-100";
      case "expired": return "bg-gray-100 text-gray-500 border-gray-200";
      default: return "bg-gray-50 text-gray-600 border-gray-100";
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "paid": return <CheckCircle2 size={14} />;
      case "pending": return <Clock size={14} />;
      case "failed": return <XCircle size={14} />;
      case "expired": return <RefreshCcw size={14} />;
      default: return null;
    }
  };

  const getStatusLabel = (status: string) => {
    switch (status) {
      case "paid": return "Completed";
      case "pending": return "Pending";
      case "failed": return "Failed";
      case "expired": return "Expired";
      default: return status;
    }
  };

  const statCards = [
    { label: "Total Volume", value: stats ? `$${(stats.totalVolume / 100).toFixed(2)}` : "--" },
    { label: "Completed", value: stats?.completed ?? "--" },
    { label: "Pending", value: stats?.pending ?? "--" },
    { label: "Failed", value: stats?.failed ?? "--" },
  ];

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 flex items-center gap-3">
            <CreditCard className="text-blue-600" />
            Payment Overview
          </h1>
          <p className="text-gray-500 mt-1">Track all transactions, invoices, and payment statuses.</p>
        </div>
        <button className="flex items-center gap-2 px-5 py-2.5 bg-white border border-gray-200 text-gray-700 rounded-xl font-bold hover:bg-gray-50 transition-all shadow-sm">
          <Download size={18} />
          Export CSV
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {statCards.map((stat, i) => (
          <div key={i} className="bg-white p-5 rounded-2xl border border-gray-100 shadow-sm">
            <p className="text-xs font-bold text-gray-400 uppercase tracking-wider">{stat.label}</p>
            <p className="text-xl font-bold mt-1 text-gray-900">
              {isLoading ? (
                <span className="inline-block w-20 h-7 bg-gray-100 rounded-lg animate-pulse" />
              ) : (
                stat.value
              )}
            </p>
          </div>
        ))}
      </div>

      <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="p-6 border-b border-gray-50 flex flex-col md:flex-row gap-4 justify-between">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
            <input
              type="text"
              placeholder="Search transactions..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 outline-none transition-all"
            />
          </div>
          <div className="relative">
            <button
              onClick={() => setShowFilter(!showFilter)}
              className="flex items-center gap-2 px-4 py-2.5 bg-white border border-gray-200 rounded-xl text-gray-600 font-semibold hover:bg-gray-50 transition-all"
            >
              <Filter size={18} />
              Filter
            </button>
            {showFilter && (
              <div className="absolute right-0 top-full mt-2 bg-white border border-gray-200 rounded-xl shadow-lg p-3 z-10 min-w-[160px]">
                {[
                  { label: "All", value: "" },
                  { label: "Completed", value: "paid" },
                  { label: "Pending", value: "pending" },
                  { label: "Failed", value: "failed" },
                  { label: "Expired", value: "expired" },
                ].map((f) => (
                  <button
                    key={f.value}
                    onClick={() => { setStatusFilter(f.value); setShowFilter(false); setCurrentPage(1); }}
                    className={`block w-full text-left px-3 py-2 text-sm rounded-lg ${statusFilter === f.value ? "bg-blue-50 text-blue-600 font-semibold" : "text-gray-600 hover:bg-gray-50"}`}
                  >
                    {f.label}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>

        <div className="overflow-x-auto relative">
          {isFetching && !isLoading && (
            <div className="absolute inset-0 bg-white/60 z-10 flex items-center justify-center">
              <div className="w-7 h-7 border-4 border-blue-200 border-t-blue-600 rounded-full animate-spin" />
            </div>
          )}
          <table className="w-full text-left border-collapse">
            <thead className="bg-gray-50/50">
              <tr>
                <th className="px-6 py-4 text-xs font-bold text-gray-400 uppercase tracking-wider">Transaction</th>
                <th className="px-6 py-4 text-xs font-bold text-gray-400 uppercase tracking-wider">Amount</th>
                <th className="px-6 py-4 text-xs font-bold text-gray-400 uppercase tracking-wider">Status</th>
                <th className="px-6 py-4 text-xs font-bold text-gray-400 uppercase tracking-wider">Method</th>
                <th className="px-6 py-4 text-xs font-bold text-gray-400 uppercase tracking-wider text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {isLoading ? (
                Array.from({ length: 5 }).map((_, i) => (
                  <tr key={i}>
                    <td className="px-6 py-4"><div className="h-10 w-44 bg-gray-100 rounded-lg animate-pulse" /></td>
                    <td className="px-6 py-4"><div className="h-6 w-20 bg-gray-100 rounded-lg animate-pulse" /></td>
                    <td className="px-6 py-4"><div className="h-6 w-24 bg-gray-100 rounded-lg animate-pulse" /></td>
                    <td className="px-6 py-4"><div className="h-6 w-16 bg-gray-100 rounded-lg animate-pulse" /></td>
                    <td className="px-6 py-4"><div className="h-6 w-16 bg-gray-100 rounded-lg animate-pulse ml-auto" /></td>
                  </tr>
                ))
              ) : payments.length === 0 ? (
                <tr>
                  <td colSpan={5} className="px-6 py-12 text-center text-gray-400">No transactions found.</td>
                </tr>
              ) : (
                payments.map((p: any) => (
                  <tr key={p._id} className="hover:bg-gray-50/50 transition-colors group">
                    <td className="px-6 py-4">
                      <div>
                        <p className="font-bold text-gray-900">{p.productName}</p>
                        <p className="text-xs text-gray-500 flex items-center gap-1 mt-0.5 font-mono">
                          {p.sessionId?.slice(-8)} &bull; {formatDate(p.createdAt)}
                        </p>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <p className="font-bold text-gray-900">{formatAmount(p.amountTotal, p.currency)}</p>
                      <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest mt-0.5">{p.currency?.toUpperCase()}</p>
                    </td>
                    <td className="px-6 py-4">
                      <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider border flex items-center gap-1.5 w-fit ${getStatusStyle(p.status)}`}>
                        {getStatusIcon(p.status)}
                        {getStatusLabel(p.status)}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <p className="text-sm font-medium text-gray-600">Stripe</p>
                      <p className="text-xs text-gray-400">{p.customerEmail || "N/A"}</p>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <div className="flex justify-end gap-2">
                        <button className="p-2 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-xl transition-all">
                          <ExternalLink size={16} />
                        </button>
                        <button className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-xl transition-all">
                          <MoreHorizontal size={16} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        <div className="p-6 border-t border-gray-50 flex items-center justify-between font-medium">
          <p className="text-sm text-gray-500">
            Showing <span className="text-gray-900">{totalData === 0 ? 0 : startIndex + 1}-{Math.min(startIndex + itemsPerPage, totalData)}</span> of {totalData}
          </p>
          <div className="flex items-center gap-2">
            <button
              onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
              disabled={currentPage === 1}
              className="px-4 py-2 border border-gray-200 rounded-xl text-sm font-bold text-gray-600 hover:bg-gray-50 disabled:opacity-50 transition-all"
            >
              Previous
            </button>
            <button
              onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
              disabled={currentPage === totalPages}
              className="px-4 py-2 bg-white border border-gray-200 rounded-xl text-sm font-bold text-gray-600 hover:bg-gray-50 disabled:opacity-50 transition-all"
            >
              Next
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PaymentOverview;
