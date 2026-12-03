import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { HiArrowRight } from 'react-icons/hi';
import Button from '../../ui/Button';
import './AboutMidCTA.css';

export default function AboutMidCTA() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section className="amcta-section" ref={ref} aria-label="Call to action">
      {/* Decorative blobs */}
      <div className="amcta-blob amcta-blob--1" aria-hidden="true" />
      <div className="amcta-blob amcta-blob--2" aria-hidden="true" />
      <div className="amcta-blob amcta-blob--3" aria-hidden="true" />

      <div className="container amcta-inner">
        <motion.div
          className="amcta-content"
          initial={{ opacity: 0, y: 32 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          {/* Eyebrow */}
          <span className="amcta-eyebrow">Take Action Today</span>

          {/* Heading */}
          <h2 className="amcta-title">
            Join Us in Preventing Cancer<br className="amcta-br" /> Before It Starts
          </h2>

          {/* Supporting text */}
          <p className="amcta-text">
            Every contribution — no matter the size — helps us reach more families, fund more screenings, and educate more communities. Stand with us in building a cancer-aware, cancer-free future for India.
          </p>

          {/* Buttons */}
          <div className="amcta-actions">
            <Button to="/donate" variant="white" size="lg" className="amcta-btn-primary">
              Donate Now
              <HiArrowRight size={18} />
            </Button>
            <Button to="/volunteer" variant="ghost" size="lg">
              Become a Volunteer
            </Button>
          </div>

          {/* Trust note */}
          <p className="amcta-trust">
            🔒 Donations are 80G tax-exempt &nbsp;·&nbsp; Transparent & accountable
          </p>
        </motion.div>
      </div>
    </section>
  );
}
