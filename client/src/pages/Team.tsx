export function Team() {
  return (
    <div className="animate-in fade-in duration-500">
      {/* Page Header */}
      <div className="flex justify-between items-end mb-stack-lg">
        <div>
          <h2 className="font-headline-md text-headline-md text-on-surface">
            Workspace Roster
          </h2>
          <p className="font-body-sm text-body-sm text-on-surface-variant mt-1">
            Manage team access, roles, and administrative permissions.
          </p>
        </div>
        <div className="flex gap-stack-sm">
          <button className="h-9 px-4 rounded border border-outline-variant hover:border-outline text-on-surface font-body-sm text-body-sm transition-colors flex items-center gap-2 bg-surface-container-low/50 backdrop-blur-sm">
            <span className="material-symbols-outlined text-[18px]">
              download
            </span>
            Export CSV
          </button>
        </div>
      </div>

      {/* Stats Grid (Bento Style) */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter mb-stack-lg">
        {/* Stat 1 */}
        <div className="bg-surface-container rounded-xl p-6 border border-white/5 relative overflow-hidden group">
          <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"></div>
          <div className="flex justify-between items-start mb-4">
            <div className="w-10 h-10 rounded-lg bg-surface-container-high border border-white/5 flex items-center justify-center shadow-inner">
              <span className="material-symbols-outlined text-on-surface-variant">
                group
              </span>
            </div>
            <span className="font-label-caps text-label-caps text-secondary px-2 py-1 bg-secondary/10 rounded border border-secondary/20">
              +12%
            </span>
          </div>
          <p className="font-body-sm text-body-sm text-on-surface-variant">
            Total Users
          </p>
          <h3 className="font-display-lg text-display-lg text-on-surface mt-1">
            1,248
          </h3>
        </div>

        {/* Stat 2 */}
        <div className="bg-surface-container rounded-xl p-6 border border-white/5 relative overflow-hidden group">
          <div className="absolute inset-0 bg-gradient-to-br from-secondary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"></div>
          <div className="flex justify-between items-start mb-4">
            <div className="w-10 h-10 rounded-lg bg-surface-container-high border border-white/5 flex items-center justify-center shadow-inner">
              <span className="material-symbols-outlined text-secondary">
                verified_user
              </span>
            </div>
            <span className="font-label-caps text-label-caps text-outline-variant px-2 py-1 bg-surface-container-high rounded border border-white/5">
              Active
            </span>
          </div>
          <p className="font-body-sm text-body-sm text-on-surface-variant">
            Active Members
          </p>
          <h3 className="font-display-lg text-display-lg text-on-surface mt-1">
            1,192
          </h3>
        </div>

        {/* Stat 3 */}
        <div className="bg-surface-container rounded-xl p-6 border border-white/5 relative overflow-hidden group">
          <div className="absolute inset-0 bg-gradient-to-br from-tertiary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"></div>
          <div className="flex justify-between items-start mb-4">
            <div className="w-10 h-10 rounded-lg bg-surface-container-high border border-white/5 flex items-center justify-center shadow-inner">
              <span className="material-symbols-outlined text-tertiary">
                mark_email_unread
              </span>
            </div>
            <span className="font-label-caps text-label-caps text-tertiary px-2 py-1 bg-tertiary/10 rounded border border-tertiary/20">
              Action Req.
            </span>
          </div>
          <p className="font-body-sm text-body-sm text-on-surface-variant">
            Pending Invites
          </p>
          <h3 className="font-display-lg text-display-lg text-on-surface mt-1">
            56
          </h3>
        </div>
      </div>

      {/* Roster Table Panel */}
      <div className="bg-surface-container-low rounded-xl border border-white/5 backdrop-blur-xl shadow-[0_8_32px_rgba(0,0,0,0.4)] overflow-hidden">
        {/* Table Toolbar */}
        <div className="p-4 border-b border-white/5 flex justify-between items-center bg-surface-container-lowest/50">
          <div className="relative w-72 group/search">
            <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-outline text-[18px] group-focus-within/search:text-primary transition-colors">
              search
            </span>
            <input
              type="text"
              placeholder="Filter by name or email..."
              className="w-full bg-surface border border-outline-variant/50 rounded pl-9 pr-3 py-1.5 font-body-sm text-body-sm text-on-surface placeholder-outline focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none transition-all"
            />
          </div>
          <div className="flex gap-2">
            <button className="h-8 px-3 rounded border border-outline-variant/50 hover:bg-white/5 text-on-surface-variant font-body-sm text-body-sm transition-colors flex items-center gap-1">
              <span className="material-symbols-outlined text-[16px]">
                filter_list
              </span>{" "}
              Filter
            </button>
          </div>
        </div>

        {/* Data Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-white/5 bg-surface-container/30">
                <th className="py-3 px-6 font-label-caps text-label-caps text-on-surface-variant uppercase tracking-wider font-semibold">
                  User
                </th>
                <th className="py-3 px-6 font-label-caps text-label-caps text-on-surface-variant uppercase tracking-wider font-semibold">
                  Role
                </th>
                <th className="py-3 px-6 font-label-caps text-label-caps text-on-surface-variant uppercase tracking-wider font-semibold">
                  Last Active
                </th>
                <th className="py-3 px-6 font-label-caps text-label-caps text-on-surface-variant uppercase tracking-wider font-semibold text-right">
                  Status
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {/* Row 1 (Admin) */}
              <tr className="hover:bg-white/[0.02] transition-colors group">
                <td className="py-4 px-6">
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-full overflow-hidden border border-white/10 shrink-0">
                      <img
                        src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&fit=crop"
                        alt="Sarah Chen"
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div>
                      <p className="font-body-sm text-body-sm font-medium text-on-surface">
                        Sarah Chen
                      </p>
                      <p className="font-body-sm text-[13px] text-on-surface-variant mt-0.5">
                        sarah.c@midnight.dev
                      </p>
                    </div>
                  </div>
                </td>
                <td className="py-4 px-6">
                  <span className="inline-flex items-center gap-1.5 px-2 py-1 rounded bg-primary-container/20 border border-primary/20 text-primary font-label-caps text-[10px]">
                    <span className="w-1.5 h-1.5 rounded-full bg-primary shadow-[0_0_8px_rgba(208,188,255,0.8)]"></span>
                    Workspace Admin
                  </span>
                </td>
                <td className="py-4 px-6 font-body-sm text-body-sm text-on-surface-variant">
                  Just now
                </td>
                <td className="py-4 px-6 text-right">
                  {/* Custom Toggle Switch */}
                  <label className="relative inline-flex items-center cursor-pointer justify-end">
                    <input
                      type="checkbox"
                      className="sr-only peer"
                      defaultChecked
                    />
                    <div className="w-9 h-5 bg-surface-container-highest peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:right-[18px] after:bg-on-surface after:border-gray-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-primary border border-white/10 shadow-inner"></div>
                  </label>
                </td>
              </tr>
              {/* Row 2 (Member) */}
              <tr className="hover:bg-white/[0.02] transition-colors group">
                <td className="py-4 px-6">
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-full overflow-hidden border border-white/10 shrink-0">
                      <img
                        src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&fit=crop"
                        alt="Marcus Johnson"
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div>
                      <p className="font-body-sm text-body-sm font-medium text-on-surface">
                        Marcus Johnson
                      </p>
                      <p className="font-body-sm text-[13px] text-on-surface-variant mt-0.5">
                        mjohnson@midnight.dev
                      </p>
                    </div>
                  </div>
                </td>
                <td className="py-4 px-6">
                  <span className="inline-flex items-center px-2 py-1 rounded bg-surface-container-high border border-white/5 text-on-surface-variant font-label-caps text-[10px]">
                    Developer
                  </span>
                </td>
                <td className="py-4 px-6 font-body-sm text-body-sm text-on-surface-variant">
                  2 hours ago
                </td>
                <td className="py-4 px-6 text-right">
                  <label className="relative inline-flex items-center cursor-pointer justify-end">
                    <input
                      type="checkbox"
                      className="sr-only peer"
                      defaultChecked
                    />
                    <div className="w-9 h-5 bg-surface-container-highest peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:right-[18px] after:bg-on-surface after:border-gray-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-primary border border-white/10 shadow-inner"></div>
                  </label>
                </td>
              </tr>
              {/* Row 3 (Member - Inactive) */}
              <tr className="hover:bg-white/[0.02] transition-colors group opacity-75">
                <td className="py-4 px-6">
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-full overflow-hidden border border-white/5 shrink-0 bg-surface-container-highest flex items-center justify-center text-on-surface-variant font-body-sm">
                      EL
                    </div>
                    <div>
                      <p className="font-body-sm text-body-sm font-medium text-on-surface">
                        Elena Rodriguez
                      </p>
                      <p className="font-body-sm text-[13px] text-outline mt-0.5">
                        elena.r@midnight.dev
                      </p>
                    </div>
                  </div>
                </td>
                <td className="py-4 px-6">
                  <span className="inline-flex items-center px-2 py-1 rounded bg-surface-container-high border border-white/5 text-on-surface-variant font-label-caps text-[10px]">
                    Designer
                  </span>
                </td>
                <td className="py-4 px-6 font-body-sm text-body-sm text-outline">
                  3 days ago
                </td>
                <td className="py-4 px-6 text-right">
                  <label className="relative inline-flex items-center cursor-pointer justify-end">
                    <input type="checkbox" className="sr-only peer" />
                    <div className="w-9 h-5 bg-surface-container-highest peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-outline after:border-outline-variant after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-primary border border-white/10 shadow-inner"></div>
                  </label>
                </td>
              </tr>
              {/* Row 4 (Pending) */}
              <tr className="hover:bg-white/[0.02] transition-colors group">
                <td className="py-4 px-6">
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-full overflow-hidden border border-dashed border-tertiary/50 shrink-0 bg-tertiary/5 flex items-center justify-center">
                      <span className="material-symbols-outlined text-tertiary text-[18px]">
                        mail
                      </span>
                    </div>
                    <div>
                      <p className="font-body-sm text-body-sm font-medium text-outline-variant italic">
                        Pending Invitation...
                      </p>
                      <p className="font-body-sm text-[13px] text-on-surface-variant mt-0.5">
                        david.kim@external.com
                      </p>
                    </div>
                  </div>
                </td>
                <td className="py-4 px-6">
                  <span className="inline-flex items-center px-2 py-1 rounded bg-surface-container-high border border-white/5 text-on-surface-variant font-label-caps text-[10px]">
                    Guest
                  </span>
                </td>
                <td className="py-4 px-6 font-body-sm text-body-sm text-tertiary/70">
                  Invited Today
                </td>
                <td className="py-4 px-6 text-right">
                  <button className="font-label-caps text-label-caps text-on-surface-variant hover:text-white transition-colors">
                    Resend
                  </button>
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        {/* Table Footer / Pagination */}
        <div className="p-4 border-t border-white/5 bg-surface-container-lowest/30 flex justify-between items-center">
          <p className="font-body-sm text-[13px] text-outline">
            Showing 1 to 4 of 1,248 users
          </p>
          <div className="flex gap-1">
            <button
              className="w-8 h-8 rounded border border-white/5 bg-surface-container-low flex items-center justify-center text-outline hover:bg-white/5 hover:text-white transition-colors disabled:opacity-50"
              disabled
            >
              <span className="material-symbols-outlined text-[18px]">
                chevron_left
              </span>
            </button>
            <button className="w-8 h-8 rounded border border-white/5 bg-surface-container-low flex items-center justify-center text-on-surface hover:bg-white/5 transition-colors">
              <span className="material-symbols-outlined text-[18px]">
                chevron_right
              </span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
