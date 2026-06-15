import { useState } from "react";
import { Bell, BellOff, Check, CheckCheck, Info, AlertCircle, AlertTriangle, Trash2 } from "lucide-react";

interface Notification {
  id: number;
  title: string;
  message: string;
  time: string;
  isRead: boolean;
  type: "info" | "success" | "warning" | "error";
}

const sampleNotifications: Notification[] = [
  { id: 1, title: "New User Registered", message: "John Doe has created an account.", time: "2 minutes ago", isRead: false, type: "info" },
  { id: 2, title: "Payment Received", message: "You received $150.00 from Sarah Lee.", time: "1 hour ago", isRead: false, type: "success" },
  { id: 3, title: "System Update", message: "Scheduled maintenance at 2:00 AM tomorrow.", time: "3 hours ago", isRead: true, type: "warning" },
  { id: 4, title: "Failed Login Attempt", message: "5 failed attempts on admin account.", time: "Yesterday", isRead: true, type: "error" },
  { id: 5, title: "New Message", message: "You have a new message from support.", time: "Yesterday", isRead: false, type: "info" },
  { id: 6, title: "Reward Points Credited", message: "500 points added to your account.", time: "2 days ago", isRead: true, type: "success" },
];

const Notifications = () => {
  const [notifications, setNotifications] = useState(sampleNotifications);
  const unreadCount = notifications.filter((n) => !n.isRead).length;

  const markAllAsRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, isRead: true })));
  };

  const markAsRead = (id: number) => {
    setNotifications((prev) =>
      prev.map((n) => (n.id === id ? { ...n, isRead: true } : n)),
    );
  };

  const deleteNotification = (id: number, e: React.MouseEvent) => {
    e.stopPropagation();
    setNotifications(prev => prev.filter(n => n.id !== id));
  };

  const getIcon = (type: string) => {
    switch (type) {
      case "success": return <CheckCircleIcon />;
      case "warning": return <AlertTriangle size={18} className="text-amber-500" />;
      case "error": return <AlertCircle size={18} className="text-rose-500" />;
      default: return <Info size={18} className="text-blue-500" />;
    }
  };

  const getColorClass = (type: string) => {
    switch (type) {
      case "success": return "bg-emerald-50 text-emerald-600 border-emerald-100";
      case "warning": return "bg-amber-50 text-amber-600 border-amber-100";
      case "error": return "bg-rose-50 text-rose-600 border-rose-100";
      default: return "bg-blue-50 text-blue-600 border-blue-100";
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 flex items-center gap-3">
            <Bell className="text-blue-600" />
            Notifications
          </h1>
          <p className="text-gray-500 mt-1">
            Stay updated with the latest activities and alerts.
          </p>
        </div>
        <div className="flex items-center gap-3">
          {unreadCount > 0 && (
            <button
              onClick={markAllAsRead}
              className="flex items-center gap-2 px-4 py-2 bg-blue-50 text-blue-600 rounded-xl font-bold hover:bg-blue-100 transition-all"
            >
              <CheckCheck size={18} />
              Mark all as read
            </button>
          )}
        </div>
      </div>

      <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden">
        {notifications.length === 0 ? (
          <div className="p-20 text-center flex flex-col items-center">
            <div className="w-20 h-20 bg-gray-50 rounded-full flex items-center justify-center mb-4">
              <BellOff size={40} className="text-gray-300" />
            </div>
            <h3 className="text-xl font-bold text-gray-900">All caught up!</h3>
            <p className="text-gray-500 mt-1">No new notifications for you at the moment.</p>
          </div>
        ) : (
          <div className="divide-y divide-gray-50">
            {notifications.map((notif) => (
              <div
                key={notif.id}
                onClick={() => markAsRead(notif.id)}
                className={`p-6 flex items-start gap-4 hover:bg-gray-50/50 transition-all cursor-pointer group relative ${
                  !notif.isRead ? "bg-blue-50/20" : ""
                }`}
              >
                {!notif.isRead && (
                  <div className="absolute left-0 top-0 bottom-0 w-1 bg-blue-600" />
                )}
                <div className={`p-2.5 rounded-2xl border ${getColorClass(notif.type)}`}>
                  {getIcon(notif.type)}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between gap-2">
                    <h4 className={`font-bold truncate ${!notif.isRead ? "text-gray-900" : "text-gray-700"}`}>
                      {notif.title}
                    </h4>
                    <span className="text-xs font-medium text-gray-400 whitespace-nowrap">
                      {notif.time}
                    </span>
                  </div>
                  <p className="text-sm text-gray-500 mt-1 leading-relaxed">
                    {notif.message}
                  </p>
                </div>
                <div className="flex items-center gap-2 self-center opacity-0 group-hover:opacity-100 transition-opacity">
                  <button 
                    onClick={(e) => deleteNotification(notif.id, e)}
                    className="p-2 text-gray-400 hover:text-rose-600 hover:bg-rose-50 rounded-xl transition-all"
                  >
                    <Trash2 size={18} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

const CheckCircleIcon = () => (
  <div className="w-[18px] h-[18px] rounded-full bg-emerald-500 flex items-center justify-center text-white">
    <Check size={12} strokeWidth={4} />
  </div>
);

export default Notifications;
