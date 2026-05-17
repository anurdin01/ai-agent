import { NavRail } from "@/components/nav-rail";
import { AppProvider } from "@/providers/app-providers";
import { AuthProvider } from "@/providers/auth-provider";
export default function AppLayout({ children }: { children: React.ReactNode }) {
  return (
    <AuthProvider>
      <AppProvider>
        <div className="flex h-svh min-h-0 overflow-hidden">
          <NavRail />
          <div className="flex min-h-0 min-w-0 flex-1 flex-col overflow-hidden">
            {children}
          </div>
        </div>
      </AppProvider>
    </AuthProvider>
  );
}
