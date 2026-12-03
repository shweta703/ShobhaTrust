import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { missionVision } from '../../data/content';
import './MissionVision.css';

const cards = [
  {
    key: 'mission',
    label: missionVision.mission.label,
    title: missionVision.mission.title,
    text: missionVision.mission.text,
  },
  {
    key: 'vision',
    label: missionVision.vision.label,
    title: missionVision.vision.title,
    text: missionVision.vision.text,
  },
];

export default function MissionVision() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section className="mv-section" id="vision-mission" ref={ref}>
      <div className="mv-blob mv-blob--1" aria-hidden="true" />
      <div className="mv-blob mv-blob--2" aria-hidden="true" />

      <div className="container">
        <motion.div
          className="mv-header"
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="mv-eyebrow">{missionVision.sectionLabel}</span>
          <h2 className="mv-title">{missionVision.sectionTitle}</h2>
          <p className="mv-subtitle">{missionVision.sectionSubtitle}</p>
        </motion.div>

        <div className="mv-grid">
          {cards.map((card, i) => (
            <motion.article
              key={card.key}
              className="mv-card"
              initial={{ opacity: 0, y: 32 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.65, delay: 0.1 + i * 0.12, ease: [0.22, 1, 0.36, 1] }}
              whileHover={{ y: -4 }}
            >
              <div className="mv-card__bar" />
              <span className="mv-card__label">{card.label}</span>
              <h3 className="mv-card__title">{card.title}</h3>
              <p className="mv-card__text">{card.text}</p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
