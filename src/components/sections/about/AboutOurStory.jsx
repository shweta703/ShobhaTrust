import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { aboutPage } from '../../../data/content';
import './AboutOurStory.css';

const { aboutFounder } = aboutPage;

export default function AboutOurStory() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section className="aos-section section--alt" id="about-founder" ref={ref}>
      <div className="container aos-grid">
        {/* ── Left: Content ── */}
        <motion.div
          className="aos-copy"
          initial={{ opacity: 0, x: -36 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="aos-eyebrow">{aboutFounder.label}</span>
          <h2 className="aos-name">{aboutFounder.name}</h2>

          <div className="aos-roles">
            {aboutFounder.roles.map((role) => (
              <p key={role} className="aos-role">{role}</p>
            ))}
          </div>

          <div className="aos-body">
            {aboutFounder.paragraphs.map((para, i) => (
              <p key={i} className="aos-para">{para}</p>
            ))}
          </div>
        </motion.div>

        {/* ── Right: Image ── */}
        <motion.div
          className="aos-media"
          initial={{ opacity: 0, x: 36 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="aos-img-frame">
            <div className="aos-img-wrap">
              <img
                src={aboutFounder.image}
                alt={aboutFounder.imageAlt}
                loading="lazy"
                className="aos-img"
              />
            </div>
            <p className="aos-img-caption">{aboutFounder.name}</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
