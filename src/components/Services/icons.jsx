// Small icons for the service cards, drawn as simple SVG shapes (24 x 24).
// They are decorative (the card title says what the service is),
// so they are hidden from screen readers.

function Icon({ children }) {
  return (
    <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor" aria-hidden="true" focusable="false">
      {children}
    </svg>
  );
}

export const ChartIcon = () => (
  <Icon>
    <rect x="4" y="12" width="4" height="8" rx="1" />
    <rect x="10" y="6" width="4" height="14" rx="1" />
    <rect x="16" y="9" width="4" height="11" rx="1" />
  </Icon>
);

export const CursorIcon = () => (
  <Icon>
    <path d="M6 3l12 7.5-5.2 1.3 3 5.6-2.2 1.2-3-5.6L6 17z" />
  </Icon>
);

export const SocialIcon = () => (
  <Icon>
    <circle cx="15" cy="7" r="4" />
    <circle cx="7" cy="12" r="3" />
    <circle cx="14" cy="18" r="3" />
  </Icon>
);

export const ContentIcon = () => (
  <Icon>
    <path d="M6 3h10l3 3v15H6zM9 9v1.5h7V9zm0 4v1.5h7V13zm0 4v1.5h5V17z" fillRule="evenodd" />
  </Icon>
);

export const WebIcon = () => (
  <Icon>
    <path d="M3 5h18v14H3zm2 4v8h14V9zm1-3v1.5h1.5V6zm3 0v1.5h1.5V6z" fillRule="evenodd" />
    <rect x="7" y="11" width="10" height="1.6" rx=".8" />
    <rect x="7" y="14" width="6" height="1.6" rx=".8" />
  </Icon>
);

export const InsightsIcon = () => (
  <Icon>
    <path
      d="M12 2a10 10 0 1 1 0 20 10 10 0 0 1 0-20zm4.6 6.6L13 12.4l-2.5-2.5-4.1 4.2 1.4 1.4 2.7-2.8 2.5 2.5 5-5z"
      fillRule="evenodd"
    />
  </Icon>
);

export const BulbIcon = () => (
  <Icon>
    <path d="M12 2a7 7 0 0 1 4 12.7V17H8v-2.3A7 7 0 0 1 12 2zM9 19h6v1.5a1.5 1.5 0 0 1-1.5 1.5h-3A1.5 1.5 0 0 1 9 20.5z" />
  </Icon>
);

export const VideoIcon = () => (
  <Icon>
    <path
      d="M4 3h16v18H4zm2 2v2h2V5zm0 4v2h2V9zm0 4v2h2v-2zm0 4v2h2v-2zM16 5v2h2V5zm0 4v2h2V9zm0 4v2h2v-2zm0 4v2h2v-2zM10 5v14h4V5z"
      fillRule="evenodd"
    />
  </Icon>
);
