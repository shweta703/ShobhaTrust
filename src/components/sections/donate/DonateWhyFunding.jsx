import { motion } from 'framer-motion';
import { HiCheckCircle } from 'react-icons/hi';
import { donatePage } from '../../../data/content';
import AnimateIn from '../../ui/AnimateIn';
import './DonateWhyFunding.css';

const { whyFunding } = donatePage;

export default function DonateWhyFunding() {
  return (
    <section className="section donate-why" id="why-funding" aria-labelledby="donate-why-heading">
      <div className="donate-why__glow donate-why__glow--1" aria-hidden="true" />
      <div className="donate-why__glow donate-why__glow--2" aria-hidden="true" />

      <div className="container donate-why__inner">
        <AnimateIn>
          <header className="donate-why__header">
            <span className="donate-why__label">{whyFunding.label}</span>
            <h2 className="donate-why__title" id="donate-why-heading">
              Why{' '}
              <span className="donate-why__title-hl">{whyFunding.titleHighlight}</span>{' '}
              Matter
            </h2>
            <p className="donate-why__intro">{whyFunding.intro}</p>
          </header>
        </AnimateIn>

        <ul className="donate-why__grid">
          {whyFunding.points.map((point, i) => (
            <AnimateIn key={point} delay={i * 0.04} as="li" className="donate-why__cell">
              <motion.div
                className="donate-why__card"
                whileHover={{ y: -5 }}
                transition={{ type: 'spring', stiffness: 320, damping: 22 }}
              >
                <span className="donate-why__card-icon" aria-hidden="true">
                  <HiCheckCircle size={20} />
                </span>
                <p>{point}</p>
              </motion.div>
            </AnimateIn>
          ))}
        </ul>

        <AnimateIn delay={0.15}>
          <motion.div
            className="donate-why__commitment"
            whileHover={{ y: -3 }}
            transition={{ type: 'spring', stiffness: 280, damping: 24 }}
          >
            <h3 className="donate-why__commitment-label">{whyFunding.commitment.label}</h3>
            <p className="donate-why__commitment-body">{whyFunding.commitment.body}</p>
            <p className="donate-why__commitment-closing">{whyFunding.commitment.closing}</p>
          </motion.div>
        </AnimateIn>
      </div>
    </section>
  );
}
