import { useState } from "react";
import { Award, User, Coins, MessageSquare } from "lucide-react";
import { useGetUsersQuery } from "../../redux/features/users/usersApi";
import { useAdminAssignPointsMutation } from "../../redux/features/points/pointsApi";
import { showSuccess, showError } from "../../utils/toast";

const AssignPoints = () => {
  const { data: usersData, isLoading: usersLoading } = useGetUsersQuery({ page: 1, limit: 100 });
  const [assignPoints, { isLoading: isAssigning }] = useAdminAssignPointsMutation();

  const [selectedUser, setSelectedUser] = useState("");
  const [points, setPoints] = useState<number>(0);
  const [reason, setReason] = useState("");

  const users = usersData?.data || [];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedUser) {
      showError("Please select a user.");
      return;
    }
    if (points <= 0) {
      showError("Points must be greater than 0.");
      return;
    }
    if (!reason.trim()) {
      showError("Please enter a reason.");
      return;
    }

    try {
      await assignPoints({ userId: selectedUser, amount: points, reason }).unwrap();
      showSuccess(`${points} points assigned successfully!`);
      setSelectedUser("");
      setPoints(0);
      setReason("");
    } catch (err: any) {
      showError(err?.data?.message || "Failed to assign points.");
    }
  };

  return (
    <div className="max-w-2xl mx-auto space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <header>
        <h1 className="text-3xl font-bold text-gray-900 flex items-center gap-3">
          <Award className="text-blue-600" />
          Assign Reward Points
        </h1>
        <p className="text-gray-500 mt-1">Reward users for their activity and engagement.</p>
      </header>

      <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden">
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
                users.map((user: any) => (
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

      <div className="bg-blue-600 rounded-3xl p-8 text-white relative overflow-hidden">
        <div className="relative z-10 flex items-center justify-between">
          <div>
            <h3 className="text-xl font-bold">Quick Tip</h3>
            <p className="text-blue-100 mt-1 max-w-sm">Users with more points are more likely to stay active and refer new members.</p>
          </div>
          <Award size={48} className="text-white/20" />
        </div>
        <div className="absolute -bottom-4 -right-4 w-32 h-32 bg-white/10 rounded-full blur-2xl" />
      </div>
    </div>
  );
};

export default AssignPoints;
