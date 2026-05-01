import { useNavigate } from "react-router-dom";

export function Dashboard() {
  const navigate = useNavigate();

  return (
    <div className="space-y-stack-lg animate-in fade-in duration-500">
      {/* Header */}
      <div className="flex items-end justify-between">
        <div>
          <h2 className="font-headline-md text-headline-md text-on-surface mb-1">
            Dashboard Overview
          </h2>
          <p className="font-body-sm text-body-sm text-on-surface-variant">
            Track your team's velocity and key project metrics.
          </p>
        </div>
        <div className="flex gap-2">
          <button className="px-4 py-2 border border-outline-variant rounded-md font-label-caps text-label-caps text-on-surface hover:bg-surface-container-high transition-colors flex items-center gap-2">
            <span className="material-symbols-outlined text-[16px]">
              filter_list
            </span>
            Filter
          </button>
        </div>
      </div>

      {/* Stats Grid (Bento Style) */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter">
        {/* Stat Card 1 */}
        <div className="glass-panel rounded-xl p-6 border border-primary/20 shadow-[inset_0_0_20px_rgba(208,188,255,0.05)] relative overflow-hidden group">
          <div className="absolute top-0 right-0 w-32 h-32 bg-primary/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/4"></div>
          <div className="flex justify-between items-start mb-4 relative z-10">
            <div className="w-10 h-10 rounded-lg bg-surface-container flex items-center justify-center border border-white/5">
              <span className="material-symbols-outlined text-primary">
                layers
              </span>
            </div>
            <span className="font-label-caps text-label-caps text-secondary px-2 py-1 rounded bg-secondary/10">
              +12%
            </span>
          </div>
          <p className="font-body-sm text-body-sm text-on-surface-variant mb-1 relative z-10">
            Total Active Tasks
          </p>
          <h3 className="font-display-lg text-display-lg text-on-surface tracking-tight relative z-10">
            248
          </h3>
        </div>

        {/* Stat Card 2 */}
        <div className="glass-panel rounded-xl p-6 border border-tertiary/20 shadow-[inset_0_0_20px_rgba(255,184,105,0.05)] relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-tertiary/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/4"></div>
          <div className="flex justify-between items-start mb-4 relative z-10">
            <div className="w-10 h-10 rounded-lg bg-surface-container flex items-center justify-center border border-white/5">
              <span className="material-symbols-outlined text-tertiary">
                trending_up
              </span>
            </div>
            <span className="font-label-caps text-label-caps text-outline px-2 py-1 rounded bg-surface-container-high">
              Stable
            </span>
          </div>
          <p className="font-body-sm text-body-sm text-on-surface-variant mb-1 relative z-10">
            In Progress
          </p>
          <h3 className="font-display-lg text-display-lg text-on-surface tracking-tight relative z-10">
            112
          </h3>
        </div>

        {/* Stat Card 3 */}
        <div className="glass-panel rounded-xl p-6 border border-error/20 shadow-[inset_0_0_20px_rgba(255,180,171,0.05)] relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-error/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/4"></div>
          <div className="flex justify-between items-start mb-4 relative z-10">
            <div className="w-10 h-10 rounded-lg bg-surface-container flex items-center justify-center border border-white/5">
              <span className="material-symbols-outlined text-error">
                warning
              </span>
            </div>
            <span className="font-label-caps text-label-caps text-error px-2 py-1 rounded bg-error/10">
              Action Req
            </span>
          </div>
          <p className="font-body-sm text-body-sm text-on-surface-variant mb-1 relative z-10">
            Overdue Tasks
          </p>
          <h3 className="font-display-lg text-display-lg text-on-surface tracking-tight relative z-10">
            14
          </h3>
        </div>
      </div>

      {/* Task List Section */}
      <div className="glass-panel rounded-xl border border-outline-variant overflow-hidden flex flex-col">
        <div className="px-6 py-5 border-b border-white/5 flex justify-between items-center bg-surface-container-lowest/50">
          <h3 className="font-headline-md text-[18px] font-semibold text-on-surface">
            Recent Activity Stream
          </h3>
          <button className="font-body-sm text-body-sm text-primary hover:text-primary-fixed transition-colors">
            View All
          </button>
        </div>
        <div className="w-full overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-surface-container-highest/30 backdrop-blur-md border-b border-white/5">
                <th className="py-4 px-6 font-label-caps text-label-caps text-on-surface-variant font-semibold">
                  Task Name
                </th>
                <th className="py-4 px-6 font-label-caps text-label-caps text-on-surface-variant font-semibold">
                  Project
                </th>
                <th className="py-4 px-6 font-label-caps text-label-caps text-on-surface-variant font-semibold">
                  Assignee
                </th>
                <th className="py-4 px-6 font-label-caps text-label-caps text-on-surface-variant font-semibold">
                  Due Date
                </th>
                <th className="py-4 px-6 font-label-caps text-label-caps text-on-surface-variant font-semibold">
                  Status
                </th>
              </tr>
            </thead>
            <tbody className="font-body-sm text-body-sm text-on-surface">
              {/* Row 1 */}
              <tr className="border-b border-white/5 even:bg-surface-container-low/30 odd:bg-transparent hover:bg-white/[0.02] transition-colors group">
                <td className="py-4 px-6">
                  <div className="flex items-center gap-3">
                    <span className="w-2 h-2 rounded-full bg-secondary-container"></span>
                    <span
                      className="font-medium group-hover:text-primary transition-colors cursor-pointer"
                      onClick={() => navigate("/task/4092")}
                    >
                      Implement Enterprise SSO Integration
                    </span>
                  </div>
                </td>
                <td className="py-4 px-6 text-on-surface-variant">
                  Core Platform v2
                </td>
                <td className="py-4 px-6">
                  <div className="flex items-center gap-2">
                    <div className="w-6 h-6 rounded-full bg-surface-container-high overflow-hidden border border-outline-variant">
                      <img
                        src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&fit=crop"
                        alt="Assignee"
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <span>Alex M.</span>
                  </div>
                </td>
                <td className="py-4 px-6 text-on-surface-variant">
                  Today, 5:00 PM
                </td>
                <td className="py-4 px-6">
                  <span className="inline-flex items-center justify-center px-2.5 py-1 rounded border border-secondary/20 bg-secondary/10 text-secondary font-label-caps text-[10px]">
                    DONE
                  </span>
                </td>
              </tr>
              {/* Row 2 */}
              <tr className="border-b border-white/5 even:bg-surface-container-low/30 odd:bg-transparent hover:bg-white/[0.02] transition-colors group">
                <td className="py-4 px-6">
                  <div className="flex items-center gap-3">
                    <span className="w-2 h-2 rounded-full bg-tertiary-container"></span>
                    <span className="font-medium group-hover:text-primary transition-colors cursor-pointer">
                      Database Migration Setup
                    </span>
                  </div>
                </td>
                <td className="py-4 px-6 text-on-surface-variant">
                  Infrastructure
                </td>
                <td className="py-4 px-6">
                  <div className="flex items-center gap-2">
                    <div className="w-6 h-6 rounded-full bg-surface-container-high overflow-hidden border border-outline-variant">
                      <img
                        src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=100&fit=crop"
                        alt="Assignee"
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <span>Sarah J.</span>
                  </div>
                </td>
                <td className="py-4 px-6 text-on-surface-variant">Tomorrow</td>
                <td className="py-4 px-6">
                  <span className="inline-flex items-center justify-center px-2.5 py-1 rounded border border-tertiary/20 bg-tertiary/10 text-tertiary font-label-caps text-[10px]">
                    IN PROGRESS
                  </span>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
