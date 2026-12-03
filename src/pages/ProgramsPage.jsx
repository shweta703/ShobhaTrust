import { useMemo, useState, useEffect, useRef, useCallback } from 'react';
import { useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { HiOutlineChevronRight, HiOutlineChevronLeft } from 'react-icons/hi';
import PageHero from '../components/ui/PageHero';
import SectionHeader from '../components/ui/SectionHeader';
import AnimateIn from '../components/ui/AnimateIn';
import Button from '../components/ui/Button';
import programBG from '../assets/Program BG.png';
import program2 from '../assets/Program_2.webp';
import picture27 from '../assets/Picture27.png';
import picture76 from '../assets/Picture76.png';
import picture86 from '../assets/Picture86.png';
import { eventCarouselImages, initiativeCarouselImages } from '../data/programCarouselImages';
import SponsorScreening from '../components/sections/programs/SponsorScreening';
import './ProgramsPage.css';

const tabs = [
  { id: 'all', label: 'All' },
  { id: 'rural', label: 'Rural Outreach' },
  { id: 'public', label: 'Public Servants & Institutions' },
  { id: 'youth', label: 'Youth & Schools' },
];

const categoryMeta = {
  rural: { label: 'Rural Outreach', accent: 'teal' },
  public: { label: 'Public Servants', accent: 'purple' },
  youth: { label: 'Youth & Schools', accent: 'sage' },
};

function appendPlusToMetric(value) {
  const str = String(value).trim();

  if (!str || str.includes('+')) return str;

  if (/^\d[\d,]*$/.test(str)) {
    return `${str}+`;
  }

  if (/^\d[\d,]*\s*\/\s*\d[\d,]*$/.test(str)) {
    return str.replace(/\d[\d,]*/g, (match) => `${match}+`);
  }

  return str;
}

const initiatives = [
  {
    title: 'CME: Newer Advances in Oncology',
    date: '06-09-2025',
    venue: 'The Chancery Pavilion, Residency Road, Bengaluru',
    description:
      'A focused clinical education event to strengthen physician awareness of preventive oncology and early diagnosis protocols.',
    images: initiativeCarouselImages[0],
  },
  {
    title: 'BMT Inauguration',
    date: '10-10-2025',
    venue: 'Sammprada Hospital',
    description: 'A landmark launch celebrating expanded bone marrow transplantation outreach and cancer support infrastructure.',
    images: initiativeCarouselImages[1],
  },
  {
    title: 'World Cancer Day Walkathon for Cancer Prevention',
    date: '08-02-2026',
    venue: 'Sammprada Hospital',
    description:
      'A high-energy community movement mobilizing awareness for cancer prevention through healthy living and screening access.',
    images: initiativeCarouselImages[2],
  },
];

const events = [
  {
    id: 'west-bengal-screening',
    title: 'Screening Camp in a rural village at West Bengal',
    location: 'West Bengal',
    category: 'rural',
    metrics: [
      { label: 'Registered', value: '118' },
      { label: 'Screened', value: '104' },
      { label: 'Men / Women', value: '52 / 52' },
      { label: 'Abnormal findings', value: '21' },
      { label: 'High-risk cases', value: '9' },
      { label: 'Referred', value: '14' },
      { label: 'Follow-ups completed', value: '8' },
    ],
  },
  {
    id: 'thyagaraj-lung-cancer',
    title: 'Lung Cancer Screening Camp at Thyagaraj Cooperative Society',
    location: 'Bangalore Rural',
    category: 'rural',
    metrics: [
      { label: 'Registered', value: '96' },
      { label: 'Screened', value: '88' },
      { label: 'Men / Women', value: '49 / 39' },
      { label: 'Suspicious findings', value: '16' },
      { label: 'High-risk cases', value: '7' },
      { label: 'Referred', value: '11' },
      { label: 'Follow-ups completed', value: '5' },
    ],
  },
  {
    id: 'police-stations-lung-camp',
    title: 'Air Pollution & Smoking Awareness Camp at Police Stations',
    location: 'Bengaluru',
    category: 'public',
    metrics: [
      { label: 'Attended', value: '51' },
      { label: 'Screened', value: '44' },
      { label: 'Men / Women', value: '34 / 10' },
      { label: 'Respiratory findings', value: '19' },
      { label: 'High-risk cases', value: '8' },
      { label: 'Referred', value: '12' },
      { label: 'Follow-ups completed', value: '7' },
    ],
  },
  {
    id: 'hoskote-senior-citizen',
    title: 'Senior Citizen Screening Camp at Hoskote',
    location: 'Hoskote',
    category: 'public',
    metrics: [
      { label: 'Registered', value: '74' },
      { label: 'Screened', value: '68' },
      { label: 'Men / Women', value: '31 / 37' },
      { label: 'Abnormal findings', value: '15' },
      { label: 'High-risk cases', value: '6' },
      { label: 'Referred', value: '9' },
      { label: 'Follow-ups completed', value: '4' },
    ],
  },
  {
    id: 'freedom-park-jail',
    title: 'Screening Camp at Freedom Park — Central Jail',
    location: 'Bangalore',
    category: 'public',
    metrics: [
      { label: 'Registered', value: '145' },
      { label: 'Screened', value: '129' },
      { label: 'Men / Women', value: '101 / 28' },
      { label: 'Abnormal findings', value: '27' },
      { label: 'High-risk cases', value: '13' },
      { label: 'Referred', value: '18' },
      { label: 'Follow-ups completed', value: '10' },
    ],
  },
  {
    id: 'cervical-vaccination-school',
    title: 'Cervical Cancer Awareness & Vaccination Camp at NGO School',
    location: 'Bangalore',
    category: 'youth',
    metrics: [
      { label: 'Attended', value: '80' },
      { label: 'Vaccinated / Screened', value: '60' },
      { label: 'Focus', value: 'HPV, menstrual hygiene' },
      { label: 'Guidance cases', value: '25' },
      { label: 'Follow-ups completed', value: '13' },
    ],
  },
  {
    id: 'lions-club-screening',
    title: 'Screening Activities with Lions Club Bengaluru',
    location: 'Bangalore',
    category: 'public',
    metrics: [
      { label: 'Registered', value: '60' },
      { label: 'Screened', value: '37' },
      { label: 'Men / Women', value: '23 / 14' },
      { label: 'Abnormal findings', value: '20' },
      { label: 'High-risk cases', value: '8' },
      { label: 'Referred', value: '13' },
      { label: 'Follow-ups completed', value: '6' },
    ],
  },
  {
    id: 'youth-cancer-warriors',
    title: 'Youth Cancer Awareness & Screening Program',
    location: 'Bangalore',
    category: 'youth',
    metrics: [
      { label: 'Participated', value: '125' },
      { label: 'Screened', value: '103' },
      { label: 'Lifestyle risk cases', value: '14' },
      { label: 'High-risk cases', value: '5' },
      { label: 'Referred', value: '9' },
      { label: 'Follow-ups completed', value: '4' },
    ],
  },
  {
    id: 'kanakapura-village',
    title: 'Village Screening Camp near Kanakapura',
    location: 'Near Kanakapura',
    category: 'rural',
    metrics: [
      { label: 'Registered', value: '89' },
      { label: 'Screened', value: '77' },
      { label: 'Men / Women', value: '39 / 38' },
      { label: 'Abnormal findings', value: '13' },
      { label: 'High-risk cases', value: '5' },
      { label: 'Referred', value: '8' },
      { label: 'Follow-ups completed', value: '4' },
    ],
  },
  {
    id: 'ceo-stonex-visit',
    title: 'StoneX Technologies CEO Visit to Shobha Trust',
    location: 'Bengaluru',
    category: 'public',
    metrics: [
      { label: 'Participants', value: '35+' },
      { label: 'Focus', value: 'Healthcare outreach collaboration' },
      { label: 'Engagement', value: 'Digital healthcare & screening' },
      { label: 'Outcome', value: 'Strengthened partnerships' },
    ],
  },
  {
    id: 'jayanagar-police-screening',
    title: 'Police Station Screening Camp — 4th Block Jayanagar',
    location: 'Bengaluru',
    category: 'public',
    metrics: [
      { label: 'Registered', value: '98' },
      { label: 'Screened', value: '90' },
      { label: 'Men / Women', value: '76 / 14' },
      { label: 'Abnormal findings', value: '17' },
      { label: 'High-risk cases', value: '6' },
      { label: 'Referred', value: '10' },
      { label: 'Follow-ups completed', value: '5' },
    ],
  },
  {
    id: 'parikrama-awareness-vaccination',
    title: 'Awareness & Vaccination Drive for Parikrama NGO',
    location: 'Koramangala',
    category: 'youth',
    metrics: [
      { label: 'Beneficiaries', value: '82' },
      { label: 'Vaccinated / Screened', value: '71' },
      { label: 'Attention cases', value: '9' },
      { label: 'Follow-ups completed', value: '4' },
    ],
  },
  {
    id: 'senior-citizens-medicine',
    title: 'Cancer Awareness & Free Medicine Distribution for Seniors',
    location: 'Bangalore',
    category: 'public',
    metrics: [
      { label: 'Attended', value: '67' },
      { label: 'Screened', value: '59' },
      { label: 'Men / Women', value: '24 / 35' },
      { label: 'Health concerns', value: '11' },
      { label: 'Free medicines', value: '48' },
      { label: 'Follow-ups completed', value: '5' },
    ],
  },
  {
    id: 'ahmadiya-awareness',
    title: 'Oncology Awareness at Ahmadiya Association Wilson Garden',
    location: 'Wilson Garden',
    category: 'public',
    metrics: [
      { label: 'Attended', value: '85' },
      { label: 'Screened', value: '62' },
      { label: 'Potential risk cases', value: '11' },
      { label: 'High-risk cases', value: '4' },
      { label: 'Referred', value: '7' },
      { label: 'Follow-ups completed', value: '3' },
    ],
  },
  {
    id: 'bbmp-pourakarmikas',
    title: 'Cancer Prevention Campaign for BBMP Pourakarmikas',
    location: 'JP Nagar',
    category: 'public',
    metrics: [
      { label: 'Attended', value: '126' },
      { label: 'Screened / Vaccinated', value: '98' },
      { label: 'Potential concerns', value: '18' },
      { label: 'High-risk cases', value: '7' },
      { label: 'Referred', value: '12' },
      { label: 'Follow-ups completed', value: '6' },
    ],
  },
  {
    id: 'parikrma-koramangala',
    title: 'Awareness & Vaccination for Parikrma NGO Koramangala',
    location: 'Koramangala',
    category: 'youth',
    metrics: [
      { label: 'Participants', value: '94' },
      { label: 'Vaccinated / Screened', value: '81' },
      { label: 'Attention cases', value: '10' },
      { label: 'Follow-ups completed', value: '5' },
    ],
  },
  {
    id: 'channapatna-school',
    title: 'Awareness & Vaccination Camp at Government School',
    location: 'Channapatna',
    category: 'youth',
    metrics: [
      { label: 'Attended', value: '121' },
      { label: 'Vaccinated / Screened', value: '102' },
      { label: 'Medical attention cases', value: '12' },
      { label: 'Follow-ups completed', value: '6' },
    ],
  },
  {
    id: 'cpr-training-drivers',
    title: 'CPR Training for Auto & Taxi Drivers',
    location: 'Bengaluru',
    category: 'public',
    metrics: [
      { label: 'Attended', value: '78' },
      { label: 'Completed practicals', value: '65' },
      { label: 'Skills taught', value: 'CPR & first aid' },
      { label: 'Certification', value: 'Participation certificates' },
    ],
  },
  {
    id: 'women-forum-screening',
    title: "Women's Forum Awareness & Screening Camp",
    location: 'Basavanagudi',
    category: 'public',
    metrics: [
      { label: 'Registered', value: '92' },
      { label: 'Screened', value: '84' },
      { label: 'Abnormal findings', value: '16' },
      { label: 'High-risk cases', value: '7' },
      { label: 'Referred', value: '11' },
      { label: 'Follow-ups completed', value: '5' },
    ],
  },
  {
    id: 'alternate-medicine-training',
    title: 'Training Alternate Medicine Doctors on Early Diagnosis',
    location: 'Bengaluru',
    category: 'public',
    metrics: [
      { label: 'Attended', value: '54' },
      { label: 'Engaged', value: '40+' },
      { label: 'Focus', value: 'Awareness & referral pathways' },
      { label: 'Outcome', value: 'Stronger preventive networks' },
    ],
  },
  {
    id: 'arohalli-camp',
    title: 'Screening Camp at Arohalli Kanakapura',
    location: 'Arohalli, Kanakapura',
    category: 'rural',
    metrics: [
      { label: 'Registered', value: '86' },
      { label: 'Screened', value: '75' },
      { label: 'Men / Women', value: '37 / 38' },
      { label: 'Abnormal findings', value: '12' },
      { label: 'High-risk cases', value: '4' },
      { label: 'Referred', value: '7' },
      { label: 'Follow-ups completed', value: '3' },
    ],
  },
  {
    id: 'goshala-ayurvedic-camp-1',
    title: 'Screening Camp at Goshala & Govt Ayurvedic College',
    location: 'Bengaluru',
    category: 'public',
    metrics: [
      { label: 'Registered', value: '138' },
      { label: 'Screened', value: '122' },
      { label: 'Men / Women', value: '73 / 49' },
      { label: 'Abnormal findings', value: '24' },
      { label: 'High-risk cases', value: '10' },
      { label: 'Referred', value: '15' },
      { label: 'Follow-ups completed', value: '8' },
    ],
  },
  {
    id: 'goshala-ayurvedic-camp-2',
    title: 'Screening Camps at Goshala & Govt Ayurvedic College',
    location: 'Bengaluru',
    category: 'public',
    metrics: [
      { label: 'Registered', value: '108' },
      { label: 'Screened', value: '95' },
      { label: 'Men / Women', value: '51 / 44' },
      { label: 'Abnormal findings', value: '17' },
      { label: 'High-risk cases', value: '6' },
      { label: 'Referred', value: '11' },
      { label: 'Follow-ups completed', value: '5' },
    ],
  },
];

function ImageCarousel({ images, title, variant = 'story' }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const touchStartX = useRef(null);

  const goTo = useCallback(
    (index) => {
      if (!images.length) return;
      setCurrentIndex((index + images.length) % images.length);
    },
    [images.length],
  );

  const next = (e) => {
    e?.preventDefault();
    goTo(currentIndex + 1);
  };

  const prev = (e) => {
    e?.preventDefault();
    goTo(currentIndex - 1);
  };

  const handleTouchStart = (e) => {
    touchStartX.current = e.changedTouches[0].clientX;
  };

  const handleTouchEnd = (e) => {
    if (touchStartX.current === null) return;
    const deltaX = e.changedTouches[0].clientX - touchStartX.current;
    if (Math.abs(deltaX) > 48) {
      if (deltaX < 0) {
        goTo(currentIndex + 1);
      } else {
        goTo(currentIndex - 1);
      }
    }
    touchStartX.current = null;
  };

  if (!images?.length) return null;

  const hasMultiple = images.length > 1;

  return (
    <div
      className={`programs-page__carousel programs-page__carousel--${variant}`}
      onTouchStart={hasMultiple ? handleTouchStart : undefined}
      onTouchEnd={hasMultiple ? handleTouchEnd : undefined}
    >
      <AnimatePresence mode="wait">
        <motion.img
          key={currentIndex}
          src={images[currentIndex]}
          alt={`${title} - image ${currentIndex + 1}`}
          loading="lazy"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="programs-page__carousel-image"
          draggable={false}
        />
      </AnimatePresence>

      {hasMultiple && (
        <div className="programs-page__carousel-controls">
          <button type="button" onClick={prev} aria-label="Previous image" className="programs-page__carousel-btn">
            <HiOutlineChevronLeft />
          </button>
          <button type="button" onClick={next} aria-label="Next image" className="programs-page__carousel-btn">
            <HiOutlineChevronRight />
          </button>
        </div>
      )}

      {hasMultiple && (
        <div className="programs-page__carousel-dots" role="tablist" aria-label={`${title} images`}>
          {images.map((_, idx) => (
            <button
              key={idx}
              type="button"
              role="tab"
              aria-selected={idx === currentIndex}
              aria-label={`Show image ${idx + 1}`}
              className={`programs-page__carousel-dot${idx === currentIndex ? ' programs-page__carousel-dot--active' : ''}`}
              onClick={() => goTo(idx)}
            />
          ))}
        </div>
      )}
    </div>
  );
}

function EventStory({ event, images }) {
  const category = categoryMeta[event.category] || categoryMeta.rural;
  const [primaryMetric, secondaryMetric, tertiaryMetric] = event.metrics;
  const remainingMetrics = event.metrics.slice(3, 6);

  return (
    <motion.article
      className="programs-page__story"
      whileHover={{ y: -4 }}
      transition={{ type: 'spring', stiffness: 260, damping: 22 }}
    >
      <div className="programs-page__story-media">
        <ImageCarousel key={event.id} images={images} title={event.title} variant="story" />
      </div>

      <div className="programs-page__story-body">
        <div className="programs-page__story-kicker">
          <span className={`programs-page__story-badge programs-page__story-badge--${category.accent}`}>
            {category.label}
          </span>
          <span>{event.location}</span>
        </div>

        <h3 className="programs-page__story-title">{event.title}</h3>
        <p className="programs-page__story-desc">
          This outreach brought preventive cancer awareness, screening support, and guided follow-up closer to
          the community. The program helped identify risks early and connect participants with the next level of care.
        </p>
        <p className="programs-page__story-metrics">
          <strong>{appendPlusToMetric(primaryMetric.value)}</strong> {primaryMetric.label.toLowerCase()}
          {secondaryMetric ? (
            <>
              {' '}with <strong>{appendPlusToMetric(secondaryMetric.value)}</strong> {secondaryMetric.label.toLowerCase()}
            </>
          ) : null}
          {tertiaryMetric ? (
            <>
              {' '}and <strong>{appendPlusToMetric(tertiaryMetric.value)}</strong> {tertiaryMetric.label.toLowerCase()}
            </>
          ) : null}
          .
        </p>

        {remainingMetrics.length > 0 && (
          <ul className="programs-page__story-notes" aria-label={`${event.title} highlights`}>
            {remainingMetrics.map((metric) => (
              <li key={metric.label}>
                <HiOutlineChevronRight aria-hidden="true" />
                <span>
                  {appendPlusToMetric(metric.value)} {metric.label.toLowerCase()}
                </span>
              </li>
            ))}
          </ul>
        )}
      </div>
    </motion.article>
  );
}

function IntroStat({ value, label }) {
  return (
    <motion.div
      className="programs-page__intro-stat"
      whileHover={{ y: -3 }}
      transition={{ type: 'spring', stiffness: 320, damping: 22 }}
    >
      <p className="programs-page__intro-stat-value">{value}</p>
      <p className="programs-page__intro-stat-label">{label}</p>
    </motion.div>
  );
}

function Pillar({ children }) {
  return (
    <motion.li
      className="programs-page__event-pillars-item"
      whileHover={{ x: 4 }}
      transition={{ type: 'spring', stiffness: 400, damping: 24 }}
    >
      <span className="programs-page__pill-icon" aria-hidden="true">
        <HiOutlineChevronRight />
      </span>
      <p>{children}</p>
    </motion.li>
  );
}

function InitiativeTimelineItem({ initiative, index }) {
  return (
    <AnimateIn delay={index * 0.08} as="article">
      <motion.div
        className="programs-page__initiative-item"
        whileHover={{ x: 4 }}
        transition={{ type: 'spring', stiffness: 300, damping: 26 }}
      >
        <p className="programs-page__initiative-date">{initiative.date}</p>
        <div className="programs-page__initiative-copy">
          <h3>{initiative.title}</h3>
          <p className="programs-page__initiative-venue">{initiative.venue}</p>
          <p>{initiative.description}</p>
        </div>
        <div className="programs-page__initiative-media">
          <ImageCarousel key={initiative.title} images={initiative.images} title={initiative.title} variant="initiative" />
        </div>
      </motion.div>
    </AnimateIn>
  );
}

export default function ProgramsPage() {
  const [activeTab, setActiveTab] = useState('all');
  const { hash } = useLocation();

  useEffect(() => {
    if (!hash) return;
    const id = hash.slice(1);
    const el = document.getElementById(id);
    if (el) {
      setTimeout(() => el.scrollIntoView({ behavior: 'smooth', block: 'start' }), 120);
    }
  }, [hash]);

  const filteredEvents = useMemo(() => {
    if (activeTab === 'all') {
      return events;
    }
    return events.filter((event) => event.category === activeTab);
  }, [activeTab]);

  return (
    <div className="programs-page">
      <PageHero
        title="Preventive Oncology in Action"
        description="A modern event showcase of our screening camps, awareness drives, institutional partnerships, and youth programs that advance early cancer detection and preventive care."
        image={programBG}
        breadcrumbs={[{ label: 'Programs' }]}
      />

      <SponsorScreening />

      <section className="section programs-page__intro-hero">
        <div className="container programs-page__intro-grid">
          <AnimateIn direction="right" className="programs-page__intro-content">
            <div>
              <h2 className="programs-page__intro-title">22 Transformative Camps Across Karnataka</h2>
              <p className="programs-page__intro-lead">
                From rural villages to urban institutions, our screening camps and awareness drives reach communities before cancer does. Each event combines prevention, early detection, and specialist referral to turn awareness into lifesaving action.
              </p>

              <div className="programs-page__intro-highlights">
                <IntroStat value="2,010+" label="Participants screened" />
                <IntroStat value="327" label="Abnormal findings identified" />
                <IntroStat value="185+" label="Referred for advanced care" />
              </div>
            </div>
          </AnimateIn>

          <AnimateIn direction="left" className="programs-page__intro-visual">
            <motion.div
              className="programs-page__intro-image-wrapper"
              whileHover={{ scale: 1.02 }}
              transition={{ duration: 0.35 }}
            >
              <img src={program2} alt="Shobha Trust screening and community outreach event" loading="lazy" />
              <div className="programs-page__intro-image-accent" aria-hidden="true" />
            </motion.div>
          </AnimateIn>
        </div>
      </section>

      <section className="section programs-page__events" id="event-catalog">
        <div className="container">
          <div className="programs-page__events-top">
            <div className="programs-page__events-copy">
              <SectionHeader
                label="Events"
                title="Filter every campaign by audience, location, and community impact"
                description="Quickly discover the camps that matter most to your cause with a responsive, accessible event browser."
                align="left"
              />

              <ul className="programs-page__event-pillars">
                <Pillar>22+ preventive oncology camps across rural, public, and youth audiences.</Pillar>
                <Pillar>Integrated screening, referral, education, and follow-up for real community impact.</Pillar>
                <Pillar>Clear event stories with practical numbers and human-centered visuals.</Pillar>
              </ul>
            </div>

            <AnimateIn direction="left" delay={0.08} className="programs-page__events-collage">
              <div className="programs-page__collage-row">
                <motion.div
                  className="programs-page__collage-item collage-item--tall"
                  whileHover={{ y: -4 }}
                  transition={{ type: 'spring', stiffness: 300, damping: 24 }}
                >
                  <img src={picture27} alt="Rural village screening camp outreach" loading="lazy" />
                  <div className="programs-page__collage-overlay">Rural outreach in action</div>
                </motion.div>
                <motion.div
                  className="programs-page__collage-item collage-item--short"
                  whileHover={{ y: -4 }}
                  transition={{ type: 'spring', stiffness: 300, damping: 24 }}
                >
                  <img src={picture76} alt="Community cancer awareness walkathon" loading="lazy" />
                  <div className="programs-page__collage-overlay">Community screening & education</div>
                </motion.div>
              </div>
              <motion.div
                className="programs-page__collage-item collage-item--wide"
                whileHover={{ y: -4 }}
                transition={{ type: 'spring', stiffness: 300, damping: 24 }}
              >
                <img src={picture86} alt="CME oncology education and partnership event" loading="lazy" />
                <div className="programs-page__collage-overlay">Partner outreach and follow-up</div>
              </motion.div>
            </AnimateIn>
          </div>

          <div className="programs-page__tabs" role="tablist" aria-label="Event categories">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={activeTab === tab.id}
                className={`programs-page__tab${activeTab === tab.id ? ' programs-page__tab--active' : ''}`}
                onClick={() => setActiveTab(tab.id)}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="programs-page__stories">
            {filteredEvents.map((event, storyIndex) => {
              const eventIndex = events.findIndex((item) => item.id === event.id);
              return (
                <AnimateIn key={event.id} delay={storyIndex * 0.04}>
                  <EventStory
                    event={event}
                    images={eventCarouselImages[eventIndex] ?? []}
                  />
                </AnimateIn>
              );
            })}
          </div>

          <AnimateIn delay={0.1}>
            <motion.div
              className="programs-page__cta-row"
              whileHover={{ y: -3 }}
              transition={{ type: 'spring', stiffness: 280, damping: 24 }}
            >
            <div className="programs-page__cta-copy">
              <h2>Support preventive oncology outreach across Karnataka.</h2>
              <p>
                Your contribution helps us reach more communities with screening, awareness, and specialist referral — turning prevention into lifesaving action.
              </p>
            </div>
            <div className="programs-page__cta-actions">
              <Button to="/donate" variant="primary" size="lg" className="programs-page__btn-donate">
                Donate
              </Button>
              <Button to="/contact" variant="outline" size="lg">
                Connect Now
              </Button>
            </div>
            </motion.div>
          </AnimateIn>
        </div>
      </section>

      <section className="section section--alt programs-page__initiatives">
        <div className="container">
          <SectionHeader
            label="Major Initiatives"
            title="Special campaigns and flagship outreach activations"
            description="These programs highlight our strategic events, community partnerships, and innovation in preventive oncology education."
            align="center"
            light
          />

          <div className="programs-page__initiative-timeline">
            {initiatives.map((initiative, index) => (
              <InitiativeTimelineItem key={initiative.title} initiative={initiative} index={index} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
