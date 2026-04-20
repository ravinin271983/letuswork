import type { Client } from '../stores/clientStore';
import DataTable from '../../shared/dataTable';
import {type ColumnDef} from '@tanstack/react-table';

import "./projectTable.css";

interface ClientTableProps {
    clients: Client[];
    columns: ColumnDef<Client>[];
}
const ClientTable = (props: ClientTableProps) => {
    const {clients, columns} = props;

    return (<DataTable data={clients} columns={columns} />);
}

export default ClientTable;