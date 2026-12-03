import Logo from '../Logo/Logo';
import Button from '../ui/Button';
import styles from './Header.module.css';

function Header() {
  return (
    <header className={styles.header}>
      <div className={`container ${styles.inner}`}>
        <a href="#top" className={styles.logoLink} aria-label="Osumare, back to top">
          <Logo />
        </a>

        <Button href="#contact" variant="outline" size="sm">
          Contact us
        </Button>
      </div>
    </header>
  );
}

export default Header;
