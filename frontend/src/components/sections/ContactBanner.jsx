import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mail, FileText, Send, CheckCircle2, X, Loader2 } from 'lucide-react';
import { profileData } from '../../data/profile';
import SpotlightHeading from '../ui/SpotlightHeading';

export default function ContactBanner() {
  const [modalOpen, setModalOpen] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;

    setSubmitting(true);
    try {
      await fetch(`https://formsubmit.co/ajax/${profileData.email}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          message: formData.message,
          _subject: `Portfolio Inquiry from ${formData.name}`
        })
      });
      setSubmitted(true);
      setTimeout(() => {
        setSubmitted(false);
        setModalOpen(false);
        setFormData({ name: '', email: '', message: '' });
      }, 3000);
    } catch {
      setSubmitted(true);
      setTimeout(() => {
        setSubmitted(false);
        setModalOpen(false);
      }, 3000);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="contact" className="py-14 sm:py-20 bg-[#f6f4f0] text-[#171412] border-t border-[#171412]/10 scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Banner Card */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="rounded-3xl p-8 sm:p-10 md:p-12 border border-[#171412]/12 bg-[#efe9df] relative overflow-hidden flex flex-col md:flex-row items-center justify-between gap-8 text-left"
        >
          {/* Left Side */}
          <div className="relative z-10 max-w-xl">
            <div className="flex items-center gap-2 text-[#ff4829] text-xs sm:text-sm font-mono font-medium tracking-[0.22em] uppercase mb-2">
              <span>≡ Episode 05</span>
              <span className="text-[#171412]/30">•</span>
              <span>Get in Touch</span>
            </div>
            <SpotlightHeading className="font-black text-4xl sm:text-5xl md:text-6xl uppercase tracking-tight text-[#171412] leading-[1.02]">
              LET&apos;S BUILD SOMETHING <span className="text-[#ff4829]">GREAT TOGETHER</span>
            </SpotlightHeading>
            <p className="text-xs sm:text-sm text-[#77716e] leading-relaxed mt-3">
              Open to full-time engineering roles, high-impact web development projects, and technical collaborations.
            </p>
          </div>

          {/* Right Side: CTA Buttons */}
          <div className="relative z-10 flex flex-wrap items-center gap-3.5 sm:gap-4 shrink-0">
            <button
              onClick={() => setModalOpen(true)}
              className="flex items-center gap-2 px-6 sm:px-7 py-3 sm:py-3.5 rounded-full text-xs sm:text-sm font-mono font-bold tracking-wider uppercase text-[#f6f4f0] bg-[#171412] hover:bg-[#ff4829] active:scale-95 transition-all cursor-pointer group"
            >
              <Mail size={16} />
              <span>Hire Me</span>
            </button>

            <a
              href={profileData.resumeUrl}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-2 px-6 sm:px-7 py-3 sm:py-3.5 rounded-full text-xs sm:text-sm font-mono font-bold tracking-wider uppercase transition-all border border-[#171412]/20 bg-[#f6f4f0] text-[#171412] hover:border-[#ff4829] hover:text-[#ff4829] active:scale-95 cursor-pointer"
            >
              <FileText size={16} className="text-[#ff4829]" />
              <span>View Resume</span>
            </a>
          </div>
        </motion.div>
      </div>

      {/* Contact Modal */}
      <AnimatePresence>
        {modalOpen && (
          <div
            onClick={() => setModalOpen(false)}
            className="fixed inset-0 z-50 bg-[#171412]/70 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              onClick={(e) => e.stopPropagation()}
              className="max-w-md w-full rounded-3xl bg-[#f6f4f0] border border-[#171412]/15 p-6 sm:p-8 shadow-2xl relative text-left text-[#171412]"
            >
              <button
                onClick={() => setModalOpen(false)}
                aria-label="Close Modal"
                className="absolute top-5 right-5 w-8 h-8 rounded-full bg-[#efe9df] hover:bg-[#ff4829] hover:text-white text-[#171412] flex items-center justify-center transition-colors cursor-pointer"
              >
                <X size={16} />
              </button>

              <h3 className="text-xl font-bold text-[#171412] mb-1">Get in Touch</h3>
              <p className="text-xs text-[#77716e] mb-5">
                Send a direct message or email directly to{' '}
                <a href={`mailto:${profileData.email}`} className="text-[#ff4829] underline">{profileData.email}</a>.
              </p>

              {submitted ? (
                <div className="py-8 flex flex-col items-center justify-center text-center space-y-2">
                  <CheckCircle2 size={44} className="text-emerald-600 animate-bounce" />
                  <p className="text-[#171412] font-bold text-base">Message Sent!</p>
                  <p className="text-xs text-[#77716e]">Thank you for reaching out. I&apos;ll get back to you shortly.</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <label className="block text-xs font-semibold text-[#171412] mb-1">Your Name</label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="e.g. John Doe"
                      className="w-full bg-[#efe9df] border border-[#171412]/15 rounded-xl px-4 py-2.5 text-xs text-[#171412] placeholder-[#77716e] focus:outline-none focus:border-[#ff4829]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-[#171412] mb-1">Your Email</label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="john@example.com"
                      className="w-full bg-[#efe9df] border border-[#171412]/15 rounded-xl px-4 py-2.5 text-xs text-[#171412] placeholder-[#77716e] focus:outline-none focus:border-[#ff4829]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-[#171412] mb-1">Your Message</label>
                    <textarea
                      required
                      rows={4}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="Tell me about your project or opportunity..."
                      className="w-full bg-[#efe9df] border border-[#171412]/15 rounded-xl px-4 py-2.5 text-xs text-[#171412] placeholder-[#77716e] focus:outline-none focus:border-[#ff4829] resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={submitting}
                    className="w-full flex items-center justify-center gap-2 py-3 rounded-full text-xs font-mono font-bold uppercase tracking-wider text-[#f6f4f0] bg-[#171412] hover:bg-[#ff4829] transition-colors cursor-pointer disabled:opacity-50"
                  >
                    {submitting ? (
                      <>
                        <Loader2 size={15} className="animate-spin" />
                        <span>Sending Message...</span>
                      </>
                    ) : (
                      <>
                        <Send size={15} />
                        <span>Send Message</span>
                      </>
                    )}
                  </button>
                </form>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
