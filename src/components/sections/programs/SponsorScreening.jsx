import { motion } from 'framer-motion';
import { HiArrowRight, HiCheckCircle } from 'react-icons/hi';
import { Link } from 'react-router-dom';

import img1 from '../../../assets/program_5.webp';
import img2 from '../../../assets/Program_2.webp';
import img3 from '../../../assets/program 8.webp';
import img4 from '../../../assets/Shobha 3.webp';
import img5 from '../../../assets/Hospital_02.webp';

import './SponsorScreening.css';

const tiers = [
  {
    amount: '₹3,000',
    people: 1,
    label: 'Screen 1 Person',
    tag: 'Screen',
    color: 'tier--rose',
    img: img1,
    perks: ['1 full cancer screening', 'Health report included', 'Impact certificate'],
  },
  {
    amount: '₹15,000',
    people: 5,
    label: 'Screen 5 People',
    tag: 'Protect',
    color: 'tier--purple',
    img: img2,
    perks: ['5 full cancer screenings', 'Health reports included', 'Donor acknowledgement'],
  },
  {
    amount: '₹30,000',
    people: 10,
    label: 'Screen 10 People',
    tag: 'Prevent',
    color: 'tier--teal',
    img: img3,
    featured: true,
    perks: ['10 full cancer screenings', 'Health reports included', 'Donor recognition board', 'Social media mention'],
  },
  {
    amount: '₹45,000',
    people: 15,
    label: 'Screen 15 People',
    tag: 'Empower',
    color: 'tier--amber',
    img: img4,
    perks: ['15 full cancer screenings', 'Health reports included', 'Donor recognition board', 'Social media mention'],
  },
  {
    amount: '₹60,000',
    people: 20,
    label: 'Screen 20 People',
    tag: 'Transform',
    color: 'tier--indigo',
    img: img5,
    perks: ['20 full cancer screenings', 'Health reports included', 'Named camp dedication', 'Press coverage eligible'],
  },
];

export default function SponsorScreening() {
  return (
    <section className="section sponsor-screening" id="sponsor-screening">
      <div className="sponsor-screening__bg-blob sponsor-screening__bg-blob--1" aria-hidden="true" />
      <div className="sponsor-screening__bg-blob sponsor-screening__bg-blob--2" aria-hidden="true" />

      <div className="container">
        <motion.div
          className="sponsor-screening__header"
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="sponsor-screening__eyebrow">Sponsor a Screening</span>
          <h2 className="sponsor-screening__title">Your Donation Can Save a Life</h2>
          <p className="sponsor-screening__subtitle">
            This is our strongest fundraising opportunity. Every rupee goes directly toward cancer
            screenings for people who can&apos;t afford them.
          </p>
        </motion.div>

        <div className="sponsor-screening__grid">
          {tiers.map((tier, i) => (
            <motion.div
              key={tier.amount}
              className={`sponsor-tier ${tier.color}${tier.featured ? ' sponsor-tier--featured' : ''}`}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.55, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
              whileHover={{ y: -6 }}
            >
              {tier.featured && (
                <div className="sponsor-tier__featured-ribbon">Most Popular</div>
              )}

              <div className="sponsor-tier__photo">
                <img src={tier.img} alt={tier.label} loading="lazy" />
                <div className="sponsor-tier__photo-overlay" />
                <span className="sponsor-tier__tag">{tier.tag}</span>
              </div>

              <div className="sponsor-tier__body">
                <div className="sponsor-tier__amount">{tier.amount}</div>
                <div className="sponsor-tier__people">
                  <span className="sponsor-tier__people-num">{tier.people}</span>
                  <span className="sponsor-tier__people-label">
                    {tier.people === 1 ? 'person screened' : 'people screened'}
                  </span>
                </div>
                <p className="sponsor-tier__label">{tier.label}</p>

                <ul className="sponsor-tier__perks">
                  {tier.perks.map((perk) => (
                    <li key={perk}>
                      <HiCheckCircle size={15} aria-hidden="true" />
                      {perk}
                    </li>
                  ))}
                </ul>

                <Link
                  to="/donate"
                  className="sponsor-tier__cta"
                  aria-label={`Sponsor ${tier.label}`}
                >
                  Sponsor Now
                  <HiArrowRight size={15} aria-hidden="true" />
                </Link>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.p
          className="sponsor-screening__note"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.4 }}
        >
          All donations are eligible for <strong>80G tax deduction</strong>. You will receive a receipt and an impact report.
        </motion.p>
      </div>
    </section>
  );
}
