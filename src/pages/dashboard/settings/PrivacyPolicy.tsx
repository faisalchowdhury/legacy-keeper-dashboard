import { useState, useEffect } from "react";
import { ShieldCheck, Edit3, Save, Info } from "lucide-react";
import { useGetPrivacyQuery, useUpdatePrivacyMutation } from "../../../redux/features/settings/settingsApi";
import { showSuccess, showError } from "../../../utils/toast";

const PrivacyPolicy = () => {
  const { data, isLoading } = useGetPrivacyQuery(undefined);
  const [updatePrivacy, { isLoading: isUpdating }] = useUpdatePrivacyMutation();

  const [isEditing, setIsEditing] = useState(false);
  const [tempPolicy, setTempPolicy] = useState("");

  const content = data?.data?.description || "";

  useEffect(() => {
    if (content) setTempPolicy(content);
  }, [content]);

  const handleEdit = () => {
    setTempPolicy(content);
    setIsEditing(true);
  };

  const handleSave = async () => {
    try {
      await updatePrivacy({ description: tempPolicy }).unwrap();
      setIsEditing(false);
      showSuccess("Privacy policy updated successfully!");
    } catch (err: any) {
      showError(err?.data?.message || "Failed to update.");
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <header className="flex justify-between items-end">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Privacy Policy</h1>
          <p className="text-gray-500 mt-1">Last updated: {data?.data?.updatedAt ? new Date(data.data.updatedAt).toLocaleDateString("en-US", { month: "long", year: "numeric" }) : "--"}</p>
        </div>
        {!isEditing && (
          <button onClick={handleEdit} className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition-colors font-medium shadow-sm">
            <Edit3 size={18} />
            Edit Policy
          </button>
        )}
      </header>

      <section className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="p-6 border-b border-gray-50 bg-gray-50/50 flex items-center gap-3">
          <div className="p-2 bg-emerald-50 rounded-lg text-emerald-600">
            <ShieldCheck size={20} />
          </div>
          <h2 className="text-lg font-semibold text-gray-800">Legal Content</h2>
        </div>

        <div className="p-8">
          {isLoading ? (
            <div className="space-y-4">
              {Array.from({ length: 4 }).map((_, i) => (
                <div key={i} className="h-5 bg-gray-100 rounded animate-pulse" style={{ width: `${90 - i * 10}%` }} />
              ))}
            </div>
          ) : !isEditing ? (
            <div className="prose prose-blue max-w-none">
              {content.split('\n').map((paragraph: string, index: number) => (
                <p key={index} className="text-gray-600 leading-relaxed mb-4">{paragraph}</p>
              ))}
            </div>
          ) : (
            <div className="space-y-6">
              <div className="flex items-start gap-3 p-4 bg-blue-50 border border-blue-100 rounded-xl text-blue-700 text-sm">
                <Info size={18} className="shrink-0 mt-0.5" />
                <p>You are currently editing the public privacy policy. Changes will be visible to all users immediately after saving.</p>
              </div>
              <textarea
                value={tempPolicy}
                onChange={(e) => setTempPolicy(e.target.value)}
                rows={15}
                className="w-full px-4 py-4 bg-gray-50 border border-gray-200 rounded-2xl focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all outline-none font-sans text-gray-700 leading-relaxed"
              />
              <div className="flex justify-end gap-3 pt-2">
                <button onClick={() => setIsEditing(false)} className="px-6 py-2.5 border border-gray-200 rounded-xl text-gray-600 hover:bg-gray-50 transition-colors font-medium">Cancel</button>
                <button onClick={handleSave} disabled={isUpdating} className="px-6 py-2.5 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition-colors font-medium flex items-center gap-2 disabled:opacity-60">
                  <Save size={18} />
                  {isUpdating ? "Saving..." : "Update Policy"}
                </button>
              </div>
            </div>
          )}
        </div>
      </section>

      {!isEditing && (
        <div className="p-6 bg-gray-900 rounded-2xl text-white flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-white/10 rounded-xl">
              <ShieldCheck size={24} className="text-blue-400" />
            </div>
            <div>
              <h3 className="font-semibold text-lg">Your data is safe with us</h3>
              <p className="text-gray-400 text-sm">We use industry-standard encryption to protect your information.</p>
            </div>
          </div>
          <button className="px-4 py-2 bg-white text-gray-900 rounded-xl font-medium text-sm hover:bg-gray-100 transition-colors">Learn More</button>
        </div>
      )}
    </div>
  );
};

export default PrivacyPolicy;
