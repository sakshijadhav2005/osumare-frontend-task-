import SectionHeading from '../ui/SectionHeading';
import Button from '../ui/Button';
import services from './servicesData';
import styles from './Services.module.css';

function Services() {
  return (
    <section id="services" className={styles.section} aria-labelledby="services-title">
      <div className="container">
        <SectionHeading
          id="services-title"
          title="Our Service Offerings"
          subtitle="Strategies that Drive Property Market Excellence"
        />

        {/* A list, so screen readers announce "list, 8 items" */}
        <ul className={styles.grid}>
          {services.map(({ title, text, Icon }) => (
            <li key={title} className={styles.card}>
              <span className={styles.icon}>
                <Icon />
              </span>
              <h3 className={styles.cardTitle}>{title}</h3>
              <p className={styles.cardText}>{text}</p>
            </li>
          ))}
        </ul>

        <div className={styles.cta}>
          <Button href="#contact">Get started</Button>
        </div>
      </div>
    </section>
  );
}

export default Services;
