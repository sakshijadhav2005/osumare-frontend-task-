import Illustration from './Illustration';
import styles from './FeatureGrid.module.css';

function FeatureGrid({ items }) {
  return (
    <ul className={styles.grid}>
      {items.map(({ title, text, imageAlt, image }) => (
        <li key={title} className={styles.item}>
          <div className={styles.circle}>
            <Illustration
              src={image}
              alt={imageAlt}
              width={128}
              height={128}
              compact
              className={styles.round}
            />
          </div>
          <h3 className={styles.title}>{title}</h3>
          <p className={styles.text}>{text}</p>
        </li>
      ))}
    </ul>
  );
}

export default FeatureGrid;
