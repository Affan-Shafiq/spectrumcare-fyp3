import { ReactNode } from "react";
import { AdminSidebar } from "./AdminSidebar";

interface AdminLayoutProps {
  children: ReactNode;
  onLogout: () => void;
}

export const AdminLayout = ({ children, onLogout }: AdminLayoutProps) => {
  return (
    <div className="min-h-screen bg-background flex flex-col lg:flex-row">
      <AdminSidebar onLogout={onLogout} />
      <main className="flex-1 lg:ml-64 overflow-auto">
        <div className="p-3 sm:p-4 lg:p-6">
          {children}
        </div>
      </main>
    </div>
  );
};