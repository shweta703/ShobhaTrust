import { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import {
  HiUsers, HiCalendar, HiEye,
  HiOfficeBuilding, HiLocationMarker,
} from 'react-icons/hi';
import { homePage } from '../../../data/content';
import './HomeImpact.css';

const { impact } = homePage;

const cardAccents = [
  { gradient: 'linear-gradient(135deg,#c0457a,#e07aa0)', glow: 'rgba(192,69,122,0.4)'  },
  { gradient: 'linear-gradient(135deg,#7d5294,#996CAB)', glow: 'rgba(125,82,148,0.4)'  },
  { gradient: 'linear-gradient(135deg,#0f766e,#2dd4bf)', glow: 'rgba(15,118,110,0.4)'  },
  { gradient: 'linear-gradient(135deg,#b45309,#f59e0b)', glow: 'rgba(180,83,9,0.4)'    },
  { gradient: 'linear-gradient(135deg,#1d4ed8,#818cf8)', glow: 'rgba(29,78,216,0.4)'   },
];

const statIcons = [HiUsers, HiCalendar, HiEye, HiOfficeBuilding, HiLocationMarker];

function parseStatValue(raw) {
  const match = String(raw).replace(/,/g, '').match(/(\d+)(\+?)/);
  if (!match) return null;
  return {
    target: parseInt(match[1], 10),
    suffix: match[2],
  };
}

function formatThousands(n) {
  return n >= 1000 ? `${Math.floor(n / 1000)},000` : String(n);
}

function AnimatedCounter({ target, suffix, inView }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!inView) return undefined;
    const duration = 2000;
    const steps = 70;
    const increment = target / steps;
    let cur = 0;
    const timer = setInterval(() => {
      cur += increment;
      if (cur >= target) {
        setCount(target);
        clearInterval(timer);
      } else {
        setCount(Math.floor(cur));
      }
    }, duration / steps);
    return () => clearInterval(timer);
  }, [inView, target]);

  const display = target >= 1000 ? formatThousands(count) : count;
  return <>{display}{suffix}</>;
}

function Counter({ raw, inView }) {
  const parsed = parseStatValue(raw);
  if (!parsed) return <>{raw}</>;
  return <AnimatedCounter target={parsed.target} suffix={parsed.suffix} inView={inView} />;
}

export default function HomeImpact() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section className="home-impact" id="impact" ref={ref}>
      <div className="home-impact__blob home-impact__blob--1" aria-hidden="true" />
      <div className="home-impact__blob home-impact__blob--2" aria-hidden="true" />
      <div className="home-impact__blob home-impact__blob--3" aria-hidden="true" />

      <div className="container home-impact__inner">
        {/* Header */}
        <motion.div
          className="home-impact__header"
          initial={{ opacity: 0, y: 28 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="home-impact__eyebrow">{impact.label}</span>
          <h2 className="home-impact__title">
            Numbers that tell a&nbsp;
            <span className="home-impact__title-hl">life-saving</span> story
          </h2>
          <p className="home-impact__subtitle">{impact.subtitle}</p>
        </motion.div>

        {/* Cards */}
        <div className="home-impact__grid">
          {impact.stats.map((stat, i) => {
            const accent = cardAccents[i % cardAccents.length];
            const Icon = statIcons[i % statIcons.length];
            return (
              <motion.div
                key={stat.label}
                className="home-impact__card"
                style={{ '--accent-gradient': accent.gradient, '--accent-glow': accent.glow }}
                initial={{ opacity: 0, y: 36 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }}
                whileHover={{ y: -8, scale: 1.03 }}
              >
                <div className="home-impact__card-bar" />

                <div className="home-impact__icon-wrap" aria-hidden="true">
                  <Icon size={22} />
                </div>

                <div className="home-impact__number">
                  <Counter raw={stat.value} inView={inView} />
                </div>

                <p className="home-impact__card-label">{stat.label}</p>

                <div className="home-impact__card-glow" aria-hidden="true" />
              </motion.div>
            );
          })}
        </div>

        {/* Closing */}
        <motion.p
          className="home-impact__closing"
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.6, delay: 0.55 }}
        >
          {impact.closing}
        </motion.p>
      </div>
    </section>
  );
}
