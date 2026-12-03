import styles from './Illustration.module.css';

function Illustration({ src, alt, width, height, priority = false, compact = false, className = '' }) {
  if (!src) {
    return (
      <div
        className={`${styles.placeholder} ${compact ? styles.compact : ''} ${className}`}
        style={{ aspectRatio: `${width} / ${height}` }}
        role="img"
        aria-label={alt}
      >
        {!compact && <span>{alt}</span>}
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      width={width}
      height={height}
      loading={priority ? 'eager' : 'lazy'}
      fetchPriority={priority ? 'high' : 'auto'}
      decoding="async"
      className={className}
    />
  );
}

export default Illustration;
