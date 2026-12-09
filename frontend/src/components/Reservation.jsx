import { useState } from 'react';
import { timeSlots } from '../data/siteData.js';
import SectionHeading from './SectionHeading.jsx';
import Reveal from './Reveal.jsx';

const initialValues = {
  name: '', email: '', phone: '', date: '', time: '', guests: '2', requests: '',
};
const apiBaseUrl = (import.meta.env.VITE_API_BASE_URL || '').replace(/\/$/, '');

// Local-date string (YYYY-MM-DD) so "today" is correct in the visitor's timezone.
const todayString = () => {
  const d = new Date();
  const pad = (n) => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
};

function validate(v) {
  const e = {};
  if (v.name.trim().length < 2) e.name = 'Please enter your full name.';
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.email.trim())) e.email = 'Please enter a valid email address.';
  const digits = v.phone.replace(/[\s-]/g, '').replace(/^(\+91|91|0)/, '');
  if (!/^[6-9]\d{9}$/.test(digits)) e.phone = 'Enter a valid 10-digit Indian mobile number.';
  if (!v.date) e.date = 'Please choose a date.';
  else if (v.date < todayString()) e.date = 'Please choose today or a future date.';
  if (!v.time) e.time = 'Please select a time.';
  const g = Number(v.guests);
  if (!Number.isInteger(g) || g < 1 || g > 20) e.guests = 'Guests must be between 1 and 20.';
  return e;
}

export default function Reservation() {
  const [values, setValues] = useState(initialValues);
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setValues((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: undefined }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const found = validate(values);
    setErrors(found);
    if (Object.keys(found).length > 0) {
      const first = Object.keys(found)[0];
      document.getElementById(`res-${first}`)?.focus();
      return;
    }
    setIsSubmitting(true);
    setSubmitError('');
    try {
      const response = await fetch(`${apiBaseUrl}/api/reservations`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(values),
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || 'Could not save your reservation. Please try again.');
      setSubmitted(values);
      setValues(initialValues);
    } catch (error) {
      setSubmitError(error.message || 'Could not save your reservation. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const field = (name, label, input, hint) => (
    <div className={`field ${errors[name] ? 'has-error' : ''}`}>
      <label htmlFor={`res-${name}`}>{label}</label>
      {input}
      {errors[name] && <span className="error" id={`res-${name}-error`} role="alert">{errors[name]}</span>}
      {hint && !errors[name] && <span className="hint">{hint}</span>}
    </div>
  );

  const common = (name) => ({
    id: `res-${name}`,
    name,
    value: values[name],
    onChange: handleChange,
    'aria-invalid': errors[name] ? 'true' : 'false',
    'aria-describedby': errors[name] ? `res-${name}-error` : undefined,
  });

  return (
    <section id="reservation" className="section reservation">
      <div className="container reservation-grid">
        <div className="reservation-intro">
          <SectionHeading
            light
            eyebrow="Reservations"
            title="Save a seat at the table."
            subtitle="Choose a date and time and send us a reservation request."
          />
        </div>

        <Reveal className="reservation-card" delay={120}>
          {submitted ? (
            <div className="success" role="status" aria-live="polite">
              <div className="success-icon" aria-hidden="true">✓</div>
              <h3>Thank you, {submitted.name.split(' ')[0]}!</h3>
              <p>
                Your reservation request for <strong>{submitted.guests}</strong>{' '}
                {Number(submitted.guests) === 1 ? 'guest' : 'guests'} on <strong>{submitted.date}</strong> at{' '}
                <strong>{timeSlots.find((t) => t.value === submitted.time)?.label}</strong>. We look forward to welcoming you.
              </p>
              <button type="button" className="btn btn-dark" onClick={() => setSubmitted(null)}>
                Make another reservation
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate>
              <div className="form-grid">
                {field('name', 'Full name', <input type="text" autoComplete="name" {...common('name')} />)}
                {field('email', 'Email', <input type="email" autoComplete="email" {...common('email')} />)}
                {field('phone', 'Phone number', <input type="tel" autoComplete="tel" placeholder="98765 43210" {...common('phone')} />)}
                {field('guests', 'Number of guests', <input type="number" min="1" max="20" {...common('guests')} />)}
                {field('date', 'Date', <input type="date" min={todayString()} {...common('date')} />)}
                {field(
                  'time',
                  'Time',
                  <select {...common('time')}>
                    <option value="">Select a time</option>
                    {timeSlots.map((t) => (
                      <option key={t.value} value={t.value}>{t.label}</option>
                    ))}
                  </select>
                )}
              </div>
              {field(
                'requests',
                'Special requests (optional)',
                <textarea rows="3" placeholder="Allergies, celebrations, seating preferences…" {...common('requests')} />
              )}
              {submitError && <p className="error" role="alert">{submitError}</p>}
              <button type="submit" className="btn btn-dark btn-block" disabled={isSubmitting}>
                {isSubmitting ? 'Submitting…' : 'Submit Reservation'}
              </button>
            </form>
          )}
        </Reveal>
      </div>
    </section>
  );
}
