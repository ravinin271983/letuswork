import { useState } from "react";
import { useClient} from '../hooks/useClient';
import ViewToggle from '../../shared/viewToggle';
import DataTable from '../../shared/dataTable';
import { type ColumnDef } from '@tanstack/react-table';
import { type Client } from "../stores/clientStore";
import ClientCard from "./clientCard";
import ClientCardGrid from "./clientCardGrid";
import { getClientFilterConfigs } from '../utils/filterConfigs';
import "./clientView.css";

const columns:ColumnDef<Client>[] = [
    { accessorKey: 'name', header: 'Name', meta: { width: '100%' } },
    { accessorKey: 'description', header: 'Description', meta: { width: '100%' } },
    { accessorKey: 'contactPerson', header: 'Contact Person', meta: { width: '100%' } },
    { accessorKey: 'website', header: 'Website', meta: { width: '100%' } },
    { accessorKey: 'status', header: 'Status', meta: { width: '100%' } },
    { accessorKey: 'activeJobsCount', header: 'Active Jobs', meta: { width: '100%' } },
    { accessorKey: 'lastActiveDate', header: 'Last Active Date', meta: { width: '100%' } }];

const ClientView = () => {
  const [view, setView] = useState<"table" | "grid">("table");
  const {clients} = useClient();
  const filterConfigs = getClientFilterConfigs(clients);

  return (
    <div className="view-container">
      <div className="head-container">
        <h2 className="text-xl font-semibold">Clients</h2>
        <ViewToggle view={view} onChange={setView} />
      </div>

      {/* Conditional Rendering */}
      {view === "table" ? (
        <DataTable data={clients} columns={columns} filters={filterConfigs} />
      ) : (
        <ClientCardGrid
          clients={clients}
        />
      )}
    </div>
  );
}
export default ClientView;