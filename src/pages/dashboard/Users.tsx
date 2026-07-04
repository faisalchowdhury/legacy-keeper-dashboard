import { useState, useEffect, useRef } from "react";
import { Search, Filter, MoreHorizontal, UserPlus, Mail, Phone, MapPin, Trash2 } from "lucide-react";
import { useGetUsersQuery, useDeleteAccountMutation } from "../../redux/features/users/usersApi";
import { showDeleteConfirm, showErrorAlert, showSuccessAlert } from "../../utils/toast";

interface UserRow {
  _id: string;
  name: string;
  email: string;
  phone?: string;
  address?: string;
  role?: string;
  isDeleted?: boolean;
}

const Users = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [roleFilter, setRoleFilter] = useState("");
  const [showFilter, setShowFilter] = useState(false);
  const [activeMenuId, setActiveMenuId] = useState<string | null>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  const rowsPerPage = 10;

  const [deleteAccount, { isLoading: isDeleting }] = useDeleteAccountMutation();

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(searchTerm);
      setCurrentPage(1);
    }, 400);
    return () => clearTimeout(timer);
  }, [searchTerm]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setActiveMenuId(null);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const { data, isLoading, isFetching } = useGetUsersQuery({
    page: currentPage,
    limit: rowsPerPage,
    name: debouncedSearch,
    role: roleFilter,
  });

  const users = data?.data || [];
  const pagination = data?.pagination;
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

  const handleDeleteUser = async (user: UserRow) => {
    setActiveMenuId(null);

    if (user.isDeleted) {
      showErrorAlert("Already Deleted", "This user account has already been deleted.");
      return;
    }

    const confirmed = await showDeleteConfirm(
      "Delete User Account?",
      `Are you sure you want to delete <strong>${user.name}</strong> (${user.email})?<br/><span class="text-sm text-gray-500">This action cannot be undone.</span>`
    );

    if (!confirmed) return;

    try {
      const response = await deleteAccount(user._id).unwrap();
      await showSuccessAlert(response.message || "User deleted successfully.");
    } catch (err: unknown) {
      const message =
        err && typeof err === "object" && "data" in err
          ? (err as { data?: { message?: string } }).data?.message
          : undefined;
      showErrorAlert("Failed to Delete User", message || "Something went wrong. Please try again.");
    }
  };

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">User Management</h1>
          <p className="text-gray-500 mt-1">Manage and monitor all registered users in the platform.</p>
        </div>
        <button className="flex items-center gap-2 px-5 py-2.5 bg-blue-600 text-white rounded-xl font-bold hover:bg-blue-700 transition-all shadow-lg shadow-blue-200">
          <UserPlus size={18} />
          Add New User
        </button>
      </div>

      <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="p-6 border-b border-gray-50 flex flex-col md:flex-row gap-4 justify-between">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
            <input
              type="text"
              placeholder="Search by name or email..."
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
              Filter
            </button>
            {showFilter && (
              <div className="absolute right-0 top-full mt-2 bg-white border border-gray-200 rounded-xl shadow-lg p-3 z-10 min-w-[160px]">
                {["", "user", "executor", "authorizer"].map((r) => (
                  <button
                    key={r}
                    onClick={() => { setRoleFilter(r); setShowFilter(false); setCurrentPage(1); }}
                    className={`block w-full text-left px-3 py-2 text-sm rounded-lg ${roleFilter === r ? "bg-blue-50 text-blue-600 font-semibold" : "text-gray-600 hover:bg-gray-50"}`}
                  >
                    {r ? r.charAt(0).toUpperCase() + r.slice(1) : "All Roles"}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>

        <div className="overflow-x-auto relative">
          {isFetching && (
            <div className="absolute inset-0 bg-white/60 z-10 flex items-center justify-center">
              <div className="w-7 h-7 border-4 border-blue-200 border-t-blue-600 rounded-full animate-spin" />
            </div>
          )}
          <table className="w-full text-left border-collapse">
            <thead className="bg-gray-50/50">
              <tr>
                <th className="px-6 py-4 text-xs font-bold text-gray-400 uppercase tracking-wider">User</th>
                <th className="px-6 py-4 text-xs font-bold text-gray-400 uppercase tracking-wider">Contact</th>
                <th className="px-6 py-4 text-xs font-bold text-gray-400 uppercase tracking-wider">Location</th>
                <th className="px-6 py-4 text-xs font-bold text-gray-400 uppercase tracking-wider">Status</th>
                <th className="px-6 py-4 text-xs font-bold text-gray-400 uppercase tracking-wider text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {isLoading ? (
                Array.from({ length: 5 }).map((_, i) => (
                  <tr key={i}>
                    <td className="px-6 py-4"><div className="h-10 w-48 bg-gray-100 rounded-lg animate-pulse" /></td>
                    <td className="px-6 py-4"><div className="h-10 w-40 bg-gray-100 rounded-lg animate-pulse" /></td>
                    <td className="px-6 py-4"><div className="h-6 w-28 bg-gray-100 rounded-lg animate-pulse" /></td>
                    <td className="px-6 py-4"><div className="h-6 w-16 bg-gray-100 rounded-lg animate-pulse" /></td>
                    <td className="px-6 py-4"><div className="h-6 w-8 bg-gray-100 rounded-lg animate-pulse ml-auto" /></td>
                  </tr>
                ))
              ) : users.length === 0 ? (
                <tr>
                  <td colSpan={5} className="px-6 py-12 text-center text-gray-400">
                    No users found.
                  </td>
                </tr>
              ) : (
                users.map((user: UserRow) => {
                  const status = getStatusLabel(user);
                  return (
                    <tr key={user._id} className="hover:bg-gray-50/50 transition-colors group">
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-xl flex items-center justify-center text-white font-bold shrink-0">
                            {user.name?.charAt(0)?.toUpperCase() || "?"}
                          </div>
                          <div>
                            <p className="font-bold text-gray-900">{user.name}</p>
                            <p className="text-xs text-gray-500">{user.role}</p>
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
                        <div className="flex items-center gap-2 text-sm text-gray-600">
                          <MapPin size={14} className="text-gray-400" />
                          {user.address || "N/A"}
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${getStatusStyle(status)}`}>
                          {status}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-right">
                        <div className="relative inline-block" ref={activeMenuId === user._id ? menuRef : undefined}>
                          <button
                            onClick={() => setActiveMenuId(activeMenuId === user._id ? null : user._id)}
                            disabled={isDeleting}
                            className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg transition-all disabled:opacity-50"
                          >
                            <MoreHorizontal size={20} />
                          </button>
                          {activeMenuId === user._id && (
                            <div className="absolute right-0 top-full mt-1 bg-white border border-gray-200 rounded-xl shadow-lg py-1 z-20 min-w-[160px]">
                              <button
                                onClick={() => handleDeleteUser(user)}
                                disabled={user.isDeleted || isDeleting}
                                className="flex w-full items-center gap-2 px-4 py-2.5 text-sm text-rose-600 hover:bg-rose-50 transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
                              >
                                <Trash2 size={16} />
                                Delete User
                              </button>
                            </div>
                          )}
                        </div>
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
            Showing <span className="text-gray-900">{totalData === 0 ? 0 : startIndex + 1}</span> to <span className="text-gray-900">{Math.min(startIndex + rowsPerPage, totalData)}</span> of <span className="text-gray-900">{totalData}</span> users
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

export default Users;
