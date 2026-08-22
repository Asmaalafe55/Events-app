import React, { useEffect, useState } from 'react';
import { Layout } from 'antd';
import { useRouter } from 'next/router';
import LikedEvents from './events/liked/LikedEvents';
import RegisteredEvents from './events/registered/RegisteredEvents';
import ExpiredEvents from './events/expired/ExpiredEvents';
import Setting from './settings/Setting';
import ProfileMenu from './profileMenu/ProfileMenu';
import OverviewPanel from './dash/OverviewPanel';
import BillingPanel from './dash/BillingPanel';
import TicketsPanel from './dash/TicketsPanel';
import AnalyticsPanel from './dash/AnalyticsPanel';
import ManageEvents from './dash/ManageEvents';
import ManageUsers from './dash/ManageUsers';
import EventEditor from './dash/EventEditor';
import AttendeesPanel from './dash/AttendeesPanel';
import PayoutsPanel from './dash/PayoutsPanel';
import CitiesPanel from './dash/CitiesPanel';
import { useAuth } from '../../context/AuthContext';
import { useI18n } from '../../context/LanguageContext';
import { getRole } from '../../utils/roles';
import axios from '../../utils/axios';
import style from './Profile.module.scss';
import dash from './dash/dash.module.scss';

const { Content, Sider } = Layout;

const Profile = ({ data, onUserUpdated }) => {
  const [selectedKey, setSelectedKey] = useState('overview');
  const [focusEvent, setFocusEvent] = useState(null);
  const [orgStats, setOrgStats] = useState(null);
  const { isLoggedIn, ready } = useAuth() || {};
  const { t, isRtl } = useI18n();
  const router = useRouter();
  const role = getRole(data);

  useEffect(() => {
    if (ready && !isLoggedIn) {
      router.push('/auth/sign-in');
    }
  }, [router, isLoggedIn, ready]);

  useEffect(() => {
    if (role !== 'organizer') return;
    axios
      .get('/dashboard')
      .then((res) => setOrgStats(res.data?.stats || null))
      .catch(() => setOrgStats(null));
  }, [role, data?._id]);

  const roleLabel =
    role === 'admin'
      ? t('profile.roleAdmin')
      : role === 'organizer'
        ? t('profile.roleOrganizer')
        : t('profile.roleGuest');

  const renderContent = () => {
    switch (selectedKey) {
      case 'overview':
        return (
          <OverviewPanel
            data={data}
            extra={
              role === 'admin' ? (
                <div className={dash.grid} style={{ marginTop: '1rem' }}>
                  <article className={dash.card}>
                    <strong>{roleLabel}</strong>
                    <span>{t('profile.changeRole')}</span>
                  </article>
                </div>
              ) : role === 'organizer' && orgStats ? (
                <div className={dash.grid} style={{ marginTop: '1rem' }}>
                  <article className={dash.card}>
                    <strong>{orgStats.events}</strong>
                    <span>{t('profile.myEvents')}</span>
                  </article>
                  <article className={dash.card}>
                    <strong>{orgStats.registrations}</strong>
                    <span>{t('home.statsRegs')}</span>
                  </article>
                </div>
              ) : null
            }
          />
        );
      case 'tickets':
        return <TicketsPanel data={data} />;
      case 'registered':
        return <RegisteredEvents data={data} />;
      case 'past':
        return <ExpiredEvents data={data} />;
      case 'liked':
        return <LikedEvents data={data} />;
      case 'billing':
        return <BillingPanel data={data} />;
      case 'analytics':
        return <AnalyticsPanel />;
      case 'events':
        return (
          <ManageEvents
            onSelectAttendees={(event) => {
              setFocusEvent(event);
              setSelectedKey('attendees');
            }}
          />
        );
      case 'myEvents':
        return (
          <ManageEvents
            mineOnly
            onSelectAttendees={(event) => {
              setFocusEvent(event);
              setSelectedKey('attendees');
            }}
          />
        );
      case 'create':
        return (
          <EventEditor
            onCancel={() => setSelectedKey('myEvents')}
            onSaved={() => setSelectedKey('myEvents')}
          />
        );
      case 'attendees':
        return focusEvent ? (
          <AttendeesPanel event={focusEvent} onBack={() => setSelectedKey('myEvents')} />
        ) : (
          <ManageEvents
            mineOnly={role !== 'admin'}
            onSelectAttendees={(event) => setFocusEvent(event)}
          />
        );
      case 'users':
        return <ManageUsers />;
      case 'organizers':
        return <ManageUsers organizersOnly />;
      case 'cities':
        return <CitiesPanel />;
      case 'payouts':
        return <PayoutsPanel />;
      case 'settings':
        return <Setting data={data} onUserUpdated={onUserUpdated} />;
      default:
        return <OverviewPanel data={data} />;
    }
  };

  return (
    <div className={style.profile_page}>
      <div className="page-shell">
        <p className="section-kicker">{roleLabel}</p>
        <h1>{t('nav.dashboard')}</h1>
        <Layout className={style.layout}>
          <Sider width={220} className={style.sider} theme="light">
            <ProfileMenu roleUser={data} onMenuSelect={setSelectedKey} />
          </Sider>
          <Layout>
            <Content className={style.contentWrap}>
              <div className={style.content} dir={isRtl ? 'rtl' : 'ltr'}>
                {renderContent()}
              </div>
            </Content>
          </Layout>
        </Layout>
      </div>
    </div>
  );
};

export default Profile;
