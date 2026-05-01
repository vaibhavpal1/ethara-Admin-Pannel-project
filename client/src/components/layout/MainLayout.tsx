import { useState } from "react";
import { Outlet } from "react-router-dom";
import { Sidebar } from "./Sidebar";
import { Header } from "./Header";

export function MainLayout() {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  return (
    <div className="bg-background text-on-background font-body-base text-body-base flex h-screen overflow-hidden antialiased w-full">
      <Sidebar
        collapsed={sidebarCollapsed}
        onToggle={() => setSidebarCollapsed((value) => !value)}
      />
      <div
        className={
          "flex-1 flex flex-col min-w-0 relative transition-[margin-left] duration-300 " +
          (sidebarCollapsed ? "ml-20" : "ml-64")
        }
      >
        <Header sidebarCollapsed={sidebarCollapsed} />
        <main className="flex-1 overflow-y-auto pt-24 px-gutter pb-margin bg-background relative">
          <div className="fixed top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-primary/5 blur-[120px] rounded-full pointer-events-none z-0"></div>
          <div className="max-w-container-max mx-auto relative z-10 w-full">
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  );
}
