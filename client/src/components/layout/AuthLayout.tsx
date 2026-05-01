import { Outlet } from "react-router-dom";

export function AuthLayout() {
  return (
    <div className="bg-surface-container-lowest text-on-background min-h-screen flex w-full overflow-hidden antialiased selection:bg-primary-container/30 selection:text-primary">
      {/* Left Side: Abstract Visual */}
      <div className="hidden lg:block lg:w-[55%] relative h-screen border-r border-outline-variant/10">
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-surface-container-lowest/50 to-surface-container-lowest z-10 pointer-events-none"></div>
        <img
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuBbaOGYrdRSKP1ET6DRmdn5RzMR8wksdM7IWl1nKnvIjjbHGJugwIX_wRcC5Sh0SLExqhU3Ae1dRIBIkhK-857jE16klRpFayVsBhhGqNt8UwfRGG9mcALvWL5vWZESz1_eD37c0SosaxYQ8MtwY19e5dnkdUWlkpymHoDKpoCMXFs-ZI4gdSZxqI02aHEWVLFC1X61EFDcapNdNS6WbfUghB9MB875BSsXVMojB7hk5h7io_Ms4p47EHhBi55ZhUmzOrscD7MMccLw"
          alt="Abstract Mesh"
          className="absolute inset-0 w-full h-full object-cover z-0 opacity-80"
        />
        {/* Brand Floating Element */}
        <div className="absolute top-margin left-margin z-20 flex items-center gap-stack-sm">
          <div className="w-10 h-10 rounded-lg bg-surface-container/50 backdrop-blur-md border border-outline-variant/20 flex items-center justify-center shadow-[0_0_20px_rgba(160,120,255,0.15)]">
            <span
              className="material-symbols-outlined text-primary-container"
              style={{ fontVariationSettings: "'FILL' 1" }}
            >
              widgets
            </span>
          </div>
          <span className="font-headline-md text-headline-md text-on-surface tracking-tight">
            TaskFlow Pro
          </span>
        </div>
      </div>

      {/* Right Side: Content Area */}
      <div className="w-full lg:w-[45%] h-screen overflow-y-auto flex items-center justify-center relative bg-surface-container-lowest z-20">
        {/* Ambient Background Glow */}
        <div className="absolute top-1/4 -right-24 w-96 h-96 bg-primary-container/10 rounded-full blur-[100px] pointer-events-none"></div>
        <div className="w-full max-w-[420px] p-gutter relative z-10">
          <Outlet />
        </div>
      </div>
    </div>
  );
}
