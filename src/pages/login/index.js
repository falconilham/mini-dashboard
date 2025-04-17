'use client';

import React from 'react';
import {
    Box,
    Button,
    Paper,
    TextField,
    Typography,
} from '@mui/material';
import { useForm } from 'react-hook-form';
import { useRouter } from 'next/navigation';
import { useDispatch } from 'react-redux';
import { loginSuccess } from '@/store/login/loginSlice';

export default function LoginPage() {
    const router = useRouter();
    const dispatch = useDispatch();

    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm();

    const onSubmit = (data) => {
        if (data.email === 'admin@gmail.com' && data.password === 'password') {
            const dummyToken = 'dummy-token';
            dispatch(
                loginSuccess({
                    user: data,
                    token: dummyToken,
                })
            );
            router.push('/');
        } else {
            alert('Invalid credentials');
        }
    };

    return (
        <Box
            sx={{
                minHeight: '100vh',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                backgroundColor: '#121212',
            }}
        >
            <Paper
                sx={{
                    p: 4,
                    width: 360,
                    backgroundColor: '#1e1e1e',
                    boxShadow: '0 8px 24px rgba(0,0,0,0.4)',
                    borderRadius: 3,
                }}
            >
                <Typography variant="h5" gutterBottom sx={{ color: '#ffffff' }}>
                    Login
                </Typography>
                <form onSubmit={handleSubmit(onSubmit)} noValidate>
                    <TextField
                        label="Email"
                        fullWidth
                        margin="normal"
                        {...register('email', { required: 'Email is required' })}
                        error={!!errors.email}
                        helperText={errors.email?.message}
                        type='email'
                        InputLabelProps={{ style: { color: '#bbb' } }}
                        InputProps={{ style: { color: '#fff' } }}
                    />
                    <TextField
                        label="Password"
                        type="password"
                        fullWidth
                        margin="normal"
                        {...register('password', { required: 'Password is required' })}
                        error={!!errors.password}
                        helperText={errors.password?.message}
                        InputLabelProps={{ style: { color: '#bbb' } }}
                        InputProps={{ style: { color: '#fff' } }}
                    />
                    <Button
                        type="submit"
                        fullWidth
                        variant="contained"
                        sx={{
                            mt: 2,
                            backgroundColor: 'primary.main',
                            fontWeight: 500,
                            textTransform: 'none',
                        }}
                    >
                        Login
                    </Button>
                </form>
            </Paper>
        </Box>
    );
}
