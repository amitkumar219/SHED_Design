import styles from './Footer.module.css';
import { FOOTER_TEXT } from '../../../utils/constants';

function Footer() {
  return (
    <footer className={styles.footer}>
      <p className={styles.text}>{FOOTER_TEXT}</p>
    </footer>
  );
}

export default Footer;
