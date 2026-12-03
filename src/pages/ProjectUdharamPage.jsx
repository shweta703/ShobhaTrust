import { motion } from 'framer-motion';
import {
  HiArrowRight, HiHeart,
  HiShieldCheck, HiUsers, HiLightBulb,
  HiBeaker,
} from 'react-icons/hi';

import PageHero from '../components/ui/PageHero';
import SectionHeader from '../components/ui/SectionHeader';
import Button from '../components/ui/Button';
import AnimateIn from '../components/ui/AnimateIn';

import program1 from '../assets/Program_1.png';
import program2 from '../assets/Program_2.webp';
import shobha1 from '../assets/shobha 1.webp';
import { pageHero } from '../data/content';

import './ProjectUdharamPage.css';

/* ── Data ── */
const whyCards = [
  {
    icon: HiBeaker,
    title: 'H. Pylori Infections',
    desc: 'Bacterial infections from contaminated water are a leading trigger of stomach cancer in rural areas.',
    accent: 'linear-gradient(135deg,#c0457a,#e07aa0)',
    glow: 'rgba(192,69,122,0.3)',
  },
  {
    icon: HiHeart,
    title: 'Unsafe Drinking Water',
    desc: 'Lack of clean water sources exposes communities to carcinogens and harmful pathogens daily.',
    accent: 'linear-gradient(135deg,#7d5294,#a678b5)',
    glow: 'rgba(125,82,148,0.3)',
  },
  {
    icon: HiShieldCheck,
    title: 'Poor Nutrition',
    desc: 'Deficiencies in essential nutrients weaken the immune system, raising cancer susceptibility.',
    accent: 'linear-gradient(135deg,#0f766e,#2dd4bf)',
    glow: 'rgba(15,118,110,0.3)',
  },
  {
    icon: HiLightBulb,
    title: 'Environmental Risks',
    desc: 'Pesticide exposure, tobacco use, and environmental toxins compound the risk in rural Karnataka.',
    accent: 'linear-gradient(135deg,#b45309,#f59e0b)',
    glow: 'rgba(180,83,9,0.3)',
  },
];

const approachSteps = [
  { icon: HiShieldCheck, label: 'Early cancer screening and community health assessments' },
  { icon: HiLightBulb,   label: 'Health education and awareness campaigns' },
  { icon: HiHeart,       label: 'Lifestyle modification and preventive healthcare' },
  { icon: HiUsers,       label: 'Training local volunteers as Cancer Warriors' },
  { icon: HiBeaker,      label: 'Research-backed interventions for sustainable community impact' },
];

