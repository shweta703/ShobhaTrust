import { useState } from 'react';
import { motion } from 'framer-motion';
import { HiLocationMarker, HiMail, HiHeart, HiPhone } from 'react-icons/hi';
import { contact, contactPage } from '../../../data/content';
import { emailjsConfig } from '../../../config/emailjs';
import { sanitizeForm, validateRequired } from '../../../utils/form';
import { getSendFailureMessage, sendEmail } from '../../../utils/sendEmail';
import AnimateIn from '../../ui/AnimateIn';
import SectionHeader from '../../ui/SectionHeader';
import Button from '../../ui/Button';
import './ContactMain.css';

const { info, form } = contactPage;

const initialState = {
  name: '',
  email: '',
  phone: '',
  message: '',
};

export default function ContactMain() {
  const [formState, setFormState] = useState(initialState);
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});
  const [submitError, setSubmitError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitError('');
    const sanitized = sanitizeForm(formState);
    const nextErrors = validateRequired(sanitized, ['name', 'email', 'message']);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setLoading(true);
    try {
      await sendEmail(emailjsConfig.templates.contact, sanitized);
      setSubmitted(true);
      setFormState(initialState);
      setErrors({});
      setTimeout(() => setSubmitted(false), 4000);
    } catch (error) {
      console.error('EmailJS error:', error?.text || error);
      setSubmitError(getSendFailureMessage(error, 'Failed to send inquiry. Please try again.'));
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormState((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[name];
        return next;
      });
    }
  };

  return (
    <section className="section section--alt contact-main" id="get-in-touch">
      <div className="container">
        <SectionHeader label={info.label} title={info.title} align="center" />

        <div className="contact-main__grid">
          <AnimateIn direction="left" className="contact-main__info">
            <div className="contact-main__card-wrap">
              <motion.div
                className="contact-main__card"
                whileHover={{ y: -5 }}
                transition={{ type: 'spring', stiffness: 320, damping: 22 }}
              >
              <span className="contact-main__icon" aria-hidden="true">
                <HiLocationMarker size={22} />
              </span>
              <div>
                <h3>{info.visit.title}</h3>
                <p className="contact-main__org">{info.visit.organization}</p>
                <p className="contact-main__premises">{info.visit.premises}</p>
                <address>
                  {info.visit.lines.map((line) => (
                    <span key={line}>{line}</span>
                  ))}
                </address>
              </div>
              </motion.div>
            </div>

            <div className="contact-main__card-wrap">
              <motion.div
                className="contact-main__card"
                whileHover={{ y: -5 }}
                transition={{ type: 'spring', stiffness: 320, damping: 22 }}
              >
              <span className="contact-main__icon" aria-hidden="true">
                <HiMail size={22} />
              </span>
              <div>
                <h3>{info.email.title}</h3>
                <p className="contact-main__muted">{info.email.description}</p>
                <ul className="contact-main__emails">
                  {info.email.addresses.map((addr) => (
                    <li key={addr}>
                      <a href={`mailto:${addr}`}>{addr}</a>
                    </li>
                  ))}
                </ul>
              </div>
              </motion.div>
            </div>

            <div className="contact-main__card-wrap">
              <motion.div
                className="contact-main__card"
                whileHover={{ y: -5 }}
                transition={{ type: 'spring', stiffness: 320, damping: 22 }}
              >
              <span className="contact-main__icon" aria-hidden="true">
                <HiHeart size={22} />
              </span>
              <div>
                <h3>{info.donations.title}</h3>
                <p className="contact-main__muted">{info.donations.description}</p>
              </div>
              </motion.div>
            </div>

            {contact.phone && (
              <div className="contact-main__card-wrap">
                <motion.div
                  className="contact-main__card contact-main__card--compact"
                  whileHover={{ y: -5 }}
                  transition={{ type: 'spring', stiffness: 320, damping: 22 }}
                >
                <span className="contact-main__icon" aria-hidden="true">
                  <HiPhone size={22} />
                </span>
                <div>
                  <h3>Call Us</h3>
                  <a href={`tel:${contact.phone.replace(/\s/g, '')}`}>{contact.phone}</a>
                </div>
                </motion.div>
              </div>
            )}
          </AnimateIn>

          <AnimateIn direction="right" delay={0.1} className="contact-main__form-wrap">
            <motion.form
              className="contact-main__form"
              onSubmit={handleSubmit}
              noValidate
              whileHover={{ y: -3 }}
              transition={{ type: 'spring', stiffness: 300, damping: 24 }}
            >
              <span className="contact-main__form-label">{form.label}</span>
              <h3 className="contact-main__form-title">{form.title}</h3>
              <p className="contact-main__form-desc">{form.description}</p>

              <div className="contact-main__field">
                <label htmlFor="contact-name">Full Name</label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  required
                  autoComplete="name"
                  value={formState.name}
                  onChange={handleChange}
                  placeholder="Your full name"
                  aria-invalid={Boolean(errors.name)}
                  aria-describedby={errors.name ? 'contact-name-error' : undefined}
                />
                {errors.name && (
                  <p id="contact-name-error" className="form-field-error" role="alert">
                    {errors.name}
                  </p>
                )}
              </div>

              <div className="contact-main__field">
                <label htmlFor="contact-email">Email Address</label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  required
                  autoComplete="email"
                  value={formState.email}
                  onChange={handleChange}
                  placeholder="you@example.com"
                  aria-invalid={Boolean(errors.email)}
                  aria-describedby={errors.email ? 'contact-email-error' : undefined}
                />
                {errors.email && (
                  <p id="contact-email-error" className="form-field-error" role="alert">
                    {errors.email}
                  </p>
                )}
              </div>

              <div className="contact-main__field">
                <label htmlFor="contact-phone">Phone Number</label>
                <input
                  id="contact-phone"
                  name="phone"
                  type="tel"
                  autoComplete="tel"
                  value={formState.phone}
                  onChange={handleChange}
                  placeholder="+91 XXXXX XXXXX"
                />
              </div>

              <div className="contact-main__field">
                <label htmlFor="contact-message">Your Message</label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  required
                  value={formState.message}
                  onChange={handleChange}
                  placeholder="How can we help you?"
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? 'contact-message-error' : undefined}
                />
                {errors.message && (
                  <p id="contact-message-error" className="form-field-error" role="alert">
                    {errors.message}
                  </p>
                )}
              </div>

              <Button type="submit" variant="primary" size="lg" disabled={loading}>
                {loading ? 'Sending...' : submitted ? 'Inquiry Sent!' : form.submitLabel}
              </Button>

              {submitError && (
                <p className="form-submit-error" role="alert">
                  {submitError}
                </p>
              )}

              {submitted && (
                <motion.p
                  className="contact-main__success"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  role="status"
                >
                  {form.successMessage}
                </motion.p>
              )}
            </motion.form>
          </AnimateIn>
        </div>
      </div>
    </section>
  );
}
