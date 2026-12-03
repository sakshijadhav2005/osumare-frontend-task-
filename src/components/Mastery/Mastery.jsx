import SectionHeading from '../ui/SectionHeading';
import MediaText from '../ui/MediaText';
import masteryImage from '../../assets/images/mastery.webp';
import styles from './Mastery.module.css';

function Mastery() {
  return (
    <section id="about" className={styles.section} aria-labelledby="mastery-title">
      <div className="container">
        <SectionHeading id="mastery-title" title="Real Estate-Focused Digital Mastery" />

        <MediaText
          title="Unlock the Potential of Digital Real Estate Excellence"
          image={{
            src: masteryImage,
            alt: 'Person pushing a large rising arrow upwards, showing business growth',
            width: 560,
            height: 380,
          }}
        >
          <p>
            At Osumare, we understand that the real estate landscape demands a digital
            presence that aligns with the intricacies of property marketing. Our range of
            specialized services is meticulously designed to catapult your brand&apos;s
            success in the ever-evolving digital property market.
          </p>
        </MediaText>
      </div>
    </section>
  );
}

export default Mastery;
