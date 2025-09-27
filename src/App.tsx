import { useState } from "react";
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { LoginPage } from "./pages/LoginPage";
import { DashboardHome } from "./pages/DashboardHome";
import { UserActivityPage } from "./pages/UserActivityPage";
import { MLReportsPage } from "./pages/MLReportsPage";
import { CommunityModerationPage } from "./pages/CommunityModerationPage";
import { ContentManagementPage } from "./pages/ContentManagementPage";
import { TherapistVerificationPage } from "./pages/TherapistVerificationPage";
import { AdminLayout } from "./components/Layout/AdminLayout";

const queryClient = new QueryClient();

const App = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  const handleLogin = () => {
    setIsAuthenticated(true);
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
  };

  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          {!isAuthenticated ? (
            <LoginPage onLogin={handleLogin} />
          ) : (
            <AdminLayout onLogout={handleLogout}>
              <Routes>
                <Route path="/" element={<Navigate to="/dashboard" replace />} />
                <Route path="/dashboard" element={<DashboardHome />} />
                <Route path="/user-activity" element={<UserActivityPage />} />
                <Route path="/ml-reports" element={<MLReportsPage />} />
                <Route path="/community" element={<CommunityModerationPage />} />
                <Route path="/content" element={<ContentManagementPage />} />
                <Route path="/therapists" element={<TherapistVerificationPage />} />
                <Route path="*" element={<Navigate to="/dashboard" replace />} />
              </Routes>
            </AdminLayout>
          )}
        </BrowserRouter>
      </TooltipProvider>
    </QueryClientProvider>
  );
};

export default App;