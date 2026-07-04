import { useState, useEffect } from "react";
import { Award, User, Coins, MessageSquare, Search, Mail, Phone } from "lucide-react";
import { useGetUsersQuery } from "../../redux/features/users/usersApi";
import {
  useAdminAssignPointsMutation,
  useGetUsersWithPointsQuery,
} from "../../redux/features/points/pointsApi";
import { showErrorAlert, showSuccessAlert } from "../../utils/toast";

const AssignPoints = () => {
  const { data: usersData, isLoading: usersLoading } = useGetUsersQuery({ page: 1, limit: 100 });
  const [assignPoints, { isLoading: isAssigning }] = useAdminAssignPointsMutation();

  const [selectedUser, setSelectedUser] = useState("");
  const [points, setPoints] = useState<number>(0);
  const [reason, setReason] = useState("");

  const [searchTerm, setSearchTerm] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const rowsPerPage = 10;

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(searchTerm);
      setCurrentPage(1);
    }, 400);
    return () => clearTimeout(timer);
  }, [searchTerm]);

  const {
    data: pointsData,
    isLoading: pointsLoading,
    isFetching: pointsFetching,
  } = useGetUsersWithPointsQuery({
    page: currentPage,
    limit: rowsPerPage,
    name: debouncedSearch,
  });

  const users = usersData?.data || [];
  const usersWithPoints = pointsData?.data || [];
  const pagination = pointsData?.pagination;
  const totalData = pagination?.totalData || 0;
  const totalPages = pagination?.totalPage || 1;
  const startIndex = (currentPage - 1) * rowsPerPage;

  const getStatusLabel = (user: { isDeleted?: boolean }) =>
    user.isDeleted ? "Deleted" : "Active";

  const getStatusStyle = (status: string) => {
    switch (status) {
      case "Active":
        return "bg-emerald-50 text-emerald-600 border border-emerald-100";
      case "Deleted":
        return "bg-rose-50 text-rose-600 border border-rose-100";
      default:
        return "bg-gray-50 text-gray-600 border border-gray-100";
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedUser) {
      showErrorAlert("Validation Error", "Please select a user.");
      return;
    }
    if (points <= 0) {
      showErrorAlert("Validation Error", "Points must be greater than 0.");
      return;
    }
    if (!reason.trim()) {
      showErrorAlert("Validation Error", "Please enter a reason.");
      return;
    }

    try {
      const response = await assignPoints({ userId: selectedUser, points, reason }).unwrap();
      const { user, previousPoints, assignedPoints, totalPoints, reason: assignedReason } = response.data;

      await showSuccessAlert(
        response.message,
        `<div class="text-left text-sm space-y-1">
          <p><strong>User:</strong> ${user.name} (${user.email})</p>
          <p><strong>Previous Points:</strong> ${previousPoints}</p>
          <p><strong>Assigned Points:</strong> ${assignedPoints}</p>
          <p><strong>Total Points:</strong> ${totalPoints}</p>
          <p><strong>Reason:</strong> ${assignedReason}</p>
        </div>`
      );

      setSelectedUser("");
      setPoints(0);
      setReason("");
    } catch (err: unknown) {
      const message =
        err && typeof err === "object" && "data" in err
          ? (err as { data?: { message?: string } }).data?.message
          : undefined;
      showErrorAlert("Failed to Assign Points", message || "Something went wrong. Please try again.");
    }
  };

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <header>
        <h1 className="text-3xl font-bold text-gray-900 flex items-center gap-3">
          <Award className="text-blue-600" />
          Assign Reward Points
        </h1>
        <p className="text-gray-500 mt-1">Reward users for their activity and engagement.</p>
      </header>

      <div className="max-w-2xl bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden">
        <form onSubmit={handleSubmit} className="p-8 space-y-6">
          <div className="space-y-2">
            <label className="text-sm font-semibold text-gray-700 flex items-center gap-2">
              <User size={16} className="text-gray-400" />
              Select User
            </label>
            <select
              value={selectedUser}
              onChange={(e) => setSelectedUser(e.target.value)}
              className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-2xl focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 outline-none transition-all"
              required
            >
              <option value="">-- Choose a user --</option>
              {usersLoading ? (
                <option disabled>Loading users...</option>
              ) : (
                users.map((user: { _id: string; name: string; email: string }) => (
                  <option key={user._id} value={user._id}>
                    {user.name} ({user.email})
                  </option>
                ))
              )}
            </select>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-semibold text-gray-700 flex items-center gap-2">
              <Coins size={16} className="text-gray-400" />
              Points Amount
            </label>
            <input
              type="number"
              value={points || ""}
              onChange={(e) => setPoints(Number(e.target.value))}
              className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-2xl focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 outline-none transition-all"
              placeholder="e.g. 500"
              min="1"
              required
            />
          </div>

          <div className="space-y-2">
            <label className="text-sm font-semibold text-gray-700 flex items-center gap-2">
              <MessageSquare size={16} className="text-gray-400" />
              Reason for Reward
            </label>
            <input
              type="text"
              value={reason}
              onChange={(e) => setReason(e.target.value)}
              className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-2xl focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 outline-none transition-all"
              placeholder="e.g. Referral bonus, Social share..."
              required
            />
          </div>

          <button
            type="submit"
            disabled={isAssigning}
            className="w-full py-4 bg-gray-900 text-white rounded-2xl font-bold hover:bg-gray-800 transition-all shadow-lg shadow-gray-200 disabled:opacity-60"
          >
            {isAssigning ? "Assigning..." : "Assign Points Now"}
          </button>
        </form>
      </div>

      <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="p-6 border-b border-gray-50 flex flex-col md:flex-row gap-4 justify-between items-start md:items-center">
          <div>
            <h2 className="text-xl font-bold text-gray-900">Users with Points</h2>
            <p className="text-sm text-gray-500 mt-0.5">Overview of all users and their reward point balances.</p>
          </div>
          <div className="relative w-full md:max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
            <input
              type="text"
              placeholder="Search by name or email..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 outline-none transition-all"
            />
          </div>
        </div>

        <div className="overflow-x-auto relative">
          {pointsFetching && !pointsLoading && (
            <div className="absolute inset-0 bg-white/60 z-10 flex items-center justify-center">
              <div className="w-7 h-7 border-4 border-blue-200 border-t-blue-600 rounded-full animate-spin" />
            </div>
          )}
          <table className="w-full text-left border-collapse">
            <thead className="bg-gray-50/50">
              <tr>
                <th className="px-6 py-4 text-xs font-bold text-gray-400 uppercase tracking-wider">User</th>
                <th className="px-6 py-4 text-xs font-bold text-gray-400 uppercase tracking-wider">Contact</th>
                <th className="px-6 py-4 text-xs font-bold text-gray-400 uppercase tracking-wider">Points</th>
                <th className="px-6 py-4 text-xs font-bold text-gray-400 uppercase tracking-wider">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {pointsLoading ? (
                Array.from({ length: 5 }).map((_, i) => (
                  <tr key={i}>
                    <td className="px-6 py-4"><div className="h-10 w-48 bg-gray-100 rounded-lg animate-pulse" /></td>
                    <td className="px-6 py-4"><div className="h-10 w-40 bg-gray-100 rounded-lg animate-pulse" /></td>
                    <td className="px-6 py-4"><div className="h-6 w-16 bg-gray-100 rounded-lg animate-pulse" /></td>
                    <td className="px-6 py-4"><div className="h-6 w-16 bg-gray-100 rounded-lg animate-pulse" /></td>
                  </tr>
                ))
              ) : usersWithPoints.length === 0 ? (
                <tr>
                  <td colSpan={4} className="px-6 py-12 text-center text-gray-400">
                    No users with points found.
                  </td>
                </tr>
              ) : (
                usersWithPoints.map((user) => {
                  const status = getStatusLabel(user);
                  return (
                    <tr key={user._id} className="hover:bg-gray-50/50 transition-colors">
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 bg-gradient-to-br from-amber-400 to-orange-500 rounded-xl flex items-center justify-center text-white font-bold shrink-0">
                            {user.name?.charAt(0)?.toUpperCase() || "?"}
                          </div>
                          <div>
                            <p className="font-bold text-gray-900">{user.name}</p>
                            <p className="text-xs text-gray-500 capitalize">{user.role || "user"}</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <div className="space-y-1">
                          <div className="flex items-center gap-2 text-sm text-gray-600">
                            <Mail size={14} className="text-gray-400" />
                            {user.email}
                          </div>
                          <div className="flex items-center gap-2 text-sm text-gray-600">
                            <Phone size={14} className="text-gray-400" />
                            {user.phone || "N/A"}
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <span className="inline-flex items-center gap-1.5 font-bold text-amber-600 bg-amber-50 px-3 py-1 rounded-lg border border-amber-100">
                          <Coins size={14} />
                          {user.availablePoints?.toLocaleString() ?? 0}
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${getStatusStyle(status)}`}>
                          {status}
                        </span>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>

        <div className="p-6 border-t border-gray-50 flex items-center justify-between">
          <p className="text-sm text-gray-500 font-medium">
            Showing <span className="text-gray-900">{totalData === 0 ? 0 : startIndex + 1}</span> to{" "}
            <span className="text-gray-900">{Math.min(startIndex + rowsPerPage, totalData)}</span> of{" "}
            <span className="text-gray-900">{totalData}</span> users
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

export default AssignPoints;
