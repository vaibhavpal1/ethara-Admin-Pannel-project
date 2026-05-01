import { useEffect, useState } from "react";
import { changeUserRole, changeUserStatus, fetchUsers } from "@/lib/api";
import { useAuth } from "@/lib/auth";
import { useToast } from "@/components/ui/toast";
import { getApiErrorMessage } from "@/lib/apiError";

type UserRow = {
  id: string;
  email: string;
  name: string | null;
  role: string;
  status: string;
};

export function AdminPanel() {
  const { user } = useAuth();
  const { toast } = useToast();
  const [users, setUsers] = useState<UserRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string>("");

  const isAdmin = user?.role === "ADMIN";

  useEffect(() => {
    let mounted = true;
    (async () => {
      if (!isAdmin) return;
      setLoading(true);
      setError("");
      try {
        const res = await fetchUsers();
        if (mounted) setUsers(res.data?.users || []);
      } catch (e: any) {
        const msg = getApiErrorMessage(e, "Failed to load users");
        if (mounted) setError(msg);
        toast({ type: "error", title: "Failed", description: msg });
      } finally {
        if (mounted) setLoading(false);
      }
    })();

    return () => {
      mounted = false;
    };
  }, [isAdmin, toast]);

  if (!isAdmin) {
    return (
      <div className="text-on-surface-variant font-body-sm">Forbidden.</div>
    );
  }

  return (
    <div className="space-y-stack-lg animate-in fade-in duration-500">
      <div>
        <h2 className="font-headline-md text-headline-md text-on-surface mb-1">
          Admin Panel
        </h2>
        <p className="font-body-sm text-body-sm text-on-surface-variant">
          Manage users.
        </p>
      </div>

      {error && <div className="text-error font-body-sm">{error}</div>}

      <div className="glass-panel rounded-xl border border-outline-variant overflow-hidden">
        <div className="w-full overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-surface-container-highest/30 backdrop-blur-md border-b border-white/5">
                <th className="py-4 px-6 font-label-caps text-label-caps text-on-surface-variant font-semibold">
                  User
                </th>
                <th className="py-4 px-6 font-label-caps text-label-caps text-on-surface-variant font-semibold">
                  Role
                </th>
                <th className="py-4 px-6 font-label-caps text-label-caps text-on-surface-variant font-semibold">
                  Status
                </th>
                <th className="py-4 px-6 font-label-caps text-label-caps text-on-surface-variant font-semibold text-right">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="font-body-sm text-body-sm text-on-surface">
              {loading ? (
                <tr>
                  <td className="py-6 px-6 text-on-surface-variant" colSpan={4}>
                    Loading...
                  </td>
                </tr>
              ) : users.length === 0 ? (
                <tr>
                  <td className="py-6 px-6 text-on-surface-variant" colSpan={4}>
                    No users.
                  </td>
                </tr>
              ) : (
                users.map((u) => (
                  <tr
                    key={u.id}
                    className="border-b border-white/5 even:bg-surface-container-low/30 odd:bg-transparent"
                  >
                    <td className="py-4 px-6">
                      <div className="flex flex-col">
                        <span className="font-medium">{u.name || u.email}</span>
                        <span className="text-on-surface-variant">
                          {u.email}
                        </span>
                      </div>
                    </td>
                    <td className="py-4 px-6 text-on-surface-variant">
                      {u.role}
                    </td>
                    <td className="py-4 px-6 text-on-surface-variant">
                      {u.status}
                    </td>
                    <td className="py-4 px-6 text-right">
                      <div className="flex gap-2 justify-end">
                        <button
                          className="h-8 px-3 rounded border border-outline-variant/50 hover:bg-white/5 text-on-surface-variant transition-colors"
                          onClick={async () => {
                            try {
                              await changeUserRole(u.id, {
                                role: u.role === "ADMIN" ? "MEMBER" : "ADMIN",
                              });
                              toast({ type: "success", title: "Role updated" });
                              const res = await fetchUsers();
                              setUsers(res.data?.users || []);
                            } catch (e: any) {
                              const msg = getApiErrorMessage(
                                e,
                                "Failed to update role",
                              );
                              toast({
                                type: "error",
                                title: "Update failed",
                                description: msg,
                              });
                            }
                          }}
                        >
                          Toggle Role
                        </button>
                        <button
                          className="h-8 px-3 rounded border border-outline-variant/50 hover:bg-white/5 text-on-surface-variant transition-colors"
                          onClick={async () => {
                            try {
                              await changeUserStatus(u.id, {
                                status:
                                  u.status === "ACTIVE" ? "INACTIVE" : "ACTIVE",
                              });
                              toast({
                                type: "success",
                                title: "Status updated",
                              });
                              const res = await fetchUsers();
                              setUsers(res.data?.users || []);
                            } catch (e: any) {
                              const msg = getApiErrorMessage(
                                e,
                                "Failed to update status",
                              );
                              toast({
                                type: "error",
                                title: "Update failed",
                                description: msg,
                              });
                            }
                          }}
                        >
                          Toggle Status
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
