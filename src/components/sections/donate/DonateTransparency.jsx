import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import {
  HiDocumentText,
  HiEye,
  HiDownload,
  HiLockClosed,
  HiShieldCheck,
  HiCheckCircle,
} from 'react-icons/hi';
import SectionHeader from '../../ui/SectionHeader';
import './DonateTransparency.css';

// All PDFs served as static assets from /public/documents
const documents = [
  {
    id: '80g',
    title: '80G Certificate',
    description: 'Income tax exemption certificate enabling donors to claim deductions under Section 80G.',
    file: '/documents/80g-certificate.pdf',
    available: true,
    accent: '#c0457a',
    accentGrad: 'linear-gradient(135deg, #c0457a 0%, #e07aa0 100%)',
  },
  {
    id: '12a',
    title: '12A Certificate',
    description: "Permanent tax registration confirming Shobha Trust's status as a registered charitable organisation.",
    file: '/documents/12a-certificate.pdf',
    available: true,
    accent: '#0369a1',
    accentGrad: 'linear-gradient(135deg, #0369a1 0%, #38bdf8 100%)',
  },
  {
    id: 'darpan',
    title: 'Darpan Registration Certificate',
    description: 'NGO Darpan registration by NITI Aayog ensuring government compliance and reporting transparency.',
    file: '/documents/darpan-certificate.pdf',
    available: true,
    accent: '#92400e',
    accentGrad: 'linear-gradient(135deg, #92400e 0%, #f59e0b 100%)',
  },
  {
    id: 'annual-report',
    title: 'Annual Report',
    description: 'Comprehensive annual report covering programs, outreach metrics, financials, and milestones.',
    file: '/documents/annual-report.pdf',
    available: true,
    accent: '#be185d',
    accentGrad: 'linear-gradient(135deg, #be185d 0%, #f472b6 100%)',
  },
];

function DocCard({ doc, index }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-50px' });

  return (
    <motion.article
      ref={ref}
      className={`dt-card${doc.available ? ' dt-card--available' : ' dt-card--soon'}`}
      style={{ '--acc': doc.accent, '--acc-grad': doc.accentGrad }}
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.55, delay: (index % 4) * 0.08, ease: [0.22, 1, 0.36, 1] }}
      whileHover={doc.available ? { y: -6, transition: { duration: 0.25 } } : { y: -3, transition: { duration: 0.25 } }}
    >
      {/* Top gradient bar */}
      <div className="dt-card__bar" />

      {/* Glow effect */}
      <div className="dt-card__glow" aria-hidden="true" />

      {/* Status badge */}
      {doc.available ? (
        <span className="dt-card__badge dt-card__badge--live">
          <HiCheckCircle size={12} aria-hidden="true" />
          Available
        </span>
      ) : (
        <span className="dt-card__badge dt-card__badge--soon">
          <HiLockClosed size={11} aria-hidden="true" />
          Coming Soon
        </span>
      )}

      {/* Icon */}
      <div className="dt-card__icon-wrap" aria-hidden="true">
        <div className="dt-card__icon-bg" />
        <HiDocumentText className="dt-card__icon" />
      </div>

      {/* Content */}
      <div className="dt-card__body">
        <h3 className="dt-card__title">{doc.title}</h3>
        <p className="dt-card__desc">{doc.description}</p>
      </div>

      {/* Actions */}
      <div className="dt-card__actions">
        {doc.available ? (
          <>
            <a
              href={doc.file}
              target="_blank"
              rel="noopener noreferrer"
              className="dt-btn dt-btn--view"
              aria-label={`View ${doc.title}`}
            >
              <HiEye size={15} aria-hidden="true" />
              View
            </a>
            <a
              href={doc.file}
              download
              className="dt-btn dt-btn--download"
              aria-label={`Download ${doc.title}`}
            >
              <HiDownload size={15} aria-hidden="true" />
              Download
            </a>
          </>
        ) : (
          <>
            <span className="dt-btn dt-btn--disabled" aria-disabled="true">
              <HiEye size={15} aria-hidden="true" />
              View
            </span>
            <span className="dt-btn dt-btn--disabled" aria-disabled="true">
              <HiDownload size={15} aria-hidden="true" />
              Download
            </span>
          </>
        )}
      </div>
    </motion.article>
  );
}

export default function DonateTransparency() {
  return (
    <section className="dt-section" id="transparency">
      {/* Background decorative blobs */}
      <div className="dt-blob dt-blob--1" aria-hidden="true" />
      <div className="dt-blob dt-blob--2" aria-hidden="true" />
      <div className="dt-blob dt-blob--3" aria-hidden="true" />

      <div className="container dt-inner">

        <SectionHeader
          label="Financial Transparency"
          title="Complete accountability, always"
          description="At Shobha Trust, every rupee is accounted for. Access our compliance certificates, audited reports, and official registrations — because trust is earned through openness."
          align="center"
        />

        {/* Trust strip */}
        <motion.div
          className="dt-trust-strip"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.15 }}
        >
          <span className="dt-trust-item">
            <HiShieldCheck size={16} aria-hidden="true" />
            80G &amp; 12A Registered
          </span>
          <span className="dt-trust-sep" aria-hidden="true" />
          <span className="dt-trust-item">
            <HiShieldCheck size={16} aria-hidden="true" />
            NITI Aayog Darpan Verified
          </span>
          <span className="dt-trust-sep" aria-hidden="true" />
          <span className="dt-trust-item">
            <HiShieldCheck size={16} aria-hidden="true" />
            CSR Eligible Organisation
          </span>
          <span className="dt-trust-sep" aria-hidden="true" />
          <span className="dt-trust-item">
            <HiShieldCheck size={16} aria-hidden="true" />
            Independently Audited
          </span>
        </motion.div>

        {/* Document grid */}
        <div className="dt-grid">
          {documents.map((doc, i) => (
            <DocCard key={doc.id} doc={doc} index={i} />
          ))}
        </div>

        {/* Footer note */}
        <motion.p
          className="dt-footnote"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
        >
          For any queries regarding our compliance documents or financials, please{' '}
          <a href="/contact" className="dt-footnote__link">contact us</a>.
        </motion.p>

      </div>
    </section>
  );
}
