import { useNavigate } from "react-router-dom";

export function TaskDetails() {
  const navigate = useNavigate();

  return (
    <div className="flex flex-col gap-stack-lg animate-in fade-in duration-500">
      <header className="flex flex-col gap-stack-sm pb-stack-md border-b border-outline-variant/20">
        <div className="flex items-center gap-2 text-on-surface-variant font-label-caps text-label-caps mb-2">
          <span
            className="cursor-pointer hover:text-primary transition-colors"
            onClick={() => navigate("/projects/tachyon")}
          >
            PROJECT: TACHYON
          </span>
          <span className="material-symbols-outlined text-[14px]">
            chevron_right
          </span>
          <span className="text-primary">TASK-4092</span>
        </div>
        <h1 className="font-display-lg text-display-lg text-inverse-surface tracking-tight">
          Implement Enterprise SSO Integration
        </h1>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-gutter items-start">
        <div className="lg:col-span-2 flex flex-col gap-stack-md">
          <article className="bg-surface-container-low/80 backdrop-blur-xl border border-outline-variant/30 rounded-xl p-gutter shadow-lg flex flex-col gap-stack-md">
            <div className="flex items-center justify-between border-b border-outline-variant/20 pb-4 mb-2">
              <h2 className="font-headline-md text-headline-md text-on-surface">
                Description
              </h2>
              <button className="text-on-surface-variant hover:text-primary transition-colors flex items-center justify-center p-2">
                <span className="material-symbols-outlined">edit</span>
              </button>
            </div>
            <div className="prose prose-invert max-w-none font-body-base text-body-base text-on-surface-variant space-y-6">
              <p>
                We need to implement a robust Single Sign-On (SSO) integration
                to support our enterprise tier customers. This will require
                integrating with standard SAML 2.0 and OIDC identity providers
                such as Okta, Azure AD, and Google Workspace.
              </p>
              <h3 className="font-headline-md text-[18px] font-semibold text-inverse-surface mt-6 mb-3">
                Acceptance Criteria
              </h3>
              <ul className="list-disc pl-6 space-y-2">
                <li>
                  Users can successfully authenticate using an external IDP.
                </li>
                <li>
                  Just-in-Time (JIT) provisioning creates new user records upon
                  first successful login.
                </li>
                <li>
                  Existing user sessions are gracefully invalidated upon IDP
                  logout.
                </li>
                <li>
                  Audit logs capture all authentication attempts (success and
                  failure).
                </li>
              </ul>
              <h3 className="font-headline-md text-[18px] font-semibold text-inverse-surface mt-8 mb-3">
                Technical Implementation Notes
              </h3>
              <p>
                The core authentication middleware should be updated to handle
                the new provider strategies. Ensure that the callback endpoint
                is securely validating state tokens to prevent CSRF attacks.
              </p>
              <div className="bg-surface-container rounded-lg border border-outline-variant/30 p-4 font-code text-code text-secondary-fixed overflow-x-auto my-4">
                <pre>
                  <code>{`// Example strategy configuration
const samlConfig = {
  entryPoint: process.env.SAML_ENTRY_POINT,
  issuer: 'taskflow-pro-sp',
  cert: process.env.IDP_PUBLIC_CERT,
  identifierFormat: null
};

passport.use(new SamlStrategy(samlConfig, authCallback));`}</code>
                </pre>
              </div>
            </div>
          </article>
        </div>
        <div className="lg:col-span-1 flex flex-col gap-stack-md">
          <div className="bg-surface-container-low/80 backdrop-blur-xl border border-outline-variant/30 rounded-xl p-gutter shadow-lg flex flex-col gap-stack-md">
            <h2 className="font-headline-md text-[18px] font-semibold text-inverse-surface border-b border-outline-variant/20 pb-3">
              Properties
            </h2>
            <div className="flex flex-col gap-4">
              <div className="flex items-center justify-between">
                <span className="text-on-surface-variant font-body-sm text-body-sm">
                  Status
                </span>
                <span className="bg-primary/10 border border-primary/30 text-primary font-label-caps text-label-caps px-3 py-1 rounded-full flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse"></span>
                  IN PROGRESS
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-on-surface-variant font-body-sm text-body-sm">
                  Priority
                </span>
                <span className="flex items-center gap-1.5 text-error font-body-sm text-body-sm font-semibold">
                  <span
                    className="material-symbols-outlined text-[16px]"
                    style={{ fontVariationSettings: "'FILL' 1" }}
                  >
                    keyboard_double_arrow_up
                  </span>
                  Critical
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-on-surface-variant font-body-sm text-body-sm">
                  Due Date
                </span>
                <span className="flex items-center gap-1.5 text-on-surface font-body-sm text-body-sm">
                  <span className="material-symbols-outlined text-[16px] text-on-surface-variant">
                    calendar_today
                  </span>
                  Oct 24, 2023
                </span>
              </div>
              <div className="flex items-center justify-between pt-2">
                <span className="text-on-surface-variant font-body-sm text-body-sm">
                  Assignee
                </span>
                <div className="flex items-center gap-2">
                  <div className="h-6 w-6 rounded-full bg-surface-container-high overflow-hidden border border-outline-variant">
                    <img
                      src="https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=100&fit=crop"
                      alt="Assignee avatar"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <span className="text-on-surface font-body-sm text-body-sm font-medium">
                    Alex Chen
                  </span>
                </div>
              </div>
            </div>
          </div>
          <div className="bg-surface-container-low/80 backdrop-blur-xl border border-outline-variant/30 rounded-xl p-gutter shadow-lg flex flex-col gap-stack-sm">
            <h2 className="font-headline-md text-[18px] font-semibold text-inverse-surface border-b border-outline-variant/20 pb-3 mb-2">
              History
            </h2>
            <div className="relative pl-3 space-y-6 before:absolute before:inset-y-0 before:left-[15px] before:w-[2px] before:bg-outline-variant/20">
              <div className="relative flex items-start gap-4">
                <div className="absolute left-[-3px] top-1.5 w-2 h-2 rounded-full bg-primary ring-4 ring-surface-container-low"></div>
                <div className="flex flex-col ml-3">
                  <span className="font-body-sm text-body-sm text-inverse-surface font-medium">
                    Status changed to In Progress
                  </span>
                  <span className="font-body-sm text-[12px] text-on-surface-variant">
                    by Alex Chen • 2 hours ago
                  </span>
                </div>
              </div>
              <div className="relative flex items-start gap-4">
                <div className="absolute left-[-3px] top-1.5 w-2 h-2 rounded-full bg-outline-variant ring-4 ring-surface-container-low"></div>
                <div className="flex flex-col ml-3">
                  <span className="font-body-sm text-body-sm text-on-surface">
                    Assigned to Alex Chen
                  </span>
                  <span className="font-body-sm text-[12px] text-on-surface-variant">
                    by Sarah Jenkins • Yesterday, 4:30 PM
                  </span>
                </div>
              </div>
              <div className="relative flex items-start gap-4">
                <div className="absolute left-[-3px] top-1.5 w-2 h-2 rounded-full bg-outline-variant ring-4 ring-surface-container-low"></div>
                <div className="flex flex-col ml-3">
                  <span className="font-body-sm text-body-sm text-on-surface">
                    Task created
                  </span>
                  <span className="font-body-sm text-[12px] text-on-surface-variant">
                    by Sarah Jenkins • Oct 12, 10:15 AM
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
