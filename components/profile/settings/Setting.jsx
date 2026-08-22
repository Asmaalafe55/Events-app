import React, { useState } from 'react';
import axios from '../../../utils/axios';
import styles from './Setting.module.scss';
import { useI18n } from '../../../context/LanguageContext';

const Setting = ({ data, onUserUpdated }) => {
  const { t } = useI18n();
  const [form, setForm] = useState({
    firstName: data?.firstName || '',
    lastName: data?.lastName || '',
    description: data?.description || '',
    avatarUrl: data?.avatarUrl || '',
    address: data?.address || '',
  });
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  const onChange = (event) => {
    setForm((current) => ({ ...current, [event.target.name]: event.target.value }));
  };

  const onSubmit = async (event) => {
    event.preventDefault();
    setError('');
    setMessage('');
    try {
      const { data: updated } = await axios.put(`/users/update/${data._id}`, form);
      setMessage(t('profile.updated'));
      onUserUpdated?.(updated);
    } catch (err) {
      setError(err.response?.data?.message || t('empty.title'));
    }
  };

  if (!data) return <p>{t('profile.loading')}</p>;

  return (
    <form className={styles.form} onSubmit={onSubmit}>
      <label>
        {t('auth.firstName')}
        <input name="firstName" value={form.firstName} onChange={onChange} />
      </label>
      <label>
        {t('auth.lastName')}
        <input name="lastName" value={form.lastName} onChange={onChange} />
      </label>
      <label>
        {t('profile.bio')}
        <textarea name="description" value={form.description} onChange={onChange} />
      </label>
      <label>
        {t('profile.avatar')}
        <input name="avatarUrl" value={form.avatarUrl} onChange={onChange} />
      </label>
      <label>
        {t('profile.address')}
        <input name="address" value={form.address} onChange={onChange} />
      </label>
      <button type="submit" className="primary_button">
        {t('profile.save')}
      </button>
      {message && <p className={styles.success}>{message}</p>}
      {error && <p className={styles.error}>{error}</p>}
    </form>
  );
};

export default Setting;
