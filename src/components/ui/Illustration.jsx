import styles from './Illustration.module.css';

// Shows an image with fixed width/height (so the layout does not jump while
// it loads) and lazy loading for images further down the page.
// Until the real image is exported from Figma, pass no src and a labelled
// placeholder box of the same size is shown instead. "compact" hides the
// visible label for small spots (the label stays available to screen readers).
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
      // The first image on screen loads right away; the rest only when needed
      loading={priority ? 'eager' : 'lazy'}
      fetchPriority={priority ? 'high' : 'auto'}
      decoding="async"
      className={className}
    />
  );
}

export default Illustration;
