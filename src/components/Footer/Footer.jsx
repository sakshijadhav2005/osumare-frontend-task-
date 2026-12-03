import Logo from '../Logo/Logo';
import {
  XIcon,
  FacebookIcon,
  YoutubeIcon,
  PinterestIcon,
  WhatsappIcon,
  InstagramIcon,
  MailIcon,
  PhoneIcon,
} from './socialIcons';
import styles from './Footer.module.css';

// Sections of this page, plus the main site for pages that are not here
const menuLinks = [
  { label: 'Home', href: '#top' },
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Work', href: '#work' },
  { label: 'Blog', href: 'https://www.osumare.com/' },
  { label: 'Career', href: 'https://www.osumare.com/' },
];

// TODO: replace with Osumare's real profile URLs
const socialLinks = [
  { label: 'X (Twitter)', href: 'https://x.com/', Icon: XIcon },
  { label: 'Facebook', href: 'https://www.facebook.com/', Icon: FacebookIcon },
  { label: 'YouTube', href: 'https://www.youtube.com/', Icon: YoutubeIcon },
  { label: 'Pinterest', href: 'https://www.pinterest.com/', Icon: PinterestIcon },
  { label: 'WhatsApp', href: 'https://wa.me/918459876226', Icon: WhatsappIcon },
  { label: 'Instagram', href: 'https://www.instagram.com/', Icon: InstagramIcon },
];

function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className={styles.footer}>
      <div className="container">
        <div className={styles.card}>
          <div className={styles.brand}>
            <Logo />
            <p className={styles.about}>
              The best digital marketing agency in Pune with a proven track record of
              consistently delivering quality service.
            </p>

            <h2 className={styles.smallHeading}>Address</h2>
            <address className={styles.address}>
              Survey No. 43, Pathare Thube Nagar,
              <br />
              Nagar Road, Kharadi, Pune-14,
              <br />
              Maharashtra, India.
            </address>

            <h2 className={styles.smallHeading}>Contacts</h2>
            <ul className={styles.contacts}>
              <li>
                <MailIcon />
                <a href="mailto:hello@osumare.in">hello@osumare.in</a>
              </li>
              <li>
                <PhoneIcon />
                <a href="tel:+918459876226">+91 8459 8762 26</a>
              </li>
            </ul>
          </div>

          <nav aria-labelledby="footer-menu-title">
            <h2 id="footer-menu-title" className={styles.heading}>
              Menu
            </h2>
            <ul className={styles.menu}>
              {menuLinks.map(({ label, href }) => (
                <li key={label}>
                  <a href={href}>{label}</a>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h2 className={styles.heading}>Social</h2>
            <ul className={styles.social}>
              {socialLinks.map(({ label, href, Icon }) => (
                <li key={label}>
                  <a
                    href={href}
                    className={styles.socialLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Osumare on ${label} (opens in a new tab)`}
                  >
                    <Icon />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <p className={styles.copyright}>&copy; {year} Osumare. All rights reserved.</p>
      </div>
    </footer>
  );
}

export default Footer;
