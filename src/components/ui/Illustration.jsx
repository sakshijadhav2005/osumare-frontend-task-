import styles from './Illustration.module.css';

// Shows an image with fixed width/height (so the layout does not jump while
// it loads) and lazy loading for images further down the page.
// Until the real image is exported from Figma, pass no src and a labelled
// placeholder box of the same size is shown instead.
function Illustration({ src, alt, width, height, priority = false, className = '' }) {
  if (!src) {
    return (
      <div
        className={`${styles.placeholder} ${className}`}
        style={{ aspectRatio: `${width} / ${height}` }}
        role="img"
        aria-label={alt}
      >
        <span>{alt}</span>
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
