import Typography from "@mui/material/Typography";
import type { Client } from "../stores/clientStore"
import "./clientCard.css";
import Card from "@mui/material/Card";
import CardHeader from "@mui/material/CardHeader";
import CardContent from "@mui/material/CardContent";
import Divider from "@mui/material/Divider";
import Avatar from "@mui/material/Avatar";
import { red } from "@mui/material/colors";
import IconButton from "@mui/material/IconButton";
import MoreVertIcon from '@mui/icons-material/MoreVert';
import CardActions from "@mui/material/CardActions";
import FavoriteIcon from '@mui/icons-material/Favorite';
import ShareIcon from '@mui/icons-material/Share';

const ClientCard = (client: Client) => {
    return (  
        <Card sx={{ flexWrap: 'wrap', alignContent: 'center', width: '80%', textAlign: 'left', 
            marginLeft: 'auto', marginRight: 'auto', marginBottom: '10px', '&:hover': { backgroundColor: 'rgb(241, 241, 241)' } }}>
            <CardHeader
                avatar={
                    <Avatar sx={{ bgcolor: red[500] }} aria-label="recipe">
                        {client.name.charAt(0).toUpperCase()}
                    </Avatar>
                }
                title={client.name}
                subheader={`Registered: ${new Date(client.createdAt).toLocaleDateString()}`}
                action={
                    <IconButton aria-label="settings">
                        <MoreVertIcon />
                    </IconButton>
                }
            />
            <CardContent>
                <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                    {client.description}
                </Typography>
                <Typography variant="caption" sx={{ color: 'text.secondary' }}>
                    Projects Posted: {client.jobsCount}
                </Typography>
                <Typography variant="caption" gutterBottom sx={{ color: 'text.secondary', display: 'block' }}>
                    Projects Active: {client.activeJobsCount} 
                </Typography>
                <Typography variant="caption" sx={{ color: 'text.secondary', display: 'block' }}>Status: {client.status}</Typography>
            </CardContent>
            <CardActions disableSpacing>
                <IconButton aria-label="add to favorites">
                    <FavoriteIcon />
                </IconButton>
                <IconButton aria-label="share">
                <ShareIcon />
                </IconButton>
            </CardActions>               
            <Divider />
        </Card>
    );
}
export default ClientCard;