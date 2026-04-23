import { Routes, Route } from "react-router-dom";
import ProjectsView from "../features/projects/components/projectView";
import DevelopersView from "../features/developers/components/developerView";
import ClientView from "../features/clients/components/clientView";
import Login from "../features/auth/component/login";
import { ProtectedRoute } from "../features/auth/component/protectedRoute";

export const AppRoutes = () => {
  return (
      <Routes>
        {/* ✅ Default route */}
        <Route path="/login" element={<Login />} />
        <Route path="/" element={<ProtectedRoute><ProjectsView /></ProtectedRoute>} />
        <Route path="/projects" element={<ProtectedRoute><ProjectsView /></ProtectedRoute>} />
        <Route path="/clients" element={<ProtectedRoute><ClientView /></ProtectedRoute>} />
        <Route path="/developers" element={<ProtectedRoute><DevelopersView /></ProtectedRoute>} />
        {/* Other routes */}
        {/* <Route path="/users" element={<UserPage />} /> */}
      </Routes>
  );
};