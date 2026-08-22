import { useEffect, useState } from 'react';
import axios from '../../../utils/axios';
import { useI18n } from '../../../context/LanguageContext';
import styles from './dash.module.scss';

const empty = {
  title: '',
  category: 'tel-aviv',
  description: '',
  date: '',
  time: '20:00',
  venue: '',
  price: 'Free',
  type: 'event',
  image: '/images/pic/e1.jpg',
};

const EventEditor = ({ event, onCancel, onSaved }) => {
  const { t } = useI18n();
  const [form, setForm] = useState(empty);
  const [cities, setCities] = useState([]);
  const [error, setError] = useState('');

  useEffect(() => {
    axios.get('/categories').then((res) => setCities(res.data || []));
  }, []);

  useEffect(() => {
    if (event) {
      setForm({
        title: event.title || '',
        category: event.category?.category || event.category || 'tel-aviv',
        description: event.description || '',
        date: event.date ? String(event.date).slice(0, 16) : '',
        time: event.time || '20:00',
        venue: event.venue || '',
        price: event.price || 'Free',
        type: event.type || 'event',
        image: event.image || '/images/pic/e1.jpg',
      });
    } else {
      setForm(empty);
    }
  }, [event]);

  const onChange = (e) => {
    setForm((current) => ({ ...current, [e.target.name]: e.target.value }));
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      if (event?.id) {
        await axios.put(`/update-event/${event.id}`, form);
      } else {
        await axios.post('/create-event', form);
      }
      onSaved?.();
    } catch (err) {
      setError(err.response?.data?.message || t('empty.title'));
    }
  };

  return (
    <form className={styles.form} onSubmit={onSubmit}>
      <label>
        {t('event.ticket')}
        <input name="title" value={form.title} onChange={onChange} required />
      </label>
      <label>
        {t('nav.cities')}
        <select name="category" value={form.category} onChange={onChange}>
          {cities.map((city) => (
            <option key={city.category} value={city.category}>
              {city.title}
            </option>
          ))}
        </select>
      </label>
      <label>
        {t('contact.message')}
        <textarea name="description" value={form.description} onChange={onChange} />
      </label>
      <label>
        Date
        <input name="date" type="datetime-local" value={form.date} onChange={onChange} />
      </label>
      <label>
        {form.time ? 'Time' : 'Time'}
        <input name="time" value={form.time} onChange={onChange} />
      </label>
      <label>
        Venue
        <input name="venue" value={form.venue} onChange={onChange} />
      </label>
      <label>
        {t('profile.amount')}
        <input name="price" value={form.price} onChange={onChange} />
      </label>
      <div className={styles.rowActions}>
        <button type="submit" className="primary_button">
          {t('profile.saveEvent')}
        </button>
        <button type="button" className="ghost_button" onClick={onCancel}>
          {t('profile.backProfile')}
        </button>
      </div>
      {error && <p className={styles.error}>{error}</p>}
    </form>
  );
};

export default EventEditor;
