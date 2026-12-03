import { useState } from 'react';
import SectionHeading from '../ui/SectionHeading';
import Illustration from '../ui/Illustration';
import testimonials from './testimonialsData';
import styles from './Testimonials.module.css';

function Testimonials() {
  const [current, setCurrent] = useState(0);
  const [playing, setPlaying] = useState(false);
  const total = testimonials.length;
  const slide = testimonials[current];

  function goTo(index) {
    setCurrent((index + total) % total);
    setPlaying(false);
  }

  return (
    <section
      className={styles.section}
      aria-labelledby="testimonials-title"
      aria-roledescription="carousel"
    >
      <div className="container">
        <SectionHeading
          id="testimonials-title"
          title="What Our Pharma Partners Say"
          subtitle="Driving Transformations, One Brand at a Time"
        />

        <div className={styles.viewport} aria-live="polite">
          <article
            key={current}
            className={styles.card}
            aria-roledescription="slide"
            aria-label={`${current + 1} of ${total}`}
          >
            <div className={styles.media}>
              {playing && slide.video ? (
                <video className={styles.video} src={slide.video} controls autoPlay />
              ) : (
                <>
                  <Illustration
                    src={slide.thumbnail}
                    alt={`Video thumbnail of ${slide.name}`}
                    width={664}
                    height={512}
                    compact
                    className={styles.thumb}
                  />
                  {slide.video ? (
                    <button
                      type="button"
                      className={styles.play}
                      onClick={() => setPlaying(true)}
                      aria-label={`Play video testimonial from ${slide.name}`}
                    >
                      <PlayIcon />
                    </button>
                  ) : (
                    !slide.thumbnail && (
                      <span className={styles.play} aria-hidden="true">
                        <PlayIcon />
                      </span>
                    )
                  )}
                </>
              )}
            </div>

            <figure className={styles.body}>
              <figcaption className={styles.person}>
                <div className={styles.avatar}>
                  <Illustration
                    src={slide.avatar}
                    alt=""
                    width={56}
                    height={56}
                    compact
                    className={styles.round}
                  />
                </div>
                <span className={styles.name}>{slide.name}</span>
                <QuoteIcon className={styles.quoteIcon} />
              </figcaption>
              <blockquote className={styles.quote}>
                <p>{slide.quote}</p>
              </blockquote>
            </figure>
          </article>
        </div>

        <div className={styles.controls}>
          <button
            type="button"
            className={styles.arrow}
            onClick={() => goTo(current - 1)}
            aria-label="Previous testimonial"
          >
            <ArrowIcon direction="left" />
          </button>
          <button
            type="button"
            className={styles.arrow}
            onClick={() => goTo(current + 1)}
            aria-label="Next testimonial"
          >
            <ArrowIcon direction="right" />
          </button>
        </div>
      </div>
    </section>
  );
}

function PlayIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      width="28"
      height="28"
      fill="currentColor"
      aria-hidden="true"
      focusable="false"
    >
      <path d="M8 5.5v13l10.5-6.5z" />
    </svg>
  );
}

function QuoteIcon({ className }) {
  return (
    <svg
      className={className}
      viewBox="0 0 48 40"
      width="48"
      height="40"
      fill="currentColor"
      aria-hidden="true"
      focusable="false"
    >
      <path d="M0 0h20v20c0 11-6 18-16 20l-2-6c5-2 8-6 8-14H0zm28 0h20v20c0 11-6 18-16 20l-2-6c5-2 8-6 8-14h-10z" />
    </svg>
  );
}

function ArrowIcon({ direction }) {
  return (
    <svg
      viewBox="0 0 24 24"
      width="20"
      height="20"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      style={direction === 'left' ? { transform: 'scaleX(-1)' } : undefined}
    >
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  );
}

export default Testimonials;
