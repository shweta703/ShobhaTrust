import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { homePage } from '../../../data/content';
import Button from '../../ui/Button';
import './HomeFounderStory.css';

const { founderStory } = homePage;

export default function HomeFounderStory() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section className="section hfs" id="our-story" ref={ref}>
      <div className="hfs__bg" aria-hidden="true" />

      <div className="container hfs__grid">
        {/* ── Left: Image ── */}
        <motion.div
          className="hfs__media"
          initial={{ opacity: 0, x: -36 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="hfs__img-frame">
            <div className={`hfs__img-wrap ${founderStory.imageIsLogo ? 'hfs__img-wrap--logo' : ''}`}>
              <img
                src={founderStory.image}
                alt={founderStory.imageAlt}
                loading="lazy"
                className="hfs__img"
              />
            </div>
          </div>
        </motion.div>

        {/* ── Right: Content ── */}
        <motion.div
          className="hfs__copy"
          initial={{ opacity: 0, x: 36 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="hfs__eyebrow">{founderStory.label}</span>
          <h2 className="hfs__title">{founderStory.title}</h2>

          <div className="hfs__body">
            {founderStory.body.map((para, i) => (
              <p key={i} className="hfs__para">{para}</p>
            ))}
          </div>

          <blockquote className="hfs__blockquote">
            <span className="hfs__blockquote-mark" aria-hidden="true">"</span>
            <p>{founderStory.quote}</p>
          </blockquote>

          <p className="hfs__closing">{founderStory.closingTagline}</p>

          <div className="hfs__actions">
            <Button to={founderStory.cta.to} variant="primary" size="md">
              {founderStory.cta.label}
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
