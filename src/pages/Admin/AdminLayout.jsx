import { useState } from "react";
import { Outlet } from "react-router-dom";
import Aside from "../../components/admin/Aside";

export default function AdminLayout() {
  const [collapsed, setCollapsed] = useState(false);

  return (
    <div className="flex h-screen bg-gray-50">
      
      {/* Sidebar */}
      <Aside collapsed={collapsed} setCollapsed={setCollapsed} />

      {/* Main content — shifts based on sidebar width */}
      <div
        className={`flex-1 flex flex-col transition-all duration-300 ${
          collapsed ? "ml-16" : "ml-60"
        }`}
      >
        {/* Header is fixed inside Aside, so push content down */}
        <main className="mt-16 p-6 overflow-y-auto">
          <Outlet />
        </main>
      </div>

    </div>
  );
}