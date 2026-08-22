import React from 'react';
import styles from './Header.module.scss';
import { Banner } from './Banner';
import SearchBar from '../ui/SearchBar';
import { useAuth } from '../../context/AuthContext';
import { useI18n } from '../../context/LanguageContext';
import Link from 'next/link';

const Header = () => {
  const { isLoggedIn } = useAuth() || {};
  const { t, isRtl } = useI18n();

  return (
    <>
      <div className={styles.app__header}>
        <div className={styles.left__right} dir="ltr">
          <div className={styles.header__left__side} dir="ltr">
            <Banner start={0} end={7} />
            <Banner start={7} end={14} reverse />
            <Banner start={14} end={21} />
          </div>

          <div className={styles.header__right__side} dir={isRtl ? 'rtl' : 'ltr'}>
            <div>
              <p className="section-kicker">{t('hero.kicker')}</p>
              <div>{t('hero.title')}</div>
              <p>{t('hero.subtitle')}</p>
            </div>
            <Link
              href={isLoggedIn ? '/categories' : '/auth/sign-in'}
              className="primary_button"
            >
              {t('hero.getStarted')}
            </Link>
          </div>
        </div>
        <div className={styles.search_row}>
          <SearchBar />
          <Link href="/categories" className="ghost_button">
            {t('hero.explore')}
          </Link>
        </div>
      </div>
    </>
  );
};

export default Header;
