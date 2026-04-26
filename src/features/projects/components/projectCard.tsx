import Typography from "@mui/material/Typography";
import type { Project } from "../stores/projectStore"
import "./projectCard.css";
import Card from '@mui/material/Card';
import CardHeader from '@mui/material/CardHeader';
import CardContent from '@mui/material/CardContent';
import Chip from '@mui/material/Chip';
import Stack from '@mui/material/Stack';
import Divider from '@mui/material/Divider';
import Avatar from "@mui/material/Avatar";
import { red } from "@mui/material/colors";
import IconButton from "@mui/material/IconButton";
import MoreVertIcon from '@mui/icons-material/MoreVert';
import CardActions from "@mui/material/CardActions";
import FavoriteIcon from '@mui/icons-material/Favorite';
import ShareIcon from '@mui/icons-material/Share';

const ProjectCard = (project: Project) => {
    return (  
        <Card sx={{ flexWrap: 'wrap', alignContent: 'center', width: '80%', textAlign: 'left', 
            marginLeft: 'auto', marginRight: 'auto', marginBottom: '10px', '&:hover': { backgroundColor: 'rgb(241, 241, 241)' } }}>
            <CardHeader
                avatar={
                    <Avatar sx={{ bgcolor: red[500] }} aria-label="recipe">
                        {project.name.charAt(0).toUpperCase()}
                    </Avatar>
                }
                title={project.name}
                subheader={new Date(project.startDate).toLocaleDateString()}
                action={
                    <IconButton aria-label="settings">
                        <MoreVertIcon />
                    </IconButton>
                }                
            />
            <CardContent>
                <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                    {project.description}
                </Typography>
                <Typography variant="body2">Status: {project.status}</Typography>
                {project.keywords && (
                    <Stack sx={{ marginTop: '10px' }} direction="row" spacing={1}>
                        {project.keywords.map((keyword) => ( 
                            <Chip label={keyword} />
                        ))}
                    </Stack>
                )}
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
export default ProjectCard;