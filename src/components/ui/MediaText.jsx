import Button from './Button';
import Illustration from './Illustration';
import styles from './MediaText.module.css';

function MediaText({ image, title, children }) {
  return (
    <div className={styles.wrap}>
      <div className={styles.media}>
        <Illustration
          src={image.src}
          alt={image.alt}
          width={image.width}
          height={image.height}
        />
      </div>

      <div className={styles.body}>
        <h3 className={styles.title}>{title}</h3>
        <div className={styles.text}>{children}</div>
        <Button href="#contact">Get started</Button>
      </div>
    </div>
  );
}

export default MediaText;
