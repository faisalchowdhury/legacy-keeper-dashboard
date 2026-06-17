import { useState, useEffect } from "react";
import { FileText, Edit3, Save, Info } from "lucide-react";
import { useGetTermsQuery, useUpdateTermsMutation } from "../../../redux/features/settings/settingsApi";
import { showSuccess, showError } from "../../../utils/toast";

const TermsConditions = () => {
  const { data, isLoading } = useGetTermsQuery(undefined);
  const [updateTerms, { isLoading: isUpdating }] = useUpdateTermsMutation();

  const [isEditing, setIsEditing] = useState(false);
  const [tempTerms, setTempTerms] = useState("");

  const content = data?.data?.description || "";

  useEffect(() => {
    if (content) setTempTerms(content);
  }, [content]);

  const handleEdit = () => {
    setTempTerms(content);
    setIsEditing(true);
  };

  const handleSave = async () => {
    try {
      await updateTerms({ description: tempTerms }).unwrap();
      setIsEditing(false);
      showSuccess("Terms updated successfully!");
    } catch (err: any) {
      showError(err?.data?.message || "Failed to update.");
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <header className="flex justify-between items-end">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Terms & Conditions</h1>
          <p className="text-gray-500 mt-1">Version 2.4 • Updated {data?.data?.updatedAt ? new Date(data.data.updatedAt).toLocaleDateString("en-US", { month: "long", year: "numeric" }) : "--"}</p>
        </div>
        {!isEditing && (
          <button onClick={handleEdit} className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition-colors font-medium shadow-sm">
            <Edit3 size={18} />
            Edit Terms
          </button>
        )}
      </header>

      <section className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="p-6 border-b border-gray-50 bg-gray-50/50 flex items-center gap-3">
          <div className="p-2 bg-blue-50 rounded-lg text-blue-600">
            <FileText size={20} />
          </div>
          <h2 className="text-lg font-semibold text-gray-800">Usage Agreement</h2>
        </div>

        <div className="p-8">
          {isLoading ? (
            <div className="space-y-4">
              {Array.from({ length: 5 }).map((_, i) => (
                <div key={i} className="h-5 bg-gray-100 rounded animate-pulse" style={{ width: `${95 - i * 8}%` }} />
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
                <p>Ensure that all legal changes are reviewed by your legal department before publishing.</p>
              </div>
              <textarea
                value={tempTerms}
                onChange={(e) => setTempTerms(e.target.value)}
                rows={15}
                className="w-full px-4 py-4 bg-gray-50 border border-gray-200 rounded-2xl focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all outline-none font-sans text-gray-700 leading-relaxed"
              />
              <div className="flex justify-end gap-3 pt-2">
                <button onClick={() => setIsEditing(false)} className="px-6 py-2.5 border border-gray-200 rounded-xl text-gray-600 hover:bg-gray-50 transition-colors font-medium">Cancel</button>
                <button onClick={handleSave} disabled={isUpdating} className="px-6 py-2.5 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition-colors font-medium flex items-center gap-2 disabled:opacity-60">
                  <Save size={18} />
                  {isUpdating ? "Saving..." : "Save Changes"}
                </button>
              </div>
            </div>
          )}
        </div>
      </section>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {[
          { title: "User Rights", desc: "Understanding your data rights." },
          { title: "Privacy", desc: "How we handle your info." },
          { title: "Termination", desc: "Account closure policies." },
        ].map((item, i) => (
          <div key={i} className="p-5 bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
            <h4 className="font-semibold text-gray-800 mb-1">{item.title}</h4>
            <p className="text-sm text-gray-500">{item.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TermsConditions;
