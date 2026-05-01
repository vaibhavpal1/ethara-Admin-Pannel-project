import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  deleteTask,
  fetchTasks,
  fetchUsers,
  updateTaskProgress,
  updateTaskStatus,
} from "@/lib/api";
import { useToast } from "@/components/ui/toast";
import { getApiErrorMessage } from "@/lib/apiError";
import { useAuth } from "@/lib/auth";
import { ProgressBar } from "@/components/ui/ProgressBar";

type Task = {
  id: string;
  title: string;
  description: string | null;
  status: string;
  priority?: string;
  progress?: number;
  dueDate: string | null;
  createdBy?: { id: string; name: string | null; email: string };
  assignedTo?: { id: string; name: string | null; email: string } | null;
};

type UserOption = {
  id: string;
  name: string | null;
  email: string;
};

const statuses = ["TODO", "IN_PROGRESS", "DONE", "BLOCKED"];
const statusLabels: Record<string, string> = {
  TODO: "To Do",
  IN_PROGRESS: "In Progress",
  BLOCKED: "Blocked",
  DONE: "Done",
};
const priorities = ["HIGH", "MEDIUM", "LOW"];
const priorityRank: Record<string, number> = { HIGH: 0, MEDIUM: 1, LOW: 2 };
const priorityStyles: Record<string, string> = {
  HIGH: "border-red-400/45 bg-red-500/12 text-red-300 theme-light:text-red-700",
  MEDIUM:
    "border-yellow-400/45 bg-yellow-500/12 text-yellow-200 theme-light:text-yellow-700",
  LOW: "border-green-400/45 bg-green-500/12 text-green-300 theme-light:text-green-700",
};
const statusRank: Record<string, number> = {
  BLOCKED: 0,
  IN_PROGRESS: 1,
  TODO: 2,
  DONE: 3,
};

