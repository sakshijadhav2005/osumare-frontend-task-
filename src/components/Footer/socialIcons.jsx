// Simple social media icons drawn as SVG (24 x 24), coloured with currentColor.
// Hidden from screen readers: each link has its own aria-label instead.

function Svg({ children, ...rest }) {
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" focusable="false" {...rest}>
      {children}
    </svg>
  );
}

export const XIcon = () => (
  <Svg fill="currentColor">
    <path d="M3.5 3.5h5.2l11.8 17h-5.2z" />
    <path d="M18.8 3.5h2.1l-7 8-1.1-1.5zM3.4 20.5l7.1-8.1 1.1 1.5-5.9 6.6z" />
  </Svg>
);

export const FacebookIcon = () => (
  <Svg fill="currentColor">
    <path d="M14 8h2.5V4.5H14c-2.5 0-4 1.6-4 4V11H7.5v3.5H10V21h3.5v-6.5H16l.5-3.5h-3V9c0-.6.4-1 1-1z" />
  </Svg>
);

export const YoutubeIcon = () => (
  <Svg fill="currentColor">
    <path
      d="M2.5 8C2.5 6 4 5 5.5 5h13c1.5 0 3 1 3 3v8c0 2-1.5 3-3 3h-13c-1.5 0-3-1-3-3zM10 9v6l5.2-3z"
      fillRule="evenodd"
    />
  </Svg>
);

export const PinterestIcon = () => (
  <Svg fill="currentColor">
    <path d="M12 2a10 10 0 0 0-3.6 19.3c-.1-.8-.2-2 0-2.9l1.2-5s-.3-.6-.3-1.5c0-1.4.8-2.4 1.8-2.4.9 0 1.3.6 1.3 1.4 0 .9-.5 2.1-.8 3.3-.2 1 .5 1.8 1.5 1.8 1.8 0 3.1-1.9 3.1-4.6 0-2.4-1.7-4.1-4.2-4.1-2.9 0-4.5 2.1-4.5 4.4 0 .9.3 1.8.8 2.3l.1.4-.3 1.2c0 .2-.2.3-.4.2-1.3-.6-2.1-2.5-2.1-4 0-3.3 2.4-6.3 6.9-6.3 3.6 0 6.4 2.6 6.4 6 0 3.6-2.3 6.5-5.4 6.5-1.1 0-2.1-.6-2.4-1.2l-.7 2.5c-.2.9-.9 2.1-1.3 2.8A10 10 0 1 0 12 2z" />
  </Svg>
);

export const WhatsappIcon = () => (
  <Svg fill="currentColor">
    <path
      d="M12 2.5a9.5 9.5 0 0 0-8.2 14.3L2.5 21.5l4.8-1.3A9.5 9.5 0 1 0 12 2.5zM9 7.2c.3 0 .6 0 .8.5l.8 1.9c.1.3 0 .5-.1.7l-.6.7c.6 1.2 1.6 2.2 2.8 2.8l.7-.6c.2-.2.4-.2.7-.1l1.9.8c.4.2.5.5.5.8 0 1.2-1 2.2-2.3 2.2-3.5 0-7.4-3.9-7.4-7.4 0-1.3 1-2.3 2.1-2.3z"
      fillRule="evenodd"
    />
  </Svg>
);

export const InstagramIcon = () => (
  <Svg fill="none" stroke="currentColor" strokeWidth="2.2">
    <rect x="3.5" y="3.5" width="17" height="17" rx="5" />
    <circle cx="12" cy="12" r="3.8" />
    <circle cx="17.2" cy="6.8" r="0.6" fill="currentColor" />
  </Svg>
);

export const MailIcon = () => (
  <Svg fill="currentColor">
    <path d="M3 5h18v14H3zm2 2.5V17h14V7.5l-7 5z" fillRule="evenodd" />
  </Svg>
);

export const PhoneIcon = () => (
  <Svg fill="currentColor">
    <path d="M6.6 3c.5 0 .9.3 1.1.8l1.4 3.4c.2.5.1 1-.3 1.4L7.3 10c1.2 2.6 3.3 4.7 5.9 5.9l1.4-1.5c.4-.4.9-.5 1.4-.3l3.4 1.4c.5.2.8.6.8 1.1v2.9c0 .8-.7 1.5-1.5 1.5C10.4 21 3 13.6 3 4.5 3 3.7 3.7 3 4.5 3z" />
  </Svg>
);
