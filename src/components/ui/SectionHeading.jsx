import styles from './SectionHeading.module.css';

// Centred section title with an optional subtitle underneath.
// The id lets the <section> point to its title with aria-labelledby,
// so screen readers announce the section by name.
function SectionHeading({ id, title, subtitle, className = '' }) {
  return (
    <div className={`${styles.heading} ${className}`}>
      <h2 id={id} className={styles.title}>
        {title}
      </h2>
      {subtitle && <p className={styles.subtitle}>{subtitle}</p>}
    </div>
  );
}

export default SectionHeading;
