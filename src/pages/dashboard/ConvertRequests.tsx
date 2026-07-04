import { useState } from "react";
import {
  ArrowRightLeft,
  Search,
  Filter,
  Eye,
  X,
  Mail,
  Phone,
  Wallet,
  Coins,
  Calendar,
  User,
} from "lucide-react";
import {
  useGetConvertRequestsQuery,
  useGetConvertRequestByIdQuery,
  useUpdateConvertRequestStatusMutation,
  type ConvertRequestStatus,
} from "../../redux/features/convertPoints/convertPointsApi";
import { showActionConfirm, showErrorAlert, showSuccessAlert } from "../../utils/toast";

const formatDate = (date: string) =>
  new Date(date).toLocaleString(undefined, {
    dateStyle: "medium",
    timeStyle: "short",
  });

const getStatusStyle = (status: string) => {
  switch (status) {
    case "approved":
      return "bg-emerald-50 text-emerald-600 border border-emerald-100";
    case "rejected":
      return "bg-rose-50 text-rose-600 border border-rose-100";
    default:
      return "bg-amber-50 text-amber-600 border border-amber-100";
  }
};

const ConvertRequests = () => {
  const [currentPage, setCurrentPage] = useState(1);
  const [statusFilter, setStatusFilter] = useState("");
  const [showFilter, setShowFilter] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const rowsPerPage = 10;

  const { data, isLoading, isFetching } = useGetConvertRequestsQuery({
    page: currentPage,
    limit: rowsPerPage,
    status: statusFilter,
  });

  const {
    data: detailData,
    isLoading: detailLoading,
    isFetching: detailFetching,
  } = useGetConvertRequestByIdQuery(selectedId!, { skip: !selectedId });

  const [updateStatus, { isLoading: isUpdating }] = useUpdateConvertRequestStatusMutation();

  const requests = data?.data?.requests || [];
  const pagination = data?.data?.pagination;
  const totalData = pagination?.totalData || 0;
  const totalPages = pagination?.totalPage || 1;
  const startIndex = (currentPage - 1) * rowsPerPage;
  const request = detailData?.data;

  const filteredRequests = requests.filter((item) => {
    if (!searchTerm.trim()) return true;
    const q = searchTerm.toLowerCase();
    return (
      item.email.toLowerCase().includes(q) ||
      item.solana_wallet_address.toLowerCase().includes(q) ||
      item.userId?.name?.toLowerCase().includes(q) ||
      item.userId?.email?.toLowerCase().includes(q)
    );
  });

  const handleStatusUpdate = async (status: ConvertRequestStatus) => {
    if (!selectedId || !request) return;

    const actionLabel = status === "approved" ? "Approve" : "Reject";
    const confirmed = await showActionConfirm(
      `${actionLabel} Request?`,
      `Are you sure you want to <strong>${status}</strong> this convert request for <strong>${request.amount.toLocaleString()}</strong> points?`,
      `Yes, ${actionLabel.toLowerCase()}`
    );

    if (!confirmed) return;

    try {
      const response = await updateStatus({ id: selectedId, status }).unwrap();
      await showSuccessAlert(response.message || `Request ${status} successfully.`);
    } catch (err: unknown) {
      const message =
        err && typeof err === "object" && "data" in err
          ? (err as { data?: { message?: string } }).data?.message
          : undefined;
      showErrorAlert("Failed to Update Status", message || "Something went wrong. Please try again.");
    }
  };

  const closeModal = () => setSelectedId(null);

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 flex items-center gap-3">
            <ArrowRightLeft className="text-blue-600" />
            Convert Requests
          </h1>
          <p className="text-gray-500 mt-1">Review and manage user point conversion requests.</p>
        </div>
      </div>

      <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="p-6 border-b border-gray-50 flex flex-col md:flex-row gap-4 justify-between">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
            <input
              type="text"
              placeholder="Search by name, email, or wallet..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 outline-none transition-all"
            />
          </div>
          <div className="flex items-center gap-2 relative">
            <button
              onClick={() => setShowFilter(!showFilter)}
              className="flex items-center gap-2 px-4 py-2.5 bg-white border border-gray-200 rounded-xl text-gray-600 font-semibold hover:bg-gray-50 transition-all"
            >
              <Filter size={18} />
              {statusFilter ? statusFilter.charAt(0).toUpperCase() + statusFilter.slice(1) : "All Status"}
            </button>
            {showFilter && (
              <div className="absolute right-0 top-full mt-2 bg-white border border-gray-200 rounded-xl shadow-lg p-3 z-10 min-w-[160px]">
                {["", "pending", "approved", "rejected"].map((s) => (
                  <button
                    key={s || "all"}
                    onClick={() => {
                      setStatusFilter(s);
                      setShowFilter(false);
                      setCurrentPage(1);
                    }}
                    className={`block w-full text-left px-3 py-2 text-sm rounded-lg capitalize ${
                      statusFilter === s
                        ? "bg-blue-50 text-blue-600 font-semibold"
                        : "text-gray-600 hover:bg-gray-50"
                    }`}
                  >
                    {s || "All Status"}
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
                <th className="px-6 py-4 text-xs font-bold text-gray-400 uppercase tracking-wider">User</th>
                <th className="px-6 py-4 text-xs font-bold text-gray-400 uppercase tracking-wider">Wallet</th>
                <th className="px-6 py-4 text-xs font-bold text-gray-400 uppercase tracking-wider">Amount</th>
                <th className="px-6 py-4 text-xs font-bold text-gray-400 uppercase tracking-wider">Status</th>
                <th className="px-6 py-4 text-xs font-bold text-gray-400 uppercase tracking-wider">Requested</th>
                <th className="px-6 py-4 text-xs font-bold text-gray-400 uppercase tracking-wider text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {isLoading ? (
                Array.from({ length: 5 }).map((_, i) => (
                  <tr key={i}>
                    <td className="px-6 py-4"><div className="h-10 w-48 bg-gray-100 rounded-lg animate-pulse" /></td>
                    <td className="px-6 py-4"><div className="h-6 w-32 bg-gray-100 rounded-lg animate-pulse" /></td>
                    <td className="px-6 py-4"><div className="h-6 w-16 bg-gray-100 rounded-lg animate-pulse" /></td>
                    <td className="px-6 py-4"><div className="h-6 w-16 bg-gray-100 rounded-lg animate-pulse" /></td>
                    <td className="px-6 py-4"><div className="h-6 w-28 bg-gray-100 rounded-lg animate-pulse" /></td>
                    <td className="px-6 py-4"><div className="h-6 w-8 bg-gray-100 rounded-lg animate-pulse ml-auto" /></td>
                  </tr>
                ))
              ) : filteredRequests.length === 0 ? (
                <tr>
                  <td colSpan={6} className="px-6 py-12 text-center text-gray-400">
                    No convert requests found.
                  </td>
                </tr>
              ) : (
                filteredRequests.map((item) => (
                  <tr key={item._id} className="hover:bg-gray-50/50 transition-colors">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-gradient-to-br from-violet-500 to-purple-600 rounded-xl flex items-center justify-center text-white font-bold shrink-0">
                          {item.userId?.name?.charAt(0)?.toUpperCase() || item.email.charAt(0).toUpperCase()}
                        </div>
                        <div>
                          <p className="font-bold text-gray-900">{item.userId?.name || "Unknown User"}</p>
                          <p className="text-xs text-gray-500">{item.email}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <p className="text-sm text-gray-600 font-mono truncate max-w-[180px]" title={item.solana_wallet_address}>
                        {item.solana_wallet_address}
                      </p>
                    </td>
                    <td className="px-6 py-4">
                      <span className="inline-flex items-center gap-1 font-bold text-amber-600 bg-amber-50 px-3 py-1 rounded-lg border border-amber-100">
                        <Coins size={14} />
                        {item.amount.toLocaleString()}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider capitalize ${getStatusStyle(item.status)}`}>
                        {item.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-600">
                      {formatDate(item.createdAt)}
                    </td>
                    <td className="px-6 py-4 text-right">
                      <button
                        onClick={() => setSelectedId(item._id)}
                        className="p-2 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-all"
                        title="View details"
                      >
                        <Eye size={20} />
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        <div className="p-6 border-t border-gray-50 flex items-center justify-between">
          <p className="text-sm text-gray-500 font-medium">
            Showing <span className="text-gray-900">{totalData === 0 ? 0 : startIndex + 1}</span> to{" "}
            <span className="text-gray-900">{Math.min(startIndex + rowsPerPage, totalData)}</span> of{" "}
            <span className="text-gray-900">{totalData}</span> requests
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

      {selectedId && (
        <div className="fixed inset-0 bg-gray-900/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-3xl shadow-2xl max-w-lg w-full overflow-hidden animate-in zoom-in-95 duration-200">
            <div className="p-6 border-b border-gray-50 flex justify-between items-center bg-gray-50/50">
              <h2 className="text-lg font-bold text-gray-900">Convert Request Details</h2>
              <button onClick={closeModal} className="p-2 hover:bg-white rounded-xl transition-colors">
                <X size={20} className="text-gray-400" />
              </button>
            </div>

            {detailLoading || detailFetching ? (
              <div className="p-12 flex items-center justify-center">
                <div className="w-8 h-8 border-4 border-blue-200 border-t-blue-600 rounded-full animate-spin" />
              </div>
            ) : request ? (
              <>
                <div className="p-6 space-y-5">
                  <div className="flex items-center justify-between">
                    <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider capitalize ${getStatusStyle(request.status)}`}>
                      {request.status}
                    </span>
                    <span className="inline-flex items-center gap-1.5 font-bold text-amber-600 bg-amber-50 px-3 py-1.5 rounded-lg border border-amber-100">
                      <Coins size={16} />
                      {request.amount.toLocaleString()} points
                    </span>
                  </div>

                  <div className="space-y-3">
                    <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wider">User Information</h3>
                    {request.userId ? (
                      <div className="bg-gray-50 rounded-2xl p-4 space-y-2">
                        <div className="flex items-center gap-2 text-sm text-gray-700">
                          <User size={14} className="text-gray-400" />
                          <span className="font-semibold">{request.userId.name}</span>
                          <span className="text-gray-400 capitalize">({request.userId.role})</span>
                        </div>
                        <div className="flex items-center gap-2 text-sm text-gray-600">
                          <Mail size={14} className="text-gray-400" />
                          {request.userId.email}
                        </div>
                        <div className="flex items-center gap-2 text-sm text-gray-600">
                          <Phone size={14} className="text-gray-400" />
                          {request.userId.phone}
                        </div>
                      </div>
                    ) : (
                      <div className="bg-gray-50 rounded-2xl p-4 text-sm text-gray-500">No linked user account</div>
                    )}
                  </div>

                  <div className="space-y-3">
                    <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wider">Request Details</h3>
                    <div className="bg-gray-50 rounded-2xl p-4 space-y-2">
                      <div className="flex items-start gap-2 text-sm text-gray-600">
                        <Mail size={14} className="text-gray-400 mt-0.5 shrink-0" />
                        <div>
                          <p className="text-xs text-gray-400">Request Email</p>
                          <p>{request.email}</p>
                        </div>
                      </div>
                      <div className="flex items-start gap-2 text-sm text-gray-600">
                        <Wallet size={14} className="text-gray-400 mt-0.5 shrink-0" />
                        <div className="min-w-0">
                          <p className="text-xs text-gray-400">Solana Wallet</p>
                          <p className="font-mono break-all">{request.solana_wallet_address}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2 text-sm text-gray-600">
                        <Calendar size={14} className="text-gray-400" />
                        <div>
                          <p className="text-xs text-gray-400">Created</p>
                          <p>{formatDate(request.createdAt)}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2 text-sm text-gray-600">
                        <Calendar size={14} className="text-gray-400" />
                        <div>
                          <p className="text-xs text-gray-400">Last Updated</p>
                          <p>{formatDate(request.updatedAt)}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {request.status === "pending" && (
                  <div className="p-6 bg-gray-50/50 border-t border-gray-50 flex justify-end gap-3">
                    <button
                      onClick={() => handleStatusUpdate("rejected")}
                      disabled={isUpdating}
                      className="px-5 py-2.5 text-sm font-bold text-rose-600 bg-rose-50 border border-rose-100 rounded-xl hover:bg-rose-100 transition-all disabled:opacity-60"
                    >
                      Reject
                    </button>
                    <button
                      onClick={() => handleStatusUpdate("approved")}
                      disabled={isUpdating}
                      className="px-5 py-2.5 text-sm font-bold text-white bg-emerald-600 rounded-xl hover:bg-emerald-700 transition-all disabled:opacity-60"
                    >
                      {isUpdating ? "Updating..." : "Approve"}
                    </button>
                  </div>
                )}
              </>
            ) : (
              <div className="p-12 text-center text-gray-400">Failed to load request details.</div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default ConvertRequests;
