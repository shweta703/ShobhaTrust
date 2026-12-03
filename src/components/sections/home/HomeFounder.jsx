import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { FaQuoteLeft } from 'react-icons/fa';
import { homePage } from '../../../data/content';
import './HomeFounder.css';

const { founder } = homePage;

export default function HomeFounder() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section className="section hfm" ref={ref}>
      <div className="container">
        <motion.div
          className="hfm__card"
          initial={{ opacity: 0, y: 36 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          <FaQuoteLeft className="hfm__deco-quote" aria-hidden="true" />

          <div className="hfm__grid">
            {/* ── Left: Image + signature ── */}
            <motion.div
              className="hfm__media"
              initial={{ opacity: 0, x: -30 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="hfm__img-wrap">
                <img
                  src={founder.image}
                  alt={founder.imageAlt}
                  loading="lazy"
                  className="hfm__img"
                />
              </div>
              <div className="hfm__sig">
                <span className="hfm__sig-name">{founder.name}</span>
                <span className="hfm__sig-role">{founder.role}</span>
              </div>
            </motion.div>

            {/* ── Right: Message content ── */}
            <motion.div
              className="hfm__copy"
              initial={{ opacity: 0, x: 30 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            >
              <span className="hfm__eyebrow">{founder.label}</span>
              <h2 className="hfm__title">{founder.title}</h2>

              {founder.body.map((para, i) => (
                <p key={i} className="hfm__para">{para}</p>
              ))}

              <p className="hfm__attribution">
                — {founder.name}, {founder.role}
              </p>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
