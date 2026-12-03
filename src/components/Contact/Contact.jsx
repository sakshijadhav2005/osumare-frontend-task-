import { useState } from 'react';
import SectionHeading from '../ui/SectionHeading';
import Button from '../ui/Button';
import { validateContact } from './validate';
import styles from './Contact.module.css';

const emptyForm = { name: '', phone: '', email: '', message: '' };

function Contact() {
  const [values, setValues] = useState(emptyForm);
  const [errors, setErrors] = useState({});
  const [sent, setSent] = useState(false);

  function handleChange(event) {
    const { name, value } = event.target;
    setValues({ ...values, [name]: value });
    setErrors({ ...errors, [name]: undefined });
    setSent(false);
  }

  function handleSubmit(event) {
    event.preventDefault();
    const newErrors = validateContact(values);
    setErrors(newErrors);

    const fieldsWithErrors = Object.keys(newErrors);
    if (fieldsWithErrors.length > 0) {
      document.getElementById(`contact-${fieldsWithErrors[0]}`).focus();
      return;
    }

    setSent(true);
    setValues(emptyForm);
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

        <form className={styles.card} onSubmit={handleSubmit} noValidate>
          <div className={styles.fields}>
            <Field
              label="Name"
              name="name"
              type="text"
              autoComplete="name"
              placeholder="Enter your name"
              value={values.name}
              error={errors.name}
              onChange={handleChange}
            />
            <Field
              label="Phone"
              name="phone"
              type="tel"
              autoComplete="tel"
              placeholder="Enter your Number"
              value={values.phone}
              error={errors.phone}
              onChange={handleChange}
            />
            <Field
              label="Email"
              name="email"
              type="email"
              autoComplete="email"
              placeholder="Enter your email"
              value={values.email}
              error={errors.email}
              onChange={handleChange}
            />
            <Field
              label="Message"
              name="message"
              type="textarea"
              placeholder="Enter your Message."
              value={values.message}
              error={errors.message}
              onChange={handleChange}
            />
          </div>

          <div className={styles.actions}>
            <Button type="submit" size="lg">
              Get started
            </Button>
            <p role="status" className={styles.success}>
              {sent && "Thank you! We've received your message and will get back to you soon."}
            </p>
          </div>
        </form>
      </div>
    </section>
  );
}

function Field({ label, name, type, autoComplete, placeholder, value, error, onChange }) {
  const id = `contact-${name}`;
  const errorId = `contact-${name}-error`;

  let inputClass = styles.input;
  if (error) {
    inputClass = `${styles.input} ${styles.invalid}`;
  }

  let fieldClass = styles.field;
  if (type === 'textarea') {
    fieldClass = `${styles.field} ${styles.messageField}`;
  }

  const inputProps = {
    id,
    name,
    value,
    placeholder,
    onChange,
    className: inputClass,
    'aria-invalid': error ? true : undefined,
    'aria-describedby': error ? errorId : undefined,
  };

  return (
    <div className={fieldClass}>
      <label htmlFor={id} className={styles.label}>
        {label}
      </label>

      {type === 'textarea' ? (
        <textarea rows={7} {...inputProps} />
      ) : (
        <input type={type} autoComplete={autoComplete} {...inputProps} />
      )}

      {error && (
        <p id={errorId} className={styles.error}>
          {error}
        </p>
      )}
    </div>
  );
}

export default Contact;
