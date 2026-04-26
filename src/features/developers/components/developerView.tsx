import { useState, useEffect } from "react";
import { useDeveloper} from '../hooks/useDeveloper';
import ViewToggle from '../../shared/viewToggle';
import DataTable from '../../shared/dataTable';
import { type ColumnDef, type ColumnFiltersState } from '@tanstack/react-table';
import type { Developer } from "../stores/developerStore";
import DeveloperCardGrid from "./developerCardGrid";
import { getDeveloperFilterConfigs } from '../utils/filterConfigs';

const columns:ColumnDef<Developer>[] = [
    { accessorKey: 'name', header: 'Name', meta: { width: 'auto' }, enableGlobalFilter: true, filterFn: 'includesString' },
    { accessorKey: 'description', header: 'Description', meta: { width: 'auto' }, enableGlobalFilter: true, filterFn: 'includesString' },
    { accessorKey: 'keywords', header: 'Keywords', meta: { width: 'auto' }, enableGlobalFilter: true, filterFn: 'includesString' },
    { accessorKey: 'profileTitle', header: 'Profile Title', meta: { width: 'auto' }, filterFn: 'includesString' },
    { accessorKey: 'status', header: 'Status', meta: { width: 'auto' }, filterFn: 'includesString' },
    { accessorKey: 'lastActiveDate', header: 'Last Active Date', meta: { width: 'auto' } } ];

const DevelopersView = () => {
  const [view, setView] = useState<"table" | "grid">("table");
  const {developers} = useDeveloper();
  const filterConfigs = getDeveloperFilterConfigs(developers);

  return (
    <div className="view-container">
      <div className="head-container">
        <h2 className="text-xl font-semibold">Developers</h2>
        <ViewToggle view={view} onChange={setView} />
      </div>
      {/* Conditional Rendering */}
      {view === "table" ? (
        <DataTable data={developers} columns={columns} filters={filterConfigs} />
      ) : (
        <DeveloperCardGrid
          developers={developers}
        />
      )}
    </div>
  );
}
export default DevelopersView;