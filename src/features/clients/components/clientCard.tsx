import Typography from "@mui/material/Typography";
import type { Client } from "../stores/clientStore"
import "./clientCard.css";

const ClientCard = (client: Client) => {
    return (  
        <div className="client-card">
            <div className="client-head">
                <div className="client-profile-pic"><img className="rounded-full" src={client.logoUrl} alt={`${client.name}'s avatar`} /></div>
                <div className="client-details flex-full-width">
                    <div className="flex-full-width text-large">
                        <Typography variant="h5" gutterBottom sx={{ display: 'block' }}>
                            {client.name}
                        </Typography>
                    </div>
                    <div className="flex-full-width">
                        <Typography variant="subtitle2" gutterBottom sx={{ display: 'block' }}>
                            Projects Posted: {client.jobsCount} 
                        </Typography>                        
                    </div>
                    <div className="flex-full-width">
                        <Typography variant="subtitle2" gutterBottom sx={{ display: 'block' }}>
                            Projects Active: {client.activeJobsCount} 
                        </Typography>
                    </div>
                    <div className="flex-full-width">
                        <Typography variant="subtitle2" gutterBottom sx={{ display: 'block' }}>
                            Status: {client.status}
                        </Typography>
                    </div>
                </div>
            </div>
            <div className="client-meta">
                <Typography variant="body2" gutterBottom sx={{ display: 'block' }}>
                    {client.description}
                </Typography>                
            </div>
        </div>
    );
}
export default ClientCard;