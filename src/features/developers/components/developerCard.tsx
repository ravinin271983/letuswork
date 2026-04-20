import Typography from "@mui/material/Typography";
import type { Developer } from "../stores/developerStore"
import "./developerCard.css";

const DeveloperCard = (developer: Developer) => {
    return (  
        <div className="developer-card">
            <div className="developer-head">
                <div className="developer-profile-pic"><img className="rounded-full" src={developer.profilePictureUrl} alt={`${developer.name}'s avatar`} /></div>
                <div className="developer-details flex-full-width">
                    <div className="flex-full-width text-large">
                        <Typography variant="h5" gutterBottom sx={{ display: 'block' }}>
                            {developer.name}
                        </Typography>
                    </div>
                    <div className="flex-full-width">
                        <Typography variant="subtitle2" gutterBottom sx={{ display: 'block' }}>
                            {developer.profileTitle}
                        </Typography>                        
                    </div>
                    <div className="flex-full-width">
                        <Typography variant="subtitle2" gutterBottom sx={{ display: 'block' }}>
                            Experience: {developer.experience} Years
                        </Typography>                        
                    </div>
                    <div className="flex-full-width">
                        <Typography variant="subtitle2" gutterBottom sx={{ display: 'block' }}>
                            Status: {developer.status}
                        </Typography>
                    </div>
                </div>
            </div>
            <div className="developer-meta">
                <Typography variant="body2" gutterBottom sx={{ display: 'block' }}>
                    {developer.description}
                </Typography>                
                {developer.keywords && (
                    <div className="flex gap-1">
                    {developer.keywords.map((keyword, index) => ( 
                        <span key={index} className="keyword-tag">
                        {keyword}
                        </span> 
                    ))}
                    </div>
                )}
            </div>
        </div>
    );
}
export default DeveloperCard;