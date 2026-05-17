import { AdminNavRail } from "@/components/admin-nav-rail";
import { AuthProvider } from "@/providers/auth-provider";
import { AppProvider } from "@/providers/app-providers";
import { AdminGuard } from "@/components/admin-guard";

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <AuthProvider>
      <AppProvider>
        <AdminGuard>
          <div className="flex h-svh min-h-0 overflow-hidden bg-background">
            <AdminNavRail />
            <div className="flex min-h-0 min-w-0 flex-1 flex-col overflow-hidden">
              {children}
            </div>
          </div>
        </AdminGuard>
      </AppProvider>
    </AuthProvider>
  );
}
