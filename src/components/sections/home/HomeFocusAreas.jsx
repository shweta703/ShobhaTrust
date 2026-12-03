import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import {
  HiShieldCheck,
  HiHeart,
  HiAcademicCap,
  HiSearch,
  HiUserGroup,
} from 'react-icons/hi';
import { homePage } from '../../../data/content';
import SectionHeader from '../../ui/SectionHeader';
import './HomeFocusAreas.css';

const { focusAreas } = homePage;

const iconMap = {
  risk:      HiShieldCheck,
  lifestyle: HiHeart,
  education: HiAcademicCap,
  screening: HiSearch,
  family:    HiUserGroup,
};

const cardAccents = [
  { gradient: 'linear-gradient(135deg,#c0457a,#e07aa0)', glow: 'rgba(192,69,122,0.25)'  },
  { gradient: 'linear-gradient(135deg,#7d5294,#996CAB)', glow: 'rgba(125,82,148,0.25)'  },
  { gradient: 'linear-gradient(135deg,#0f766e,#2dd4bf)', glow: 'rgba(15,118,110,0.25)'  },
  { gradient: 'linear-gradient(135deg,#b45309,#f59e0b)', glow: 'rgba(180,83,9,0.25)'    },
  { gradient: 'linear-gradient(135deg,#1d4ed8,#818cf8)', glow: 'rgba(29,78,216,0.25)'   },
];

function Card({ area, index }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-60px' });
  const Icon = iconMap[area.icon] ?? HiShieldCheck;
  const accent = cardAccents[index % cardAccents.length];

  return (
    <motion.article
      ref={ref}
      className="hfa-card"
      style={{ '--accent': accent.gradient, '--glow': accent.glow }}
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.1, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -6 }}
    >
      {/* icon badge */}
      <div className="hfa-card__icon" aria-hidden="true">
        <Icon size={26} />
      </div>

      {/* content */}
      <h3 className="hfa-card__title">{area.title}</h3>
      <p className="hfa-card__desc">{area.description}</p>

      {/* decorative bottom bar */}
      <div className="hfa-card__bar" />
    </motion.article>
  );
}

export default function HomeFocusAreas() {
  return (
    <section className="section home-focus" id="approach">
      {/* background blobs */}
      <div className="home-focus__blob home-focus__blob--1" aria-hidden="true" />
      <div className="home-focus__blob home-focus__blob--2" aria-hidden="true" />

      <div className="container home-focus__inner">
        <SectionHeader
          label={focusAreas.label}
          title={focusAreas.title}
          description={focusAreas.subtitle}
          align="center"
        />

        {/* Cards — first two side by side, then three side by side */}
        <div className="home-focus__grid">
          {focusAreas.areas.map((area, i) => (
            <Card key={area.title} area={area} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
