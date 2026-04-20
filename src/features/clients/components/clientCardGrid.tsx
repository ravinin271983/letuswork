import CardGrid from '../../shared/dataCardGrid';
import type { Client } from '../stores/clientStore';

interface ClientCardGridProps {
    clients: Client[];
}
const ClientCardGrid = (props: ClientCardGridProps) => {
    const renderItem = (client: Client) => (
        <div>
            <h3 className="text-lg font-semibold">{client.name}</h3>
            <p className="text-sm text-gray-500 mt-1">
                {client.description}
            </p>

            <div className="mt-3 flex justify-between items-center">
                <span className="text-xs px-2 py-1 bg-blue-100 rounded">
                {client.status}
                </span>

                <button className="text-blue-500 text-sm hover:underline">
                View
                </button>
            </div>
        </div>
    );

    return (
        <CardGrid
            data={props.clients}
            renderItem={renderItem}
        />
    );
}
export default ClientCardGrid;