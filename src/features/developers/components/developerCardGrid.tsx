import type { Developer } from '../stores/developerStore';
import DeveloperCard from './developerCard';

interface DeveloperCardGridProps {
    developers: Developer[];
}

const DeveloperCardGrid = (props: DeveloperCardGridProps) => {
    return (
        <div className="card-grid">
            {props.developers.map((developer) => (
                <DeveloperCard key={developer.id} {...developer} />
            ))}
        </div>
    );
}
export default DeveloperCardGrid;