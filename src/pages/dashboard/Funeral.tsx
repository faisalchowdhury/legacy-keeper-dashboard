import { useState } from "react";
import { Plus, Search, Edit2, Trash2, ExternalLink, MapPin, X, Cross, Building2 } from "lucide-react";
import {
  useGetInsurancesQuery,
  useCreateInsuranceMutation,
  useUpdateInsuranceMutation,
  useDeleteInsuranceMutation,
} from "../../redux/features/insurance/insuranceApi";
import { showSuccess, showError, showConfirm } from "../../utils/toast";

const FuneralInsurance = () => {
  const { data, isLoading } = useGetInsurancesQuery(undefined);
  const [createInsurance, { isLoading: isCreating }] = useCreateInsuranceMutation();
  const [updateInsurance, { isLoading: isUpdating }] = useUpdateInsuranceMutation();
  const [deleteInsurance] = useDeleteInsuranceMutation();

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [editingId, setEditingId] = useState<string | null>(null);
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [formData, setFormData] = useState({
    name: "",
    description: "",
    company: "",
    websiteLink: "",
    location: "",
  });

  const insuranceList = data?.data || [];

  const filteredInsurances = insuranceList.filter((item: any) =>
    item.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    item.company?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const openAddModal = () => {
    setEditingId(null);
    setImageFile(null);
    setFormData({ name: "", description: "", company: "", websiteLink: "", location: "" });
    setIsModalOpen(true);
  };

  const openEditModal = (item: any) => {
    setEditingId(item._id);
    setImageFile(null);
    setFormData({
      name: item.name || "",
      description: item.description || "",
      company: item.company || "",
      websiteLink: item.websiteLink || "",
      location: item.location || "",
    });
    setIsModalOpen(true);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSave = async () => {
    const fd = new FormData();
    fd.append("name", formData.name);
    fd.append("description", formData.description);
    fd.append("company", formData.company);
    fd.append("websiteLink", formData.websiteLink);
    fd.append("location", formData.location);
    if (imageFile) {
      fd.append("image", imageFile);
    }

    try {
      if (editingId) {
        await updateInsurance({ id: editingId, data: fd }).unwrap();
        showSuccess("Provider updated successfully!");
      } else {
        await createInsurance(fd).unwrap();
        showSuccess("Provider added successfully!");
      }
      setIsModalOpen(false);
    } catch (err: any) {
      showError(err?.data?.message || "Operation failed");
    }
  };

  const handleDelete = async (id: string) => {
    const confirmed = await showConfirm("This provider will be permanently deleted.");
    if (confirmed) {
      await deleteInsurance(id);
      showSuccess("Provider deleted successfully!");
    }
  };

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 flex items-center gap-3">
            <Cross className="text-blue-600" />
            Funeral Insurance
          </h1>
          <p className="text-gray-500 mt-1">Manage funeral insurance providers and planning services.</p>
        </div>
        <button
          onClick={openAddModal}
          className="flex items-center gap-2 px-5 py-2.5 bg-blue-600 text-white rounded-xl font-bold hover:bg-blue-700 transition-all shadow-lg shadow-blue-200"
        >
          <Plus size={18} />
          Add Provider
        </button>
      </div>

      <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="p-6 border-b border-gray-50">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
            <input
              type="text"
              placeholder="Search providers..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 outline-none transition-all"
            />
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead className="bg-gray-50/50">
              <tr>
                <th className="px-6 py-4 text-xs font-bold text-gray-400 uppercase tracking-wider">Company</th>
                <th className="px-6 py-4 text-xs font-bold text-gray-400 uppercase tracking-wider">Contact</th>
                <th className="px-6 py-4 text-xs font-bold text-gray-400 uppercase tracking-wider">Location</th>
                <th className="px-6 py-4 text-xs font-bold text-gray-400 uppercase tracking-wider text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {isLoading ? (
                Array.from({ length: 4 }).map((_, i) => (
                  <tr key={i}>
                    <td className="px-6 py-4"><div className="h-10 w-44 bg-gray-100 rounded-lg animate-pulse" /></td>
                    <td className="px-6 py-4"><div className="h-10 w-40 bg-gray-100 rounded-lg animate-pulse" /></td>
                    <td className="px-6 py-4"><div className="h-6 w-28 bg-gray-100 rounded-lg animate-pulse" /></td>
                    <td className="px-6 py-4"><div className="h-6 w-16 bg-gray-100 rounded-lg animate-pulse ml-auto" /></td>
                  </tr>
                ))
              ) : filteredInsurances.length === 0 ? (
                <tr>
                  <td colSpan={4} className="px-6 py-12 text-center text-gray-400">No funeral insurance providers found.</td>
                </tr>
              ) : (
                filteredInsurances.map((item: any) => (
                  <tr key={item._id} className="hover:bg-gray-50/50 transition-colors group">
                    <td className="px-6 py-4">
                      <div>
                        <p className="font-bold text-gray-900">{item.name}</p>
                        <a
                          href={item.websiteLink?.startsWith("http") ? item.websiteLink : `https://${item.websiteLink}`}
                          target="_blank"
                          rel="noreferrer"
                          className="text-xs text-blue-600 flex items-center gap-1 hover:underline mt-1"
                        >
                          <ExternalLink size={12} />
                          {item.websiteLink?.replace(/^https?:\/\//, "")}
                        </a>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="space-y-1">
                        <div className="flex items-center gap-2 text-sm text-gray-600">
                          <Building2 size={14} className="text-gray-400" />
                          {item.company}
                        </div>
                        <p className="text-xs text-gray-400 truncate max-w-[250px]">{item.description}</p>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2 text-sm text-gray-600">
                        <MapPin size={14} className="text-gray-400" />
                        {item.location}
                      </div>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <div className="flex justify-end gap-2">
                        <button onClick={() => openEditModal(item)} className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-all">
                          <Edit2 size={16} />
                        </button>
                        <button onClick={() => handleDelete(item._id)} className="p-2 text-rose-600 hover:bg-rose-50 rounded-lg transition-all">
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {isModalOpen && (
        <div className="fixed inset-0 bg-gray-900/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-3xl shadow-2xl max-w-lg w-full overflow-hidden animate-in zoom-in-95 duration-200">
            <div className="p-6 border-b border-gray-50 flex justify-between items-center bg-gray-50/50">
              <h2 className="text-xl font-bold text-gray-900">{editingId ? "Edit Provider" : "Add New Provider"}</h2>
              <button onClick={() => setIsModalOpen(false)} className="p-2 hover:bg-white rounded-xl transition-colors">
                <X size={20} className="text-gray-400" />
              </button>
            </div>
            <div className="p-6 space-y-4">
              <div className="space-y-1">
                <label className="text-sm font-semibold text-gray-700">Name</label>
                <input name="name" value={formData.name} onChange={handleInputChange} className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 outline-none" placeholder="e.g. Graceful Transitions" />
              </div>
              <div className="space-y-1">
                <label className="text-sm font-semibold text-gray-700">Company</label>
                <input name="company" value={formData.company} onChange={handleInputChange} className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 outline-none" placeholder="e.g. Funeral Care Ltd." />
              </div>
              <div className="space-y-1">
                <label className="text-sm font-semibold text-gray-700">Description</label>
                <textarea name="description" value={formData.description} onChange={handleInputChange} rows={2} className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 outline-none resize-none" placeholder="Brief description..." />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-sm font-semibold text-gray-700">Website</label>
                  <input name="websiteLink" value={formData.websiteLink} onChange={handleInputChange} className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 outline-none" placeholder="https://..." />
                </div>
                <div className="space-y-1">
                  <label className="text-sm font-semibold text-gray-700">Location</label>
                  <input name="location" value={formData.location} onChange={handleInputChange} className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 outline-none" placeholder="City, Country" />
                </div>
              </div>
              <div className="space-y-1">
                <label className="text-sm font-semibold text-gray-700">Image {editingId ? "(optional)" : ""}</label>
                <input
                  type="file"
                  accept="image/*"
                  onChange={(e) => setImageFile(e.target.files?.[0] || null)}
                  className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 outline-none text-sm"
                />
              </div>
            </div>
            <div className="p-6 bg-gray-50/50 border-t border-gray-50 flex justify-end gap-3">
              <button onClick={() => setIsModalOpen(false)} className="px-6 py-2.5 text-sm font-bold text-gray-600 hover:text-gray-800 transition-colors">Cancel</button>
              <button
                onClick={handleSave}
                disabled={isCreating || isUpdating}
                className="px-6 py-2.5 bg-blue-600 text-white rounded-xl font-bold hover:bg-blue-700 transition-all shadow-lg shadow-blue-100 disabled:opacity-60"
              >
                {isCreating || isUpdating ? "Saving..." : editingId ? "Save Changes" : "Add Provider"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default FuneralInsurance;
