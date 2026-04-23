import { useEffect } from "react";
import { NavLink, useLocation } from "react-router-dom";
import "./header.css";
import * as React from 'react';
import AppBar from '@mui/material/AppBar';
import Box from '@mui/material/Box';
import Toolbar from '@mui/material/Toolbar';
import IconButton from '@mui/material/IconButton';
import Typography from '@mui/material/Typography';
import Menu from '@mui/material/Menu';
import MenuIcon from '@mui/icons-material/Menu';
import Container from '@mui/material/Container';
import Avatar from '@mui/material/Avatar';
import Button from '@mui/material/Button';
import Tooltip from '@mui/material/Tooltip';
import MenuItem from '@mui/material/MenuItem';
import AdbIcon from '@mui/icons-material/Adb';
import type { Developer } from "../developers/stores/developerStore";
import type { Client } from "../clients/stores/clientStore";

const pages = [
    { label: 'Home', path: '/' },
    { label: 'Projects', path: '/projects' },
    { label: 'Clients', path: '/clients' },
    { label: 'Developers', path: '/developers' }
];
const settings = ['Admin', 'Client', 'Developer', 'Logout'];

const Header = () => {
    const location = useLocation();
    const selectedItem = location.pathname === "/" ? "home" : location.pathname.slice(1);
    const [currentRole, setCurrentRole] = React.useState<string>("Admin");
    const [selectedDeveloper, setSelectedDeveloper] = React.useState<null | Developer>(null);
    const [selectedClient, setSelectedClient] = React.useState<null | Client>(null);
    const [anchorElNav, setAnchorElNav] = React.useState<null | HTMLElement>(null);
    const [anchorElUser, setAnchorElUser] = React.useState<null | HTMLElement>(null);

    const handleOpenNavMenu = (event: React.MouseEvent<HTMLElement>) => {
        setAnchorElNav(event.currentTarget);
    };
    const handleOpenUserMenu = (event: React.MouseEvent<HTMLElement>) => {
        setAnchorElUser(event.currentTarget);
    };

    const handleCloseNavMenu = () => {
        setAnchorElNav(null);
    };

    const handleCloseUserMenu = (item: string) => {
        setAnchorElUser(null);
        setCurrentRole(item);
    };

    useEffect(() => {
        console.log(`Selected menu item: ${selectedItem}`);
    }, [selectedItem]);

    return (
        /*
        <header className="bg-gray-800 text-white p-4">
            <h1 className="text-2xl font-bold">Company Dashboard</h1>
            <nav>
                <NavLink to="/" className={({ isActive }) => (isActive ? "link-active" : "link")}>Home</NavLink>
                <NavLink to="/projects" className={({ isActive }) => (isActive ? "link-active" : "link")}>Projects</NavLink>
                <NavLink to="/clients" className={({ isActive }) => (isActive ? "link-active" : "link")}>Clients</NavLink>
                <NavLink to="/developers" className={({ isActive }) => (isActive ? "link-active" : "link")}>Developers</NavLink>
            </nav>
        </header>
        */
        <AppBar sx={{ 
                bgcolor: "rgb(100, 57, 228)", 
                color: "white"
                }} 
            position="static">
            <div className="header-container">
                <Toolbar disableGutters>
                <AdbIcon sx={{ display: { xs: 'none', md: 'flex' }, mr: 1 }} />
                <Typography
                    variant="h6"
                    noWrap
                    component="a"
                    href="#app-bar-with-responsive-menu"
                    sx={{
                    mr: 2,
                    display: { xs: 'none', md: 'flex' },
                    fontFamily: 'monospace',
                    fontWeight: 700,
                    letterSpacing: '.3rem',
                    color: 'inherit',
                    textDecoration: 'none',
                    }}
                >
                    LETUS WORK
                </Typography>
                <Box sx={{ marginLeft: 'auto', flexGrow: 1, display: { xs: 'none', md: 'flex' } }}>
                    {pages.map((page) => (
                        <NavLink key={page.label} to={page.path} style={{ textDecoration: 'none' }}>
                            <Button
                                onClick={handleCloseNavMenu}
                                sx={{ my: 2, color: 'white', display: 'block' }}
                            >
                                {page.label}
                            </Button>
                        </NavLink>
                    ))}
                </Box>
                <Box sx={{ flexGrow: 0 }}>
                    <Tooltip title="Open settings">
                    <IconButton onClick={handleOpenUserMenu} sx={{ p: 0 }}>
                        <Avatar alt="Remy Sharp" src="/static/images/avatar/2.jpg" />
                    </IconButton>
                    </Tooltip>
                    <Menu
                    sx={{ mt: '45px' }}
                    id="menu-appbar"
                    anchorEl={anchorElUser}
                    anchorOrigin={{
                        vertical: 'top',
                        horizontal: 'right',
                    }}
                    keepMounted
                    transformOrigin={{
                        vertical: 'top',
                        horizontal: 'right',
                    }}
                    open={Boolean(anchorElUser)}
                    onClose={handleCloseUserMenu}
                    >
                    {settings.map((setting: string) => (
                        <MenuItem key={setting} onClick={() => handleCloseUserMenu(setting)}>
                        <Typography sx={{ textAlign: 'center' }}>{setting}</Typography>
                        </MenuItem>
                    ))}
                    </Menu>
                </Box>
                </Toolbar>
            </div>
        </AppBar>
    );
}

export default Header;
