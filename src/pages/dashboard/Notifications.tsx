import { Bell, BellOff, Check, CheckCheck, Info, AlertCircle, AlertTriangle, Trash2 } from "lucide-react";
import { useGetNotificationsQuery } from "../../redux/features/notifications/notificationsApi";

const Notifications = () => {
  const { data, isLoading } = useGetNotificationsQuery(undefined);

  const notifications = data?.data?.notifications || [];

  const getTypeFromStatus = (status: string) => {
    if (!status) return "info";
    const s = status.toLowerCase();
    if (s.includes("complete") || s.includes("success") || s.includes("paid") || s.includes("accept"))
      return "success";
    if (s.includes("cancel") || s.includes("fail") || s.includes("reject") || s.includes("delete"))
      return "error";
    if (s.includes("pending") || s.includes("warn") || s.includes("suspend"))
      return "warning";
    return "info";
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

  const formatTime = (dateStr: string) => {
    const date = new Date(dateStr);
    const now = new Date();
    const diffMs = now.getTime() - date.getTime();
    const diffMins = Math.floor(diffMs / 60000);
    const diffHours = Math.floor(diffMs / 3600000);
    const diffDays = Math.floor(diffMs / 86400000);

    if (diffMins < 1) return "Just now";
    if (diffMins < 60) return `${diffMins} minute${diffMins > 1 ? "s" : ""} ago`;
    if (diffHours < 24) return `${diffHours} hour${diffHours > 1 ? "s" : ""} ago`;
    if (diffDays === 1) return "Yesterday";
    if (diffDays < 7) return `${diffDays} days ago`;
    return date.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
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
          {notifications.some((n: any) => !n.isReadable) && (
            <button className="flex items-center gap-2 px-4 py-2 bg-blue-50 text-blue-600 rounded-xl font-bold hover:bg-blue-100 transition-all">
              <CheckCheck size={18} />
              Mark all as read
            </button>
          )}
        </div>
      </div>

      <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden">
        {isLoading ? (
          <div className="divide-y divide-gray-50">
            {Array.from({ length: 4 }).map((_, i) => (
              <div key={i} className="p-6 flex items-start gap-4">
                <div className="w-10 h-10 bg-gray-100 rounded-2xl animate-pulse" />
                <div className="flex-1 space-y-2">
                  <div className="h-5 w-48 bg-gray-100 rounded-lg animate-pulse" />
                  <div className="h-4 w-72 bg-gray-100 rounded-lg animate-pulse" />
                </div>
                <div className="h-4 w-20 bg-gray-100 rounded-lg animate-pulse" />
              </div>
            ))}
          </div>
        ) : notifications.length === 0 ? (
          <div className="p-20 text-center flex flex-col items-center">
            <div className="w-20 h-20 bg-gray-50 rounded-full flex items-center justify-center mb-4">
              <BellOff size={40} className="text-gray-300" />
            </div>
            <h3 className="text-xl font-bold text-gray-900">All caught up!</h3>
            <p className="text-gray-500 mt-1">No new notifications for you at the moment.</p>
          </div>
        ) : (
          <div className="divide-y divide-gray-50">
            {notifications.map((notif: any) => {
              const type = getTypeFromStatus(notif.status);
              return (
                <div
                  key={notif._id}
                  className={`p-6 flex items-start gap-4 hover:bg-gray-50/50 transition-all cursor-pointer group relative ${
                    !notif.isReadable ? "bg-blue-50/20" : ""
                  }`}
                >
                  {!notif.isReadable && (
                    <div className="absolute left-0 top-0 bottom-0 w-1 bg-blue-600" />
                  )}
                  <div className={`p-2.5 rounded-2xl border ${getColorClass(type)}`}>
                    {getIcon(type)}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between gap-2">
                      <h4 className={`font-bold truncate ${!notif.isReadable ? "text-gray-900" : "text-gray-700"}`}>
                        {notif.msg || "Notification"}
                      </h4>
                      <span className="text-xs font-medium text-gray-400 whitespace-nowrap">
                        {formatTime(notif.createdAt)}
                      </span>
                    </div>
                    <p className="text-sm text-gray-500 mt-1 leading-relaxed">
                      {notif.status ? `Status: ${notif.status}` : ""}
                    </p>
                  </div>
                </div>
              );
            })}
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