/* ── Page ── */
export default function ProjectUdharamPage() {
  return (
    <div className="udharam-page">
      {/* ── 1. Hero ── */}
      <PageHero
        title={pageHero.udharam.title}
        description={pageHero.udharam.description}
        image={pageHero.udharam.image}
        breadcrumbs={[{ label: 'Project Udharam' }]}
      />

      {/* ── 2. About the Project ── */}
      <section className="section udharam-about">
        <div className="udharam-about__blob udharam-about__blob--1" aria-hidden="true" />
        <div className="udharam-about__blob udharam-about__blob--2" aria-hidden="true" />
        <div className="container udharam-about__grid">
          <AnimateIn direction="left" className="udharam-about__media">
            <motion.div
              className="udharam-about__img-wrap"
              whileHover={{ scale: 1.02 }}
              transition={{ duration: 0.35 }}
            >
              <img src={program1} alt="Project Udharam outreach camp" loading="lazy" />
              <div className="udharam-about__img-badge">
                <HiHeart size={15} aria-hidden="true" />
                Saving Lives Since 2023
              </div>
            </motion.div>
          </AnimateIn>

          <AnimateIn direction="right" className="udharam-about__copy">
            <SectionHeader
              label="About the Project"
              title="A Flagship Preventive Oncology Initiative"
              description="Cancer prevention begins long before treatment — it begins with awareness, early detection, and timely action."
              align="left"
            />
            <p className="udharam-body">
              Project Udharam is Shobha Trust's flagship initiative dedicated to preventing stomach
              cancer through scientific research, community awareness, early screening, and preventive
              healthcare. Focused on rural Karnataka, the project empowers individuals and families
              with the knowledge and access they need to make informed health decisions before disease
              progresses.
            </p>
            <p className="udharam-body udharam-body--quote">
              Together, we are creating healthier communities where prevention becomes the first line
              of care.
            </p>
            <div className="udharam-about__actions">
              <Button to="/programs" variant="outline" size="md">
                View All Programs <HiArrowRight size={15} />
              </Button>
            </div>
          </AnimateIn>
        </div>
      </section>

      {/* ── 4. Project Udharam ── */}
      <section className="section section--alt udharam-why">
        <div className="container">
          <AnimateIn>
            <div className="udharam-why__highlight">
              <span className="udharam-why__highlight-number">60–70%</span>
              <span className="udharam-why__highlight-text">
                of cancers are preventable or can be detected at an early stage — yet limited
                awareness and delayed screening continue to impact thousands of families.
              </span>
            </div>
          </AnimateIn>

          <SectionHeader
            title="Project Udharam"
            description="Project Udharam bridges this gap by promoting research-driven cancer prevention, community education, and early screening programs that help people take control of their health before symptoms appear."
            align="center"
          />

          <div className="udharam-why__grid">
            {whyCards.map((card, i) => {
              const Icon = card.icon;
              return (
                <AnimateIn key={card.title} delay={i * 0.1} className="udharam-why__cell">
                  <motion.div
                    className="udharam-why-card"
                    style={{ '--acc': card.accent, '--glow': card.glow }}
                    whileHover={{ y: -6 }}
                    transition={{ type: 'spring', stiffness: 280, damping: 22 }}
                  >
                    <div className="udharam-why-card__bar" />
                    <div className="udharam-why-card__icon"><Icon size={22} /></div>
                    <h3 className="udharam-why-card__title">{card.title}</h3>
                    <p className="udharam-why-card__desc">{card.desc}</p>
                  </motion.div>
                </AnimateIn>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── 5. Our Approach ── */}
      <section className="section section--alt udharam-approach">
        <div className="container udharam-approach__grid">
          <AnimateIn direction="left" className="udharam-approach__copy">
            <SectionHeader
              label="Our Approach"
              title="Screen · Educate · Prevent · Protect"
              description="Our integrated preventive oncology model combines science, community engagement, and grassroots action."
              align="left"
            />
            <ul className="udharam-approach__list">
              {approachSteps.map((step, i) => {
                const Icon = step.icon;
                return (
                  <AnimateIn key={step.label} delay={i * 0.08}>
                    <li className="udharam-approach__item">
                      <span className="udharam-approach__item-icon" aria-hidden="true">
                        <Icon size={18} />
                      </span>
                      <span>{step.label}</span>
                    </li>
                  </AnimateIn>
                );
              })}
            </ul>
          </AnimateIn>

          <AnimateIn direction="right" className="udharam-approach__media">
            <div className="udharam-approach__img-wrap">
              <img src={program2} alt="Shobha Trust screening and outreach camp" loading="lazy" />
            </div>
          </AnimateIn>
        </div>
      </section>

      {/* ── CTA Banner ── */}
      <section className="udharam-cta-banner">
        <div className="udharam-cta-banner__bg" style={{ backgroundImage: `url(${shobha1})` }} />
        <div className="udharam-cta-banner__overlay" />
        <div className="container udharam-cta-banner__inner">
          <AnimateIn>
            <h2 className="udharam-cta-banner__title">Join the Movement for Cancer Prevention</h2>
            <p className="udharam-cta-banner__subtitle">
              Whether you're a donor, CSR partner, healthcare professional, volunteer, you can help
              us make preventive cancer care accessible to more families through awareness,
              screening, and early detection initiatives.
            </p>
            <div className="udharam-cta-banner__actions">
              <Button to="/donate" variant="white" size="lg">
                Sponsor a Screening <HiArrowRight size={16} />
              </Button>
              <Button to="/volunteer" variant="ghost" size="lg">
                Volunteer With Us
              </Button>
            </div>
          </AnimateIn>
        </div>
      </section>
    </div>
  );
}
