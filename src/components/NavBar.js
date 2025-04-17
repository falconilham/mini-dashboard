'use client';

import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/router'
import {
    AppBar,
    Toolbar,
    Typography,
    IconButton,
    useMediaQuery,
    useTheme,
    Button,
    Box,
} from '@mui/material';
import MenuIcon from '@mui/icons-material/Menu';
import { useDispatch } from 'react-redux';
import { logout } from '@/store/login/loginSlice';

const Navbar = ({ handleDrawerToggle }) => {
    const router = useRouter()
    const dispatch = useDispatch();
    const theme = useTheme();
    const isMobile = useMediaQuery(theme.breakpoints.down('sm'));
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        setMounted(true);
    }, []);

    const handleLogout = () => {
        dispatch(logout());
        router.push('/login');
    };

    if (!mounted) return null;

    return (
        <AppBar position="fixed" sx={{ zIndex: theme.zIndex.drawer + 1 }}>
            <Toolbar sx={{ display: 'flex', justifyContent: 'space-between' }}>
                <Box sx={{ display: 'flex', alignItems: 'center' }}>
                    {isMobile && (
                        <IconButton
                            color="inherit"
                            edge="start"
                            onClick={handleDrawerToggle}
                            sx={{ mr: 2 }}
                        >
                            <MenuIcon />
                        </IconButton>
                    )}
                    <Typography variant="h6" noWrap>
                        Mini Dashboard
                    </Typography>
                </Box>
                <Button
                    color="inherit"
                    onClick={handleLogout}
                    sx={{
                        fontWeight: 500,
                        textTransform: 'none',
                        backgroundColor: 'rgba(255,255,255,0.08)',
                        '&:hover': {
                            backgroundColor: 'rgba(255,255,255,0.16)',
                        },
                    }}
                >
                    Logout
                </Button>
            </Toolbar>
        </AppBar>
    );
};

export default Navbar;
