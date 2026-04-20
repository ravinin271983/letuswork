import type { Project } from '../stores/projectStore';
import ProjectCard from './projectCard';

interface ProjectCardGridProps {
    projects: Project[];
}
const ProjectCardGrid = (props: ProjectCardGridProps) => {
    const {projects} = props;

    return (
      <>
        {projects.map((item) => (
          <ProjectCard key={item.id} {...item} />
        ))}
      </>
    );
}
export default ProjectCardGrid;