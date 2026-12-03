import Button from '../ui/Button';
import Illustration from '../ui/Illustration';
import Skyline from './Skyline';
import heroImage from '../../assets/images/hero.webp';
import styles from './Hero.module.css';

function Hero() {
  return (
    <section id="top" className={styles.hero} aria-labelledby="hero-title">
      <div className={`container ${styles.content}`}>
        <h1 id="hero-title" className={styles.title}>
          Elevate <span className={styles.highlight}>Real Estate Success</span> with
          Osumare&apos;s Digital Expertise
        </h1>
        <p className={styles.subtitle}>
          Tailored Solutions for Thriving in the Digital Real Estate Landscape
        </p>
        <Button href="#contact" size="lg">
          Get started
        </Button>
      </div>

      <div className={styles.scene}>
        <Skyline className={styles.skyline} />
        <div className={styles.imageWrap}>
          <Illustration
            src={heroImage}
            alt="House with a 'We Need Marketing' sign in front of it"
            width={882}
            height={588}
            priority
          />
        </div>
      </div>
    </section>
  );
}

export default Hero;
