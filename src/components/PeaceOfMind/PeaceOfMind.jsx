import Button from '../ui/Button';
import styles from './PeaceOfMind.module.css';

function PeaceOfMind() {
  return (
    <section className={styles.section} aria-labelledby="peace-title">
      <div className={`container ${styles.inner}`}>
        <h2 id="peace-title" className={styles.title}>
          Your Peace of Mind
        </h2>
        <p className={styles.text}>
          Through our conversion-focused strategies, we ensure that property seekers are not
          just visitors, but engaged prospects ready to make their next move in the real
          estate market
        </p>
        <Button href="#contact">Get started</Button>
      </div>
    </section>
  );
}

export default PeaceOfMind;
