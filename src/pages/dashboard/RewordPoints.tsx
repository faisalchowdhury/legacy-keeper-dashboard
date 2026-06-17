import { useState } from "react";
import { Share2, CheckCircle2, Instagram, Facebook, Twitter, MessageCircle, ExternalLink, X, Edit2 } from "lucide-react";
import { useGetRewardConfigsQuery, useUpdateRewardConfigMutation } from "../../redux/features/rewardConfig/rewardConfigApi";

const RewardPoints = () => {
  const { data, isLoading } = useGetRewardConfigsQuery(undefined);
  const [updateConfig, { isLoading: isUpdating }] = useUpdateRewardConfigMutation();

  const [currentPage, setCurrentPage] = useState(1);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editPoints, setEditPoints] = useState<number>(0);
  const itemsPerPage = 5;

  const rewards = data?.data || [];
  const totalPages = Math.max(1, Math.ceil(rewards.length / itemsPerPage));
  const startIndex = (currentPage - 1) * itemsPerPage;
  const currentRewards = rewards.slice(startIndex, startIndex + itemsPerPage);

  const defaultReward = rewards.length > 0
    ? Math.max(...rewards.map((r: any) => r.pointsReward))
    : 500;

  const getPlatformIcon = (platform: string) => {
    switch (platform.toLowerCase()) {
      case "whatsapp": return <MessageCircle className="text-emerald-500" />;
      case "facebook": return <Facebook className="text-blue-600" />;
      case "twitter/x": return <Twitter className="text-sky-500" />;
      case "instagram": return <Instagram className="text-pink-600" />;
      default: return <Share2 className="text-gray-400" />;
    }
  };

  const handleToggleStatus = async (item: any) => {
    const newStatus = item.status === "active" ? "inactive" : "active";
    await updateConfig({ id: item._id, data: { status: newStatus } });
  };

  const openEdit = (item: any) => {
    setEditingId(item._id);
    setEditPoints(item.pointsReward);
  };

  const handleSaveEdit = async () => {
    if (editingId) {
      await updateConfig({ id: editingId, data: { pointsReward: editPoints } });
      setEditingId(null);
    }
  };

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Reward Points</h1>
          <p className="text-gray-500 mt-1">Configure automated point rewards for social sharing and platform activity.</p>
        </div>
        <div className="flex items-center gap-3 p-1 bg-gray-100 rounded-2xl border border-gray-200">
          <div className="px-4 py-2 bg-white rounded-xl shadow-sm">
            <p className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">Default Reward</p>
            <p className="text-sm font-bold text-gray-900">+{defaultReward} Points</p>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead className="bg-gray-50/50">
              <tr>
                <th className="px-6 py-4 text-xs font-bold text-gray-400 uppercase tracking-wider">Platform</th>
                <th className="px-6 py-4 text-xs font-bold text-gray-400 uppercase tracking-wider">Reward Amount</th>
                <th className="px-6 py-4 text-xs font-bold text-gray-400 uppercase tracking-wider">Status</th>
                <th className="px-6 py-4 text-xs font-bold text-gray-400 uppercase tracking-wider text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {isLoading ? (
                Array.from({ length: 5 }).map((_, i) => (
                  <tr key={i}>
                    <td className="px-6 py-4"><div className="h-8 w-32 bg-gray-100 rounded-lg animate-pulse" /></td>
                    <td className="px-6 py-4"><div className="h-6 w-16 bg-gray-100 rounded-lg animate-pulse" /></td>
                    <td className="px-6 py-4"><div className="h-6 w-16 bg-gray-100 rounded-lg animate-pulse" /></td>
                    <td className="px-6 py-4"><div className="h-6 w-16 bg-gray-100 rounded-lg animate-pulse ml-auto" /></td>
                  </tr>
                ))
              ) : currentRewards.length === 0 ? (
                <tr>
                  <td colSpan={4} className="px-6 py-12 text-center text-gray-400">No reward configs found.</td>
                </tr>
              ) : (
                currentRewards.map((reward: any) => (
                  <tr key={reward._id} className="hover:bg-gray-50/50 transition-colors group">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="p-2.5 bg-gray-50 rounded-xl group-hover:bg-white transition-colors">
                          {getPlatformIcon(reward.platform)}
                        </div>
                        <p className="font-bold text-gray-900">{reward.platform}</p>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span className="font-bold text-emerald-600 bg-emerald-50 px-3 py-1 rounded-lg border border-emerald-100">
                        +{reward.pointsReward}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                        reward.status === "active"
                          ? "bg-blue-50 text-blue-600 border border-blue-100"
                          : "bg-gray-100 text-gray-400 border border-gray-200"
                      }`}>
                        {reward.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <div className="flex justify-end gap-2">
                        <button
                          onClick={() => handleToggleStatus(reward)}
                          className="p-2 text-gray-400 hover:text-emerald-600 hover:bg-emerald-50 rounded-xl transition-all"
                          title={reward.status === "active" ? "Deactivate" : "Activate"}
                        >
                          <CheckCircle2 size={18} />
                        </button>
                        <button
                          onClick={() => openEdit(reward)}
                          className="p-2 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-xl transition-all"
                          title="Edit points"
                        >
                          <ExternalLink size={18} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        <div className="p-6 border-t border-gray-50 flex items-center justify-between">
          <p className="text-sm text-gray-500 font-medium">
            Page <span className="text-gray-900">{currentPage}</span> of <span className="text-gray-900">{totalPages}</span>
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

      {/* Edit Modal */}
      {editingId && (
        <div className="fixed inset-0 bg-gray-900/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-3xl shadow-2xl max-w-sm w-full overflow-hidden animate-in zoom-in-95 duration-200">
            <div className="p-6 border-b border-gray-50 flex justify-between items-center bg-gray-50/50">
              <h2 className="text-lg font-bold text-gray-900">Edit Reward Points</h2>
              <button onClick={() => setEditingId(null)} className="p-2 hover:bg-white rounded-xl transition-colors">
                <X size={20} className="text-gray-400" />
              </button>
            </div>
            <div className="p-6 space-y-4">
              <div className="space-y-1">
                <label className="text-sm font-semibold text-gray-700">Points Amount</label>
                <input
                  type="number"
                  value={editPoints}
                  onChange={(e) => setEditPoints(Number(e.target.value))}
                  min="1"
                  className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 outline-none"
                />
              </div>
            </div>
            <div className="p-6 bg-gray-50/50 border-t border-gray-50 flex justify-end gap-3">
              <button onClick={() => setEditingId(null)} className="px-6 py-2.5 text-sm font-bold text-gray-600">Cancel</button>
              <button
                onClick={handleSaveEdit}
                disabled={isUpdating}
                className="px-6 py-2.5 bg-blue-600 text-white rounded-xl font-bold hover:bg-blue-700 transition-all disabled:opacity-60"
              >
                {isUpdating ? "Saving..." : "Save"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default RewardPoints;
