import { useState } from "react";
import { Award, User, Coins, MessageSquare, Check, X } from "lucide-react";

interface UserInfo {
  id: number;
  name: string;
  email: string;
}

const sampleUsers: UserInfo[] = [
  { id: 1, name: "Cameron Williamson", email: "cameron@example.com" },
  { id: 2, name: "Darlene Robertson", email: "darlene@example.com" },
  { id: 3, name: "Kristin Watson", email: "kristin@example.com" },
  { id: 4, name: "Ronald Richards", email: "ronald@example.com" },
  { id: 5, name: "Bessie Cooper", email: "bessie@example.com" },
];

const AssignPoints = () => {
  const [selectedUser, setSelectedUser] = useState<number | "">("");
  const [points, setPoints] = useState<number>(0);
  const [reason, setReason] = useState<string>("");
  const [message, setMessage] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedUser) {
      setMessage({ type: "error", text: "Please select a user." });
      return;
    }
    if (points <= 0) {
      setMessage({ type: "error", text: "Points must be greater than 0." });
      return;
    }
    if (!reason.trim()) {
      setMessage({ type: "error", text: "Please enter a reason." });
      return;
    }

    setMessage({
      type: "success",
      text: `${points} points assigned successfully!`,
    });

    setSelectedUser("");
    setPoints(0);
    setReason("");
    setTimeout(() => setMessage(null), 3000);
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
              onChange={(e) => setSelectedUser(e.target.value === "" ? "" : Number(e.target.value))}
              className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-2xl focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 outline-none transition-all"
              required
            >
              <option value="">-- Choose a user --</option>
              {sampleUsers.map((user) => (
                <option key={user.id} value={user.id}>
                  {user.name} ({user.email})
                </option>
              ))}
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

          {message && (
            <div
              className={`p-4 rounded-2xl flex items-center gap-3 text-sm animate-in fade-in zoom-in-95 duration-200 ${
                message.type === "success"
                  ? "bg-emerald-50 text-emerald-700 border border-emerald-100"
                  : "bg-rose-50 text-rose-700 border border-rose-100"
              }`}
            >
              {message.type === "success" ? <Check size={18} /> : <X size={18} />}
              {message.text}
            </div>
          )}

          <button
            type="submit"
            className="w-full py-4 bg-gray-900 text-white rounded-2xl font-bold hover:bg-gray-800 transition-all shadow-lg shadow-gray-200"
          >
            Assign Points Now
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
