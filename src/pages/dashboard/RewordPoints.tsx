import { useState } from "react";
import { Share2, CheckCircle2, MoreHorizontal, Instagram, Facebook, Twitter, MessageCircle, ExternalLink } from "lucide-react";

interface RewardPoint {
  id: number;
  platform: string;
  pointsReward: string;
  status: string;
}

const sampleRewards: RewardPoint[] = [
  { id: 1, platform: "WhatsApp", pointsReward: "+500", status: "Active" },
  { id: 2, platform: "Facebook", pointsReward: "+500", status: "Active" },
  { id: 3, platform: "Twitter/X", pointsReward: "+500", status: "Active" },
  { id: 4, platform: "Instagram", pointsReward: "+500", status: "Active" },
  { id: 5, platform: "LinkedIn", pointsReward: "+500", status: "Active" },
  { id: 6, platform: "TikTok", pointsReward: "+500", status: "Active" },
];

const RewardPoints = () => {
  const [rewards] = useState<RewardPoint[]>(sampleRewards);
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 5;

  const totalPages = Math.ceil(rewards.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const currentRewards = rewards.slice(startIndex, startIndex + itemsPerPage);

  const getPlatformIcon = (platform: string) => {
    switch (platform.toLowerCase()) {
      case 'whatsapp': return <MessageCircle className="text-emerald-500" />;
      case 'facebook': return <Facebook className="text-blue-600" />;
      case 'twitter/x': return <Twitter className="text-sky-500" />;
      case 'instagram': return <Instagram className="text-pink-600" />;
      default: return <Share2 className="text-gray-400" />;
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
            <p className="text-sm font-bold text-gray-900">+500 Points</p>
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
              {currentRewards.map((reward) => (
                <tr key={reward.id} className="hover:bg-gray-50/50 transition-colors group">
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
                      {reward.pointsReward}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <span className="px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider bg-blue-50 text-blue-600 border border-blue-100">
                      {reward.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <div className="flex justify-end gap-2">
                      <button className="p-2 text-gray-400 hover:text-emerald-600 hover:bg-emerald-50 rounded-xl transition-all" title="Verified">
                        <CheckCircle2 size={18} />
                      </button>
                      <button className="p-2 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-xl transition-all">
                        <ExternalLink size={18} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="p-6 border-t border-gray-50 flex items-center justify-between">
          <p className="text-sm text-gray-500 font-medium">
            Page <span className="text-gray-900">{currentPage}</span> of <span className="text-gray-900">{totalPages}</span>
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

export default RewardPoints;
