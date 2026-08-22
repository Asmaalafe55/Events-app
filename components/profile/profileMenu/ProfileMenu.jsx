import React from 'react';
import { Menu } from 'antd';
import {
  UserOutlined,
  PieChartOutlined,
  SettingOutlined,
} from '@ant-design/icons';
import { useI18n } from '../../../context/LanguageContext';

const ProfileMenu = ({ onMenuSelect }) => {
  const { t } = useI18n();
  const items = [
    {
      key: '1',
      icon: <UserOutlined />,
      label: t('profile.title'),
    },
    {
      key: 'sub1',
      icon: <PieChartOutlined />,
      label: t('profile.events'),
      children: [
        { key: '3', label: t('profile.liked') },
        { key: '4', label: t('profile.registered') },
        { key: '5', label: t('profile.expired') },
      ],
    },
    {
      key: '9',
      icon: <SettingOutlined />,
      label: t('profile.settings'),
    },
  ];

  return (
    <Menu
      mode="inline"
      defaultSelectedKeys={['1']}
      defaultOpenKeys={['sub1']}
      style={{ height: '100%', borderRight: 0 }}
      items={items}
      onClick={(e) => onMenuSelect(e.key)}
    />
  );
};

export default ProfileMenu;
