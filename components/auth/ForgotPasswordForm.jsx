import React, { useState } from 'react';
import Link from 'next/link';
import styles from '../../pages/auth/SignPage.module.scss';
import { useI18n } from '../../context/LanguageContext';

const ForgotPasswordForm = () => {
  const { t } = useI18n();
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    setMessage(t('auth.resetSent'));
  };

  return (
    <div className={styles.sign_page}>
      <div>
        <div className={styles.form_container}>
          <p className={styles.title}>{t('auth.reset')}</p>
          <form onSubmit={handleSubmit}>
            <div>
              <label htmlFor="email">{t('auth.email')}</label>
              <input
                type="email"
                id="email"
                autoComplete="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>
            <button className={styles.submit_btn} type="submit">
              {t('auth.sendReset')}
            </button>
          </form>
          {message && <p className={styles.signup}>{message}</p>}
          <p className={styles.signup}>
            {t('auth.backTo')}
            <Link href="/auth/sign-in"> {t('auth.signIn')}</Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default ForgotPasswordForm;
