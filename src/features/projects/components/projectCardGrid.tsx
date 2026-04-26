import type { Project } from '../stores/projectStore';
import ProjectCard from './projectCard';

interface ProjectCardGridProps {
    projects: Project[];
}
const ProjectCardGrid = (props: ProjectCardGridProps) => {
    const {projects} = props;

    return (
      <div className="card-grid">
        {projects.map((item) => (
          <ProjectCard key={item.id} {...item} />
        ))}
      </div>
    );
}
export default ProjectCardGrid;