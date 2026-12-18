import React, { useEffect, useState } from 'react';
import PropTypes from 'prop-types';
import { Fade } from 'react-awesome-reveal';
import Header from './Header';
import endpoints from '../constants/endpoints';
import FallbackSpinner from './FallbackSpinner';
import '../css/contact.css';

const initialForm = {
  name: '',
  email: '',
  subject: '',
  message: '',
};

function Contact({ header }) {
  const [data, setData] = useState(null);
  const [form, setForm] = useState(initialForm);
  const [status, setStatus] = useState({ type: 'idle', message: '' });
  const [copiedField, setCopiedField] = useState('');

  useEffect(() => {
    fetch(endpoints.contact, {
      method: 'GET',
    })
      .then((res) => res.json())
      .then((res) => setData(res))
      .catch((err) => err);
  }, []);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (status.type !== 'idle') {
      setStatus({ type: 'idle', message: '' });
    }
  };

  const handleCopyEmail = async (emailValue, fieldKey) => {
    if (!emailValue || !navigator?.clipboard) return;
    try {
      await navigator.clipboard.writeText(emailValue);
      setCopiedField(fieldKey);
      setTimeout(() => setCopiedField(''), 2500);
    } catch (e) {
      setCopiedField('');
    }
  };

  const buildMailtoHref = () => {
    const recipient = data?.email || 'sriarjun185@gmail.com';
    const subjectText = form.subject.trim() || 'Portfolio Inquiry';
    const bodyText = `Hi Sriarjun,\n\n${form.message.trim()}\n\nFrom: ${form.name.trim()} (${form.email.trim()})`;
    return `mailto:${recipient}?subject=${encodeURIComponent(subjectText)}&body=${encodeURIComponent(bodyText)}`;
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (!form.name.trim() || !form.email.trim() || !form.subject.trim() || !form.message.trim()) {
      setStatus({
        type: 'error',
        message: 'Please fill out your name, email, subject, and message before submitting.',
      });
      return;
    }

    const endpoint = data?.formspreeEndpoint?.trim();
    if (!endpoint) {
      setStatus({
        type: 'unconfigured',
        message: data?.integrationNote
          || 'No backend email service is configured yet. Use the "Open in Email App" button below to send your message directly.',
      });
      return;
    }

    setStatus({ type: 'submitting', message: 'Sending your message...' });
    try {
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify(form),
      });

      if (!response.ok) {
        throw new Error('Failed to submit form');
      }

      setForm(initialForm);
      setStatus({
        type: 'success',
        message: 'Thank you! Your message has been sent.',
      });
    } catch (err) {
      setStatus({
        type: 'error',
        message: 'Unable to send via the form service right now. Please use the email button below instead.',
      });
    }
  };

  return (
    <>
      <Header title={header} />
      {data ? (
        <div className="section-content-container">
          <Fade triggerOnce>
            <div className="bento">
              <div className="tile contact-info-tile span-2">
                <span className="tile-label">Direct Contact</span>
                <h2 className="contact-tile-title">Let&apos;s Connect</h2>
                <p className="contact-intro">{data.intro}</p>

                <div className="contact-meta-block">
                  <span className="contact-meta-label">Professional Email</span>
                  <div className="contact-email-row">
                    <a href={`mailto:${data.email}`} className="contact-email-link">
                      {data.email}
                    </a>
                    <button
                      type="button"
                      className="copy-btn"
                      onClick={() => handleCopyEmail(data.email, 'professional')}
                      aria-label="Copy professional email address"
                    >
                      {copiedField === 'professional' ? 'Copied' : 'Copy'}
                    </button>
                  </div>
                </div>

                {data.personalEmail && (
                  <div className="contact-meta-block">
                    <span className="contact-meta-label">Personal Email</span>
                    <div className="contact-email-row">
                      <a href={`mailto:${data.personalEmail}`} className="contact-email-link">
                        {data.personalEmail}
                      </a>
                      <button
                        type="button"
                        className="copy-btn"
                        onClick={() => handleCopyEmail(data.personalEmail, 'personal')}
                        aria-label="Copy personal email address"
                      >
                        {copiedField === 'personal' ? 'Copied' : 'Copy'}
                      </button>
                    </div>
                  </div>
                )}

                {data.location && (
                  <div className="contact-meta-block">
                    <span className="contact-meta-label">Location</span>
                    <span className="contact-meta-value">{data.location}</span>
                  </div>
                )}

                <div className="contact-profiles">
                  {data.profiles?.map((profile) => (
                    <a
                      key={profile.name}
                      href={profile.href}
                      target={profile.href.startsWith('mailto:') ? undefined : '_blank'}
                      rel={profile.href.startsWith('mailto:') ? undefined : 'noopener noreferrer'}
                      className="contact-profile-card"
                    >
                      <span className="contact-profile-name">{profile.name}</span>
                      <span className="contact-profile-handle">{profile.handle}</span>
                    </a>
                  ))}
                </div>
              </div>

              <div className="tile contact-form-tile span-4">
                <span className="tile-label">Send a Message</span>
                <h2 className="contact-tile-title">Contact Form</h2>

                <form className="contact-form" onSubmit={handleSubmit} noValidate>
                  <div className="contact-form-row">
                    <div className="contact-field">
                      <label htmlFor="contact-name">Name</label>
                      <input
                        id="contact-name"
                        name="name"
                        type="text"
                        value={form.name}
                        onChange={handleChange}
                        placeholder="Your full name"
                        required
                      />
                    </div>
                    <div className="contact-field">
                      <label htmlFor="contact-email">Email</label>
                      <input
                        id="contact-email"
                        name="email"
                        type="email"
                        value={form.email}
                        onChange={handleChange}
                        placeholder="you@example.com"
                        required
                      />
                    </div>
                  </div>

                  <div className="contact-field">
                    <label htmlFor="contact-subject">Subject</label>
                    <input
                      id="contact-subject"
                      name="subject"
                      type="text"
                      value={form.subject}
                      onChange={handleChange}
                      placeholder="Internship opportunity, project collaboration, etc."
                      required
                    />
                  </div>

                  <div className="contact-field">
                    <label htmlFor="contact-message">Message</label>
                    <textarea
                      id="contact-message"
                      name="message"
                      rows={5}
                      value={form.message}
                      onChange={handleChange}
                      placeholder="Write your message here..."
                      required
                    />
                  </div>

                  {status.type !== 'idle' && (
                    <div
                      className={`contact-status contact-status--${status.type}`}
                      role="status"
                      aria-live="polite"
                    >
                      <p>{status.message}</p>
                      {status.type === 'unconfigured' && (
                        <a
                          href={buildMailtoHref()}
                          className="btn-pill btn-accent contact-mailto-btn"
                        >
                          Open in Email App ↗
                        </a>
                      )}
                    </div>
                  )}

                  <div className="contact-form-actions">
                    <button
                      type="submit"
                      className="btn-pill btn-accent"
                      disabled={status.type === 'submitting'}
                    >
                      {status.type === 'submitting' ? 'Sending...' : 'Send Message'}
                    </button>
                    <a
                      href={buildMailtoHref()}
                      className="btn-pill btn-ghost"
                    >
                      Email Directly
                    </a>
                  </div>
                </form>
              </div>
            </div>
          </Fade>
        </div>
      ) : <FallbackSpinner />}
    </>
  );
}

Contact.propTypes = {
  header: PropTypes.string.isRequired,
};

export default Contact;
