import Button from './Button';
import Illustration from './Illustration';
import styles from './MediaText.module.css';

// Two columns: illustration on the left, heading + text + button on the right.
// On small screens the columns stack, with the image first.
function MediaText({ image, title, children, ctaHref = '#contact', ctaLabel = 'Get started' }) {
  return (
    <div className={styles.wrap}>
      <div className={styles.media}>
        <Illustration {...image} />
      </div>

      <div className={styles.body}>
        <h3 className={styles.title}>{title}</h3>
        <div className={styles.text}>{children}</div>
        <Button href={ctaHref}>{ctaLabel}</Button>
      </div>
    </div>
  );
}

export default MediaText;
