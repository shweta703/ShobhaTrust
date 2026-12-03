import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { aboutPage } from '../../../data/content';
import './AboutPageIntro.css';

const { intro } = aboutPage;

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-60px' },
  transition: { duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] },
});

export default function AboutPageIntro() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-60px' });

  return (
    <section className="about-intro" id="about-intro" aria-labelledby="about-intro-heading">
      {/* Decorative blobs */}
      <div className="about-intro__blob about-intro__blob--1" aria-hidden="true" />
      <div className="about-intro__blob about-intro__blob--2" aria-hidden="true" />
      <div className="about-intro__blob about-intro__blob--3" aria-hidden="true" />

      <div className="container about-intro__inner" ref={ref}>

        {/* ══ LEFT COLUMN ══ */}
        <div className="about-intro__left">

          {/* Headline */}
          <motion.h1
            className="about-intro__headline"
            id="about-intro-heading"
            {...fadeUp(0.08)}
          >
            {intro.tagline.split('. ').map((chunk, i, arr) => (
              <span key={i}>
                {i === 0
                  ? <><span className="about-intro__hl">{chunk}</span>{arr.length > 1 ? '. ' : ''}</>
                  : <>{chunk}{i < arr.length - 1 ? '. ' : ''}</>}
              </span>
            ))}
          </motion.h1>

          {/* Animated accent bar */}
          <motion.div
            className="about-intro__divider"
            initial={{ scaleX: 0 }}
            animate={inView ? { scaleX: 1 } : {}}
            transition={{ duration: 0.75, delay: 0.2 }}
          />

          {/* Prose */}
          <div className="about-intro__prose">
            {intro.paragraphs.map((p, i) => (
              <motion.p
                key={i}
                className="about-intro__p"
                {...fadeUp(0.22 + i * 0.1)}
              >
                {p}
              </motion.p>
            ))}
          </div>

        </div>


      </div>
    </section>
  );
}
