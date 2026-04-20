import DataTable from '../../shared/dataTable';
import {type Developer} from '../stores/developerStore';
import {type ColumnDef} from '@tanstack/react-table';
import "./projectTable.css";

interface DeveloperTableProps {
    developers: Developer[];
    columns: ColumnDef<Developer>[];
}
const DeveloperTable = (props: DeveloperTableProps) => {
    const {developers, columns} = props;

    return (<DataTable data={developers} columns={columns} />);
}

export default DeveloperTable;