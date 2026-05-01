import type React from "react";
import { BrowserRouter, Route, Routes, Navigate } from "react-router-dom";
import { AuthLayout } from "./components/layout/AuthLayout";
import { MainLayout } from "./components/layout/MainLayout";
import { Login } from "./pages/Login";
import { Signup } from "./pages/Signup";
import { Tasks } from "./pages/Tasks";
import { TaskView } from "./pages/TaskView";
import { User } from "./pages/User";
import { AdminPanel } from "./pages/AdminPanel";
import { AuthProvider, useAuth } from "./lib/auth";
import { ProtectedRoute } from "./components/layout/ProtectedRoute";
import { ToastProvider } from "./components/ui/toast";

function AdminOnly({ children }: { children: React.ReactNode }) {
  const { user, loading } = useAuth();

  if (loading) return null;
  if (user?.role !== "ADMIN") return <Navigate to="/tasks" replace />;
  return children;
}

export default function App() {
  return (
    <ToastProvider>
      <AuthProvider>
        <BrowserRouter>
          <Routes>
            <Route element={<AuthLayout />}>
              <Route path="/login" element={<Login />} />
              <Route path="/signup" element={<Signup />} />
            </Route>

            <Route element={<ProtectedRoute />}>
              <Route element={<MainLayout />}>
                <Route path="/user" element={<User />} />
                <Route path="/tasks" element={<Tasks />} />
                <Route path="/tasks/:id" element={<TaskView />} />
                <Route
                  path="/admin"
                  element={
                    <AdminOnly>
                      <AdminPanel />
                    </AdminOnly>
                  }
                />
              </Route>
            </Route>

            <Route path="/" element={<Navigate to="/tasks" replace />} />
            <Route path="*" element={<Navigate to="/login" replace />} />
          </Routes>
        </BrowserRouter>
      </AuthProvider>
    </ToastProvider>
  );
}
