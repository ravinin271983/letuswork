import { useState } from "react";
import { useProject } from '../hooks/useProject';
import ViewToggle from '../../shared/viewToggle';
import DataTable from '../../shared/dataTable';
import { type ColumnDef } from '@tanstack/react-table';
import type { Project } from "../stores/projectStore";
import "./projectView.css";
import Typography from "@mui/material/Typography";
import ProjectCardGrid from "./projectCardGrid";
import { getProjectFilterConfigs } from '../utils/filterConfigs';

const columns:ColumnDef<Project>[] = [
    { accessorKey: 'name', header: 'Name', meta: { width: '100%' } },
    { accessorKey: 'description', header: 'Description', meta: { width: '100%' } },
    { accessorKey: 'keywords', header: 'Keywords', meta: { width: '100%' } },
    { accessorKey: 'status', header: 'Status', meta: { width: '100%' } },
    { accessorKey: 'startDate', header: 'Start Date', meta: { width: '100%' } },
    { accessorKey: 'endDate', header: 'End Date', meta: { width: '100%' } }];

const ProjectsView = () => {
  const [view, setView] = useState<"table" | "grid">("table");
  const {projects} = useProject();
  const filterConfigs = getProjectFilterConfigs(projects);

  return (
    <div className="view-container">
      <div className="head-container">
        <Typography variant="h5">Projects</Typography>
        <ViewToggle view={view} onChange={setView} />
      </div>

      {/* Conditional Rendering */}
      {view === "table" ? (
        <DataTable data={projects} columns={columns} filters={filterConfigs} />
      ) : (
        <ProjectCardGrid projects={projects} />
      )}
    </div>
  );
}
export default ProjectsView;