import { BrowserRouter, Routes, Route } from "react-router-dom";

import AdminForms from "./pages/AdminForms";
import AdminFormBuilder from "./pages/AdminFormBuilder";
import UserForms from "./pages/UserForms";
import RenderForm from "./pages/RenderForm";
import AdminLogin from "./pages/AdminLogin";

import ProtectedRoute from "./components/ProtectedRoute";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* ADMIN LOGIN */}
        <Route path="/admin/login" element={<AdminLogin />} />

        {/* ADMIN PAGES (protected) */}
        <Route
          path="/admin"
          element={
            <ProtectedRoute>
              <AdminForms />
            </ProtectedRoute>
          }
        />

        <Route
          path="/admin/forms/:id"
          element={
            <ProtectedRoute>
              <AdminFormBuilder />
            </ProtectedRoute>
          }
        />

        {/* PUBLIC PAGES */}
        <Route path="/" element={<UserForms />} />
        <Route path="/form/:id" element={<RenderForm />} />
      </Routes>
    </BrowserRouter>
  );
}
