// Faint city skyline behind the hero illustration.
// Drawn as an inline SVG (a few rectangles) instead of an image:
// no extra download, and it stays sharp at any screen size.

// [x, width, height] of each building, in a 1440 x 360 drawing
const BUILDINGS = [
  [0, 70, 210], [80, 50, 150], [140, 90, 260], [240, 60, 190],
  [310, 110, 300], [430, 70, 230], [510, 60, 170], [880, 70, 220],
  [960, 100, 290], [1070, 60, 180], [1140, 90, 250], [1240, 60, 200],
  [1310, 130, 270],
];

function Skyline({ className }) {
  return (
    <svg
      className={className}
      viewBox="0 0 1440 360"
      preserveAspectRatio="xMidYMax meet"
      aria-hidden="true"
      focusable="false"
    >
      {BUILDINGS.map(([x, width, height]) => (
        <rect key={x} x={x} y={360 - height} width={width} height={height} rx="2" />
      ))}
    </svg>
  );
}

export default Skyline;
