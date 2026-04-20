import CardGrid from '../../shared/dataCardGrid';
import type { Developer } from '../stores/developerStore';

interface DeveloperCardGridProps {
    developers: Developer[];
}
const DeveloperCardGrid = (props: DeveloperCardGridProps) => {
    const renderItem = (developer: Developer) => (
        <div>
            <h3 className="text-lg font-semibold">{developer.name}</h3>
            <p className="text-sm text-gray-500 mt-1">
                {developer.description}
            </p>

            <div className="mt-3 flex justify-between items-center">
                <span className="text-xs px-2 py-1 bg-blue-100 rounded">
                {developer.status}
                </span>

                <button className="text-blue-500 text-sm hover:underline">
                View
                </button>
            </div>
        </div>
    );

    return (
        <CardGrid
            data={props.developers}
            renderItem={renderItem}
        />
    );
}
export default DeveloperCardGrid;