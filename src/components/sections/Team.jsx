import { useRef, useState } from 'react';
import { motion, useInView, useReducedMotion } from 'framer-motion';
import { FaLinkedinIn } from 'react-icons/fa';
import { HiAcademicCap, HiBriefcase } from 'react-icons/hi';
import { team, teamSection } from '../../data/content';
import SectionHeader from '../ui/SectionHeader';
import AnimateIn from '../ui/AnimateIn';
import './Team.css';

const categories = ['All', 'Founder', 'Co-Founder', 'Trustee', 'Advisor', 'Honorary Advisor'];

function TeamCard({ member, index }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-60px' });
  const reduceMotion = useReducedMotion();
  const canHover =
    typeof window !== 'undefined' &&
    window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  return (
    <motion.article
      ref={ref}
      className="tc"
      style={{ '--acc': member.accent }}
      initial={reduceMotion ? false : { opacity: 0, y: 48 }}
      animate={reduceMotion || inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.65, delay: (index % 3) * 0.1, ease: [0.22, 1, 0.36, 1] }}
      whileHover={!reduceMotion && canHover ? { y: -10 } : undefined}
    >
      <div className="tc__bar" />
      <div className="tc__glow" aria-hidden="true" />

      <div className="tc__avatar-wrap">
        <div className="tc__avatar-ring" />
        <img src={member.image} alt={member.name} className="tc__avatar" loading="lazy" />
        <span className="tc__category">{member.category}</span>
      </div>

      <div className="tc__body">
        <h3 className="tc__name">{member.name}</h3>
        <p className="tc__role">{member.role}</p>

        <div className="tc__qual">
          <HiAcademicCap size={13} aria-hidden="true" />
          {member.qualification}
        </div>

        <p className="tc__bio">{member.bio}</p>

        <div className="tc__footer">
          <span className="tc__role-badge">
            <HiBriefcase size={11} aria-hidden="true" />
            {member.category}
          </span>
          {member.linkedin && member.linkedin !== '#' && (
            <a
              href={member.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="tc__social"
              aria-label={`${member.name} on LinkedIn`}
            >
              <FaLinkedinIn size={14} />
            </a>
          )}
        </div>
      </div>
    </motion.article>
  );
}

export default function Team() {
  const [active, setActive] = useState('All');

  const filtered = active === 'All' ? team : team.filter((m) => m.category === active);

  return (
    <section className="team-section" id="team">
      <div className="team-section__blob team-section__blob--1" aria-hidden="true" />
      <div className="team-section__blob team-section__blob--2" aria-hidden="true" />
      <div className="team-section__blob team-section__blob--3" aria-hidden="true" />

      <div className="container team-section__inner">
        <SectionHeader
          label={teamSection.label}
          title={teamSection.title}
          description={teamSection.subtitle}
          align="center"
          light
        />

        <AnimateIn delay={0.3}>
          <div className="team-section__filters" role="group" aria-label="Filter team by role">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                className={`team-filter${active === cat ? ' team-filter--active' : ''}`}
                onClick={() => setActive(cat)}
                aria-pressed={active === cat}
              >
                {cat}
              </button>
            ))}
          </div>
        </AnimateIn>

        <div className="team-section__grid">
          {filtered.map((member, i) => (
            <TeamCard key={member.name} member={member} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
