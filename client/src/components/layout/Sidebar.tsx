import { useEffect, useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "@/lib/auth";
import { fetchTasks } from "@/lib/api";
import { cn } from "@/lib/utils";

type Props = {
  collapsed: boolean;
  onToggle: () => void;
};

// Extracted from the HTML provided
export function Sidebar({ collapsed, onToggle }: Props) {
  const navigate = useNavigate();
  const { user, logout } = useAuth();
  const isAdmin = user?.role === "ADMIN";
  const [profileOpen, setProfileOpen] = useState(false);
  const [assignedCount, setAssignedCount] = useState(0);

  const navItems = [
    { name: "Tasks", path: "/tasks", icon: "assignment_turned_in" },
    ...(isAdmin
      ? [{ name: "Admin Panel", path: "/admin", icon: "admin_panel_settings" }]
      : []),
  ];

  useEffect(() => {
    let mounted = true;
    (async () => {
      if (!user?.id) return;

      try {
        const res = await fetchTasks();
        const tasks = res.data?.tasks || [];
        const count = tasks.filter((task: any) => task.assignedTo?.id === user.id).length;
        if (mounted) setAssignedCount(count);
      } catch {
        if (mounted) setAssignedCount(0);
      }
    })();

    return () => {
      mounted = false;
    };
  }, [user?.id]);

  const initials =
    user?.name
      ?.split(" ")
      .map((part) => part[0])
      .join("")
      .slice(0, 2)
      .toUpperCase() || user?.email?.slice(0, 2).toUpperCase() || "U";

  return (
    <aside
      className={
        "fixed left-0 top-0 h-full border-r border-outline-variant/40 bg-surface-container-low/95 backdrop-blur-lg shadow-2xl flex flex-col py-6 z-60 transition-[width] duration-300 " +
        (collapsed ? "w-20" : "w-64")
      }
    >
      {/* Brand Header */}
      <div
        className={
          "mb-8 flex items-center gap-3 " +
          (collapsed ? "px-4 justify-center" : "px-6")
        }
      >
        <div className="w-10 h-10 rounded-lg bg-surface-container-high border border-outline-variant flex items-center justify-center overflow-hidden shrink-0">
          <img
            alt="Organization Logo"
            className="w-full h-full object-cover"
            data-alt="A highly detailed abstract 3D rendered geometric sphere in dark obsidian grey with glowing electric violet inner light, positioned in a dark minimalist studio environment. The lighting is dramatic and precise, creating a sense of high-end technology and sleek enterprise software identity."
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuCPHUnUC1Gil_lcs-SRbMiP_KeTWzunKqv8XfKff-vNwMCwQzE2kPn6EzuOzLUoPyYiFzReOjbPNo0SNMBe5MnuJ30j0bS_yaaD6Q_U7mXJcWpNh1kE7OkcgEvEgnGXthl2u8Ce7jl25w7AimMBYyCfiakVhrj4xPERAtrEXHTiwf__AHw07CyDcc44JOoTC_6zRZjfhyTmdgVAWVuskQ1xAam_T1z14NIs3sxrn2KPzEyX385nqkDp9diwDlnAtyUqlVquzHHZhS7z"
          />
        </div>
        <div className={collapsed ? "hidden" : "block min-w-0 flex-1"}>
          <h1 className="text-sm font-black text-on-surface font-['Plus_Jakarta_Sans'] tracking-tight leading-tight truncate">
            Midnight Obsidian
          </h1>
          <p className="text-[11px] leading-tight text-outline truncate">
            Enterprise Workspace
          </p>
        </div>
        <button
          type="button"
          onClick={onToggle}
          aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
          className={
            "h-9 w-9 rounded-lg border border-outline-variant/30 text-on-surface-variant hover:text-on-surface hover:bg-surface-container-high transition-colors flex items-center justify-center " +
            (collapsed ? "absolute -right-4 top-6 bg-surface-container-low" : "ml-auto")
          }
        >
          <span className="material-symbols-outlined text-[20px]">
            {collapsed ? "chevron_right" : "chevron_left"}
          </span>
        </button>
      </div>

      {/* Navigation Links */}
      <nav className="flex-1 flex flex-col gap-1 px-2 overflow-y-auto">
        {navItems.map((item) => (
          <NavLink
            key={item.name}
            to={item.path}
            className={({ isActive }) =>
              cn(
                "flex items-center gap-3 py-3 font-['Plus_Jakarta_Sans'] text-[13px] font-semibold transition-all duration-300 group relative",
                collapsed ? "justify-center px-0" : "px-4",
                isActive
                  ? "text-primary bg-primary-container/10 border-l-4 border-primary rounded-r-lg"
                  : "text-on-surface-variant hover:text-on-surface hover:bg-surface-container-high/70 transition-all duration-300",
              )
            }
          >
            {({ isActive }) => (
              <>
                <span
                  className="material-symbols-outlined relative z-10"
                  style={{ fontVariationSettings: isActive ? "'FILL' 1" : "" }}
                >
                  {item.icon}
                </span>
                <span className={collapsed ? "sr-only" : "relative z-10"}>
                  {item.name}
                </span>
              </>
            )}
          </NavLink>
        ))}
      </nav>

      <div className="px-2 mt-auto pt-4 border-t border-outline-variant/30 relative">
        <div
          className="relative"
          onMouseEnter={() => setProfileOpen(true)}
          onMouseLeave={() => setProfileOpen(false)}
        >
          <button
            type="button"
            onClick={() => setProfileOpen((open) => !open)}
            className={
              "w-full flex items-center gap-3 py-3 text-on-surface-variant hover:text-on-surface hover:bg-surface-container-high/70 transition-all duration-300 font-['Plus_Jakarta_Sans'] text-[13px] font-semibold rounded-r-lg " +
              (collapsed ? "justify-center px-0" : "px-4")
            }
          >
            <span className="w-9 h-9 rounded-lg bg-indigo-500/15 border border-indigo-400/20 text-indigo-200 flex items-center justify-center text-xs font-bold">
              {initials}
            </span>
            <span className={collapsed ? "sr-only" : "min-w-0 flex-1 text-left"}>
              <span className="block truncate">{user?.name || "Profile"}</span>
              <span className="block truncate text-[11px] text-outline font-normal">
                {user?.role || "Member"}
              </span>
            </span>
            <span className={collapsed ? "hidden" : "material-symbols-outlined text-[18px]"}>
              more_horiz
            </span>
          </button>

          {profileOpen && (
            <div className="absolute left-[calc(100%-1px)] bottom-0 w-72 rounded-xl border border-outline-variant/40 bg-surface-container-low/95 shadow-2xl backdrop-blur-xl p-4 z-80 before:content-[''] before:absolute before:top-0 before:right-full before:w-4 before:h-full">
              <div className="flex items-start gap-3 pb-3 border-b border-outline-variant/30">
                <span className="w-11 h-11 rounded-lg bg-indigo-500/15 border border-indigo-400/20 text-indigo-200 flex items-center justify-center text-sm font-bold shrink-0">
                  {initials}
                </span>
                <div className="min-w-0">
                  <div className="text-on-surface font-semibold truncate">
                    {user?.name || "-"}
                  </div>
                  <div className="text-on-surface-variant text-xs truncate">
                    {user?.email || "-"}
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2 py-3">
                <div className="rounded-lg border border-outline-variant/25 bg-surface-container/50 p-3">
                  <div className="text-[11px] uppercase text-on-surface-variant font-semibold">
                    Assigned
                  </div>
                  <div className="text-xl font-semibold text-on-surface">
                    {assignedCount}
                  </div>
                </div>
                <div className="rounded-lg border border-outline-variant/25 bg-surface-container/50 p-3">
                  <div className="text-[11px] uppercase text-on-surface-variant font-semibold">
                    Status
                  </div>
                  <div className="text-sm font-semibold text-on-surface truncate">
                    {user?.status || "-"}
                  </div>
                </div>
              </div>

              <div className="flex flex-col gap-1 pt-2 border-t border-outline-variant/30">
                <button
                  type="button"
                  className="flex items-center gap-2 rounded-lg px-3 py-2 text-sm text-on-surface-variant hover:bg-surface-container-high hover:text-on-surface transition-colors"
                  onClick={() => {
                    setProfileOpen(false);
                    navigate("/user");
                  }}
                >
                  <span className="material-symbols-outlined text-[18px]">
                    settings
                  </span>
                  Settings
                </button>
                <button
                  type="button"
                  className="flex items-center gap-2 rounded-lg px-3 py-2 text-sm text-on-surface-variant hover:bg-surface-container-high hover:text-on-surface transition-colors"
                  onClick={() => {
                    logout();
                    navigate("/login", { replace: true });
                  }}
                >
                  <span className="material-symbols-outlined text-[18px]">
                    logout
                  </span>
                  Logout
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </aside>
  );
}
