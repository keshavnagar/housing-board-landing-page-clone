import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import styles from "../assets/css/Footer.module.css"
import {
  faFacebookF,
  faXTwitter,
  faInstagram,
  faLinkedinIn,
} from "@fortawesome/free-brands-svg-icons";

function FooterBrand({
  logoSrc,
  totalVisits,
  todayVisits,
}) {
  const socialLinks = [
    {
      name: "Facebook",
      icon: faFacebookF,
      url: "#",
    },
    {
      name: "X",
      icon: faXTwitter,
      url: "#",
    },
    {
      name: "Instagram",
      icon: faInstagram,
      url: "#",
    },
    {
      name: "LinkedIn",
      icon: faLinkedinIn,
      url: "#",
    },
  ];

  return (
    <div className={styles.footerBrand}>
      <div className={styles.brandIdentity}>
        {logoSrc && (
          <div className={styles.footerLogo}>
            <img
              src={logoSrc}
              alt="Madhya Pradesh Housing Board Logo"
            />
          </div>
        )}

        <h3>
          Madhya Pradesh Housing and Infrastructure
          Development Board
        </h3>

        <p className={styles.brandDescription}>
          Building better homes, stronger communities
          and sustainable urban spaces across Madhya Pradesh.
        </p>
      </div>

      <div className={styles.socialSection}>
        <span className={styles.socialLabel}>Follow Us</span>

        <div className={styles.socialIcons}>
          {socialLinks.map((social) => (
            <a
              key={social.name}
              href={social.url}
              aria-label={social.name}
              className={styles.socialIcon}
            >
              <FontAwesomeIcon icon={social.icon} />
            </a>
          ))}
        </div>
      </div>

      <div className={styles.visitorCounter}>
        <span>
          Total Visits: <strong>{totalVisits}</strong>
        </span>

        <span className={styles.counterDivider}>|</span>

        <span>
          Today's Visitors: <strong>{todayVisits}</strong>
        </span>
      </div>
    </div>
  );
}

export default FooterBrand;
