import type { Client } from '../stores/clientStore';
import ClientCard from './clientCard';

interface ClientCardGridProps {
    clients: Client[];
}
const ClientCardGrid = (props: ClientCardGridProps) => {
    return (
        <div className="card-grid">
            {props.clients.map((client) => (
                <ClientCard key={client.id} {...client} />
            ))}
        </div>
    );
}
export default ClientCardGrid;