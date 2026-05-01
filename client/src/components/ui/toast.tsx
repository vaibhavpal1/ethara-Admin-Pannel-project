import React, {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
} from "react";

type ToastType = "success" | "error";

type ToastItem = {
  id: string;
  type: ToastType;
  title: string;
  description?: string;
};

type ToastContextValue = {
  toast: (t: Omit<ToastItem, "id">) => void;
};

const ToastContext = createContext<ToastContextValue | undefined>(undefined);

export function ToastProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<ToastItem[]>([]);

  const toast = useCallback((t: Omit<ToastItem, "id">) => {
    const id = `${Date.now()}-${Math.random().toString(16).slice(2)}`;
    const item: ToastItem = { id, ...t };

    setItems((prev) => [item, ...prev].slice(0, 4));

    window.setTimeout(() => {
      setItems((prev) => prev.filter((x) => x.id !== id));
    }, 3500);
  }, []);

  const value = useMemo(() => ({ toast }), [toast]);

  return (
    <ToastContext.Provider value={value}>
      {children}
      <div className="fixed top-4 right-4 z-200 flex flex-col gap-2 w-[360px] max-w-[calc(100vw-2rem)]">
        {items.map((t) => (
          <div
            key={t.id}
            className={
              "rounded-lg border backdrop-blur-xl shadow-2xl px-4 py-3 " +
              (t.type === "success"
                ? "border-secondary/30 bg-surface-container-low/90"
                : "border-error/30 bg-surface-container-low/90")
            }
          >
            <div className="flex items-start justify-between gap-3">
              <div className="min-w-0">
                <div
                  className={
                    t.type === "success"
                      ? "text-secondary font-medium"
                      : "text-error font-medium"
                  }
                >
                  {t.title}
                </div>
                {t.description && (
                  <div className="text-on-surface-variant text-sm mt-0.5 wrap-break-word">
                    {t.description}
                  </div>
                )}
              </div>
              <button
                className="text-on-surface-variant hover:text-on-surface"
                onClick={() =>
                  setItems((prev) => prev.filter((x) => x.id !== t.id))
                }
              >
                <span className="material-symbols-outlined text-[18px]">
                  close
                </span>
              </button>
            </div>
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  );
}

export function useToast() {
  const ctx = useContext(ToastContext);
  if (!ctx) throw new Error("useToast must be used within ToastProvider");
  return ctx;
}
