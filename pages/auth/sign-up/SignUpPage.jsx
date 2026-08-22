import React, { useState, useEffect } from 'react';
import styles from '../SignPage.module.scss';
import { useRouter } from 'next/router';
import Link from 'next/link';
import signUpSchema from '../../../utils/schemas/signUpSchema';
import { Alert } from 'antd';
import { useAuth } from '../../../context/AuthContext';
import { useI18n } from '../../../context/LanguageContext';

const SignUpPage = () => {
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [errors, setErrors] = useState({});
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const router = useRouter();
  const { isLoggedIn, register } = useAuth() || {};
  const { t } = useI18n();

  useEffect(() => {
    if (isLoggedIn) {
      router.push('/profile');
    }
  }, [router, isLoggedIn]);

  const onSubmit = async (e) => {
    e.preventDefault();
    const formData = { firstName, lastName, email, password, confirmPassword };
    const { error: validationError } = signUpSchema.validate(formData, {
      abortEarly: false,
    });

    if (validationError) {
      const validationErrors = {};
      validationError.details.forEach((detail) => {
        validationErrors[detail.context.key] = detail.message;
      });
      setErrors(validationErrors);
      return;
    }

    setErrors({});
    try {
      setLoading(true);
      await register({ firstName, lastName, email, password });
      router.push('/profile');
    } catch (err) {
      setError(err.response?.data?.message || t('auth.signUp'));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={styles.sign_page}>
      <div>
        <div className={styles.form_container}>
          <p className={styles.title}>{t('auth.signUp')}</p>
          <form onSubmit={onSubmit}>
            <div>
              <label htmlFor="firstName">{t('auth.firstName')}</label>
              <input
                type="text"
                id="firstName"
                name="firstName"
                autoComplete="given-name"
                value={firstName}
                onChange={(e) => setFirstName(e.target.value)}
              />
              {errors.firstName && <span>{errors.firstName}</span>}
            </div>
            <div>
              <label htmlFor="lastName">{t('auth.lastName')}</label>
              <input
                type="text"
                id="lastName"
                name="lastName"
                autoComplete="family-name"
                value={lastName}
                onChange={(e) => setLastName(e.target.value)}
              />
              {errors.lastName && <span>{errors.lastName}</span>}
            </div>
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
              {errors.email && <span>{errors.email}</span>}
            </div>
            <div>
              <label htmlFor="password">{t('auth.password')}</label>
              <input
                type="password"
                id="password"
                name="password"
                autoComplete="new-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
              {errors.password && <span>{errors.password}</span>}
            </div>
            <div>
              <label htmlFor="confirmPassword">{t('auth.confirm')}</label>
              <input
                type="password"
                id="confirmPassword"
                name="confirmPassword"
                autoComplete="new-password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
              />
              {errors.confirmPassword && <span>{errors.confirmPassword}</span>}
            </div>
            <button className={styles.submit_btn} type="submit" disabled={loading}>
              {loading ? t('auth.creating') : t('auth.signUp')}
            </button>
          </form>
          {error && (
            <Alert className={styles.error} message={error} type="error" showIcon />
          )}
          <p className={styles.signup}>
            {t('auth.haveAccount')}
            <Link href="/auth/sign-in"> {t('auth.signIn')}</Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default SignUpPage;
