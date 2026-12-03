import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

import s1  from '../../../assets/csrlogo/s-1.png';
import s2  from '../../../assets/csrlogo/s-2.png';
import s3  from '../../../assets/csrlogo/s-3.png';
import s4  from '../../../assets/csrlogo/s-4.png';
import s5  from '../../../assets/csrlogo/s-5.png';
import s6  from '../../../assets/csrlogo/s-6.png';
import s7  from '../../../assets/csrlogo/s-7.png';
import s8  from '../../../assets/csrlogo/s-8.png';
import s9  from '../../../assets/csrlogo/s-9.png';
import s10 from '../../../assets/csrlogo/s-10.png';
import s11 from '../../../assets/csrlogo/s-11.png';
import s12 from '../../../assets/csrlogo/s-12.png';
import s13 from '../../../assets/csrlogo/s-13.png';
import s14 from '../../../assets/csrlogo/s-14.png';
import stonex from '../../../assets/csrlogo/Stonex.jpeg';

import { csrSection } from '../../../data/content';
import SectionHeader from '../../ui/SectionHeader';
import './AboutCSR.css';

const partners = [
  { src: stonex, alt: 'StoneX Technologies — CSR partner' },
  { src: s1, alt: 'CSR partner organization logo' },
  { src: s2, alt: 'CSR partner organization logo' },
  { src: s3, alt: 'CSR partner organization logo' },
  { src: s4, alt: 'CSR partner organization logo' },
  { src: s5, alt: 'CSR partner organization logo' },
  { src: s6, alt: 'CSR partner organization logo' },
  { src: s7, alt: 'CSR partner organization logo' },
  { src: s8, alt: 'CSR partner organization logo' },
  { src: s9, alt: 'CSR partner organization logo' },
  { src: s10, alt: 'CSR partner organization logo' },
  { src: s11, alt: 'CSR partner organization logo' },
  { src: s12, alt: 'CSR partner organization logo' },
  { src: s13, alt: 'CSR partner organization logo' },
  { src: s14, alt: 'CSR partner organization logo' },
];

export default function AboutCSR() {
  const ref  = useRef(null);
  const inView  = useInView(ref,  { once: true, margin: '-60px' });

  return (
    <section className="csr-section" id="csr-partners">
      {/* background blobs */}
      <div className="csr-blob csr-blob--1" aria-hidden="true" />
      <div className="csr-blob csr-blob--2" aria-hidden="true" />

      <div className="container csr-inner">

        <SectionHeader
          title={csrSection.title}
          description={csrSection.subtitle}
          align="center"
        />

        {/* Logo grid */}
        <div className="csr-grid" ref={ref}>
          {partners.map((partner, i) => (
            <motion.div
              key={partner.src}
              className="csr-card"
              initial={{ opacity: 0, y: 28, scale: 0.92 }}
              animate={inView ? { opacity: 1, y: 0, scale: 1 } : {}}
              transition={{ duration: 0.55, delay: i * 0.05, ease: [0.22, 1, 0.36, 1] }}
              whileHover={{ y: -6, scale: 1.05 }}
            >
              <div className="csr-card__shine" aria-hidden="true" />
              <img
                src={partner.src}
                alt={partner.alt}
                className="csr-card__logo"
                loading="lazy"
                decoding="async"
              />
            </motion.div>
          ))}
        </div>

        {/* Bottom note */}
        <motion.p
          className="csr-note"
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.6, delay: 0.75 }}
        >
          Interested in a CSR partnership?{' '}
          <a href="/contact" className="csr-note__link">
            Get in touch with us →
          </a>
        </motion.p>

      </div>
    </section>
  );
}
