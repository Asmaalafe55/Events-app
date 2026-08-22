import React from 'react';
import ButtomFooter from '../footer/ButtomFooter';
import Navbar from '../navbar/Navbar';
import { useI18n } from '../../context/LanguageContext';

const SecondaryLayout = ({ children }) => {
  const { t } = useI18n();
  return (
    <>
      <Navbar />
      <main id="main-content" tabIndex={-1} aria-label={t('a11y.main')}>
        {children}
      </main>
      <ButtomFooter />
    </>
  );
};

export default SecondaryLayout;
