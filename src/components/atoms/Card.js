import React from 'react';
import { Paper, Box, Typography, Grid } from '@mui/material';
import { styled } from '@mui/material/styles';

const StatCardWrapper = styled(Paper)(({ theme }) => ({
    padding: theme.spacing(3),
    display: 'flex',
    alignItems: 'center',
    borderRadius: 20,
    background: 'linear-gradient(145deg, #1e1e1e, #2a2a2a)',
    color: '#E0E0E0',
    boxShadow: '0 8px 30px rgba(0,0,0,0.5)',
    transition: 'transform 0.3s ease, box-shadow 0.3s ease',
    '&:hover': {
        transform: 'translateY(-4px)',
        boxShadow: '0 12px 40px rgba(0,0,0,0.6)',
    },
}));

const IconWrapper = styled(Box)(({ theme }) => ({
    backgroundColor: 'rgba(255, 255, 255, 0.06)',
    borderRadius: '50%',
    padding: theme.spacing(1.5),
    marginRight: theme.spacing(2),
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    backdropFilter: 'blur(6px)',
}));

const StatCard = ({ icon, title, value }) => {
    return (
        <StatCardWrapper>
            <IconWrapper>{icon}</IconWrapper>
            <Box>
                <Typography variant="subtitle2" sx={{ color: '#9E9E9E' }}>
                    {title}
                </Typography>
                <Typography variant="h5" sx={{ color: '#FFFFFF', fontWeight: 600 }}>
                    {value}
                </Typography>
            </Box>
        </StatCardWrapper>
    );
};

export default StatCard;