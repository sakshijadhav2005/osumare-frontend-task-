// Decorative icons for the insight cards (24 x 24, hidden from screen readers)

function Icon({ children }) {
  return (
    <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true" focusable="false">
      {children}
    </svg>
  );
}

export const SparkleIcon = () => (
  <Icon>
    <path d="M10 3l1.9 5.1L17 10l-5.1 1.9L10 17l-1.9-5.1L3 10l5.1-1.9zM18 14l.9 2.1L21 17l-2.1.9L18 20l-.9-2.1L15 17l2.1-.9z" />
  </Icon>
);

export const BoltIcon = () => (
  <Icon>
    <path d="M13.5 2L5 13.5h6L10 22l9-12h-6.2z" />
  </Icon>
);

export const ShieldIcon = () => (
  <Icon>
    <path
      d="M12 2l8 3v6.2c0 5-3.4 9.2-8 10.8-4.6-1.6-8-5.8-8-10.8V5zm3.6 6.6L11 13.2l-2.4-2.4-1.4 1.4 3.8 3.8 6-6z"
      fillRule="evenodd"
    />
  </Icon>
);

export const SearchDocIcon = () => (
  <Icon>
    <path
      d="M5 2h10l4 4v6.3a5 5 0 0 0-7.3 6.2L13.2 22H5zm9 12a3 3 0 1 1 0 6 3 3 0 0 1 0-6zm0 1.6a1.4 1.4 0 1 0 0 2.8 1.4 1.4 0 0 0 0-2.8zm2.9 3.9l1.1-1.1 3 3-1.1 1.1z"
      fillRule="evenodd"
    />
  </Icon>
);
