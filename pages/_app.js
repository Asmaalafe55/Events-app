import React, { useEffect } from 'react';
import Head from 'next/head';
import MainLayout from '../components/layout/MainLayout';
import SecondaryLayout from '../components/layout/SecondaryLayout';
import AuthService from '../utils/authService';
import { AuthProvider } from '../context/AuthContext';
import { LanguageProvider, useI18n } from '../context/LanguageContext';
import SkipLink from '../components/a11y/SkipLink';
import '../styles/globals.scss';

function AppShell({ Component, pageProps, router }) {
  const { t } = useI18n();
  const isAuthPage =
    router.pathname === '/auth/sign-in' ||
    router.pathname === '/auth/sign-up' ||
    router.pathname === '/auth/forgot-password';
  const Layout = isAuthPage ? SecondaryLayout : MainLayout;

  return (
    <>
      <Head>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <title>{t('meta.title')}</title>
        <meta name="description" content={t('meta.description')} />
      </Head>
      <SkipLink />
      <Layout>
        <Component {...pageProps} />
      </Layout>
    </>
  );
}

function MyApp({ Component, pageProps, router }) {
  useEffect(() => {
    AuthService.startTokenCheck();
    return () => {
      AuthService.stopTokenCheck();
    };
  }, []);

  return (
    <LanguageProvider>
      <AuthProvider>
        <AppShell Component={Component} pageProps={pageProps} router={router} />
      </AuthProvider>
    </LanguageProvider>
  );
}

export default MyApp;
