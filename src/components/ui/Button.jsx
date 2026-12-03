import styles from './Button.module.css';

function Button({ href, type = 'button', variant = 'primary', size = 'md', children }) {
  const classes = `${styles.button} ${styles[variant]} ${styles[size]}`;

  if (href) {
    return (
      <a href={href} className={classes}>
        {children}
      </a>
    );
  }

  return (
    <button type={type} className={classes}>
      {children}
    </button>
  );
}

export default Button;
