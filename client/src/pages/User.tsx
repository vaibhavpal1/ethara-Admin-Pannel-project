import { useEffect, useMemo, useState } from "react";
import { changePassword, fetchTasks } from "@/lib/api";
import { useAuth } from "@/lib/auth";
import { getApiErrorMessage } from "@/lib/apiError";
import { useToast } from "@/components/ui/toast";

type Task = {
  id: string;
  status: string;
  assignedTo?: { id: string } | null;
};

export function User() {
  const { user, loading } = useAuth();
  const { toast } = useToast();
  const [tasks, setTasks] = useState<Task[]>([]);
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [saving, setSaving] = useState(false);
  const [passwordOpen, setPasswordOpen] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!loading && !user) {
      toast({
        type: "error",
        title: "Unauthorized",
        description: "Please login again",
      });
    }
  }, [loading, toast, user]);

  useEffect(() => {
    let mounted = true;
    (async () => {
      try {
        const res = await fetchTasks();
        if (mounted) setTasks(res.data?.tasks || []);
      } catch {
        if (mounted) setTasks([]);
      }
    })();

    return () => {
      mounted = false;
    };
  }, []);

  const assignedTasks = useMemo(
    () => tasks.filter((task) => task.assignedTo?.id === user?.id),
    [tasks, user?.id],
  );

  const completedTasks = useMemo(
    () => assignedTasks.filter((task) => task.status === "DONE").length,
    [assignedTasks],
  );

  const handleChangePassword = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (newPassword !== confirmPassword) {
      setError("New passwords do not match");
      return;
    }

    try {
      setSaving(true);
      await changePassword({ currentPassword, newPassword });
      setCurrentPassword("");
      setNewPassword("");
      setConfirmPassword("");
      setPasswordOpen(false);
      toast({ type: "success", title: "Password updated" });
    } catch (err: any) {
      const msg = getApiErrorMessage(err, "Failed to update password");
      setError(msg);
      toast({ type: "error", title: "Update failed", description: msg });
    } finally {
      setSaving(false);
    }
  };

  if (loading) return null;

  return (
    <div className="space-y-stack-lg animate-in fade-in duration-500">
      <div>
        <h2 className="font-headline-md text-headline-md text-on-surface mb-1">
          Settings
        </h2>
        <p className="font-body-sm text-body-sm text-on-surface-variant">
          Profile details and account security.
        </p>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-[1.2fr_0.8fr] gap-gutter items-start">
        <section className="glass-panel rounded-xl border border-outline-variant p-6 space-y-5">
          <div className="flex items-center gap-4 pb-5 border-b border-outline-variant/20">
            <div className="w-14 h-14 rounded-xl bg-indigo-500/15 border border-indigo-400/20 text-indigo-200 flex items-center justify-center text-lg font-bold">
              {(user?.name || user?.email || "U").slice(0, 2).toUpperCase()}
            </div>
            <div className="min-w-0">
              <h3 className="text-on-surface text-xl font-semibold truncate">
                {user?.name || "-"}
              </h3>
              <p className="text-on-surface-variant text-sm truncate">
                {user?.email || "-"}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Info label="Name" value={user?.name || "-"} />
            <Info label="Email" value={user?.email || "-"} />
            <Info label="Role" value={user?.role || "-"} />
            <Info label="Status" value={user?.status || "-"} />
            <Info
              label="Joined"
              value={
                user?.createdAt
                  ? new Date(user.createdAt).toLocaleDateString()
                  : "-"
              }
            />
            <Info label="User ID" value={user?.id || "-"} />
          </div>
        </section>

        <section className="glass-panel rounded-xl border border-outline-variant p-6 space-y-4">
          <h3 className="font-headline-md text-headline-md text-on-surface">
            Task Summary
          </h3>
          <div className="grid grid-cols-2 gap-3">
            <Metric label="Assigned" value={assignedTasks.length} />
            <Metric label="Completed" value={completedTasks} />
          </div>
        </section>
      </div>

      <section className="glass-panel rounded-xl border border-outline-variant p-6 max-w-2xl flex items-center justify-between gap-4">
        <div>
          <h3 className="font-headline-md text-headline-md text-on-surface mb-1">
            Password
          </h3>
          <p className="font-body-sm text-body-sm text-on-surface-variant">
            Update your account password.
          </p>
        </div>
        <button
          type="button"
          onClick={() => {
            setError("");
            setPasswordOpen(true);
          }}
          className="h-10 px-4 rounded-lg bg-primary-container hover:bg-primary text-on-primary-container transition-colors shrink-0"
        >
          Change Password
        </button>
      </section>

      {passwordOpen && (
        <div className="fixed inset-0 z-100">
          <div
            className="absolute inset-0 bg-black/60"
            onClick={() => {
              if (saving) return;
              setPasswordOpen(false);
              setError("");
            }}
          />
          <div className="absolute inset-0 flex items-center justify-center p-4">
            <div className="w-full max-w-md rounded-xl border border-outline-variant/30 bg-surface-container-low/95 backdrop-blur-xl shadow-2xl p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-headline-md text-headline-md text-on-surface">
                  Change Password
                </h3>
                <button
                  type="button"
                  className="text-on-surface-variant hover:text-on-surface"
                  disabled={saving}
                  onClick={() => {
                    setPasswordOpen(false);
                    setError("");
                  }}
                >
                  <span className="material-symbols-outlined">close</span>
                </button>
              </div>

              <form className="space-y-4" onSubmit={handleChangePassword}>
                <PasswordField
                  id="current-password"
                  label="Current Password"
                  value={currentPassword}
                  onChange={setCurrentPassword}
                />
                <PasswordField
                  id="new-password"
                  label="New Password"
                  value={newPassword}
                  onChange={setNewPassword}
                  minLength={6}
                />
                <PasswordField
                  id="confirm-password"
                  label="Confirm New Password"
                  value={confirmPassword}
                  onChange={setConfirmPassword}
                  minLength={6}
                />

                {error && <div className="text-error font-body-sm">{error}</div>}

                <div className="flex justify-end gap-2 pt-2">
                  <button
                    type="button"
                    disabled={saving}
                    className="h-10 px-4 rounded-lg border border-outline-variant/50 hover:bg-white/5 text-on-surface-variant transition-colors disabled:opacity-60"
                    onClick={() => {
                      setPasswordOpen(false);
                      setError("");
                    }}
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={
                      saving ||
                      !currentPassword ||
                      !newPassword ||
                      !confirmPassword
                    }
                    className="h-10 px-4 rounded-lg bg-primary-container hover:bg-primary text-on-primary-container transition-colors disabled:opacity-60 disabled:cursor-not-allowed"
                  >
                    {saving ? "Updating..." : "Update Password"}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function Info({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-lg border border-white/5 bg-white/[0.03] p-4 min-w-0">
      <div className="font-label-caps text-label-caps text-on-surface-variant uppercase mb-2">
        {label}
      </div>
      <div className="text-on-surface truncate">{value}</div>
    </div>
  );
}

function Metric({ label, value }: { label: string; value: number }) {
  return (
    <div className="rounded-lg border border-white/5 bg-white/[0.03] p-4">
      <div className="font-label-caps text-label-caps text-on-surface-variant uppercase mb-2">
        {label}
      </div>
      <div className="text-3xl font-semibold text-on-surface tabular-nums">
        {value}
      </div>
    </div>
  );
}

function PasswordField({
  id,
  label,
  value,
  onChange,
  minLength,
}: {
  id: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
  minLength?: number;
}) {
  return (
    <div className="space-y-1">
      <label
        htmlFor={id}
        className="font-label-caps text-label-caps text-on-surface-variant uppercase"
      >
        {label}
      </label>
      <input
        id={id}
        type="password"
        value={value}
        minLength={minLength}
        onChange={(e) => onChange(e.target.value)}
        className="w-full bg-surface-container/20 border border-outline-variant/30 rounded-lg py-2.5 px-3 text-on-surface focus:outline-none focus:border-primary-container"
        required
      />
    </div>
  );
}
