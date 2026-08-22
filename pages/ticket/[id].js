import { useEffect, useState } from 'react';
import Head from 'next/head';
import Link from 'next/link';
import { useRouter } from 'next/router';
import axios from '../../utils/axios';
import { useI18n } from '../../context/LanguageContext';
import { downloadIcs, formatEventDate, getEventHref } from '../../utils/eventHelpers';
import styles from '../../components/events/Ticket.module.scss';

const TicketPage = () => {
  const router = useRouter();
  const { id, email } = router.query;
  const { t, localize, lang } = useI18n();
  const [event, setEvent] = useState(null);

  useEffect(() => {
    if (!id) return;
    axios
      .get(`/events/${id}`)
      .then((res) => setEvent(res.data))
      .catch(() => setEvent(null));
  }, [id]);

  if (!event) {
    return (
      <section className={styles.page}>
        <div className="page-shell">
          <p>{t('empty.title')}</p>
        </div>
      </section>
    );
  }

  const title = localize(event, 'title');
  const ticketId = `${event.id}-${email || 'guest'}`;
  const qr = `https://api.qrserver.com/v1/create-qr-code/?size=220x220&data=${encodeURIComponent(ticketId)}`;

  return (
    <section className={styles.page}>
      <Head>
        <title>{`${t('event.ticket')} · ${title}`}</title>
      </Head>
      <div className="page-shell">
        <article className={styles.ticket}>
          <p className="section-kicker">{t('event.ticket')}</p>
          <h1>{title}</h1>
          <p>{t('event.ticketLead')}</p>
          <img src={qr} alt={t('event.qrHint')} width={220} height={220} />
          <p className={styles.meta}>
            {formatEventDate(event.date, lang)} · {event.time} · {localize(event, 'venue')}
          </p>
          <p className={styles.id}>
            {t('event.qrHint')}: {ticketId}
          </p>
          <div className={styles.actions}>
            <button type="button" className="primary_button" onClick={() => window.print()}>
              {t('event.print')}
            </button>
            <button type="button" className="ghost_button" onClick={() => downloadIcs(event, title)}>
              {t('event.calendar')}
            </button>
            <Link href={getEventHref(event)} className="ghost_button">
              {t('event.backToEvent')}
            </Link>
          </div>
        </article>
      </div>
    </section>
  );
};

export default TicketPage;
