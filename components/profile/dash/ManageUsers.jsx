import { useEffect, useState } from 'react';
import axios from '../../../utils/axios';
import { useI18n } from '../../../context/LanguageContext';
import { useAuth } from '../../../context/AuthContext';
import styles from './dash.module.scss';

const ManageUsers = ({ organizersOnly = false }) => {
  const { t } = useI18n();
  const { user: me } = useAuth() || {};
  const [users, setUsers] = useState([]);
  const [message, setMessage] = useState('');
  const [form, setForm] = useState({
    firstName: '',
    lastName: '',
    email: '',
    password: '',
    role: organizersOnly ? 'organizer' : 'user',
  });

  const load = () => {
    axios
      .get('/users')
      .then((res) => {
        const list = res.data || [];
        setUsers(
          organizersOnly ? list.filter((item) => item.role === 'organizer') : list
        );
      })
      .catch(() => setUsers([]));
  };

  useEffect(() => {
    load();
  }, [organizersOnly]);

  const setRole = async (id, role) => {
    try {
      await axios.put(`/users/${id}/role`, { role });
      load();
    } catch (err) {
      setMessage(err.response?.data?.message || t('empty.title'));
    }
  };

  const setStatus = async (id, status) => {
    try {
      await axios.put(`/users/${id}/status`, { status });
      load();
    } catch (err) {
      setMessage(err.response?.data?.message || t('empty.title'));
    }
  };

  const remove = async (id) => {
    try {
      await axios.delete(`/users/${id}`);
      load();
    } catch (err) {
      setMessage(err.response?.data?.message || t('empty.title'));
    }
  };

  const create = async (event) => {
    event.preventDefault();
    try {
      await axios.post('/create-user', form);
      setForm({
        firstName: '',
        lastName: '',
        email: '',
        password: '',
        role: organizersOnly ? 'organizer' : 'user',
      });
      load();
    } catch (err) {
      setMessage(err.response?.data?.message || t('empty.title'));
    }
  };

  return (
    <div>
      <h3>{organizersOnly ? t('profile.organizers') : t('profile.users')}</h3>
      <table className={styles.table}>
        <thead>
          <tr>
            <th>{t('auth.firstName')}</th>
            <th>{t('auth.email')}</th>
            <th>{t('profile.changeRole')}</th>
            <th>{t('profile.status')}</th>
            <th />
          </tr>
        </thead>
        <tbody>
          {users.map((user) => (
            <tr key={user._id}>
              <td>
                {user.firstName} {user.lastName}
              </td>
              <td>{user.email}</td>
              <td>
                <select
                  value={user.role}
                  onChange={(e) => setRole(user._id, e.target.value)}
                  disabled={user._id === me?._id}
                >
                  <option value="user">{t('profile.roleGuest')}</option>
                  <option value="organizer">{t('profile.roleOrganizer')}</option>
                  <option value="admin">{t('profile.roleAdmin')}</option>
                </select>
              </td>
              <td>
                <span
                  className={`${styles.badge} ${
                    user.status === 'suspended' ? styles.warn : styles.ok
                  }`}
                >
                  {user.status === 'suspended' ? t('profile.suspended') : t('profile.active')}
                </span>
              </td>
              <td>
                {user._id !== me?._id && (
                  <div className={styles.rowActions}>
                    <button
                      type="button"
                      className="ghost_button"
                      onClick={() =>
                        setStatus(
                          user._id,
                          user.status === 'suspended' ? 'active' : 'suspended'
                        )
                      }
                    >
                      {user.status === 'suspended'
                        ? t('profile.activate')
                        : t('profile.suspend')}
                    </button>
                    <button
                      type="button"
                      className="ghost_button"
                      onClick={() => remove(user._id)}
                    >
                      {t('profile.delete')}
                    </button>
                  </div>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <h3 style={{ marginTop: '1.4rem' }}>{t('profile.newUser')}</h3>
      <form className={styles.form} onSubmit={create}>
        <label>
          {t('auth.firstName')}
          <input
            value={form.firstName}
            onChange={(e) => setForm({ ...form, firstName: e.target.value })}
            required
          />
        </label>
        <label>
          {t('auth.lastName')}
          <input
            value={form.lastName}
            onChange={(e) => setForm({ ...form, lastName: e.target.value })}
            required
          />
        </label>
        <label>
          {t('auth.email')}
          <input
            type="email"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            required
          />
        </label>
        <label>
          {t('auth.password')}
          <input
            type="password"
            value={form.password}
            onChange={(e) => setForm({ ...form, password: e.target.value })}
            required
          />
        </label>
        <label>
          {t('profile.changeRole')}
          <select
            value={form.role}
            onChange={(e) => setForm({ ...form, role: e.target.value })}
          >
            <option value="user">{t('profile.roleGuest')}</option>
            <option value="organizer">{t('profile.roleOrganizer')}</option>
            <option value="admin">{t('profile.roleAdmin')}</option>
          </select>
        </label>
        <button type="submit" className="primary_button">
          {t('profile.create')}
        </button>
      </form>
      {message && <p className={styles.error}>{message}</p>}
    </div>
  );
};

export default ManageUsers;
