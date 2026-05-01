import { useEffect, useMemo, useState } from "react";
import { createTask, fetchUsers } from "@/lib/api";
import { useToast } from "@/components/ui/toast";
import { getApiErrorMessage } from "@/lib/apiError";

type UserOption = {
  id: string;
  email: string;
  name: string | null;
  status: string;
};

type Props = {
  open: boolean;
  onClose: () => void;
  onCreated?: () => void;
};

export function CreateTaskDialog({ open, onClose, onCreated }: Props) {
  const { toast } = useToast();
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [priority, setPriority] = useState("MEDIUM");
  const [assignedToId, setAssignedToId] = useState<string>("");
  const [dueDate, setDueDate] = useState("");
  const [users, setUsers] = useState<UserOption[]>([]);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string>("");

  useEffect(() => {
    let mounted = true;
    (async () => {
      if (!open) return;
      setError("");
      try {
        const res = await fetchUsers();
        const list = (res.data?.users || []) as UserOption[];
        if (mounted) setUsers(list);
      } catch (e: any) {
        const msg = getApiErrorMessage(e, "Failed to load users");
        if (mounted) setError(msg);
        toast({ type: "error", title: "Failed", description: msg });
      }
    })();

    return () => {
      mounted = false;
    };
  }, [open, toast]);

  useEffect(() => {
    if (!open) return;
    setTitle("");
    setDescription("");
    setPriority("MEDIUM");
    setAssignedToId("");
    setDueDate("");
    setError("");
  }, [open]);

  const activeUsers = useMemo(
    () => users.filter((u) => u.status === "ACTIVE"),
    [users],
  );

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-100">
      <div className="absolute inset-0 bg-black/60" onClick={onClose} />
      <div className="absolute inset-0 flex items-center justify-center p-4">
        <div className="w-full max-w-lg rounded-xl border border-outline-variant/30 bg-surface-container-low/95 backdrop-blur-xl shadow-2xl p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-headline-md text-headline-md text-on-surface">
              Create Task
            </h3>
            <button
              className="text-on-surface-variant hover:text-on-surface"
              onClick={onClose}
            >
              <span className="material-symbols-outlined">close</span>
            </button>
          </div>

          {error && <div className="text-error font-body-sm mb-3">{error}</div>}

          <div className="space-y-3">
            <div className="space-y-1">
              <label className="font-label-caps text-label-caps text-on-surface-variant uppercase">
                Title
              </label>
              <input
                className="w-full bg-surface-container/20 border border-outline-variant/30 rounded-lg py-2 px-3 text-on-surface focus:outline-none"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
              />
            </div>

            <div className="space-y-1">
              <label className="font-label-caps text-label-caps text-on-surface-variant uppercase">
                Description
              </label>
              <textarea
                className="w-full bg-surface-container/20 border border-outline-variant/30 rounded-lg py-2 px-3 text-on-surface focus:outline-none min-h-[90px]"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              <div className="space-y-1">
                <label className="font-label-caps text-label-caps text-on-surface-variant uppercase">
                  Priority
                </label>
                <select
                  className="w-full bg-surface-container/20 border border-outline-variant/30 rounded-lg py-2 px-3 text-on-surface focus:outline-none"
                  value={priority}
                  onChange={(e) => setPriority(e.target.value)}
                >
                  <option value="LOW">Low</option>
                  <option value="MEDIUM">Medium</option>
                  <option value="HIGH">High</option>
                </select>
              </div>

              <div className="space-y-1">
                <label className="font-label-caps text-label-caps text-on-surface-variant uppercase">
                  Assign To
                </label>
                <select
                  className="w-full bg-surface-container/20 border border-outline-variant/30 rounded-lg py-2 px-3 text-on-surface focus:outline-none"
                  value={assignedToId}
                  onChange={(e) => setAssignedToId(e.target.value)}
                >
                  <option value="">Unassigned</option>
                  {activeUsers.map((u) => (
                    <option key={u.id} value={u.id}>
                      {u.name || u.email}
                    </option>
                  ))}
                </select>
              </div>

              <div className="space-y-1">
                <label className="font-label-caps text-label-caps text-on-surface-variant uppercase">
                  Due Date
                </label>
                <input
                  type="datetime-local"
                  className="w-full bg-surface-container/20 border border-outline-variant/30 rounded-lg py-2 px-3 text-on-surface focus:outline-none"
                  value={dueDate}
                  onChange={(e) => setDueDate(e.target.value)}
                />
              </div>
            </div>
          </div>

          <div className="mt-5 flex justify-end gap-2">
            <button
              className="h-9 px-4 rounded border border-outline-variant/50 hover:bg-white/5 text-on-surface-variant transition-colors"
              onClick={onClose}
              disabled={saving}
            >
              Cancel
            </button>
            <button
              className="h-9 px-4 rounded bg-primary-container hover:bg-primary text-on-primary-container transition-colors"
              disabled={saving || !title.trim()}
              onClick={async () => {
                setSaving(true);
                setError("");
                try {
                  await createTask({
                    title,
                    description: description.trim() ? description : undefined,
                    priority,
                    assignedToId: assignedToId || undefined,
                    dueDate: dueDate
                      ? new Date(dueDate).toISOString()
                      : undefined,
                  });
                  toast({ type: "success", title: "Task created" });
                  window.dispatchEvent(new Event("tasks:changed"));
                  onClose();
                  onCreated?.();
                } catch (e: any) {
                  const msg = getApiErrorMessage(e, "Failed to create task");
                  setError(msg);
                  toast({
                    type: "error",
                    title: "Create failed",
                    description: msg,
                  });
                } finally {
                  setSaving(false);
                }
              }}
            >
              {saving ? "Creating..." : "Create"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
