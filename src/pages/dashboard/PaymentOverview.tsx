import { useState } from "react";
import { CreditCard, Search, Filter, Download, ExternalLink, MoreHorizontal, CheckCircle2, Clock, XCircle, RefreshCcw } from "lucide-react";

interface Payment {
  id: number;
  transactionId: string;
  description: string;
  amount: string;
  paymentType: string;
  paymentMethod: string;
  status: string;
  mode: string;
  date: string;
}

const samplePayments: Payment[] = [
  { id: 1, transactionId: "TXN-1001", description: "Insurance Premium", amount: "500.00", paymentType: "Cash/Cheque", paymentMethod: "Money", status: "Completed", mode: "Online", date: "May 18, 2026" },
  { id: 2, transactionId: "TXN-1002", description: "Notary Service", amount: "200.00", paymentType: "Card", paymentMethod: "Visa", status: "Completed", mode: "Online", date: "May 17, 2026" },
  { id: 3, transactionId: "TXN-1003", description: "Service Fee", amount: "150.00", paymentType: "Bank Transfer", paymentMethod: "ACH", status: "Pending", mode: "Online", date: "May 17, 2026" },
  { id: 4, transactionId: "TXN-1004", description: "Consultation", amount: "300.00", paymentType: "Cash", paymentMethod: "Cash", status: "Completed", mode: "Offline", date: "May 16, 2026" },
  { id: 5, transactionId: "TXN-1005", description: "Subscription", amount: "99.99", paymentType: "Digital", paymentMethod: "PayPal", status: "Completed", mode: "Online", date: "May 15, 2026" },
  { id: 6, transactionId: "TXN-1006", description: "Refund Process", amount: "750.00", paymentType: "Cash/Cheque", paymentMethod: "Money", status: "Refunded", mode: "Online", date: "May 14, 2026" },
];

const PaymentOverview = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 5;

  const filteredPayments = samplePayments.filter(p => 
    p.transactionId.toLowerCase().includes(searchTerm.toLowerCase()) ||
    p.description.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const totalPages = Math.ceil(filteredPayments.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const currentPayments = filteredPayments.slice(startIndex, startIndex + itemsPerPage);

  const getStatusStyle = (status: string) => {
    switch (status.toLowerCase()) {
      case 'completed': return "bg-emerald-50 text-emerald-600 border-emerald-100";
      case 'pending': return "bg-amber-50 text-amber-600 border-amber-100";
      case 'failed': return "bg-rose-50 text-rose-600 border-rose-100";
      case 'refunded': return "bg-blue-50 text-blue-600 border-blue-100";
      default: return "bg-gray-50 text-gray-600 border-gray-100";
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status.toLowerCase()) {
      case 'completed': return <CheckCircle2 size={14} />;
      case 'pending': return <Clock size={14} />;
      case 'failed': return <XCircle size={14} />;
      case 'refunded': return <RefreshCcw size={14} />;
      default: return null;
    }
  };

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
        {[
          { label: "Total Volume", value: "$45,230.00", color: "blue" },
          { label: "Completed", value: "342", color: "emerald" },
          { label: "Pending", value: "12", color: "amber" },
          { label: "Failed", value: "3", color: "rose" }
        ].map((stat, i) => (
          <div key={i} className="bg-white p-5 rounded-2xl border border-gray-100 shadow-sm">
            <p className="text-xs font-bold text-gray-400 uppercase tracking-wider">{stat.label}</p>
            <p className={`text-xl font-bold mt-1 text-gray-900`}>{stat.value}</p>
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
          <button className="flex items-center gap-2 px-4 py-2.5 bg-white border border-gray-200 rounded-xl text-gray-600 font-semibold hover:bg-gray-50 transition-all">
            <Filter size={18} />
            Filter
          </button>
        </div>

        <div className="overflow-x-auto">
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
              {currentPayments.map((p) => (
                <tr key={p.id} className="hover:bg-gray-50/50 transition-colors group">
                  <td className="px-6 py-4">
                    <div>
                      <p className="font-bold text-gray-900">{p.description}</p>
                      <p className="text-xs text-gray-500 flex items-center gap-1 mt-0.5 font-mono">
                        {p.transactionId} • {p.date}
                      </p>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <p className="font-bold text-gray-900">${p.amount}</p>
                    <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest mt-0.5">{p.mode}</p>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider border flex items-center gap-1.5 w-fit ${getStatusStyle(p.status)}`}>
                      {getStatusIcon(p.status)}
                      {p.status}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <p className="text-sm font-medium text-gray-600">{p.paymentMethod}</p>
                    <p className="text-xs text-gray-400">{p.paymentType}</p>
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
              ))}
            </tbody>
          </table>
        </div>

        <div className="p-6 border-t border-gray-50 flex items-center justify-between font-medium">
          <p className="text-sm text-gray-500">
            Showing <span className="text-gray-900">{startIndex + 1}-{Math.min(startIndex + itemsPerPage, filteredPayments.length)}</span> of {filteredPayments.length}
          </p>
          <div className="flex items-center gap-2">
            <button
              onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
              disabled={currentPage === 1}
              className="px-4 py-2 border border-gray-200 rounded-xl text-sm font-bold text-gray-600 hover:bg-gray-50 disabled:opacity-50 transition-all"
            >
              Previous
            </button>
            <button
              onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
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
