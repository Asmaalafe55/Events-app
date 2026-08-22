import React from 'react';
import { Menu } from 'antd';
import {
  UserOutlined,
  CalendarOutlined,
  SettingOutlined,
  BarChartOutlined,
  TeamOutlined,
  CreditCardOutlined,
  PlusOutlined,
} from '@ant-design/icons';
import { useI18n } from '../../../context/LanguageContext';
import { getRole } from '../../../utils/roles';

const ProfileMenu = ({ onMenuSelect, roleUser }) => {
  const { t } = useI18n();
  const role = getRole(roleUser);

  const guestItems = [
    { key: 'overview', icon: <UserOutlined />, label: t('profile.overview') },
    { key: 'tickets', icon: <CalendarOutlined />, label: t('profile.tickets') },
    { key: 'registered', icon: <CalendarOutlined />, label: t('profile.registered') },
    { key: 'past', icon: <CalendarOutlined />, label: t('profile.expired') },
    { key: 'liked', icon: <CalendarOutlined />, label: t('profile.liked') },
    { key: 'billing', icon: <CreditCardOutlined />, label: t('profile.billing') },
    { key: 'settings', icon: <SettingOutlined />, label: t('profile.settings') },
  ];

  const organizerItems = [
    { key: 'overview', icon: <UserOutlined />, label: t('profile.overview') },
    { key: 'myEvents', icon: <CalendarOutlined />, label: t('profile.myEvents') },
    { key: 'create', icon: <PlusOutlined />, label: t('profile.createEvent') },
    { key: 'attendees', icon: <TeamOutlined />, label: t('profile.attendees') },
    { key: 'payouts', icon: <CreditCardOutlined />, label: t('profile.payouts') },
    { key: 'settings', icon: <SettingOutlined />, label: t('profile.settings') },
  ];

  const adminItems = [
    { key: 'overview', icon: <UserOutlined />, label: t('profile.overview') },
    { key: 'analytics', icon: <BarChartOutlined />, label: t('profile.analytics') },
    { key: 'events', icon: <CalendarOutlined />, label: t('profile.events') },
    { key: 'users', icon: <TeamOutlined />, label: t('profile.users') },
    { key: 'organizers', icon: <TeamOutlined />, label: t('profile.organizers') },
    { key: 'cities', icon: <CalendarOutlined />, label: t('profile.citiesManage') },
    { key: 'settings', icon: <SettingOutlined />, label: t('profile.settings') },
  ];

  const items =
    role === 'admin' ? adminItems : role === 'organizer' ? organizerItems : guestItems;

  return (
    <Menu
      mode="inline"
      defaultSelectedKeys={['overview']}
      style={{ height: '100%', borderRight: 0 }}
      items={items}
      onClick={(e) => onMenuSelect(e.key)}
    />
  );
};

export default ProfileMenu;
