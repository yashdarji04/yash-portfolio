import React, { useEffect, useState } from 'react';
import toast, { Toaster } from 'react-hot-toast';
import { useForm } from 'react-hook-form';
import {
  FaEnvelope,
  FaPhoneAlt,
  FaMapMarkerAlt,
  FaPaperPlane,
  FaArrowDown,
} from 'react-icons/fa';
import { submitContact, getProfile, getSocialLinks } from '../../services/api';
import { Reveal, SpotlightCard, getSocialIcon, getSafeHref } from './MotionPrimitives';
import '../../styles/portfolio.css';

const FALLBACK_SOCIALS = [
  { _id: 'cs1', platform: 'GitHub', url: 'https://github.com/yashdarji04' },
  { _id: 'cs2', platform: 'LinkedIn', url: 'https://www.linkedin.com/in/yash-darji-6327822a8/' },
];

const ContactSection = () => {
  const [profile, setProfile] = useState(null);
  const [socials, setSocials] = useState([]);
  const [sending, setSending] = useState(false);
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm();

  useEffect(() => {
    getProfile().then((r) => setProfile(r.data.data)).catch(() => {});
    getSocialLinks()
      .then((r) => {
        const rows = r.data?.data || [];
        setSocials(rows.length ? rows : FALLBACK_SOCIALS);
      })
      .catch(() => setSocials(FALLBACK_SOCIALS));
  }, []);

  const onSubmit = async (data) => {
    setSending(true);
    try {
      const res = await submitContact(data);
      const { emailSent, emailError } = res.data;

      if (emailSent) {
        toast.success(
          'Thank you for contacting me! Your message has been received and a confirmation email has been sent to your email address.',
          { duration: 6000 }
        );
      } else if (emailError) {
        toast.success(
          'Your message was received, but we could not send the confirmation email. Please try again later.',
          { duration: 6000 }
        );
      } else {
        toast.success('Thank you for contacting me! Your message has been received.', {
          duration: 5000,
        });
      }
      reset();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to send message. Please try again.');
    } finally {
      setSending(false);
    }
  };

  return (
    <>
      <Toaster position="top-right" toastOptions={{ duration: 5000 }} />
      <section className="pf-contact section" id="contact">
        <div className="container">
          <Reveal>
            <div className="pf-cta-banner">
              <div>
                <h2>
                  Let&apos;s work <span className="text-gradient-animated">together</span>
                </h2>
                <p>
                  Want to discuss an opportunity to build something exceptional? I&apos;m ready when you are.
                </p>
              </div>
              <a href="#contact-form" className="btn btn-primary btn-shimmer">
                <FaArrowDown /> Start a Conversation
              </a>
            </div>
          </Reveal>

          <div className="pf-contact-grid" id="contact-form">
            <SpotlightCard className="pf-contact-info-card">
              <div>
                <h3>Get In Touch</h3>
                <p>
                  I am currently open to freelance opportunities, frontend &amp; full-stack roles, and collaborative projects. Reach out directly or fill out the form.
                </p>

                <div className="pf-contact-items">
                  <div className="pf-contact-item">
                    <div className="pf-contact-item-icon">
                      <FaEnvelope />
                    </div>
                    <div className="pf-contact-item-text">
                      <div className="label">Direct Email</div>
                      <div className="value">{profile?.email || 'yashdarji7013@gmail.com'}</div>
                    </div>
                  </div>
                  <div className="pf-contact-item">
                    <div className="pf-contact-item-icon">
                      <FaPhoneAlt />
                    </div>
                    <div className="pf-contact-item-text">
                      <div className="label">Phone / WhatsApp</div>
                      <div className="value">{profile?.phone || '+91 8490028538'}</div>
                    </div>
                  </div>
                  <div className="pf-contact-item">
                    <div className="pf-contact-item-icon">
                      <FaMapMarkerAlt />
                    </div>
                    <div className="pf-contact-item-text">
                      <div className="label">Location</div>
                      <div className="value">{profile?.location || 'Ahmedabad, Gujarat'}</div>
                    </div>
                  </div>
                </div>
              </div>

              {socials.length > 0 && (
                <div className="pf-hero-socials">
                  {socials.map((s) => (
                    <a
                      key={s._id}
                      href={getSafeHref(s.url)}
                      target="_blank"
                      rel="noreferrer"
                      className="pf-social-pill"
                      title={s.platform}
                    >
                      {getSocialIcon(s.platform)}
                    </a>
                  ))}
                </div>
              )}
            </SpotlightCard>

            <SpotlightCard delay={0.08}>
              <form className="pf-contact-form" onSubmit={handleSubmit(onSubmit)}>
                <div className="pf-form-row">
                  <div className="pf-form-group">
                    <label>Your Name *</label>
                    <input
                      {...register('name', { required: 'Name is required' })}
                      placeholder="e.g. John Doe"
                    />
                    {errors.name && <div className="pf-form-error">{errors.name.message}</div>}
                  </div>
                  <div className="pf-form-group">
                    <label>Your Email *</label>
                    <input
                      {...register('email', {
                        required: 'Email is required',
                        pattern: { value: /^\S+@\S+$/i, message: 'Invalid email address' },
                      })}
                      placeholder="e.g. john@example.com"
                    />
                    {errors.email && <div className="pf-form-error">{errors.email.message}</div>}
                  </div>
                </div>
                <div className="pf-form-group">
                  <label>Subject *</label>
                  <input
                    {...register('subject', { required: 'Subject is required' })}
                    placeholder="Project Inquiry / Opportunity"
                  />
                  {errors.subject && <div className="pf-form-error">{errors.subject.message}</div>}
                </div>
                <div className="pf-form-group">
                  <label>Message *</label>
                  <textarea
                    {...register('message', {
                      required: 'Message is required',
                      minLength: { value: 10, message: 'Minimum 10 characters required' },
                    })}
                    placeholder="Tell me about your project goals, timelines, or questions..."
                  />
                  {errors.message && <div className="pf-form-error">{errors.message.message}</div>}
                </div>
                <button
                  type="submit"
                  className="btn btn-primary pf-form-submit"
                  disabled={sending}
                >
                  {sending ? (
                    'Sending...'
                  ) : (
                    <>
                      <FaPaperPlane /> Send Message
                    </>
                  )}
                </button>
              </form>
            </SpotlightCard>
          </div>
        </div>
      </section>
    </>
  );
};

export default ContactSection;
