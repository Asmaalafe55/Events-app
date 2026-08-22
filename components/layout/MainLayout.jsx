import React from 'react';
import Footer from '../footer/Footer';
import Navbar from '../navbar/Navbar';
import { useI18n } from '../../context/LanguageContext';

const MainLayout = ({ children }) => {
  const { t } = useI18n();
  return (
    <>
      <Navbar />
      <main id="main-content" tabIndex={-1} aria-label={t('a11y.main')}>
        {children}
      </main>
      <Footer />
    </>
  );
};

export default MainLayout;
