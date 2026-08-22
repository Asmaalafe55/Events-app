import React, { useEffect, useState } from 'react';
import { Layout } from 'antd';
import { useRouter } from 'next/router';
import ProfileCard from './profileCard/ProfileCard';
import LikedEvents from './events/liked/LikedEvents';
import RegisteredEvents from './events/registered/RegisteredEvents';
import ExpiredEvents from './events/expired/ExpiredEvents';
import Setting from './settings/Setting';
import ProfileMenu from './profileMenu/ProfileMenu';
import { useAuth } from '../../context/AuthContext';
import { useI18n } from '../../context/LanguageContext';
import style from './Profile.module.scss';

const { Content, Sider } = Layout;

const Profile = ({ data, onUserUpdated }) => {
  const [selectedKey, setSelectedKey] = useState('1');
  const { isLoggedIn, ready } = useAuth() || {};
  const { t, isRtl } = useI18n();
  const router = useRouter();

  useEffect(() => {
    if (ready && !isLoggedIn) {
      router.push('/auth/sign-in');
    }
  }, [router, isLoggedIn, ready]);

  const renderContent = () => {
    switch (selectedKey) {
      case '1':
        return <ProfileCard data={data} />;
      case '3':
        return <LikedEvents data={data} />;
      case '4':
        return <RegisteredEvents data={data} />;
      case '5':
        return <ExpiredEvents data={data} />;
      case '9':
        return <Setting data={data} onUserUpdated={onUserUpdated} />;
      default:
        return <ProfileCard data={data} />;
    }
  };

  return (
    <div className={style.profile_page}>
      <div className="page-shell">
        <p className="section-kicker">{t('profile.kicker')}</p>
        <h1>{t('profile.title')}</h1>
        <Layout className={style.layout}>
          <Sider width={220} className={style.sider} theme="light">
            <ProfileMenu onMenuSelect={setSelectedKey} />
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
