import { motion } from 'framer-motion';
import { HiLocationMarker, HiExternalLink } from 'react-icons/hi';
import { contactPage, contact } from '../../../data/content';
import AnimateIn from '../../ui/AnimateIn';
import SectionHeader from '../../ui/SectionHeader';
import './ContactMap.css';

const { map } = contactPage;

export default function ContactMap() {
  return (
    <section className="section contact-map" id="location" aria-label={map.title}>
      <div className="container">
        <SectionHeader label={map.label} title={map.title} align="center" />

        <AnimateIn>
          <motion.div
            className="contact-map__card"
            whileHover={{ y: -4 }}
            transition={{ type: 'spring', stiffness: 300, damping: 24 }}
          >
            <div className="contact-map__frame">
              <iframe
                title="Shobha Trust — J.P. Nagar, Bengaluru"
                src={map.embed}
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>

            <div className="contact-map__info">
              <div className="contact-map__address">
                <HiLocationMarker size={20} className="contact-map__pin" aria-hidden="true" />
                <div>
                  <p className="contact-map__name">Shobha Trust</p>
                  <p className="contact-map__addr-text">{contact.address}</p>
                </div>
              </div>

              <a
                href={map.directionsHref}
                target="_blank"
                rel="noopener noreferrer"
                className="contact-map__directions"
              >
                <HiExternalLink size={16} aria-hidden="true" />
                Get Directions on Google Maps
              </a>
            </div>
          </motion.div>
        </AnimateIn>
      </div>
    </section>
  );
}
