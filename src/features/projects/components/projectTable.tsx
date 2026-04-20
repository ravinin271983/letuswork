import DataTable from '../../shared/dataTable';
import {type Project} from '../stores/projectStore';
import {type ColumnDef} from '@tanstack/react-table';
import "./projectTable.css";

interface ProjectTableProps {
    projects: Project[];
    columns: ColumnDef<Project>[];
}
const ProjectTable = (props: ProjectTableProps) => {
    const {projects, columns} = props;

    return (<DataTable data={projects} columns={columns} />);
}

export default ProjectTable;