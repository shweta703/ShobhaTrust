import { useState } from 'react';
import { motion } from 'framer-motion';
import { volunteerPage } from '../../../data/content';
import { emailjsConfig } from '../../../config/emailjs';
import { sanitizeForm, validateRequired } from '../../../utils/form';
import { getSendFailureMessage, sendEmail } from '../../../utils/sendEmail';
import AnimateIn from '../../ui/AnimateIn';
import SectionHeader from '../../ui/SectionHeader';
import Button from '../../ui/Button';
import './VolunteerForm.css';

const { form } = volunteerPage;

const initialState = {
  name: '',
  email: '',
  phone: '',
  city: '',
  profession: '',
  interest: '',
  availability: '',
};

const REQUIRED_FIELDS = ['name', 'email', 'phone', 'city', 'profession', 'interest', 'availability'];

export default function VolunteerForm() {
  const [formState, setFormState] = useState(initialState);
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});
  const [submitError, setSubmitError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitError('');
    const sanitized = sanitizeForm(formState);
    const nextErrors = validateRequired(sanitized, REQUIRED_FIELDS);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setLoading(true);
    try {
      await sendEmail(emailjsConfig.templates.volunteer, sanitized);
      setSubmitted(true);
      setFormState(initialState);
      setErrors({});
      setTimeout(() => setSubmitted(false), 5000);
    } catch (error) {
      console.error('EmailJS error:', error?.text || error);
      setSubmitError(
        getSendFailureMessage(error, 'Failed to send application. Please try again.'),
      );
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
    <section className="section volunteer-form-section" id="volunteer-form">
      <div className="container volunteer-form-section__wrap">
        <SectionHeader label={form.label} title={form.title} description={form.description} align="center" />

        <AnimateIn>
          <form className="volunteer-form" onSubmit={handleSubmit} noValidate>
            <div className="volunteer-form__row">
              <div className="volunteer-form__field">
                <label htmlFor="vol-name">Full Name</label>
                <input
                  id="vol-name"
                  name="name"
                  type="text"
                  required
                  autoComplete="name"
                  value={formState.name}
                  onChange={handleChange}
                  placeholder="Your full name"
                  aria-invalid={Boolean(errors.name)}
                  aria-describedby={errors.name ? 'vol-name-error' : undefined}
                />
                {errors.name && (
                  <p id="vol-name-error" className="form-field-error" role="alert">
                    {errors.name}
                  </p>
                )}
              </div>
              <div className="volunteer-form__field">
                <label htmlFor="vol-email">Email Address</label>
                <input
                  id="vol-email"
                  name="email"
                  type="email"
                  required
                  autoComplete="email"
                  value={formState.email}
                  onChange={handleChange}
                  placeholder="you@example.com"
                  aria-invalid={Boolean(errors.email)}
                  aria-describedby={errors.email ? 'vol-email-error' : undefined}
                />
                {errors.email && (
                  <p id="vol-email-error" className="form-field-error" role="alert">
                    {errors.email}
                  </p>
                )}
              </div>
            </div>

            <div className="volunteer-form__row">
              <div className="volunteer-form__field">
                <label htmlFor="vol-phone">Phone Number</label>
                <input
                  id="vol-phone"
                  name="phone"
                  type="tel"
                  required
                  autoComplete="tel"
                  value={formState.phone}
                  onChange={handleChange}
                  placeholder="+91 XXXXX XXXXX"
                  aria-invalid={Boolean(errors.phone)}
                  aria-describedby={errors.phone ? 'vol-phone-error' : undefined}
                />
                {errors.phone && (
                  <p id="vol-phone-error" className="form-field-error" role="alert">
                    {errors.phone}
                  </p>
                )}
              </div>
              <div className="volunteer-form__field">
                <label htmlFor="vol-city">City</label>
                <input
                  id="vol-city"
                  name="city"
                  type="text"
                  required
                  autoComplete="address-level2"
                  value={formState.city}
                  onChange={handleChange}
                  placeholder="Your city"
                  aria-invalid={Boolean(errors.city)}
                  aria-describedby={errors.city ? 'vol-city-error' : undefined}
                />
                {errors.city && (
                  <p id="vol-city-error" className="form-field-error" role="alert">
                    {errors.city}
                  </p>
                )}
              </div>
            </div>

            <div className="volunteer-form__field">
              <label htmlFor="vol-profession">Profession / Background</label>
              <input
                id="vol-profession"
                name="profession"
                type="text"
                required
                value={formState.profession}
                onChange={handleChange}
                placeholder="e.g. Student, Healthcare professional, Corporate"
                aria-invalid={Boolean(errors.profession)}
                aria-describedby={errors.profession ? 'vol-profession-error' : undefined}
              />
              {errors.profession && (
                <p id="vol-profession-error" className="form-field-error" role="alert">
                  {errors.profession}
                </p>
              )}
            </div>

            <div className="volunteer-form__row">
              <div className="volunteer-form__field">
                <label htmlFor="vol-interest">Area of Interest</label>
                <select
                  id="vol-interest"
                  name="interest"
                  required
                  value={formState.interest}
                  onChange={handleChange}
                  aria-invalid={Boolean(errors.interest)}
                  aria-describedby={errors.interest ? 'vol-interest-error' : undefined}
                >
                  <option value="" disabled>
                    Select an area
                  </option>
                  {form.interests.map((item) => (
                    <option key={item} value={item}>
                      {item}
                    </option>
                  ))}
                </select>
                {errors.interest && (
                  <p id="vol-interest-error" className="form-field-error" role="alert">
                    {errors.interest}
                  </p>
                )}
              </div>
              <div className="volunteer-form__field">
                <label htmlFor="vol-availability">Availability</label>
                <select
                  id="vol-availability"
                  name="availability"
                  required
                  value={formState.availability}
                  onChange={handleChange}
                  aria-invalid={Boolean(errors.availability)}
                  aria-describedby={errors.availability ? 'vol-availability-error' : undefined}
                >
                  <option value="" disabled>
                    Select availability
                  </option>
                  {form.availability.map((item) => (
                    <option key={item} value={item}>
                      {item}
                    </option>
                  ))}
                </select>
                {errors.availability && (
                  <p id="vol-availability-error" className="form-field-error" role="alert">
                    {errors.availability}
                  </p>
                )}
              </div>
            </div>

            <Button type="submit" variant="primary" size="lg" disabled={loading}>
              {loading ? 'Sending...' : submitted ? 'Application Sent!' : form.submitLabel}
            </Button>

            {submitError && (
              <p className="form-submit-error" role="alert">
                {submitError}
              </p>
            )}

            {submitted && (
              <motion.p
                className="volunteer-form__success"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                role="status"
              >
                {form.successMessage}
              </motion.p>
            )}
          </form>
        </AnimateIn>
      </div>
    </section>
  );
}
