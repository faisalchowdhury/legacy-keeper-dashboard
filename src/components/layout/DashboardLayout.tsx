import { Outlet } from "react-router";
import Sidebar from "./Sidebar";
import Header from "./Header";

export const DashboardLayout = () => {
  return (
    <div className="flex h-screen">
      <Sidebar />
      <div className="flex-1 flex flex-col">
        <Header />
        <main className="flex-1 overflow-y-auto p-6">
          <Outlet /> {/* child routes render here */}
        </main>
      </div>
    </div>
  );
};
