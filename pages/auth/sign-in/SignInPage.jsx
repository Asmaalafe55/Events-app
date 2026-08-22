import React, { useState, useEffect } from 'react';
import signInSchema from '../../../utils/schemas/signInSchema';
import Link from 'next/link';
import { useRouter } from 'next/router';
import { Alert } from 'antd';
import { useAuth } from '../../../context/AuthContext';
import { useI18n } from '../../../context/LanguageContext';
import DemoAccounts from '../../../components/auth/DemoAccounts';
import styles from '../SignPage.module.scss';

const SignInPage = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const router = useRouter();
  const { isLoggedIn, login } = useAuth() || {};
  const { t } = useI18n();

  useEffect(() => {
    if (isLoggedIn) {
      router.push('/profile');
    }
  }, [router, isLoggedIn]);

  const onSubmit = async (e) => {
    e.preventDefault();
    const { error: validationError } = signInSchema.validate(
      { email, password },
      { abortEarly: false }
    );

    if (validationError) {
      setError(validationError.details[0].message);
      return;
    }

    try {
      setLoading(true);
      setError('');
      await login(email, password);
      router.push('/profile');
    } catch (err) {
      setError(err.response?.data?.message || t('auth.signIn'));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={styles.sign_page}>
      <div>
        <div className={styles.form_container}>
          <p className={styles.title}>{t('auth.signIn')}</p>
          <form onSubmit={onSubmit}>
            <div>
              <label htmlFor="email">{t('auth.email')}</label>
              <input
                type="email"
                id="email"
                name="email"
                autoComplete="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>
            <div>
              <label htmlFor="password">{t('auth.password')}</label>
              <input
                type="password"
                id="password"
                name="password"
                autoComplete="current-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
              <div>
                <Link href="/auth/forgot-password">{t('auth.forgot')}</Link>
              </div>
            </div>
            <button className={styles.submit_btn} type="submit" disabled={loading}>
              {loading ? t('auth.signingIn') : t('auth.signIn')}
            </button>
          </form>
          {error && (
            <Alert className={styles.error} message={error} type="error" showIcon />
          )}
          <p className={styles.signup}>
            {t('auth.noAccount')}
            <Link href="/auth/sign-up"> {t('auth.signUp')}</Link>
          </p>
          <DemoAccounts
            onFill={(nextEmail, nextPassword) => {
              setEmail(nextEmail);
              setPassword(nextPassword);
            }}
          />
        </div>
      </div>
    </div>
  );
};

export default SignInPage;
