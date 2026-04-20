import { Routes, Route } from "react-router-dom";
import ProjectsView from "../features/projects/components/projectView";
import DevelopersView from "../features/developers/components/developerView";
import ClientView from "../features/clients/components/clientView";

export const AppRoutes = () => {
  return (
      <Routes>
        {/* ✅ Default route */}
        <Route path="/" element={<ProjectsView />} />
        <Route path="/projects" element={<ProjectsView />} />
        <Route path="/clients" element={<ClientView />} />
        <Route path="/developers" element={<DevelopersView />} />
        {/* Other routes */}
        {/* <Route path="/users" element={<UserPage />} /> */}
      </Routes>
  );
};