import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "@/lib/auth";
import { CreateTaskDialog } from "./CreateTaskDialog";

type Props = {
  sidebarCollapsed: boolean;
};

export function Header({ sidebarCollapsed }: Props) {
  const navigate = useNavigate();
  const { user, logout } = useAuth();
  const [createOpen, setCreateOpen] = useState(false);
  const [theme, setTheme] = useState<"dark" | "light">(() => {
    const saved = localStorage.getItem("theme");
    return saved === "light" ? "light" : "dark";
  });

  const isAdmin = user?.role === "ADMIN";

  useEffect(() => {
    const root = document.documentElement;
    root.classList.toggle("theme-light", theme === "light");
    root.classList.toggle("theme-dark", theme === "dark");
    localStorage.setItem("theme", theme);
  }, [theme]);

  return (
    <>
      <header
        className={
          "fixed top-0 right-0 z-50 border-b border-outline-variant/40 bg-surface-container-low/85 backdrop-blur-xl flex justify-between items-center px-8 h-16 transition-[left] duration-300 " +
          (sidebarCollapsed ? "left-20" : "left-64")
        }
      >
        <div className="flex items-center gap-3">
          <span className="font-headline-md text-headline-md text-on-surface">
            Ethara
          </span>
        </div>

        <div className="flex items-center gap-2">
          {isAdmin && (
            <button
              className="bg-primary-container hover:bg-primary text-on-primary px-4 py-1.5 rounded-md text-sm font-medium transition-colors active:scale-95 flex items-center gap-2"
              onClick={() => setCreateOpen(true)}
            >
              <span className="material-symbols-outlined text-[16px]">add</span>
              Create Task
            </button>
          )}

          <button
            type="button"
            className="h-9 w-9 rounded border border-outline-variant/50 hover:bg-surface-container-high text-on-surface-variant hover:text-on-surface transition-colors flex items-center justify-center"
            aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} theme`}
            onClick={() =>
              setTheme((current) => (current === "dark" ? "light" : "dark"))
            }
          >
            <span className="material-symbols-outlined text-[18px]">
              {theme === "dark" ? "light_mode" : "dark_mode"}
            </span>
          </button>

          <button
            className="h-9 px-4 rounded border border-outline-variant/50 hover:bg-surface-container-high text-on-surface-variant transition-colors"
            onClick={() => {
              logout();
              navigate("/login", { replace: true });
            }}
          >
            Logout
          </button>
        </div>
      </header>

      <CreateTaskDialog
        open={createOpen}
        onClose={() => setCreateOpen(false)}
      />
    </>
  );
}
