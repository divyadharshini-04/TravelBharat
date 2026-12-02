import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Mail, 
  PhoneCall, 
  MapPin, 
  Send, 
  CheckCircle2, 
  Clock, 
  AlertCircle, 
  RotateCcw,
  Sparkles
} from 'lucide-react';
import './ContactSection.css';

const ContactSection = () => {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    subject: '',
    message: ''
  });

  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedData, setSubmittedData] = useState(null);

  // Field validation logic
  const validateField = (name, value) => {
    let error = '';
    const trimmed = value.trim();

    if (name === 'fullName') {
      if (!trimmed) {
        error = 'Full name is required';
      } else if (trimmed.length < 2) {
        error = 'Please enter at least 2 characters';
      }
    } else if (name === 'email') {
      if (!trimmed) {
        error = 'Email address is required';
      } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
        error = 'Please enter a valid email address';
      }
    } else if (name === 'subject') {
      if (!trimmed) {
        error = 'Subject is required';
      } else if (trimmed.length < 3) {
        error = 'Subject must be at least 3 characters';
      }
    } else if (name === 'message') {
      if (!trimmed) {
        error = 'Message cannot be empty';
      } else if (trimmed.length < 10) {
        error = 'Please provide at least 10 characters';
      }
    }

    return error;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));

    // If already touched, validate on keystroke
    if (touched[name]) {
      const err = validateField(name, value);
      setErrors((prev) => ({ ...prev, [name]: err }));
    }
  };

  const handleBlur = (e) => {
    const { name, value } = e.target;
    setTouched((prev) => ({ ...prev, [name]: true }));
    const err = validateField(name, value);
    setErrors((prev) => ({ ...prev, [name]: err }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const allTouched = {
      fullName: true,
      email: true,
      subject: true,
      message: true
    };
    setTouched(allTouched);

    const newErrors = {
      fullName: validateField('fullName', formData.fullName),
      email: validateField('email', formData.email),
      subject: validateField('subject', formData.subject),
      message: validateField('message', formData.message)
    };

    setErrors(newErrors);

    const hasErrors = Object.values(newErrors).some(Boolean);
    if (hasErrors) return;

    // Simulate clean frontend submission state
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmittedData({
        ...formData,
        submittedAt: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      });
    }, 450);
  };

  const handleReset = () => {
    setFormData({
      fullName: '',
      email: '',
      subject: '',
      message: ''
    });
    setErrors({});
    setTouched({});
    setSubmittedData(null);
  };

  return (
    <section className="tb-contact-section" id="contact" aria-labelledby="contact-heading">
      <div className="tb-contact-container">
        <div className="tb-contact-grid">
          {/* ==================== LEFT COLUMN: CONTACT INFORMATION ==================== */}
          <motion.div 
            className="tb-contact-left"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.45, ease: 'easeOut' }}
          >
            <div className="contact-eyebrow-badge">
              <span className="eyebrow-text">Contact</span>
            </div>

            <h2 id="contact-heading" className="contact-heading">
              Get in touch with our travel desk
            </h2>

            <p className="contact-description">
              Questions about routes, seasonal timing, or state guides? Write to us or reach the 24x7 tourist helpline.
            </p>

            {/* Contact Information Cards */}
            <div className="contact-cards-stack">
              {/* Card 1: Email */}
              <a 
                href="mailto:contact@travelbharat.gov.in" 
                className="contact-info-card"
                title="Email TravelBharat"
              >
                <div className="contact-card-icon-box">
                  <Mail size={20} className="contact-icon" />
                </div>
                <div className="contact-card-details">
                  <span className="contact-card-label">Email</span>
                  <span className="contact-card-value">contact@travelbharat.gov.in</span>
                  <span className="contact-card-sub">Replies within 1–2 business days</span>
                </div>
              </a>

              {/* Card 2: Tourist Assistance */}
              <a 
                href="tel:1363" 
                className="contact-info-card"
                title="Call 24x7 Tourist Helpline"
              >
                <div className="contact-card-icon-box">
                  <PhoneCall size={20} className="contact-icon" />
                </div>
                <div className="contact-card-details">
                  <span className="contact-card-label">Tourist Helpline</span>
                  <span className="contact-card-value">1363 (24x7 Toll Free)</span>
                  <span className="contact-card-sub">Support available in 12 languages</span>
                </div>
              </a>

              {/* Card 3: General Enquiries */}
              <div className="contact-info-card general-enquiries-card">
                <div className="contact-card-icon-box">
                  <MapPin size={20} className="contact-icon" />
                </div>
                <div className="contact-card-details">
                  <span className="contact-card-label">Office</span>
                  <span className="contact-card-value">Tourism Facilitation Desk</span>
                  <span className="contact-card-sub">Transport Bhawan, 1 Parliament Street, New Delhi 110001</span>
                </div>
              </div>
            </div>

            {/* Assistance Badge */}
            <div className="contact-trust-pill">
              <Clock size={15} className="trust-icon" />
              <span>Mon–Fri, 9:30 AM – 6:00 PM IST</span>
            </div>
          </motion.div>

          {/* ==================== RIGHT COLUMN: CONTACT FORM ==================== */}
          <motion.div 
            className="tb-contact-right"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.5, delay: 0.08, ease: 'easeOut' }}
          >
            <div className="contact-form-card">
              {!submittedData ? (
                <>
                  <div className="form-card-header">
                    <h3 className="form-card-title">Send a message</h3>
                    <p className="form-card-subtitle">
                      Share your destination or itinerary questions below.
                    </p>
                  </div>

                  <form className="contact-form" onSubmit={handleSubmit} noValidate>
                    {/* Full Name */}
                    <div className={`form-group ${errors.fullName && touched.fullName ? 'has-error' : ''}`}>
                      <label htmlFor="contact-fullName" className="form-label">
                        Full Name <span className="required-star">*</span>
                      </label>
                      <input
                        type="text"
                        id="contact-fullName"
                        name="fullName"
                        value={formData.fullName}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        placeholder="e.g. Aarav Sharma"
                        className="form-input"
                        autoComplete="name"
                      />
                      {errors.fullName && touched.fullName && (
                        <div className="form-error-msg" role="alert">
                          <AlertCircle size={13} />
                          <span>{errors.fullName}</span>
                        </div>
                      )}
                    </div>

                    {/* Email Address */}
                    <div className={`form-group ${errors.email && touched.email ? 'has-error' : ''}`}>
                      <label htmlFor="contact-email" className="form-label">
                        Email Address <span className="required-star">*</span>
                      </label>
                      <input
                        type="email"
                        id="contact-email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        placeholder="e.g. aarav.sharma@example.com"
                        className="form-input"
                        autoComplete="email"
                      />
                      {errors.email && touched.email && (
                        <div className="form-error-msg" role="alert">
                          <AlertCircle size={13} />
                          <span>{errors.email}</span>
                        </div>
                      )}
                    </div>

                    {/* Subject */}
                    <div className={`form-group ${errors.subject && touched.subject ? 'has-error' : ''}`}>
                      <label htmlFor="contact-subject" className="form-label">
                        Subject <span className="required-star">*</span>
                      </label>
                      <input
                        type="text"
                        id="contact-subject"
                        name="subject"
                        value={formData.subject}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        placeholder="e.g. Itinerary planning for Meghalaya & Assam"
                        className="form-input"
                      />
                      {errors.subject && touched.subject && (
                        <div className="form-error-msg" role="alert">
                          <AlertCircle size={13} />
                          <span>{errors.subject}</span>
                        </div>
                      )}
                    </div>

                    {/* Message */}
                    <div className={`form-group ${errors.message && touched.message ? 'has-error' : ''}`}>
                      <label htmlFor="contact-message" className="form-label">
                        Message <span className="required-star">*</span>
                      </label>
                      <textarea
                        id="contact-message"
                        name="message"
                        rows={4}
                        value={formData.message}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        placeholder="Describe your travel query, questions about destinations, or any assistance you need..."
                        className="form-textarea"
                      />
                      {errors.message && touched.message && (
                        <div className="form-error-msg" role="alert">
                          <AlertCircle size={13} />
                          <span>{errors.message}</span>
                        </div>
                      )}
                    </div>

                    {/* Submit Button */}
                    <button 
                      type="submit" 
                      className="contact-submit-btn"
                      disabled={isSubmitting}
                    >
                      {isSubmitting ? (
                        <span className="submit-spinner-text">Sending...</span>
                      ) : (
                        <>
                          <span>Send Message</span>
                          <Send size={15} className="btn-send-icon" />
                        </>
                      )}
                    </button>
                  </form>
                </>
              ) : (
                /* Honest Frontend Submission Status */
                <motion.div 
                  className="contact-submission-success"
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.35 }}
                >
                  <div className="success-icon-badge">
                    <CheckCircle2 size={36} className="success-check-icon" />
                  </div>

                  <div className="honest-status-tag">
                    <span>Enquiry Recorded (Frontend Mode)</span>
                  </div>

                  <h3 className="success-title">
                    Thank You, {submittedData.fullName}!
                  </h3>

                  <div className="submitted-summary-card">
                    <div className="summary-row">
                      <span className="summary-label">Subject:</span>
                      <span className="summary-value">{submittedData.subject}</span>
                    </div>
                    <div className="summary-row">
                      <span className="summary-label">Contact:</span>
                      <span className="summary-value">{submittedData.email}</span>
                    </div>
                    <div className="summary-row">
                      <span className="summary-label">Recorded At:</span>
                      <span className="summary-value">{submittedData.submittedAt}</span>
                    </div>
                  </div>

                  <p className="honest-notice-text">
                    This is a frontend demonstration portal. No live email or server dispatch 
                    was performed. Your inquiry details have been verified and held in your current 
                    session.
                  </p>

                  <div className="helpline-callout-box">
                    <p className="callout-heading">Need Official Immediate Assistance?</p>
                    <p className="callout-body">
                      Please reach the 24x7 Tourist Helpline directly at{' '}
                      <a href="tel:1363" className="callout-link">1363</a> (toll-free) or email{' '}
                      <a href="mailto:contact@travelbharat.gov.in" className="callout-link">
                        contact@travelbharat.gov.in
                      </a>.
                    </p>
                  </div>

                  <button 
                    type="button" 
                    className="contact-reset-btn"
                    onClick={handleReset}
                  >
                    <RotateCcw size={15} />
                    <span>Send Another Message</span>
                  </button>
                </motion.div>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;