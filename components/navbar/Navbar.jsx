import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { HiX } from 'react-icons/hi';
import { FiMenu } from 'react-icons/fi';
import { motion } from 'framer-motion';
import { useRouter } from 'next/router';
import { logoImages } from '../../public/images/images';
import { useAuth } from '../../context/AuthContext';
import { useI18n } from '../../context/LanguageContext';
import LanguageSwitcher from '../language/LanguageSwitcher';
import styles from './Navbar.module.scss';

const Navbar = () => {
  const [toggle, setToggle] = useState(false);
  const router = useRouter();
  const { isLoggedIn, user, logout } = useAuth() || {};
  const { t } = useI18n();

  const links = [
    { link: '/categories', title: t('nav.cities') },
    { link: '/search', title: t('nav.search') },
    { link: '/map', title: t('nav.map') },
    { link: '/aboutUs', title: t('nav.about') },
    { link: '/faq', title: t('nav.faq') },
  ];

  const handleLogout = (event) => {
    event.preventDefault();
    setToggle(false);
    logout();
  };

  return (
    <header>
      <nav className={styles.app__navbar} aria-label="Primary">
        <Link href="/" className={styles.app__navbar_logo}>
          <Image alt="EventsApp" src={logoImages.white_logo} width={40} height={20} />
          <div>EventsApp</div>
        </Link>

        <div className={styles.app__navbar_links}>
          {links.map((item) => (
            <Link
              key={item.link}
              href={item.link}
              className={router.pathname.startsWith(item.link) ? styles.active : ''}
            >
              {item.title}
            </Link>
          ))}
          <LanguageSwitcher />
          {isLoggedIn ? (
            <>
              <Link href="/profile">{user?.firstName || t('nav.dashboard')}</Link>
              <button type="button" onClick={handleLogout}>
                {t('nav.logout')}
              </button>
            </>
          ) : (
            <>
              <Link href="/auth/sign-in">{t('nav.signIn')}</Link>
              <Link href="/auth/sign-up" className={styles.cta}>
                {t('nav.signUp')}
              </Link>
            </>
          )}
        </div>

        <div className={styles.app__navbar_menu}>
          <FiMenu onClick={() => setToggle(true)} aria-label={t('nav.menu')} />
          {toggle && (
            <motion.aside
              className={styles.app__navbar_menu_container}
              initial={{ width: 0 }}
              animate={{ width: 300 }}
              exit={{ width: 0 }}
              aria-label={t('nav.menu')}
            >
              <HiX onClick={() => setToggle(false)} aria-label={t('nav.closeMenu')} />
              <ul>
                {links.map((item) => (
                  <li key={item.link}>
                    <Link href={item.link} onClick={() => setToggle(false)}>
                      {item.title}
                    </Link>
                  </li>
                ))}
                <li>
                  <LanguageSwitcher />
                </li>
                {isLoggedIn ? (
                  <>
                    <li>
                      <Link href="/profile" onClick={() => setToggle(false)}>
                        {t('nav.dashboard')}
                      </Link>
                    </li>
                    <li>
                      <button type="button" onClick={handleLogout}>
                        {t('nav.logout')}
                      </button>
                    </li>
                  </>
                ) : (
                  <>
                    <li>
                      <Link href="/auth/sign-in" onClick={() => setToggle(false)}>
                        {t('nav.signIn')}
                      </Link>
                    </li>
                    <li>
                      <Link href="/auth/sign-up" onClick={() => setToggle(false)}>
                        {t('nav.signUp')}
                      </Link>
                    </li>
                  </>
                )}
              </ul>
            </motion.aside>
          )}
        </div>
      </nav>
    </header>
  );
};

export default Navbar;
