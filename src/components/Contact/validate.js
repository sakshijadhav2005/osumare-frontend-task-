// Checks the contact form values and returns { fieldName: 'error message' }.
// An empty object means everything is valid.
// Kept separate from the component so the rules are easy to read and test.

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function validateContact({ name, phone, email, message }) {
  const errors = {};

  if (name.trim().length < 2) {
    errors.name = 'Please enter your name.';
  }

  // Allow spaces, dashes, brackets and a leading +, then count the digits
  const digits = phone.replace(/[\s\-()]/g, '').replace(/^\+/, '');
  if (!digits) {
    errors.phone = 'Please enter your phone number.';
  } else if (!/^\d{10,15}$/.test(digits)) {
    errors.phone = 'Enter a valid phone number (10 to 15 digits).';
  }

  if (!email.trim()) {
    errors.email = 'Please enter your email address.';
  } else if (!EMAIL_PATTERN.test(email.trim())) {
    errors.email = 'Enter a valid email address, like name@example.com.';
  }

  if (message.trim().length < 10) {
    errors.message = 'Please write a message of at least 10 characters.';
  }

  return errors;
}
