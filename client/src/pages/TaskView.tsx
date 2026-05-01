import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { fetchTask, updateTaskProgress } from "@/lib/api";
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

const priorityStyles: Record<string, string> = {
  HIGH: "border-red-400/45 bg-red-500/12 text-red-300 theme-light:text-red-700",
  MEDIUM:
    "border-yellow-400/45 bg-yellow-500/12 text-yellow-200 theme-light:text-yellow-700",
  LOW: "border-green-400/45 bg-green-500/12 text-green-300 theme-light:text-green-700",
};

export function TaskView() {
  const { id } = useParams();
  const { toast } = useToast();
  const { user } = useAuth();
  const [task, setTask] = useState<Task | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string>("");
  const [saving, setSaving] = useState(false);

  const canEditProgress =
    !!task?.assignedTo?.id && task.assignedTo.id === user?.id;

  const saveProgress = async (progress: number) => {
    if (!task || !canEditProgress || saving) return;

    try {
      setSaving(true);
      const res = await updateTaskProgress(task.id, { progress });
      if (res.data?.task) setTask(res.data.task);
      toast({ type: "success", title: "Progress updated" });
    } catch (err: any) {
      const msg = getApiErrorMessage(err, "Failed to update progress");
      toast({
        type: "error",
        title: "Update failed",
        description: msg,
      });
    } finally {
      setSaving(false);
    }
  };

  useEffect(() => {
    let mounted = true;
    (async () => {
      if (!id) return;
      setLoading(true);
      setError("");
      try {
        const res = await fetchTask(id);
        if (mounted) setTask(res.data?.task || null);
      } catch (e: any) {
        const msg = getApiErrorMessage(e, "Failed to load task");
        if (mounted) setError(msg);
        toast({ type: "error", title: "Failed", description: msg });
      } finally {
        if (mounted) setLoading(false);
      }
    })();

    return () => {
      mounted = false;
    };
  }, [id, toast]);

  if (loading)
    return (
      <div className="text-on-surface-variant font-body-sm">Loading...</div>
    );
  if (error) return <div className="text-error font-body-sm">{error}</div>;
  if (!task)
    return (
      <div className="text-on-surface-variant font-body-sm">
        Task not found.
      </div>
    );

  return (
    <div className="space-y-stack-lg animate-in fade-in duration-500">
      <header className="flex flex-col gap-stack-sm pb-stack-md border-b border-outline-variant/20">
        <h1 className="font-display-lg text-display-lg text-inverse-surface tracking-tight">
          {task.title}
        </h1>
        {task.description && (
          <p className="text-on-surface-variant font-body-base">
            {task.description}
          </p>
        )}
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-gutter items-start">
        <div className="lg:col-span-2 flex flex-col gap-stack-md">
          <article className="bg-surface-container-low/80 backdrop-blur-xl border border-outline-variant/30 rounded-xl p-gutter shadow-lg flex flex-col gap-stack-md">
            <div className="flex items-center justify-between border-b border-outline-variant/20 pb-4 mb-2">
              <h2 className="font-headline-md text-headline-md text-on-surface">
                Details
              </h2>
            </div>
            <div className="space-y-3 text-on-surface-variant font-body-base">
              <div>
                <span className="text-on-surface-variant">Status: </span>
                <span className="text-on-surface">{task.status}</span>
              </div>
              <div>
                <span className="text-on-surface-variant">Priority: </span>
                <span
                  className={
                    "inline-flex items-center justify-center px-2.5 py-1 rounded border font-label-caps text-[10px] " +
                    (priorityStyles[task.priority || "MEDIUM"] ||
                      priorityStyles.MEDIUM)
                  }
                >
                  {task.priority || "MEDIUM"}
                </span>
              </div>
              <div>
                <span className="text-on-surface-variant">Due: </span>
                <span className="text-on-surface">
                  {task.dueDate ? new Date(task.dueDate).toLocaleString() : "-"}
                </span>
              </div>
              <div>
                <span className="text-on-surface-variant">Assignee: </span>
                <span className="text-on-surface">
                  {task.assignedTo?.name ||
                    task.assignedTo?.email ||
                    "Unassigned"}
                </span>
              </div>
              <div className="pt-2">
                <div className="text-on-surface-variant mb-2">Progress</div>
                <ProgressBar value={task.progress ?? 0} />
                {canEditProgress && (
                  <div className="mt-2">
                    <input
                      type="range"
                      min={0}
                      max={100}
                      step={1}
                      value={task.progress ?? 0}
                      disabled={saving}
                      className="w-full accent-indigo-400 cursor-pointer transition-opacity disabled:cursor-wait disabled:opacity-70"
                      onChange={(e) => {
                        const next = Number(e.target.value);
                        setTask((prev) =>
                          prev ? { ...prev, progress: next } : prev,
                        );
                      }}
                      onPointerUp={(e) =>
                        void saveProgress(Number(e.currentTarget.value))
                      }
                      onKeyUp={(e) => {
                        if (
                          e.key === "ArrowLeft" ||
                          e.key === "ArrowRight" ||
                          e.key === "Home" ||
                          e.key === "End"
                        ) {
                          void saveProgress(Number(e.currentTarget.value));
                        }
                      }}
                      onBlur={(e) =>
                        void saveProgress(Number(e.currentTarget.value))
                      }
                    />
                  </div>
                )}
              </div>
              <div>
                <span className="text-on-surface-variant">Created by: </span>
                <span className="text-on-surface">
                  {task.createdBy?.name || task.createdBy?.email || "-"}
                </span>
              </div>
            </div>
          </article>
        </div>
      </div>
    </div>
  );
}
