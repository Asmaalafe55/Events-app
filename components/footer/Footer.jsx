import React, { useRef, useState } from 'react';
import axios from '../../utils/axios';
import Link from 'next/link';
import { HiPhone, HiMail } from 'react-icons/hi';
import ButtomFooter from './ButtomFooter';
import styles from './Footer.module.scss';
import { useI18n } from '../../context/LanguageContext';
import {
  AiFillFacebook,
  AiFillInstagram,
  AiFillTwitterCircle,
} from 'react-icons/ai';

const Footer = () => {
  const inputEmail = useRef();
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const { t } = useI18n();

  const onSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setMessage('');
    try {
      const response = await axios.post('/emailNewsletter', {
        email: inputEmail.current.value,
      });
      setMessage(response.data.message);
      inputEmail.current.value = '';
    } catch {
      setError('—');
    }
  };

  return (
    <footer>
      <div className={styles.footer}>
        <div className={styles.links}>
          <Link href="/aboutUs">{t('nav.about')}</Link>
          <Link href="/categories">{t('nav.cities')}</Link>
          <Link href="/map">{t('nav.map')}</Link>
          <Link href="/search">{t('nav.search')}</Link>
          <Link href="/faq">{t('nav.faq')}</Link>
          <Link href="/#contact">{t('contact.title')}</Link>
        </div>
        <div className={styles.middle}>
          <div className={styles.contact_info}>
            <div>
              <HiPhone aria-hidden />
              <div>+972 3-555-0342</div>
            </div>
            <div>
              <HiMail aria-hidden />
              <div>info@events.com</div>
            </div>
          </div>
          <div className={styles.social_media}>
            <a href="https://facebook.com" target="_blank" rel="noreferrer" aria-label="Facebook">
              <AiFillFacebook />
            </a>
            <a href="https://instagram.com" target="_blank" rel="noreferrer" aria-label="Instagram">
              <AiFillInstagram />
            </a>
            <a href="https://twitter.com" target="_blank" rel="noreferrer" aria-label="Twitter">
              <AiFillTwitterCircle />
            </a>
          </div>
        </div>

        <form className={styles.subscribe} onSubmit={onSubmit}>
          <p>{t('footer.subscribe')}</p>
          <input
            ref={inputEmail}
            className={styles.subscribe_input}
            type="email"
            id="newsletter-email"
            name="email"
            placeholder={t('auth.email')}
            required
          />
          <button className={styles.submit_btn} type="submit">
            {t('footer.submit')}
          </button>
          <p>{message || error}</p>
        </form>
      </div>
      <ButtomFooter />
    </footer>
  );
};

export default Footer;
