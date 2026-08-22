import React, { useRef, useState } from 'react';
import styles from './Contact.module.scss';
import axios from '../../utils/axios';
import { useI18n } from '../../context/LanguageContext';

const Contact = () => {
  const { t } = useI18n();
  const inputEmail = useRef();
  const inputName = useRef();
  const inputMessage = useRef();
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setMessage('');

    try {
      const response = await axios.post('/contact', {
        name: inputName.current.value,
        email: inputEmail.current.value,
        message: inputMessage.current.value,
      });
      inputName.current.value = '';
      inputEmail.current.value = '';
      inputMessage.current.value = '';
      setMessage(response.data.message || t('contact.sent'));
    } catch {
      setError(t('contact.fail'));
    }
  };

  return (
    <section id="contact" className={styles.app__contact}>
      <div className="page-shell">
        <p className="section-kicker">{t('contact.kicker')}</p>
        <div className={styles.contact__title}>{t('contact.title')}</div>
        <div className={styles.contact_left_side}>
          <form onSubmit={handleSubmit}>
            <label htmlFor="contact-name">{t('contact.name')}</label>
            <input
              className={styles.contact_input}
              ref={inputName}
              type="text"
              id="contact-name"
              name="name"
              autoComplete="name"
              placeholder={t('contact.placeholderName')}
              required
            />
            <label htmlFor="contact-email">{t('contact.email')}</label>
            <input
              className={styles.contact_input}
              ref={inputEmail}
              type="email"
              id="contact-email"
              name="email"
              autoComplete="email"
              placeholder={t('contact.placeholderEmail')}
              required
            />
            <label htmlFor="contact-message">{t('contact.message')}</label>
            <textarea
              className={styles.contact_custom_input}
              ref={inputMessage}
              id="contact-message"
              name="message"
              placeholder={t('contact.placeholderMessage')}
              required
            />
            <button className={styles.contact_button} type="submit">
              {t('contact.send')}
            </button>
            {message && <p className={styles.success}>{message}</p>}
            {error && <p className={styles.error}>{error}</p>}
          </form>
        </div>
      </div>
    </section>
  );
};

export default Contact;
