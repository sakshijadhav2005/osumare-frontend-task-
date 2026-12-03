import { useState } from 'react';
import SectionHeading from '../ui/SectionHeading';
import faqs from './faqData';
import styles from './Faq.module.css';

function Faq() {
  const [openIndex, setOpenIndex] = useState(2);

  function toggle(index) {
    if (openIndex === index) {
      setOpenIndex(null);
    } else {
      setOpenIndex(index);
    }
  }

  return (
    <section className={styles.section} aria-labelledby="faq-title">
      <div className="container">
        <SectionHeading
          id="faq-title"
          title="Frequently Asked Questions"
          subtitle="Pinpoint your audience with precision, ensuring your marketing efforts reach those most likely to engage with your brand."
        />

        <div className={styles.list}>
          {faqs.map(({ question, answer }, index) => {
            const isOpen = openIndex === index;
            const buttonId = `faq-question-${index}`;
            const panelId = `faq-answer-${index}`;

            return (
              <div key={question} className={`${styles.item} ${isOpen ? styles.open : ''}`}>
                <h3 className={styles.heading}>
                  <button
                    type="button"
                    id={buttonId}
                    className={styles.question}
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => toggle(index)}
                  >
                    <span>
                      {index + 1}. {question}
                    </span>
                    <ChevronIcon />
                  </button>
                </h3>

                <div id={panelId} className={styles.panel}>
                  <div className={styles.panelInner}>
                    <p className={styles.answer}>{answer}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function ChevronIcon() {
  return (
    <svg
      className={styles.chevron}
      viewBox="0 0 24 24"
      width="20"
      height="20"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      <path d="M6 9l6 6 6-6" />
    </svg>
  );
}

export default Faq;
