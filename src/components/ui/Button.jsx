import styles from './Button.module.css';

// One button style for the whole page.
// With href it renders a link (<a>), because it takes the user somewhere;
// without href it renders a real <button>, e.g. to submit a form.
function Button({ href, variant = 'primary', size = 'md', className = '', children, ...rest }) {
  const classes = `${styles.button} ${styles[variant]} ${styles[size]} ${className}`;

  if (href) {
    return (
      <a href={href} className={classes} {...rest}>
        {children}
      </a>
    );
  }

  return (
    <button type="button" className={classes} {...rest}>
      {children}
    </button>
  );
}

export default Button;