export function Tasks() {
  const navigate = useNavigate();
  const { toast } = useToast();
  const { user } = useAuth();
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string>("");
  const [savingId, setSavingId] = useState<string>("");
  const [users, setUsers] = useState<UserOption[]>([]);
  const [statusFilter, setStatusFilter] = useState("ALL");
  const [assigneeFilter, setAssigneeFilter] = useState("ALL");
  const [priorityFilter, setPriorityFilter] = useState("ALL");
  const [minProgress, setMinProgress] = useState(0);
  const [deleteTarget, setDeleteTarget] = useState<Task | null>(null);
  const [deletingId, setDeletingId] = useState("");
  const [viewMode, setViewMode] = useState<"table" | "board">("board");
  const [draggingId, setDraggingId] = useState("");

  const isAdmin = user?.role === "ADMIN";
  const canEditTaskProgress = (task: Task) => task.assignedTo?.id === user?.id;
  const canDeleteTask = (task: Task) =>
    isAdmin || task.createdBy?.id === user?.id;
  const canMoveTaskStatus = (task: Task) =>
    isAdmin || task.assignedTo?.id === user?.id;

  const handleDeleteTask = async () => {
    if (!deleteTarget || !canDeleteTask(deleteTarget)) return;

    try {
      setDeletingId(deleteTarget.id);
      await deleteTask(deleteTarget.id);
      setTasks((prev) => prev.filter((item) => item.id !== deleteTarget.id));
      setDeleteTarget(null);
      toast({ type: "success", title: "Task deleted" });
    } catch (err: any) {
      const msg = getApiErrorMessage(err, "Failed to delete task");
      toast({ type: "error", title: "Delete failed", description: msg });
    } finally {
      setDeletingId("");
    }
  };

  const saveProgress = async (task: Task, progress: number) => {
    if (!canEditTaskProgress(task) || savingId === task.id) return;

    try {
      setSavingId(task.id);
      const res = await updateTaskProgress(task.id, { progress });
      const updated = res.data?.task;
      if (updated) {
        setTasks((prev) =>
          prev.map((x) => (x.id === task.id ? { ...x, ...updated } : x)),
        );
      }
      toast({
        type: "success",
        title: "Progress updated",
      });
    } catch (err: any) {
      const msg = getApiErrorMessage(err, "Failed to update progress");
      toast({
        type: "error",
        title: "Update failed",
        description: msg,
      });
    } finally {
      setSavingId("");
    }
  };

  const moveTaskStatus = async (task: Task, status: string) => {
    if (!canMoveTaskStatus(task) || task.status === status) return;

    const previous = tasks;
    setDraggingId(task.id);
    setTasks((prev) =>
      prev.map((item) => (item.id === task.id ? { ...item, status } : item)),
    );

    try {
      const res = await updateTaskStatus(task.id, { status });
      const updated = res.data?.task;
      if (updated) {
        setTasks((prev) =>
          prev.map((item) =>
            item.id === task.id ? { ...item, ...updated } : item,
          ),
        );
      }
      toast({ type: "success", title: "Status updated" });
    } catch (err: any) {
      setTasks(previous);
      const msg = getApiErrorMessage(err, "Failed to update status");
      toast({ type: "error", title: "Update failed", description: msg });
    } finally {
      setDraggingId("");
    }
  };

  useEffect(() => {
    let mounted = true;
    const loadTasks = async () => {
      setLoading(true);
      setError("");
      try {
        const res = await fetchTasks();
        const list = res.data?.tasks || [];
        if (mounted) setTasks(list);
      } catch (e: any) {
        const msg = getApiErrorMessage(e, "Failed to load tasks");
        if (mounted) setError(msg);
        toast({ type: "error", title: "Failed", description: msg });
      } finally {
        if (mounted) setLoading(false);
      }
    };

    void loadTasks();
    window.addEventListener("tasks:changed", loadTasks);

    return () => {
      mounted = false;
      window.removeEventListener("tasks:changed", loadTasks);
    };
  }, [toast]);

  useEffect(() => {
    let mounted = true;
    (async () => {
      if (!isAdmin) {
        setUsers([]);
        return;
      }

      try {
        const res = await fetchUsers();
        if (mounted) setUsers(res.data?.users || []);
      } catch {
        if (mounted) setUsers([]);
      }
    })();

    return () => {
      mounted = false;
    };
  }, [isAdmin]);

  const assigneeOptions = useMemo(() => {
    const byId = new Map<string, UserOption>();

    users.forEach((u) => byId.set(u.id, u));
    tasks.forEach((t) => {
      if (t.assignedTo?.id) {
        byId.set(t.assignedTo.id, {
          id: t.assignedTo.id,
          name: t.assignedTo.name,
          email: t.assignedTo.email,
        });
      }
    });

    return Array.from(byId.values()).sort((a, b) =>
      (a.name || a.email).localeCompare(b.name || b.email),
    );
  }, [tasks, users]);

  const rows = useMemo(() => {
    const filtered = tasks.filter((task) => {
      const matchesStatus =
        statusFilter === "ALL" || task.status === statusFilter;

      const matchesAssignee =
        !isAdmin ||
        assigneeFilter === "ALL" ||
        (assigneeFilter === "ME" && task.assignedTo?.id === user?.id) ||
        (assigneeFilter === "UNASSIGNED" && !task.assignedTo?.id) ||
        task.assignedTo?.id === assigneeFilter;

      const matchesPriority =
        priorityFilter === "ALL" || task.priority === priorityFilter;

      const matchesProgress = (task.progress ?? 0) >= minProgress;

      return (
        matchesStatus && matchesAssignee && matchesPriority && matchesProgress
      );
    });

    filtered.sort((a, b) => {
      const aDone = a.status === "DONE";
      const bDone = b.status === "DONE";
      if (aDone !== bDone) return aDone ? 1 : -1;

      const priorityDiff =
        (priorityRank[a.priority || "MEDIUM"] ?? 1) -
        (priorityRank[b.priority || "MEDIUM"] ?? 1);
      if (priorityDiff !== 0) return priorityDiff;

      const aDue = a.dueDate ? new Date(a.dueDate).getTime() : Infinity;
      const bDue = b.dueDate ? new Date(b.dueDate).getTime() : Infinity;
      if (aDue !== bDue) return aDue - bDue;

      const statusDiff =
        (statusRank[a.status] ?? 99) - (statusRank[b.status] ?? 99);
      if (statusDiff !== 0) return statusDiff;

      return (b.progress ?? 0) - (a.progress ?? 0);
    });

    return filtered;
  }, [
    assigneeFilter,
    isAdmin,
    minProgress,
    priorityFilter,
    statusFilter,
    tasks,
    user?.id,
  ]);

  const boardGroups = useMemo(() => {
    return statuses.reduce<Record<string, Task[]>>((acc, status) => {
      acc[status] = rows.filter((task) => task.status === status);
      return acc;
    }, {});
  }, [rows]);

  const resetFilters = () => {
    setStatusFilter("ALL");
    setAssigneeFilter("ALL");
    setPriorityFilter("ALL");
    setMinProgress(0);
  };

  return (
    <div className="space-y-stack-lg animate-in fade-in duration-500">
      <div className="flex items-end justify-between">
        <div>
          <h2 className="font-headline-md text-headline-md text-on-surface mb-1">
            Tasks
          </h2>
          <p className="font-body-sm text-body-sm text-on-surface-variant">
            Your accessible tasks.
          </p>
        </div>
        <div className="inline-flex rounded-lg border border-outline-variant/40 bg-surface-container/40 p-1">
          <button
            type="button"
            onClick={() => setViewMode("board")}
            className={
              "h-9 px-3 rounded-md text-sm transition-colors flex items-center gap-2 " +
              (viewMode === "board"
                ? "bg-primary-container text-on-primary"
                : "text-on-surface-variant hover:text-on-surface")
            }
          >
            <span className="material-symbols-outlined text-[18px]">
              view_kanban
            </span>
            Board
          </button>
          <button
            type="button"
            onClick={() => setViewMode("table")}
            className={
              "h-9 px-3 rounded-md text-sm transition-colors flex items-center gap-2 " +
              (viewMode === "table"
                ? "bg-primary-container text-on-primary"
                : "text-on-surface-variant hover:text-on-surface")
            }
          >
            <span className="material-symbols-outlined text-[18px]">
              table_rows
            </span>
            Table
          </button>
        </div>
      </div>

      {error && <div className="text-error font-body-sm">{error}</div>}

      <section className="glass-panel rounded-xl border border-outline-variant/70 p-gutter">
        <div className="grid grid-cols-1 md:grid-cols-3 xl:grid-cols-[1fr_1fr_1fr_1.2fr_auto] gap-stack-md items-end">
          <div className="flex flex-col gap-stack-sm">
            <label
              htmlFor="status-filter"
              className="font-label-caps text-label-caps text-on-surface-variant uppercase"
            >
              Status
            </label>
            <select
              id="status-filter"
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="h-11 rounded-lg border border-outline-variant/40 bg-surface-container/40 px-3 text-on-surface font-body-sm focus:outline-none focus:border-primary-container"
            >
              <option value="ALL">All statuses</option>
              {statuses.map((status) => (
                <option key={status} value={status}>
                  {status}
                </option>
              ))}
            </select>
          </div>

          {isAdmin && (
            <div className="flex flex-col gap-stack-sm">
              <label
                htmlFor="assignee-filter"
                className="font-label-caps text-label-caps text-on-surface-variant uppercase"
              >
                Assignee
              </label>
              <select
                id="assignee-filter"
                value={assigneeFilter}
                onChange={(e) => setAssigneeFilter(e.target.value)}
                className="h-11 rounded-lg border border-outline-variant/40 bg-surface-container/40 px-3 text-on-surface font-body-sm focus:outline-none focus:border-primary-container"
              >
                <option value="ALL">All assignees</option>
                {user && <option value="ME">Me</option>}
                <option value="UNASSIGNED">Unassigned</option>
                {assigneeOptions.map((assignee) => (
                  <option key={assignee.id} value={assignee.id}>
                    {assignee.name || assignee.email}
                    {assignee.id === user?.id ? " (me)" : ""}
                  </option>
                ))}
              </select>
            </div>
          )}

          <div className="flex flex-col gap-stack-sm">
            <label
              htmlFor="priority-filter"
              className="font-label-caps text-label-caps text-on-surface-variant uppercase"
            >
              Priority
            </label>
            <select
              id="priority-filter"
              value={priorityFilter}
              onChange={(e) => setPriorityFilter(e.target.value)}
              className="h-11 rounded-lg border border-outline-variant/40 bg-surface-container/40 px-3 text-on-surface font-body-sm focus:outline-none focus:border-primary-container"
            >
              <option value="ALL">All priorities</option>
              {priorities.map((priority) => (
                <option key={priority} value={priority}>
                  {priority}
                </option>
              ))}
            </select>
          </div>

          <div className="flex flex-col gap-stack-sm">
            <div className="flex items-center justify-between">
              <label
                htmlFor="progress-filter"
                className="font-label-caps text-label-caps text-on-surface-variant uppercase"
              >
                Progress at least
              </label>
              <span className="text-sm tabular-nums text-on-surface">
                {minProgress}%
              </span>
            </div>
            <input
              id="progress-filter"
              type="range"
              min={0}
              max={100}
              step={5}
              value={minProgress}
              onChange={(e) => setMinProgress(Number(e.target.value))}
              className="h-11 w-full accent-indigo-400 cursor-pointer"
            />
          </div>

          <button
            type="button"
            onClick={resetFilters}
            className="h-11 rounded-lg border border-outline-variant/40 px-4 text-on-surface-variant hover:text-on-surface hover:bg-white/5 transition-colors font-label-caps text-label-caps uppercase"
          >
            Reset
          </button>
        </div>

        <div className="mt-stack-md text-on-surface-variant font-body-sm">
          Showing {rows.length} of {tasks.length} tasks
        </div>
      </section>

      {viewMode === "board" ? (
        <div className="grid grid-cols-1 xl:grid-cols-4 gap-stack-md">
          {statuses.map((status) => (
            <section
              key={status}
              className="glass-panel rounded-xl border border-outline-variant/70 min-h-[420px] flex flex-col overflow-hidden"
              onDragOver={(e) => e.preventDefault()}
              onDrop={(e) => {
                e.preventDefault();
                const taskId = e.dataTransfer.getData("text/task-id");
                const task = tasks.find((item) => item.id === taskId);
                if (task) void moveTaskStatus(task, status);
              }}
            >
              <div className="px-4 py-3 border-b border-outline-variant/30 bg-surface-container-high/30 flex items-center justify-between">
                <div>
                  <h3 className="font-label-caps text-label-caps text-on-surface uppercase">
                    {statusLabels[status] || status}
                  </h3>
                  <p className="text-xs text-on-surface-variant">
                    {boardGroups[status]?.length || 0} tasks
                  </p>
                </div>
              </div>

              <div className="p-3 flex-1 space-y-3">
                {loading ? (
                  <div className="text-on-surface-variant font-body-sm p-3">
                    Loading...
                  </div>
                ) : (boardGroups[status]?.length || 0) === 0 ? (
                  <div className="border border-dashed border-outline-variant/40 rounded-lg p-4 text-center text-on-surface-variant font-body-sm">
                    Drop tasks here
                  </div>
                ) : (
                  boardGroups[status].map((task) => (
                    <article
                      key={task.id}
                      draggable={canMoveTaskStatus(task)}
                      onDragStart={(e) => {
                        e.dataTransfer.setData("text/task-id", task.id);
                        e.dataTransfer.effectAllowed = "move";
                      }}
                      onClick={() => navigate(`/tasks/${task.id}`)}
                      className={
                        "rounded-xl border border-outline-variant/40 bg-surface-container/55 p-4 shadow-sm transition-all cursor-pointer hover:border-primary/50 hover:-translate-y-0.5 " +
                        (draggingId === task.id ? "opacity-60" : "")
                      }
                    >
                      <div className="flex items-start justify-between gap-3">
                        <h4 className="text-on-surface font-semibold leading-snug">
                          {task.title}
                        </h4>
                        <span
                          className={
                            "inline-flex items-center justify-center px-2 py-1 rounded border font-label-caps text-[10px] shrink-0 " +
                            (priorityStyles[task.priority || "MEDIUM"] ||
                              priorityStyles.MEDIUM)
                          }
                        >
                          {task.priority || "MEDIUM"}
                        </span>
                      </div>

                      {task.description && (
                        <p className="mt-2 text-sm text-on-surface-variant line-clamp-2">
                          {task.description}
                        </p>
                      )}

                      <div className="mt-4 space-y-3">
                        <ProgressBar value={task.progress ?? 0} size="sm" />
                        <div className="flex items-center justify-between text-xs text-on-surface-variant gap-3">
                          <span className="truncate">
                            {task.assignedTo?.name ||
                              task.assignedTo?.email ||
                              "Unassigned"}
                          </span>
                          <span className="shrink-0">
                            {task.dueDate
                              ? new Date(task.dueDate).toLocaleDateString()
                              : "No due date"}
                          </span>
                        </div>
                      </div>
                    </article>
                  ))
                )}
              </div>
            </section>
          ))}
        </div>
      ) : (
      <div className="glass-panel rounded-xl border border-outline-variant overflow-hidden flex flex-col">
        <div className="w-full overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-surface-container-highest/30 backdrop-blur-md border-b border-white/5">
                <th className="py-4 px-6 font-label-caps text-label-caps text-on-surface-variant font-semibold">
                  Title
                </th>
                {isAdmin && (
                  <th className="py-4 px-6 font-label-caps text-label-caps text-on-surface-variant font-semibold">
                    Assignee
                  </th>
                )}
                <th className="py-4 px-6 font-label-caps text-label-caps text-on-surface-variant font-semibold">
                  Priority
                </th>
                <th className="py-4 px-6 font-label-caps text-label-caps text-on-surface-variant font-semibold">
                  Due
                </th>
                <th className="py-4 px-6 font-label-caps text-label-caps text-on-surface-variant font-semibold">
                  Status
                </th>
                <th className="py-4 px-6 font-label-caps text-label-caps text-on-surface-variant font-semibold">
                  Progress
                </th>
                <th className="py-4 px-6 font-label-caps text-label-caps text-on-surface-variant font-semibold text-right">
                  Delete
                </th>
              </tr>
            </thead>
            <tbody className="font-body-sm text-body-sm text-on-surface">
              {loading ? (
                <tr>
                  <td
                    className="py-6 px-6 text-on-surface-variant"
                    colSpan={isAdmin ? 7 : 6}
                  >
                    Loading...
                  </td>
                </tr>
              ) : rows.length === 0 ? (
                <tr>
                  <td
                    className="py-6 px-6 text-on-surface-variant"
                    colSpan={isAdmin ? 7 : 6}
                  >
                    No tasks found.
                  </td>
                </tr>
              ) : (
                rows.map((t) => (
                  <tr
                    key={t.id}
                    className="border-b border-white/5 even:bg-surface-container-low/30 odd:bg-transparent hover:bg-white/2 transition-colors group cursor-pointer"
                    onClick={() => navigate(`/tasks/${t.id}`)}
                  >
                    <td className="py-4 px-6 font-medium group-hover:text-primary transition-colors">
                      {t.title}
                    </td>
                    {isAdmin && (
                      <td className="py-4 px-6 text-on-surface-variant">
                        {t.assignedTo?.name ||
                          t.assignedTo?.email ||
                          "Unassigned"}
                      </td>
                    )}
                    <td className="py-4 px-6">
                      <span
                        className={
                          "inline-flex items-center justify-center px-2.5 py-1 rounded border font-label-caps text-[10px] " +
                          (priorityStyles[t.priority || "MEDIUM"] ||
                            priorityStyles.MEDIUM)
                        }
                      >
                        {t.priority || "MEDIUM"}
                      </span>
                    </td>
                    <td className="py-4 px-6 text-on-surface-variant">
                      {t.dueDate
                        ? new Date(t.dueDate).toLocaleDateString()
                        : "-"}
                    </td>
                    <td className="py-4 px-6">
                      <span className="inline-flex items-center justify-center px-2.5 py-1 rounded border border-outline-variant/40 bg-surface-container-high/20 text-on-surface-variant font-label-caps text-[10px]">
                        {t.status}
                      </span>
                    </td>
                    <td
                      className="py-4 px-6"
                      onClick={(e) => e.stopPropagation()}
                    >
                      <div className="flex flex-col gap-2">
                        <ProgressBar value={t.progress ?? 0} />
                        {canEditTaskProgress(t) && (
                          <div className="flex items-center gap-2">
                            <input
                              type="range"
                              min={0}
                              max={100}
                              step={1}
                              value={t.progress ?? 0}
                              disabled={savingId === t.id}
                              className="w-full accent-indigo-400 cursor-pointer transition-opacity disabled:cursor-wait disabled:opacity-70"
                              onChange={(e) => {
                                const next = Number(e.target.value);
                                setTasks((prev) =>
                                  prev.map((x) =>
                                    x.id === t.id
                                      ? { ...x, progress: next }
                                      : x,
                                  ),
                                );
                              }}
                              onPointerUp={(e) =>
                                void saveProgress(
                                  t,
                                  Number(e.currentTarget.value),
                                )
                              }
                              onKeyUp={(e) => {
                                if (
                                  e.key === "ArrowLeft" ||
                                  e.key === "ArrowRight" ||
                                  e.key === "Home" ||
                                  e.key === "End"
                                ) {
                                  void saveProgress(
                                    t,
                                    Number(e.currentTarget.value),
                                  );
                                }
                              }}
                              onBlur={(e) =>
                                void saveProgress(
                                  t,
                                  Number(e.currentTarget.value),
                                )
                              }
                            />
                          </div>
                        )}
                      </div>
                    </td>
                    <td
                      className="py-4 px-6 text-right"
                      onClick={(e) => e.stopPropagation()}
                    >
                      {canDeleteTask(t) && (
                        <button
                          type="button"
                          className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-red-400/20 text-red-300 hover:bg-red-500/10 hover:text-red-200 transition-colors"
                          aria-label={`Delete ${t.title}`}
                          onClick={() => setDeleteTarget(t)}
                        >
                          <span className="material-symbols-outlined text-[18px]">
                            delete
                          </span>
                        </button>
                      )}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
      )}

      {deleteTarget && (
        <div className="fixed inset-0 z-100">
          <div
            className="absolute inset-0 bg-black/60"
            onClick={() => {
              if (!deletingId) setDeleteTarget(null);
            }}
          />
          <div className="absolute inset-0 flex items-center justify-center p-4">
            <div className="w-full max-w-md rounded-xl border border-outline-variant/30 bg-surface-container-low/95 backdrop-blur-xl shadow-2xl p-6">
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-lg bg-red-500/10 border border-red-400/20 text-red-300 flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined">delete</span>
                </div>
                <div className="min-w-0">
                  <h3 className="font-headline-md text-headline-md text-on-surface">
                    Delete Task
                  </h3>
                  <p className="mt-2 text-on-surface-variant font-body-sm">
                    This will permanently delete{" "}
                    <span className="text-on-surface font-semibold">
                      {deleteTarget.title}
                    </span>{" "}
                    from every task view.
                  </p>
                </div>
              </div>

              <div className="mt-6 flex justify-end gap-2">
                <button
                  type="button"
                  disabled={!!deletingId}
                  className="h-10 px-4 rounded-lg border border-outline-variant/50 hover:bg-white/5 text-on-surface-variant transition-colors disabled:opacity-60"
                  onClick={() => setDeleteTarget(null)}
                >
                  Cancel
                </button>
                <button
                  type="button"
                  disabled={!!deletingId}
                  className="h-10 px-4 rounded-lg bg-red-500/90 hover:bg-red-500 text-white transition-colors disabled:opacity-60 disabled:cursor-wait"
                  onClick={() => void handleDeleteTask()}
                >
                  {deletingId ? "Deleting..." : "Delete"}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
