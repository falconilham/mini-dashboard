import React from 'react';
import {
    Box,
    Typography,
    Grid,
    Paper,
    Avatar,
    Chip,
} from '@mui/material';
import { makeStyles } from '@mui/styles';
import PeopleIcon from '@mui/icons-material/People';
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';
import VisibilityIcon from '@mui/icons-material/Visibility';
import RepeatIcon from '@mui/icons-material/Repeat';
import SpaIcon from '@mui/icons-material/Spa';
import {
    LineChart,
    Line,
    XAxis,
    YAxis,
    Tooltip,
    ResponsiveContainer,
    CartesianGrid,
} from 'recharts';
import { Card, Table } from '@/components/atoms';

const useStyles = makeStyles((theme) => ({
    root: {
        padding: "3rem",
    },
    title: {
        color: '#FFFFFF',
    },
    cardGrid: {
        marginBottom: "4rem",
    },
    chartTitle: {
        color: '#FFFFFF',
        marginBottom: "1rem",
    },
    chartPaper: {
        padding: "2rem",
        marginBottom: "4rem",
        backgroundColor: '#1e1e1e',
    },
    tableTitle: {
        color: '#FFFFFF',
        marginBottom: "1rem",
    },
    tableContainer: {
        backgroundColor: '#1e1e1e',
    },
    tableHeader: {
        color: '#90CAF9',
    },
    userCell: {
        color: '#E0E0E0',
        display: 'flex',
        alignItems: 'center',
    },
    emailCell: {
        color: '#B0B0B0',
    },
    roleCell: {
        color: '#B0B0B0',
    },
    avatar: {
        marginRight: "1rem",
    },
    chip: {
        fontWeight: 500,
    },
}));

const chartData = [
    { name: 'Jan', users: 400 },
    { name: 'Feb', users: 800 },
    { name: 'Mar', users: 1200 },
    { name: 'Apr', users: 1800 },
    { name: 'May', users: 1500 },
];

const dataCard = [
    { title: 'Total Users', value: '1,024', icon: <PeopleIcon sx={{ fontSize: 32, color: 'primary.light' }} /> },
    { title: 'Active Users', value: '800', icon: <PeopleIcon sx={{ fontSize: 32, color: 'primary.light' }} /> },
    { title: 'Pending Users', value: '224', icon: <PeopleIcon sx={{ fontSize: 32, color: 'primary.light' }} /> },
    { title: 'Banned Users', value: '0', icon: <PeopleIcon sx={{ fontSize: 32, color: 'primary.light' }} /> },
];

const trafficData = [
    { title: 'New Clients', value: '9,123', icon: <ShoppingCartIcon sx={{ fontSize: 32, color: 'primary.light' }} /> },
    { title: 'Recurring Clients', value: '22,643', icon: <RepeatIcon sx={{ fontSize: 32, color: 'primary.light' }} /> },
    { title: 'Page Views', value: '78,623', icon: <VisibilityIcon sx={{ fontSize: 32, color: 'primary.light' }} /> },
    { title: 'Organic', value: '49,123', icon: <SpaIcon sx={{ fontSize: 32, color: 'primary.light' }} /> },
];

const recentUsers = [
    { name: 'Alice Johnson', email: 'alice@example.com', role: 'Admin', status: 'Active' },
    { name: 'Bob Smith', email: 'bob@example.com', role: 'User', status: 'Pending' },
    { name: 'Clara Davis', email: 'clara@example.com', role: 'Moderator', status: 'Active' },
];

const columns = [
    { field: 'user', headerName: 'User' },
    { field: 'email', headerName: 'Email' },
    { field: 'role', headerName: 'Role' },
    { field: 'status', headerName: 'Status' },
];

const rows = recentUsers.map((user) => ({
    user: (
        <Box display="flex" alignItems="center">
            <Avatar sx={{ mr: 1 }}>{user.name[0]}</Avatar>
            {user.name}
        </Box>
    ),
    email: user.email,
    role: user.role,
    status: (
        <Chip
            label={user.status}
            color={user.status === 'Active' ? 'success' : 'warning'}
            size="small"
        />
    ),
}));

export default function DashboardPage() {
    const classes = useStyles();

    return (
        <Box className={classes.root}>
            <Typography variant="h4" gutterBottom className={classes.title}>
                Dashboard
            </Typography>

            <Typography variant="h6" gutterBottom className={classes.chartTitle}>
                User Statistics
            </Typography>
            <Grid container spacing={3} className={classes.cardGrid}>
                {dataCard.map((item, index) => (
                    <Grid key={index}>
                        <Card icon={item.icon} title={item.title} value={item.value} />
                    </Grid>
                ))}
            </Grid>

            <Typography variant="h6" gutterBottom className={classes.chartTitle}>
                Monthly Users
            </Typography>
            <Paper className={classes.chartPaper}>
                <ResponsiveContainer width="100%" height={300}>
                    <LineChart data={chartData}>
                        <CartesianGrid stroke="#2c2c2c" strokeDasharray="3 3" />
                        <XAxis dataKey="name" stroke="#9E9E9E" />
                        <YAxis stroke="#9E9E9E" />
                        <Tooltip
                            contentStyle={{ backgroundColor: '#333', border: 'none' }}
                            labelStyle={{ color: '#fff' }}
                            itemStyle={{ color: '#fff' }}
                        />
                        <Line type="monotone" dataKey="users" stroke="#90CAF9" strokeWidth={3} />
                    </LineChart>
                </ResponsiveContainer>
            </Paper>
            <Typography variant="h6" gutterBottom className={classes.chartTitle}>
                Traffic & Sales
            </Typography>
            <Grid container spacing={3} className={classes.cardGrid}>
                {trafficData.map((item, index) => (
                    <Grid key={index}>
                        <Card icon={item.icon} title={item.title} value={item.value} />
                    </Grid>
                ))}
            </Grid>
            <Typography variant="h6" gutterBottom className={classes.tableTitle}>
                Recent Users
            </Typography>
            <Table className={classes.tableContainer} columns={columns} rows={rows} />

        </Box>
    );
}