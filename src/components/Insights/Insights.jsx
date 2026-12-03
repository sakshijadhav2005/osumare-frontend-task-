import SectionHeading from '../ui/SectionHeading';
import Illustration from '../ui/Illustration';
import { SparkleIcon, BoltIcon, ShieldIcon, SearchDocIcon } from './icons';
import insightsImage from '../../assets/images/insights.webp';
import styles from './Insights.module.css';

const insights = [
  {
    title: 'Market Trends Analysis',
    text: 'Predictive insights to guide real estate strategies.',
    Icon: SparkleIcon,
  },
  {
    title: 'Targeted Buyer Persona',
    text: 'Understand and connect with your ideal property buyers.',
    Icon: BoltIcon,
  },
  {
    title: 'Competitor Insights',
    text: 'Stand out in the property market with informed strategies.',
    Icon: ShieldIcon,
  },
  {
    title: 'Visual Content Appeal',
    text: 'Captivate buyers with appealing visuals and immersive experiences.',
    Icon: SearchDocIcon,
  },
];

function Insights() {
  return (
    <section className={styles.section} aria-labelledby="insights-title">
      <div className="container">
        <SectionHeading
          id="insights-title"
          title="Navigating Real Estate's Digital Landscape"
          subtitle="Insights for Real Estate Marketing Advantage"
        />

        <div className={styles.layout}>
          <ul className={styles.list}>
            {insights.map(({ title, text, Icon }) => (
              <li key={title} className={styles.card}>
                <span className={styles.icon}>
                  <Icon />
                </span>
                <div>
                  <h3 className={styles.cardTitle}>{title}</h3>
                  <p className={styles.cardText}>{text}</p>
                </div>
              </li>
            ))}
          </ul>

          <div className={styles.panel}>
            <Illustration
              src={insightsImage}
              alt="Presenter pointing at a board that says 'We Are Expert'"
              width={478}
              height={468}
              className={styles.image}
            />
          </div>
        </div>
      </div>
    </section>
  );
}

export default Insights;
