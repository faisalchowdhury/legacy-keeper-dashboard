import { useState } from "react";
import { Info, Edit3, Save, Globe, Users, Award } from "lucide-react";

const AboutUs = () => {
  const [aboutUs, setAboutUs] = useState(
    "Legacy Keeper is a comprehensive platform designed to help individuals and families manage their legacy, from insurance and notary services to funeral planning and point rewards. Our mission is to provide peace of mind and secure management of important life assets.\n\nFounded in 2024, we have grown to serve thousands of users worldwide, ensuring that their legacy is preserved and managed according to their wishes.",
  );
  const [isEditing, setIsEditing] = useState(false);
  const [tempAbout, setTempAbout] = useState(aboutUs);

  const handleEdit = () => {
    setTempAbout(aboutUs);
    setIsEditing(true);
  };

  const handleSave = () => {
    setAboutUs(tempAbout);
    setIsEditing(false);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <header className="flex justify-between items-end">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">About Legacy Keeper</h1>
          <p className="text-gray-500 mt-1">Our mission and story.</p>
        </div>
        {!isEditing && (
          <button
            onClick={handleEdit}
            className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition-colors font-medium shadow-sm"
          >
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
          {!isEditing ? (
            <div className="prose prose-purple max-w-none">
              {aboutUs.split('\n').map((paragraph, index) => (
                <p key={index} className="text-gray-600 leading-relaxed mb-4 text-lg">
                  {paragraph}
                </p>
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
              <div className="flex justify-end gap-3 pt-2">
                <button
                  onClick={() => setIsEditing(false)}
                  className="px-6 py-2.5 border border-gray-200 rounded-xl text-gray-600 hover:bg-gray-50 transition-colors font-medium"
                >
                  Cancel
                </button>
                <button
                  onClick={handleSave}
                  className="px-6 py-2.5 bg-purple-600 text-white rounded-xl hover:bg-purple-700 transition-colors font-medium flex items-center gap-2"
                >
                  <Save size={18} />
                  Update Story
                </button>
              </div>
            </div>
          )}
        </div>
      </section>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-4">
        <div className="text-center p-6 bg-blue-50 rounded-3xl border border-blue-100">
          <div className="w-12 h-12 bg-blue-600 text-white rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg shadow-blue-200">
            <Globe size={24} />
          </div>
          <h4 className="text-3xl font-bold text-gray-900 mb-1">15+</h4>
          <p className="text-blue-600 font-medium">Countries Served</p>
        </div>
        <div className="text-center p-6 bg-emerald-50 rounded-3xl border border-emerald-100">
          <div className="w-12 h-12 bg-emerald-600 text-white rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg shadow-emerald-200">
            <Users size={24} />
          </div>
          <h4 className="text-3xl font-bold text-gray-900 mb-1">50k+</h4>
          <p className="text-emerald-600 font-medium">Active Users</p>
        </div>
        <div className="text-center p-6 bg-amber-50 rounded-3xl border border-amber-100">
          <div className="w-12 h-12 bg-amber-600 text-white rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg shadow-amber-200">
            <Award size={24} />
          </div>
          <h4 className="text-3xl font-bold text-gray-900 mb-1">12</h4>
          <p className="text-amber-600 font-medium">Industry Awards</p>
        </div>
      </div>
    </div>
  );
};

export default AboutUs;
