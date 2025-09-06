import styles from '../Styles/Footer.module.css';
import facebook from '../svg/facebook-color-svgrepo-com.svg';
import instgram from '../svg/instagram-1-svgrepo-com.svg';
import location from '../svg/location-pin-svgrepo-com (1).svg';
export default function Footer() {
  return (
    <footer className={styles.App}>
      <div dir='rtl'>جميع الحقوق محفوظة لمطعم المدينة{new Date().getFullYear()}&copy; </div>

      <div className={styles.AppIcon}>
        <div>
          <img src={instgram} alt='' className={styles.icon} />
          <span>instgram</span>
        </div>
        <div>
          <img src={facebook} alt='' className={styles.icon} />
          <span>facebook</span>
        </div>
        <div>
          <img src={location} alt='' className={styles.icon} />
          <span>cairo</span>
        </div>
      </div>
    </footer>
  );
}
