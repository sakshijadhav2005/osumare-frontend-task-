import styles from './Logo.module.css';

// Text version of the Osumare logo, used until the real logo is exported
// from Figma as an SVG. The circle stands in for the coloured swirl.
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
