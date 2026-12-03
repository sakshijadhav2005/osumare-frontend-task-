import SectionHeading from '../ui/SectionHeading';
import MediaText from '../ui/MediaText';
import FeatureGrid from '../ui/FeatureGrid';
import styles from './Conversions.module.css';

const strategies = [
  {
    title: 'Call-to-Action Optimization',
    text: 'Our carefully crafted CTAs guide potential buyers through the property journey, enhancing engagement and conversion rates.',
    imageAlt: 'Hand pressing a 3D button',
  },
  {
    title: 'Landing Page Efficiency',
    text: 'Tailored landing pages are designed for maximum property lead conversion. They provide seamless user experiences and clear pathways for inquiry submission.',
    imageAlt: 'Landing page layout on a screen',
  },
  {
    title: 'Social Proof Utilization',
    text: 'Leverage the power of testimonials and success stories from satisfied buyers to build trust and credibility, encouraging hesitant prospects to take action',
    imageAlt: 'Two hands holding a cube',
  },
  {
    title: 'Mobile-Friendly Experience',
    text: 'With a responsive design approach, our strategies ensure a seamless browsing experience across all devices. This responsiveness enhances engagement and conversions by accommodating the preferences of on-the-go property seekers.',
    imageAlt: 'Person surrounded by a curved mobile screen',
  },
];

// The design has two sections with the same heading:
// first an image + text block, then a 2 x 2 grid of strategies.
function Conversions() {
  return (
    <>
      <section className={styles.section} aria-labelledby="conversions-title">
        <div className="container">
          <SectionHeading
            id="conversions-title"
            title="Driving Property Inquiries to Conversions"
            subtitle="Streamlined Strategies for Real Estate Success"
          />

          <MediaText
            title="Optimized Path to Property Purchase"
            image={{
              alt: 'House being inspected through a magnifying glass',
              width: 520,
              height: 340,
            }}
          >
            <p>
              In the dynamic realm of real estate, the journey from a property inquiry to a
              successful conversion demands a well-crafted approach. At Osumare, we
              specialize in guiding potential buyers through this journey seamlessly,
              maximizing inquiries-turned-conversions with expert strategies.
            </p>
          </MediaText>
        </div>
      </section>

      <section className={styles.section} aria-labelledby="strategies-title">
        <div className="container">
          <SectionHeading id="strategies-title" title="Driving Property Inquiries to Conversions" />
          <FeatureGrid items={strategies} />
        </div>
      </section>
    </>
  );
}

export default Conversions;
