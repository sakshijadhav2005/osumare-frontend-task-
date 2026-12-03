import SectionHeading from '../ui/SectionHeading';
import FeatureGrid from '../ui/FeatureGrid';
import styles from './Expertise.module.css';

const caseStudies = [
  {
    title: 'Effective CTAs',
    text: 'See how our strategic CTAs drove a significant increase in property inquiries and accelerated sales for a real estate agency.',
    imageAlt: '3D padlock icon',
  },
  {
    title: 'Conversion-Optimized Landing Pages',
    text: 'Explore a case study where our landing page optimization increased property lead conversion rates by 30%',
    imageAlt: 'Web page with a highlighted coin',
  },
  {
    title: 'Trust Building with Social Proof',
    text: 'Discover how leveraging client testimonials boosted buyer confidence, leading to higher conversion rates for a property development project',
    imageAlt: 'Hand holding a glass box',
  },
  {
    title: 'Mobile-First Success:',
    text: 'Learn how our mobile-responsive design approach resulted in a 25% increase in inquiries from mobile users for a real estate agency.',
    imageAlt: 'Gold medal with a star',
  },
];

function Expertise() {
  return (
    <section id="work" className={styles.section} aria-labelledby="expertise-title">
      <div className="container">
        <SectionHeading id="expertise-title" title="Our Expertise in Action" />
        <FeatureGrid items={caseStudies} />
      </div>
    </section>
  );
}

export default Expertise;
