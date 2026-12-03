import styles from './Logo.module.css';

function Logo({ className = '' }) {
  return (
    <span className={`${styles.logo} ${className}`}>
      <span className={styles.mark} aria-hidden="true" />
      <span className={styles.text}>
        <span className={styles.name}>Osumare</span>
        <span className={styles.tagline}>Converge, Collaborate &amp; Change...</span>
      </span>
    </span>
  );
}

export default Logo;
