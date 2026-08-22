import { useEffect, useState } from 'react';
import Link from 'next/link';
import axios from '../../../utils/axios';
import { useI18n } from '../../../context/LanguageContext';
import styles from './dash.module.scss';

const BillingPanel = ({ data }) => {
  const { t } = useI18n();
  const [rows, setRows] = useState([]);

  useEffect(() => {
    axios
      .get('/billing')
      .then((res) => setRows(res.data || []))
      .catch(() => setRows([]));
  }, [data?._id]);

  if (!rows.length) {
    return <p>{t('profile.noRegisteredText')}</p>;
  }

  return (
    <table className={styles.table}>
      <thead>
        <tr>
          <th>{t('profile.invoice')}</th>
          <th>{t('profile.amount')}</th>
          <th>{t('profile.status')}</th>
        </tr>
      </thead>
      <tbody>
        {rows.map((row) => (
          <tr key={row.id}>
            <td>
              <Link href={`/ticket/${row.eventId}`}>
                {row.title}
              </Link>
            </td>
            <td>{row.amount}</td>
            <td>
              <span className={`${styles.badge} ${row.status === 'paid' ? styles.ok : ''}`}>
                {row.status === 'paid' ? t('profile.paid') : t('profile.free')}
              </span>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
};

export default BillingPanel;
