import { Link } from 'react-router-dom';
import { FaFacebookF, FaInstagram, FaLinkedinIn, FaYoutube } from 'react-icons/fa';
import { HiLocationMarker, HiMail, HiPhone } from 'react-icons/hi';
import { footer, contact, routes } from '../../data/content';
import { logo } from '../../constants/brand';
import './Footer.css';

const socialIcons = {
  facebook: FaFacebookF,
  instagram: FaInstagram,
  linkedin: FaLinkedinIn,
  youtube: FaYoutube,
};

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer__top">
        <div className="container footer__grid">
          <div className="footer__brand">
            <Link to={routes.home} className="footer__logo">
              <img src={logo} alt="Shobha Trust" className="footer__logo-img" />
            </Link>
          </div>

          <div className="footer__col">
            <h4 className="footer__heading">Quick Links</h4>
            <ul className="footer__links">
              {footer.quickLinks.map((link) => (
                <li key={link.to}>
                  <Link to={link.to}>
                    <span>{link.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer__col">
            <h4 className="footer__heading">Contact</h4>
            <ul className="footer__contact">
              <li>
                <span className="footer__contact-icon" aria-hidden="true">
                  <HiPhone size={16} />
                </span>
                <a href={`tel:${contact.phone.replace(/\s/g, '')}`}>{contact.phone}</a>
              </li>
              <li>
                <span className="footer__contact-icon" aria-hidden="true">
                  <HiMail size={16} />
                </span>
                <a href={`mailto:${contact.email}`}>{contact.email}</a>
              </li>
              <li>
                <span className="footer__contact-icon" aria-hidden="true">
                  <HiLocationMarker size={16} />
                </span>
                <span>{contact.address}</span>
              </li>
            </ul>
          </div>

          <div className="footer__connect">
            <h4 className="footer__heading">Stay Connected</h4>
            <p className="footer__connect-text">Follow Shobha Trust for updates on programs and impact.</p>
            <div className="footer__social">
              {footer.social.map((item) => {
                const Icon = socialIcons[item.icon];
                return (
                  <a
                    key={item.icon}
                    href={item.href}
                    className={`footer__social-link footer__social-link--${item.icon}`}
                    aria-label={item.label}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Icon size={18} />
                  </a>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      <div className="footer__bottom">
        <div className="container footer__bottom-inner">
          <div className="footer__divider" aria-hidden="true" />
          <p className="footer__copyright">
            &copy; 2026 Shobha Trust. All Rights Reserved.
          </p>
          <p className="footer__credit">
            Website by{' '}
            <a
              href="https://asteyaservices.com/"
              className="footer__asteya"
              target="_blank"
              rel="noopener noreferrer"
            >
              Asteya Services Pvt Ltd
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
