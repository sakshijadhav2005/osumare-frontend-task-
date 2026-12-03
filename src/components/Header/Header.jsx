import Logo from '../Logo/Logo';
import Button from '../ui/Button';
import styles from './Header.module.css';

function Header() {
  return (
    <header className={styles.header}>
      <div className={`container ${styles.inner}`}>
        <a href="#top" className={styles.logoLink}>
          <Logo />
          <span className="visually-hidden"> (back to top)</span>
        </a>

        <Button href="#contact" variant="outline" size="sm">
          Contact us
        </Button>
      </div>
    </header>
  );
}

export default Header;
