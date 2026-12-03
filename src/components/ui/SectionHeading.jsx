import styles from './SectionHeading.module.css';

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
