'use client';

import { useEffect } from 'react';
import { Provider, useSelector } from 'react-redux';
import { store, persistor } from '@/store';
import Layout from '@/components/Layout';
import { createTheme, ThemeProvider, CssBaseline, Box } from '@mui/material';
import { usePathname, useRouter } from 'next/navigation';
import { PersistGate } from 'redux-persist/integration/react';

const darkTheme = createTheme({
    palette: {
        mode: 'dark',
        background: {
            default: '#1f1f1f',
            paper: '#1e1e1e',
        },
        primary: {
            main: '#90caf9',
        },
        secondary: {
            main: '#f48fb1',
        },
    },
    typography: {
        fontFamily: 'Inter, sans-serif',
    },
    shape: {
        borderRadius: 12,
    },
});

export default function App({ Component, pageProps }) {
    return (
        <Provider store={store}>
            <PersistGate loading={null} persistor={persistor}>
                <ThemeProvider theme={darkTheme}>
                    <CssBaseline />
                    <AppWithAuth Component={Component} pageProps={pageProps} />
                </ThemeProvider>
            </PersistGate>
        </Provider>
    );
}

function AppWithAuth({ Component, pageProps }) {
    const pathname = usePathname();
    const router = useRouter();
    const isLoginPage = pathname === '/login';
    const isAuthenticated = useSelector((state) => state?.login?.token);
    useEffect(() => {
        if (!isAuthenticated && !isLoginPage) {
            router.push('/login');
        } else if (isAuthenticated && isLoginPage) {
            router.push('/');
        }
    }, [isAuthenticated, isLoginPage, router]);

    return (
        <Box>
            {isLoginPage ? (
                <Component {...pageProps} />
            ) : (
                <Layout>
                    <Component {...pageProps} />
                </Layout>
            )}
        </Box>
    );
}
