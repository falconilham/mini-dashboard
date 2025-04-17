'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
    Drawer,
    List,
    ListItem,
    ListItemButton,
    ListItemText,
    Toolbar,
    Box,
    useMediaQuery,
    useTheme,
    ListItemIcon,
    Typography,
    Divider,
} from '@mui/material';
import {
    Home as HomeIcon,
    Inventory as InventoryIcon,
    Category as CategoryIcon,
    Star as StarIcon,
    People as PeopleIcon,
    ShoppingCart as OrdersIcon,
    Analytics as AnalyticsIcon,
    Person as PersonIcon,
    Settings as SettingsIcon,
} from '@mui/icons-material';
import { styled } from '@mui/material/styles';

const drawerWidth = 240;

const DrawerPaper = styled('div')(({ theme }) => ({
    width: drawerWidth,
    boxSizing: 'border-box',
    backgroundColor: '#1f1f1f',
    color: '#cfcfcf',
    height: '100%',
}));

const StyledLink = styled('a')({
    textDecoration: 'none',
});

const StyledListItemButton = styled(ListItemButton, {
    shouldForwardProp: (prop) => prop !== 'active',
})(({ theme, active }) => ({
    margin: theme.spacing(0.5, 1),
    color: active ? '#fff' : '#cfcfcf',
    backgroundColor: active ? "#90CAF9" : 'transparent',
    fontWeight: active ? 600 : 400,
    borderRadius: theme.shape.borderRadius,
    transition: 'all 0.2s ease-in-out',
    '&:hover': {
        backgroundColor: theme.palette.primary.dark,
        color: '#fff',
    },
}));

const menuGroups = [
    {
        title: 'Main',
        items: [
            { title: 'Home', path: '/', icon: <HomeIcon /> },
        ],
    },
    {
        title: 'Products',
        items: [
            { title: 'Inventory', path: '/products/inventory', icon: <InventoryIcon /> },
            { title: 'Categories', path: '/products/categories', icon: <CategoryIcon /> },
            { title: 'Featured', path: '/products/featured', icon: <StarIcon /> },
        ],
    },
    {
        title: 'Business',
        items: [
            { title: 'Customers', path: '/customers', icon: <PeopleIcon /> },
            { title: 'Orders', path: '/orders', icon: <OrdersIcon /> },
            { title: 'Analytics', path: '/analytics', icon: <AnalyticsIcon /> },
        ],
    },
    {
        title: 'User',
        items: [
            { title: 'Profile', path: '/profile', icon: <PersonIcon /> },
            { title: 'Settings', path: '/settings', icon: <SettingsIcon /> },
        ],
    },
];

const Sidebar = ({ mobileOpen, handleDrawerToggle }) => {
    const theme = useTheme();
    const isMobile = useMediaQuery(theme.breakpoints.down('sm'));
    const pathname = usePathname();
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        setMounted(true);
    }, []);

    if (!mounted) return null;

    const drawerContent = (
        <DrawerPaper>
            <Toolbar />
            {menuGroups.map((group, index) => (
                <Box key={group.title}>
                    <Typography variant="subtitle2" sx={{ px: 2, py: 1, color: '#aaa' }}>
                        {group.title}
                    </Typography>
                    <List>
                        {group.items.map((item) => {
                            const isActive = pathname === item.path;
                            return (
                                <Link key={item.title} href={item.path} passHref legacyBehavior>
                                    <StyledLink>
                                        <ListItem disablePadding>
                                            <StyledListItemButton active={isActive ? 1 : 0}>
                                                <ListItemIcon sx={{ color: isActive ? '#fff' : '#cfcfcf', minWidth: 36 }}>
                                                    {item.icon}
                                                </ListItemIcon>
                                                <ListItemText primary={item.title} />
                                            </StyledListItemButton>
                                        </ListItem>
                                    </StyledLink>
                                </Link>
                            );
                        })}
                    </List>
                    {index < menuGroups.length - 1 && <Divider sx={{ mx: 2, borderColor: '#333' }} />}
                </Box>
            ))}
        </DrawerPaper>
    );

    return (
        <Box component="nav" sx={{ width: { sm: drawerWidth }, flexShrink: { sm: 0 } }}>
            {isMobile ? (
                <Drawer
                    variant="temporary"
                    open={mobileOpen}
                    onClose={handleDrawerToggle}
                    ModalProps={{ keepMounted: true }}
                    PaperProps={{ sx: { backgroundColor: '#1f1f1f' } }}
                >
                    {drawerContent}
                </Drawer>
            ) : (
                <Drawer
                    variant="permanent"
                    open
                    PaperProps={{ sx: { backgroundColor: '#1f1f1f' } }}
                >
                    {drawerContent}
                </Drawer>
            )}
        </Box>
    );
};

export default Sidebar;
