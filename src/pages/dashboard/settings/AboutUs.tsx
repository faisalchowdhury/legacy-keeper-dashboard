import { useState, useEffect } from "react";
import { Info, Edit3, Save, Globe, Users, Award } from "lucide-react";
import { useGetAboutQuery, useUpdateAboutMutation } from "../../../redux/features/settings/settingsApi";
import { showSuccess, showError } from "../../../utils/toast";

const AboutUs = () => {
  const { data, isLoading } = useGetAboutQuery(undefined);
  const [updateAbout, { isLoading: isUpdating }] = useUpdateAboutMutation();

  const [isEditing, setIsEditing] = useState(false);
  const [tempAbout, setTempAbout] = useState("");
  const [tempStats, setTempStats] = useState({ countriesServed: 0, activeUsers: "", industryAwards: 0 });

  const about = data?.data;
  const content = about?.description || "";

  useEffect(() => {
    if (about) {
      setTempAbout(about.description || "");
      setTempStats({
        countriesServed: about.countriesServed ?? 15,
        activeUsers: about.activeUsers ?? "50k+",
        industryAwards: about.industryAwards ?? 12,
      });
    }
  }, [about]);

  const handleEdit = () => {
    setTempAbout(content);
    if (about) {
      setTempStats({
        countriesServed: about.countriesServed ?? 15,
        activeUsers: about.activeUsers ?? "50k+",
        industryAwards: about.industryAwards ?? 12,
      });
    }
    setIsEditing(true);
  };

  const handleSave = async () => {
    try {
      await updateAbout({
        description: tempAbout,
        countriesServed: tempStats.countriesServed,
        activeUsers: tempStats.activeUsers,
        industryAwards: tempStats.industryAwards,
      }).unwrap();
      setIsEditing(false);
      showSuccess("About us updated successfully!");
    } catch (err: any) {
      showError(err?.data?.message || "Failed to update.");
    }
  };

  const statsData = [
    {
      icon: <Globe size={24} />,
      value: about?.countriesServed ?? "--",
      suffix: "+",
      label: "Countries Served",
      bg: "bg-blue-50",
      border: "border-blue-100",
      iconBg: "bg-blue-600",
      shadow: "shadow-blue-200",
      textColor: "text-blue-600",
    },
    {
      icon: <Users size={24} />,
      value: about?.activeUsers ?? "--",
      suffix: "",
      label: "Active Users",
      bg: "bg-emerald-50",
      border: "border-emerald-100",
      iconBg: "bg-emerald-600",
      shadow: "shadow-emerald-200",
      textColor: "text-emerald-600",
    },
    {
      icon: <Award size={24} />,
      value: about?.industryAwards ?? "--",
      suffix: "",
      label: "Industry Awards",
      bg: "bg-amber-50",
      border: "border-amber-100",
      iconBg: "bg-amber-600",
      shadow: "shadow-amber-200",
      textColor: "text-amber-600",
    },
  ];

  return (
    <div className="max-w-4xl mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <header className="flex justify-between items-end">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">About Legacy Keeper</h1>
          <p className="text-gray-500 mt-1">Our mission and story.</p>
        </div>
        {!isEditing && (
          <button onClick={handleEdit} className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition-colors font-medium shadow-sm">
            <Edit3 size={18} />
            Edit Content
          </button>
        )}
      </header>

      <section className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="p-6 border-b border-gray-50 bg-gray-50/50 flex items-center gap-3">
          <div className="p-2 bg-purple-50 rounded-lg text-purple-600">
            <Info size={20} />
          </div>
          <h2 className="text-lg font-semibold text-gray-800">Company Overview</h2>
        </div>

        <div className="p-8">
          {isLoading ? (
            <div className="space-y-4">
              {Array.from({ length: 4 }).map((_, i) => (
                <div key={i} className="h-5 bg-gray-100 rounded animate-pulse" style={{ width: `${90 - i * 10}%` }} />
              ))}
            </div>
          ) : !isEditing ? (
            <div className="prose prose-purple max-w-none">
              {content.split('\n').map((paragraph: string, index: number) => (
                <p key={index} className="text-gray-600 leading-relaxed mb-4 text-lg">{paragraph}</p>
              ))}
            </div>
          ) : (
            <div className="space-y-6">
              <textarea
                value={tempAbout}
                onChange={(e) => setTempAbout(e.target.value)}
                rows={10}
                className="w-full px-4 py-4 bg-gray-50 border border-gray-200 rounded-2xl focus:ring-2 focus:ring-purple-500/20 focus:border-purple-500 transition-all outline-none font-sans text-gray-700 leading-relaxed"
                placeholder="Tell your story..."
              />

              <div>
                <h3 className="text-sm font-semibold text-gray-700 mb-3">Stats Cards</h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="space-y-1">
                    <label className="text-xs font-medium text-gray-500">Countries Served</label>
                    <input
                      type="number"
                      value={tempStats.countriesServed}
                      onChange={(e) => setTempStats({ ...tempStats, countriesServed: Number(e.target.value) })}
                      className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-purple-500/20 focus:border-purple-500 outline-none"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-xs font-medium text-gray-500">Active Users (text)</label>
                    <input
                      type="text"
                      value={tempStats.activeUsers}
                      onChange={(e) => setTempStats({ ...tempStats, activeUsers: e.target.value })}
                      placeholder="e.g. 50k+"
                      className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-purple-500/20 focus:border-purple-500 outline-none"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-xs font-medium text-gray-500">Industry Awards</label>
                    <input
                      type="number"
                      value={tempStats.industryAwards}
                      onChange={(e) => setTempStats({ ...tempStats, industryAwards: Number(e.target.value) })}
                      className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-purple-500/20 focus:border-purple-500 outline-none"
                    />
                  </div>
                </div>
              </div>

              <div className="flex justify-end gap-3 pt-2">
                <button onClick={() => setIsEditing(false)} className="px-6 py-2.5 border border-gray-200 rounded-xl text-gray-600 hover:bg-gray-50 transition-colors font-medium">Cancel</button>
                <button onClick={handleSave} disabled={isUpdating} className="px-6 py-2.5 bg-purple-600 text-white rounded-xl hover:bg-purple-700 transition-colors font-medium flex items-center gap-2 disabled:opacity-60">
                  <Save size={18} />
                  {isUpdating ? "Saving..." : "Update Story"}
                </button>
              </div>
            </div>
          )}
        </div>
      </section>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-4">
        {statsData.map((stat, i) => (
          <div key={i} className={`text-center p-6 ${stat.bg} rounded-3xl border ${stat.border}`}>
            <div className={`w-12 h-12 ${stat.iconBg} text-white rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg ${stat.shadow}`}>
              {stat.icon}
            </div>
            {isLoading ? (
              <div className="h-9 w-16 bg-gray-200 rounded-lg animate-pulse mx-auto mb-1" />
            ) : (
              <h4 className="text-3xl font-bold text-gray-900 mb-1">
                {stat.value}{stat.suffix}
              </h4>
            )}
            <p className={`${stat.textColor} font-medium`}>{stat.label}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AboutUs;
