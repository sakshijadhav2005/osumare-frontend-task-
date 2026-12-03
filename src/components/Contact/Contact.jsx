import { useRef, useState } from 'react';
import SectionHeading from '../ui/SectionHeading';
import Button from '../ui/Button';
import { validateContact } from './validate';
import styles from './Contact.module.css';

const EMPTY_FORM = { name: '', phone: '', email: '', message: '' };

// Contact form with our own validation (noValidate turns off the browser's
// pop-ups so every browser shows the same messages).
// There is no backend in this assignment, so a valid form shows a thank-you
// message instead of sending the data anywhere.
function Contact() {
  const [values, setValues] = useState(EMPTY_FORM);
  const [errors, setErrors] = useState({});
  const [sent, setSent] = useState(false);
  const formRef = useRef(null);

  function handleChange(event) {
    const { name, value } = event.target;
    setValues((current) => ({ ...current, [name]: value }));
    setSent(false);
    // Remove a field's error as soon as the user starts fixing it
    if (errors[name]) {
      setErrors((current) => ({ ...current, [name]: undefined }));
    }
  }

  function handleSubmit(event) {
    event.preventDefault();
    const found = validateContact(values);
    setErrors(found);

    const firstInvalid = Object.keys(found)[0];
    if (firstInvalid) {
      // Move focus to the first field that needs fixing
      formRef.current.elements[firstInvalid].focus();
      return;
    }

    setSent(true);
    setValues(EMPTY_FORM);
  }

  // Props shared by every field: value, change handler and error wiring
  function fieldProps(name) {
    return {
      id: `contact-${name}`,
      name,
      value: values[name],
      onChange: handleChange,
      className: `${styles.input} ${errors[name] ? styles.invalid : ''}`,
      'aria-invalid': errors[name] ? true : undefined,
      'aria-describedby': errors[name] ? `contact-${name}-error` : undefined,
    };
  }

  function errorText(name) {
    return errors[name] ? (
      <p id={`contact-${name}-error`} className={styles.error}>
        {errors[name]}
      </p>
    ) : null;
  }

  return (
    <section id="contact" className={styles.section} aria-labelledby="contact-title">
      <div className="container">
        <SectionHeading
          id="contact-title"
          title="Connect with Our Digital Marketing Experts"
          subtitle={
            <>
              Reach Out for Tailored Strategies and Results-Driven Solutions.
              <br />
              Let&apos;s Elevate Your Online Presence Together
            </>
          }
        />

        <form ref={formRef} className={styles.card} onSubmit={handleSubmit} noValidate>
          <div className={styles.fields}>
            <div className={styles.field}>
              <label htmlFor="contact-name" className={styles.label}>
                Name
              </label>
              <input
                type="text"
                autoComplete="name"
                placeholder="Enter your name"
                {...fieldProps('name')}
              />
              {errorText('name')}
            </div>

            <div className={styles.field}>
              <label htmlFor="contact-phone" className={styles.label}>
                Phone
              </label>
              <input
                type="tel"
                inputMode="tel"
                autoComplete="tel"
                placeholder="Enter your Number"
                {...fieldProps('phone')}
              />
              {errorText('phone')}
            </div>

            <div className={styles.field}>
              <label htmlFor="contact-email" className={styles.label}>
                Email
              </label>
              <input
                type="email"
                autoComplete="email"
                placeholder="Enter your email"
                {...fieldProps('email')}
              />
              {errorText('email')}
            </div>

            <div className={`${styles.field} ${styles.messageField}`}>
              <label htmlFor="contact-message" className={styles.label}>
                Message
              </label>
              <textarea rows={7} placeholder="Enter your Message." {...fieldProps('message')} />
              {errorText('message')}
            </div>
          </div>

          <div className={styles.actions}>
            <Button type="submit" size="lg">
              Get started
            </Button>
            {/* role="status" makes screen readers announce the message */}
            <p role="status" className={styles.success}>
              {sent && "Thank you! We've received your message and will get back to you soon."}
            </p>
          </div>
        </form>
      </div>
    </section>
  );
}

export default Contact;
