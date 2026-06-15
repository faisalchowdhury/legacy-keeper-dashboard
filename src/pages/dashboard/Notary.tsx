import { useState } from "react";
import { Plus, Search, Edit2, Trash2, ExternalLink, Mail, Phone, MapPin, X, Gavel } from "lucide-react";

interface Notary {
  id: number;
  companyName: string;
  website: string;
  location: string;
  email: string;
  phoneNumber: string;
}

const sampleNotaries: Notary[] = [
  { id: 1, companyName: "Cameron Williamson", website: "https://example.com", location: "New York", email: "example@gmail.com", phoneNumber: "+234 542 789" },
  { id: 2, companyName: "Caroline Robertson", website: "https://example.com", location: "Los Angeles", email: "example@gmail.com", phoneNumber: "+234 542 789" },
  { id: 3, companyName: "Kristin Watson", website: "https://example.com", location: "Chicago", email: "example@gmail.com", phoneNumber: "+234 542 789" },
  { id: 4, companyName: "Ronald Richards", website: "https://example.com", location: "Houston", email: "example@gmail.com", phoneNumber: "+234 542 789" },
  { id: 5, companyName: "Basic Cooper", website: "https://example.com", location: "New York", email: "example@gmail.com", phoneNumber: "+234 542 789" },
];

const Notary = () => {
  const [notaries, setNotaries] = useState<Notary[]>(sampleNotaries);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [editingId, setEditingId] = useState<number | null>(null);
  const [formData, setFormData] = useState({
    companyName: "",
    website: "",
    location: "",
    email: "",
    phoneNumber: "",
  });

  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 5;

  const filteredNotaries = notaries.filter(item => 
    item.companyName.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const totalPages = Math.ceil(filteredNotaries.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const currentNotaries = filteredNotaries.slice(startIndex, startIndex + itemsPerPage);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const openAddModal = () => {
    setEditingId(null);
    setFormData({ companyName: "", website: "", location: "", email: "", phoneNumber: "" });
    setIsModalOpen(true);
  };

  const openEditModal = (notary: Notary) => {
    setEditingId(notary.id);
    setFormData({ ...notary });
    setIsModalOpen(true);
  };

  const handleSave = () => {
    if (editingId) {
      setNotaries(prev => prev.map(n => n.id === editingId ? { ...n, ...formData } : n));
    } else {
      const newId = Math.max(0, ...notaries.map(n => n.id)) + 1;
      setNotaries(prev => [...prev, { id: newId, ...formData }]);
    }
    setIsModalOpen(false);
  };

  const handleDelete = (id: number) => {
    if (window.confirm("Are you sure?")) {
      setNotaries(prev => prev.filter(n => n.id !== id));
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
        <div className="p-6 border-b border-gray-50 flex flex-col md:flex-row gap-4 justify-between">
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
              {currentNotaries.map((item) => (
                <tr key={item.id} className="hover:bg-gray-50/50 transition-colors group">
                  <td className="px-6 py-4">
                    <div>
                      <p className="font-bold text-gray-900">{item.companyName}</p>
                      <a href={item.website} target="_blank" rel="noreferrer" className="text-xs text-blue-600 flex items-center gap-1 hover:underline mt-1">
                        <ExternalLink size={12} />
                        {item.website.replace('https://', '')}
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
                        {item.phoneNumber}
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
                      <button onClick={() => handleDelete(item.id)} className="p-2 text-rose-600 hover:bg-rose-50 rounded-lg transition-all">
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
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
                  <input name="phoneNumber" value={formData.phoneNumber} onChange={handleInputChange} className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 outline-none" placeholder="+1..." />
                </div>
              </div>
              <div className="space-y-1">
                <label className="text-sm font-semibold text-gray-700">Website</label>
                <input name="website" value={formData.website} onChange={handleInputChange} className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 outline-none" placeholder="https://..." />
              </div>
              <div className="space-y-1">
                <label className="text-sm font-semibold text-gray-700">Location</label>
                <select name="location" value={formData.location} onChange={handleInputChange} className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 outline-none">
                  <option value="">Select Location</option>
                  <option value="New York">New York</option>
                  <option value="Los Angeles">Los Angeles</option>
                  <option value="Chicago">Chicago</option>
                  <option value="Houston">Houston</option>
                </select>
              </div>
            </div>
            <div className="p-6 bg-gray-50/50 border-t border-gray-50 flex justify-end gap-3">
              <button onClick={() => setIsModalOpen(false)} className="px-6 py-2.5 text-sm font-bold text-gray-600 hover:text-gray-800 transition-colors">Cancel</button>
              <button onClick={handleSave} className="px-6 py-2.5 bg-blue-600 text-white rounded-xl font-bold hover:bg-blue-700 transition-all shadow-lg shadow-blue-100">
                {editingId ? "Save Changes" : "Add Notary"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Notary;
