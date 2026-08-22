import { useEffect, useState } from 'react';
import axios from '../../../utils/axios';
import { useI18n } from '../../../context/LanguageContext';
import styles from './dash.module.scss';

const CitiesPanel = () => {
  const { t } = useI18n();
  const [cities, setCities] = useState([]);
  const [form, setForm] = useState({
    category: '',
    title: '',
    description: '',
    image: '/images/pic/e1.jpg',
  });
  const [message, setMessage] = useState('');

  const load = () => {
    axios.get('/categories').then((res) => setCities(res.data || []));
  };

  useEffect(() => {
    load();
  }, []);

  const create = async (event) => {
    event.preventDefault();
    try {
      await axios.post('/add-category', form);
      setForm({ category: '', title: '', description: '', image: '/images/pic/e1.jpg' });
      load();
    } catch (err) {
      setMessage(err.response?.data?.message || t('empty.title'));
    }
  };

  const remove = async (id) => {
    try {
      await axios.delete(`/delete-category/${id}`);
      load();
    } catch (err) {
      setMessage(err.response?.data?.message || t('empty.title'));
    }
  };

  return (
    <div>
      <table className={styles.table}>
        <tbody>
          {cities.map((city) => (
            <tr key={city._id || city.category}>
              <td>{city.title}</td>
              <td>{city.category}</td>
              <td>
                <button type="button" className="ghost_button" onClick={() => remove(city._id)}>
                  {t('profile.delete')}
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      <form className={styles.form} onSubmit={create} style={{ marginTop: '1.2rem' }}>
        <label>
          Slug
          <input
            value={form.category}
            onChange={(e) => setForm({ ...form, category: e.target.value })}
            required
          />
        </label>
        <label>
          {t('cities.title')}
          <input
            value={form.title}
            onChange={(e) => setForm({ ...form, title: e.target.value })}
            required
          />
        </label>
        <button type="submit" className="primary_button">
          {t('profile.create')}
        </button>
      </form>
      {message && <p className={styles.error}>{message}</p>}
    </div>
  );
};

export default CitiesPanel;
