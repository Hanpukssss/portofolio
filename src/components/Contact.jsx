import React, { useState } from 'react';
import { Mail, MapPin, Check, Phone } from 'lucide-react';

export default function Contact() {
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    message: '',
  });
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formState.name || !formState.email || !formState.message) return;

    setIsSubmitting(true);
    setErrorMessage('');

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json"
        },
        body: JSON.stringify({
          access_key: "fcfa254f-7106-4f24-b9c4-52305c77465c",
          name: formState.name,
          email: formState.email,
          message: formState.message,
          subject: `New Portfolio Message from ${formState.name}`
        })
      });

      const data = await response.json();
      if (data.success) {
        setIsSubmitted(true);
      } else {
        setErrorMessage(data.message || 'Gagal mengirim pesan. Silakan coba lagi nanti.');
      }
    } catch (err) {
      setErrorMessage('Terjadi kesalahan koneksi. Silakan periksa jaringan Anda.');
      console.error(err);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleReset = () => {
    setFormState({ name: '', email: '', message: '' });
    setIsSubmitted(false);
    setErrorMessage('');
  };

  return (
    <section className="section contact-section" id="contact">
      <div className="container">
        <div className="contact-layout">
          {/* Left Column: Contact details */}
          <div className="contact-info-column reveal">
            <h2 className="contact-title">
              Let's build something <span className="highlight">together.</span>
            </h2>
            <p className="contact-desc">
              I'm currently available for freelance work and permanent positions. If you have a project in mind, let's talk.
            </p>
            <div className="contact-details">
              <div className="contact-detail-item">
                <div className="contact-detail-icon">
                  <Mail size={18} />
                </div>
                <a
                  href="mailto:reyhanyoga906@gmail.com"
                  className="contact-detail-text"
                  style={{ transition: 'color 0.2s' }}
                  onMouseEnter={(e) => e.currentTarget.style.color = 'var(--accent)'}
                  onMouseLeave={(e) => e.currentTarget.style.color = 'var(--text-primary)'}
                >
                  reyhanyoga906@gmail.com
                </a>
              </div>
              <div className="contact-detail-item">
                <div className="contact-detail-icon">
                  <Phone size={18} />
                </div>
                <a
                  href="tel:+6285818686213"
                  className="contact-detail-text"
                  style={{ transition: 'color 0.2s' }}
                  onMouseEnter={(e) => e.currentTarget.style.color = 'var(--accent)'}
                  onMouseLeave={(e) => e.currentTarget.style.color = 'var(--text-primary)'}
                >
                  +62 858-1868-6213
                </a>
              </div>
              <div className="contact-detail-item">
                <div className="contact-detail-icon">
                  <MapPin size={18} />
                </div>
                <span className="contact-detail-text">Kediri, East Java, Indonesia</span>
              </div>
            </div>
          </div>

          {/* Right Column: Contact form */}
          <div className="contact-form-column reveal delay-2">
            {isSubmitted ? (
              <div className="success-toast">
                <div className="success-icon-container">
                  <Check size={32} />
                </div>
                <h3>Message Sent!</h3>
                <p>Thank you for reaching out, {formState.name}. I'll get back to you shortly.</p>
                <button className="btn-reset" onClick={handleReset}>
                  Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit}>
                <div className="form-group">
                  <label htmlFor="name" className="form-label">
                    Your Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    className="form-input"
                    placeholder="John Doe"
                    required
                    value={formState.name}
                    onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="email" className="form-label">
                    Email Address
                  </label>
                  <input
                    type="email"
                    id="email"
                    className="form-input"
                    placeholder="john@company.com"
                    required
                    value={formState.email}
                    onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="message" className="form-label">
                    Message
                  </label>
                  <input
                    type="text"
                    id="message"
                    className="form-input"
                    placeholder="Tell me about your project..."
                    required
                    value={formState.message}
                    onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                  />
                </div>

                <button
                  type="submit"
                  className="btn-submit"
                  disabled={isSubmitting}
                  style={{ opacity: isSubmitting ? 0.7 : 1, cursor: isSubmitting ? 'not-allowed' : 'pointer' }}
                >
                  {isSubmitting ? 'Sending...' : 'Send Message'}
                </button>
                {errorMessage && (
                  <div style={{ color: '#ff4d4d', fontSize: '13px', marginTop: '12px', fontWeight: '500' }}>
                    {errorMessage}
                  </div>
                )}
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
