import { useState } from "react";
import { Plus, Search, Edit2, Trash2, ExternalLink, Mail, Phone, MapPin, X, Gavel } from "lucide-react";
import {
  useGetNotariesQuery,
  useCreateNotaryMutation,
  useUpdateNotaryMutation,
  useDeleteNotaryMutation,
} from "../../redux/features/notary/notaryApi";
import { showSuccess, showError, showConfirm } from "../../utils/toast";

const Notary = () => {
  const { data, isLoading } = useGetNotariesQuery(undefined);
  const [createNotary, { isLoading: isCreating }] = useCreateNotaryMutation();
  const [updateNotary, { isLoading: isUpdating }] = useUpdateNotaryMutation();
  const [deleteNotary] = useDeleteNotaryMutation();

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [editingId, setEditingId] = useState<string | null>(null);
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [formData, setFormData] = useState({
    companyName: "",
    website: "",
    location: "",
    email: "",
    phone: "",
  });

  const notaryList = data?.data || [];

  const filteredNotaries = notaryList.filter((item: any) =>
    item.companyName?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const openAddModal = () => {
    setEditingId(null);
    setImageFile(null);
    setFormData({ companyName: "", website: "", location: "", email: "", phone: "" });
    setIsModalOpen(true);
  };

  const openEditModal = (item: any) => {
    setEditingId(item._id);
    setImageFile(null);
    setFormData({
      companyName: item.companyName || "",
      website: item.website || "",
      location: item.location || "",
      email: item.email || "",
      phone: item.phone || "",
    });
    setIsModalOpen(true);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSave = async () => {
    const fd = new FormData();
    fd.append("companyName", formData.companyName);
    fd.append("website", formData.website);
    fd.append("location", formData.location);
    fd.append("email", formData.email);
    fd.append("phone", formData.phone);
    if (imageFile) {
      fd.append("image", imageFile);
    }

    try {
      if (editingId) {
        await updateNotary({ id: editingId, data: fd }).unwrap();
        showSuccess("Notary updated successfully!");
      } else {
        await createNotary(fd).unwrap();
        showSuccess("Notary added successfully!");
      }
      setIsModalOpen(false);
    } catch (err: any) {
      showError(err?.data?.message || "Operation failed");
    }
  };

  const handleDelete = async (id: string) => {
    const confirmed = await showConfirm("This notary will be permanently deleted.");
    if (confirmed) {
      await deleteNotary(id);
      showSuccess("Notary deleted successfully!");
    }
  };

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 flex items-center gap-3">
            <Gavel className="text-blue-600" />
            Notary Services
          </h1>
          <p className="text-gray-500 mt-1">Manage official notary partners and verification services.</p>
        </div>
        <button
          onClick={openAddModal}
          className="flex items-center gap-2 px-5 py-2.5 bg-blue-600 text-white rounded-xl font-bold hover:bg-blue-700 transition-all shadow-lg shadow-blue-200"
        >
          <Plus size={18} />
          Add Notary
        </button>
      </div>

      <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="p-6 border-b border-gray-50">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
            <input
              type="text"
              placeholder="Search notaries..."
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
              ) : filteredNotaries.length === 0 ? (
                <tr>
                  <td colSpan={4} className="px-6 py-12 text-center text-gray-400">No notary services found.</td>
                </tr>
              ) : (
                filteredNotaries.map((item: any) => (
                  <tr key={item._id} className="hover:bg-gray-50/50 transition-colors group">
                    <td className="px-6 py-4">
                      <div>
                        <p className="font-bold text-gray-900">{item.companyName}</p>
                        <a
                          href={item.website?.startsWith("http") ? item.website : `https://${item.website}`}
                          target="_blank"
                          rel="noreferrer"
                          className="text-xs text-blue-600 flex items-center gap-1 hover:underline mt-1"
                        >
                          <ExternalLink size={12} />
                          {item.website?.replace(/^https?:\/\//, "")}
                        </a>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="space-y-1">
                        <div className="flex items-center gap-2 text-sm text-gray-600">
                          <Mail size={14} className="text-gray-400" />
                          {item.email}
                        </div>
                        <div className="flex items-center gap-2 text-sm text-gray-600">
                          <Phone size={14} className="text-gray-400" />
                          {item.phone}
                        </div>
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
              <h2 className="text-xl font-bold text-gray-900">{editingId ? "Edit Notary" : "Add New Notary"}</h2>
              <button onClick={() => setIsModalOpen(false)} className="p-2 hover:bg-white rounded-xl transition-colors">
                <X size={20} className="text-gray-400" />
              </button>
            </div>
            <div className="p-6 space-y-4">
              <div className="space-y-1">
                <label className="text-sm font-semibold text-gray-700">Company Name</label>
                <input name="companyName" value={formData.companyName} onChange={handleInputChange} className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 outline-none" placeholder="e.g. LegalDocs Inc." />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-sm font-semibold text-gray-700">Email</label>
                  <input name="email" value={formData.email} onChange={handleInputChange} className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 outline-none" placeholder="notary@legal.com" />
                </div>
                <div className="space-y-1">
                  <label className="text-sm font-semibold text-gray-700">Phone</label>
                  <input name="phone" value={formData.phone} onChange={handleInputChange} className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 outline-none" placeholder="+1..." />
                </div>
              </div>
              <div className="space-y-1">
                <label className="text-sm font-semibold text-gray-700">Website</label>
                <input name="website" value={formData.website} onChange={handleInputChange} className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 outline-none" placeholder="https://..." />
              </div>
              <div className="space-y-1">
                <label className="text-sm font-semibold text-gray-700">Location</label>
                <input name="location" value={formData.location} onChange={handleInputChange} className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 outline-none" placeholder="City, Country" />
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
                {isCreating || isUpdating ? "Saving..." : editingId ? "Save Changes" : "Add Notary"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Notary;
