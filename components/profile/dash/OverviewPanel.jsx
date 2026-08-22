import { useI18n } from '../../../context/LanguageContext';
import { getRole } from '../../../utils/roles';
import ProfileCard from '../profileCard/ProfileCard';
import styles from './dash.module.scss';

const OverviewPanel = ({ data, extra }) => {
  const { t } = useI18n();
  const role = getRole(data);
  const lead =
    role === 'admin'
      ? t('profile.adminLead')
      : role === 'organizer'
        ? t('profile.organizerLead')
        : t('profile.guestLead');

  return (
    <div>
      <p className={styles.lead}>{lead}</p>
      <ProfileCard data={data} />
      {extra}
    </div>
  );
};

export default OverviewPanel;
