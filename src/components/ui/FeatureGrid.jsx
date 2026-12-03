import Illustration from './Illustration';
import styles from './FeatureGrid.module.css';

// 2 x 2 grid of items: round picture, title and text, all centred.
// Used by both "Driving Property Inquiries to Conversions" and
// "Our Expertise in Action", which share this layout in the design.
function FeatureGrid({ items }) {
  return (
    <ul className={styles.grid}>
      {items.map(({ title, text, imageAlt }) => (
        <li key={title} className={styles.item}>
          <div className={styles.circle}>
            <Illustration alt={imageAlt} width={120} height={120} compact className={styles.round} />
          </div>
          <h3 className={styles.title}>{title}</h3>
          <p className={styles.text}>{text}</p>
        </li>
      ))}
    </ul>
  );
}

export default FeatureGrid;
