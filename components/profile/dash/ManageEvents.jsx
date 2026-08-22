import { useEffect, useState } from 'react';
import axios from '../../../utils/axios';
import { useI18n } from '../../../context/LanguageContext';
import EventEditor from './EventEditor';
import styles from './dash.module.scss';

const ManageEvents = ({ mineOnly = false, onSelectAttendees }) => {
  const { t } = useI18n();
  const [events, setEvents] = useState([]);
  const [editing, setEditing] = useState(null);
  const [creating, setCreating] = useState(false);
  const [message, setMessage] = useState('');

  const load = () => {
    const req = mineOnly ? axios.get('/organizer/events') : axios.get('/events');
    req.then((res) => setEvents(res.data || [])).catch(() => setEvents([]));
  };

  useEffect(() => {
    load();
  }, [mineOnly]);

  const remove = async (id) => {
    try {
      await axios.delete(`/delete-event/${id}`);
      setMessage(t('profile.updated'));
      load();
    } catch (err) {
      setMessage(err.response?.data?.message || t('empty.title'));
    }
  };

  if (creating || editing) {
    return (
      <EventEditor
        event={editing}
        onCancel={() => {
          setCreating(false);
          setEditing(null);
        }}
        onSaved={() => {
          setCreating(false);
          setEditing(null);
          load();
        }}
      />
    );
  }

  return (
    <div>
      <div className={styles.toolbar}>
        <h3>{mineOnly ? t('profile.myEvents') : t('profile.events')}</h3>
        <button type="button" className="primary_button" onClick={() => setCreating(true)}>
          {t('profile.createEvent')}
        </button>
      </div>
      <table className={styles.table}>
        <thead>
          <tr>
            <th>{t('event.ticket')}</th>
            <th>{t('profile.attendees')}</th>
            <th />
          </tr>
        </thead>
        <tbody>
          {events.map((event) => (
            <tr key={event.id}>
              <td>
                {event.title}
                <div style={{ color: 'var(--muted)', fontSize: '0.8rem' }}>
                  {event.city} · {event.date ? new Date(event.date).toLocaleDateString() : ''}
                </div>
              </td>
              <td>{event.attendees ?? event.emails_registered?.length ?? 0}</td>
              <td>
                <div className={styles.rowActions}>
                  <button type="button" className="ghost_button" onClick={() => setEditing(event)}>
                    {t('profile.edit')}
                  </button>
                  {onSelectAttendees && (
                    <button
                      type="button"
                      className="ghost_button"
                      onClick={() => onSelectAttendees(event)}
                    >
                      {t('profile.registrants')}
                    </button>
                  )}
                  <button type="button" className="ghost_button" onClick={() => remove(event.id)}>
                    {t('profile.delete')}
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      {message && <p className={styles.message}>{message}</p>}
    </div>
  );
};

export default ManageEvents;
