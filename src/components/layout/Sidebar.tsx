import { useState } from "react";
import { NavLink, useNavigate, useLocation } from "react-router";
import { 
  LayoutDashboard, 
  Users, 
  Bell, 
  ShieldCheck, 
  FileText, 
  Settings as SettingsIcon, 
  LogOut, 
  ChevronDown, 
  UserCircle, 
  Lock, 
  Info,
  Award,
  CircleDollarSign,
  ArrowRightLeft,
  Gavel,
  Cross
} from "lucide-react";

const Sidebar = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [isSettingsOpen, setIsSettingsOpen] = useState(location.pathname.includes("/settings"));

  const menuItems = [
    { path: "/dashboard", label: "Dashboard", icon: <LayoutDashboard size={20} />, end: true },
    { path: "/dashboard/users", label: "All Users", icon: <Users size={20} /> },
    { path: "/dashboard/notifications", label: "Notifications", icon: <Bell size={20} /> },
    { path: "/dashboard/insurance", label: "Insurance", icon: <ShieldCheck size={20} /> },
    { path: "/dashboard/notary", label: "Notary", icon: <Gavel size={20} /> },
    { path: "/dashboard/funeral-insurance", label: "Funeral Insurance", icon: <Cross size={20} /> },
    { path: "/dashboard/assign-points", label: "Assign Points", icon: <Award size={20} /> },
    { path: "/dashboard/convert-requests", label: "Convert Requests", icon: <ArrowRightLeft size={20} /> },
    { path: "/dashboard/reward-points", label: "Reward Points", icon: <CircleDollarSign size={20} /> },
    { path: "/dashboard/payment-overview", label: "Payment Overview", icon: <FileText size={20} /> },
  ];

  const settingsSubmenu = [
    { path: "/dashboard/settings/profile", label: "Profile", icon: <UserCircle size={18} /> },
    { path: "/dashboard/settings/privacy-policy", label: "Privacy Policy", icon: <Lock size={18} /> },
    { path: "/dashboard/settings/terms-conditions", label: "Terms & Conditions", icon: <FileText size={18} /> },
    { path: "/dashboard/settings/about-us", label: "About Us", icon: <Info size={18} /> },
  ];

  const handleLogout = () => {
    navigate("/login");
  };

  return (
    <aside className="w-72 bg-white border-r border-gray-100 flex flex-col h-full shadow-sm">
      <div className="p-6 border-b border-gray-50 flex items-center gap-3">
        <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center text-white font-bold text-xl shadow-lg shadow-blue-200">
          L
        </div>
        <div>
          <h2 className="text-lg font-bold text-gray-900 leading-tight">LEGACY</h2>
          <p className="text-[10px] font-semibold text-blue-600 tracking-widest uppercase">T-Keeper</p>
        </div>
      </div>

      <nav className="flex-1 py-6 px-4 space-y-1 overflow-y-auto custom-scrollbar">
        {menuItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            end={item.end}
            className={({ isActive }) =>
              `flex items-center gap-3 px-4 py-3 text-sm font-medium rounded-xl transition-all duration-200 ${
                isActive
                  ? "bg-blue-600 text-white shadow-md shadow-blue-200"
                  : "text-gray-600 hover:bg-gray-50 hover:text-blue-600"
              }`
            }
          >
            {item.icon}
            {item.label}
          </NavLink>
        ))}

        {/* Collapsible Settings */}
        <div>
          <button
            onClick={() => setIsSettingsOpen(!isSettingsOpen)}
            className={`w-full flex items-center justify-between px-4 py-3 text-sm font-medium rounded-xl transition-all duration-200 ${
              location.pathname.includes("/settings") 
                ? "text-blue-600 bg-blue-50/50" 
                : "text-gray-600 hover:bg-gray-50 hover:text-blue-600"
            }`}
          >
            <div className="flex items-center gap-3">
              <SettingsIcon size={20} />
              <span>Settings</span>
            </div>
            <ChevronDown 
              size={18} 
              className={`transition-transform duration-200 ${isSettingsOpen ? "rotate-180" : ""}`} 
            />
          </button>
          
          <div className={`mt-1 space-y-1 overflow-hidden transition-all duration-300 ${isSettingsOpen ? "max-h-60 opacity-100" : "max-h-0 opacity-0"}`}>
            {settingsSubmenu.map((subItem) => (
              <NavLink
                key={subItem.path}
                to={subItem.path}
                className={({ isActive }) =>
                  `flex items-center gap-3 pl-12 pr-4 py-2.5 text-sm font-medium rounded-xl transition-all duration-200 ${
                    isActive
                      ? "text-blue-600 bg-blue-50/50"
                      : "text-gray-500 hover:bg-gray-50 hover:text-blue-600"
                  }`
                }
              >
                {subItem.icon}
                {subItem.label}
              </NavLink>
            ))}
          </div>
        </div>
      </nav>

      <div className="p-4 border-t border-gray-50">
        <button
          onClick={handleLogout}
          className="w-full flex items-center gap-3 px-4 py-3 text-sm font-medium text-gray-500 hover:text-rose-600 hover:bg-rose-50 rounded-xl transition-all duration-200"
        >
          <LogOut size={20} />
          <span>Log Out</span>
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;
