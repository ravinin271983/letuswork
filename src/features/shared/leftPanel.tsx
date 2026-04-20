import './leftPanel.css';
import { NavLink } from 'react-router-dom';
import Button from '@mui/material/Button';
import HomeIcon from '@mui/icons-material/Home';
import AccountTreeIcon from '@mui/icons-material/AccountTree';
import PeopleIcon from "@mui/icons-material/People";
import BusinessIcon from "@mui/icons-material/Business";
import Stack from '@mui/material/Stack';
import { styled } from '@mui/material';

const BootstrapButton = styled(Button)({
  fontSize: 16,
  color: 'rgb(100, 57, 228)',
  padding: '6px 12px',
  lineHeight: 1.5,
  backgroundColor: 'rgb(255, 255, 255)',
  borderColor: 'rgb(255, 255, 255)',
  fontFamily: [
    '-apple-system',
    'BlinkMacSystemFont',
    '"Segoe UI"',
    'Roboto',
    '"Helvetica Neue"',
    'Arial',
    'sans-serif',
    '"Apple Color Emoji"',
    '"Segoe UI Emoji"',
    '"Segoe UI Symbol"',
  ].join(','),
  '&:hover': {
    backgroundColor: 'rgb(255, 255, 255)',
    borderColor: 'rgb(255, 255, 255)',
    boxShadow: 'none',
  },
  '&:active': {
    boxShadow: 'none',
    backgroundColor: 'rgb(100, 57, 228)',
    borderColor: 'rgb(100, 57, 228)',
  },
});
const LeftPanel = () => {
  const pages = [{ label: 'Home', path: '/', icon: <HomeIcon /> },
    { label: 'Projects', path: '/projects', icon: <AccountTreeIcon /> },
    { label: 'Clients', path: '/clients', icon: <BusinessIcon /> },
    { label: 'Developers', path: '/developers', icon: <PeopleIcon /> }
  ]; // Define your pages array here
  
  const handleCloseNavMenu = () => {
    // Add your handler logic here
  };
  
  return (
    <div className="left-panel-container">
        <Stack direction="column">
        {pages.map((page) => (
            <NavLink key={page.label} to={page.path} style={{ textDecoration: 'none' }}>
            <BootstrapButton
                onClick={handleCloseNavMenu}
                startIcon={page.icon}
            >
                {page.label}
            </BootstrapButton>
            </NavLink>
        ))}
        </Stack>
    </div>
  );

}
export default LeftPanel;
