import Typography from "@mui/material/Typography";
import type { Developer } from "../stores/developerStore"
import "./developerCard.css";
import Card from "@mui/material/Card";
import CardHeader from "@mui/material/CardHeader";
import Avatar from "@mui/material/Avatar";
import { red } from "@mui/material/colors";
import IconButton from "@mui/material/IconButton";
import CardContent from "@mui/material/CardContent";
import CardActions from "@mui/material/CardActions";
import Divider from "@mui/material/Divider";
import MoreVertIcon from '@mui/icons-material/MoreVert';
import FavoriteIcon from '@mui/icons-material/Favorite';
import ShareIcon from '@mui/icons-material/Share';
import Stack from "@mui/material/Stack";
import Chip from "@mui/material/Chip";

const DeveloperCard = (developer: Developer) => {
    return (  
        <Card sx={{ flexWrap: 'wrap', alignContent: 'center', width: '80%', textAlign: 'left', 
            marginLeft: 'auto', marginRight: 'auto', marginBottom: '10px', '&:hover': { backgroundColor: 'rgb(241, 241, 241)' } }}>
            <CardHeader
                action={
                    <IconButton aria-label="settings">
                        <MoreVertIcon />
                    </IconButton>
                }
            />
            <CardContent>
                <div className="dev-profile-container">
                    <div className="dev-profile-avatar">
                        <Avatar
                            src={developer.profilePictureUrl}
                            sx={{ width: 200, height: 200 }}
                        />
                    </div>
                    <div className="dev-profile-details">
                        <Typography variant="h5" component="div">
                            {developer.name}
                        </Typography>
                        <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                            {`Experience: ${developer.experience} years`}
                        </Typography>
                        <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                            {developer.description}
                        </Typography>
                        <Typography variant="caption" sx={{ color: 'text.secondary', display: 'block' }}>Status: {developer.status}</Typography>
                        {developer.keywords && (
                            <Stack sx={{ marginTop: '10px' }} direction="row" spacing={1}>
                                {developer.keywords.map((keyword) => ( 
                                    <Chip label={keyword} key={keyword} />
                                ))}
                            </Stack>
                        )}
                    </div>
                </div>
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
export default DeveloperCard;