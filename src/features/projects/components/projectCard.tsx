import Typography from "@mui/material/Typography";
import type { Project } from "../stores/projectStore"
import "./projectCard.css";
import Card from '@mui/material/Card';
import CardHeader from '@mui/material/CardHeader';
import CardContent from '@mui/material/CardContent';
import Chip from '@mui/material/Chip';
import Stack from '@mui/material/Stack';

const ProjectCard = (project: Project) => {
    return (  
        <Card sx={{ flexWrap: 'wrap',width: '100%', textAlign: 'left', 
            margin: '5px', '&:hover': { backgroundColor: 'rgb(241, 241, 241)' } }}>
            <CardHeader
                title={project.name}
                subheader={new Date(project.startDate).toLocaleDateString()}
            />
            <CardContent>
                <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                    {project.description}
                </Typography>
                <Typography variant="body2">Status: {project.status}</Typography>
                {project.keywords && (
                    <Stack direction="row" spacing={1}>
                        {project.keywords.map((keyword) => ( 
                            <Chip label={keyword} />
                        ))}
                    </Stack>
                )}
            </CardContent>
        </Card>
    );
}
export default ProjectCard;