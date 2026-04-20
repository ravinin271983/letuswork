import { useState } from "react";
import { useDeveloper} from '../hooks/useDeveloper';
import ViewToggle from '../../shared/viewToggle';
import DataTable from '../../shared/dataTable';
import CardGrid from '../../shared/dataCardGrid';
import { type ColumnDef } from '@tanstack/react-table';
import type { Developer } from "../stores/developerStore";
import DeveloperCard from "./developerCard";

const columns:ColumnDef<Developer>[] = [
    { accessorKey: 'name', header: 'Name', meta: { width: 'auto' } },
    { accessorKey: 'description', header: 'Description', meta: { width: 'auto' } },
    { accessorKey: 'keywords', header: 'Keywords', meta: { width: 'auto' } },
    { accessorKey: 'profileTitle', header: 'Profile Title', meta: { width: 'auto' } },
    { accessorKey: 'status', header: 'Status', meta: { width: 'auto' } },
    { accessorKey: 'lastActiveDate', header: 'Last Active Date', meta: { width: 'auto' } }];

const DevelopersView = () => {
  const [view, setView] = useState<"table" | "grid">("table");
  const {developers} = useDeveloper();

  return (
    <div className="view-container">
      <div className="head-container">
        <h2 className="text-xl font-semibold">Developers</h2>
        <ViewToggle view={view} onChange={setView} />
      </div>

      {/* Conditional Rendering */}
      {view === "table" ? (
        <DataTable data={developers} columns={columns} />
      ) : (
        <CardGrid
          data={developers}
          renderItem={(developer: Developer) => (
            <DeveloperCard {...developer} />
          )}
        />
      )}
    </div>
  );
}
export default DevelopersView;