import { useState, type FormEvent } from 'react';
import { motion } from 'framer-motion';
import {
  Check,
  Copy,
  Download,
  Mail,
  MessageCircle,
  Phone,
  Send,
} from 'lucide-react';
import { LinkedInIcon } from './BrandIcons';
import { PROFILE } from '../data/portfolioData';

export function ContactSection() {
  const [name, setName] = useState('');
  const [replyContact, setReplyContact] = useState('');
  const [topic, setTopic] = useState('Performance Marketing / Growth Role');
  const [message, setMessage] = useState('');
  const [copiedField, setCopiedField] = useState<'email' | 'phone' | null>(null);

  const handleCopy = async (value: string, field: 'email' | 'phone') => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(field);
      setTimeout(() => setCopiedField(null), 2000);
    } catch {
      // Clipboard API unavailable
    }
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const subject = encodeURIComponent(`[Portfolio Inquiry] ${topic} — ${name || 'Visitor'}`);
    const body = encodeURIComponent(
      `Hi Sri Vatsa,\n\nName / Company: ${name}\nReply Contact: ${replyContact}\nTopic: ${topic}\n\nMessage:\n${message}`
    );
    window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
  };

  return (
    <section id="contact" className="py-16 sm:py-20">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.5 }}
        className="relative glass-shell rounded-[32px] p-6 sm:p-10 lg:p-12 overflow-hidden"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Left: Headline & Direct Channels */}
          <div className="lg:col-span-5 space-y-6">
            <div className="space-y-3">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#6D28D9]">
                Contact • Conversion Experience
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-[#17153B] leading-tight">
                Let&apos;s Turn Your Next Big Idea Into Growth.
              </h2>
              <p className="text-sm sm:text-base text-[#312E59] leading-relaxed">
                Whether it&apos;s a marketing opportunity, a creative collaboration or a growth
                challenge, let&apos;s connect.
              </p>
            </div>

            <div className="space-y-3">
              {/* Email Card */}
              <div className="glass-panel rounded-2xl p-4 flex items-center justify-between gap-3">
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="flex items-center gap-3 min-w-0 group"
                >
                  <div className="w-10 h-10 rounded-xl bg-[#7C3AED]/15 text-[#6D28D9] flex items-center justify-center shrink-0">
                    <Mail className="w-4 h-4" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-[11px] font-semibold text-[#575384]">Email</p>
                    <p className="text-sm font-bold text-[#17153B] truncate group-hover:text-[#6D28D9] transition-colors">
                      {PROFILE.email}
                    </p>
                  </div>
                </a>
                <button
                  type="button"
                  onClick={() => handleCopy(PROFILE.email, 'email')}
                  aria-label="Copy email address"
                  className="p-2 rounded-xl hover:bg-white/70 text-[#312E59] transition-colors cursor-pointer"
                >
                  {copiedField === 'email' ? (
                    <Check className="w-4 h-4 text-emerald-600" />
                  ) : (
                    <Copy className="w-4 h-4" />
                  )}
                </button>
              </div>

              {/* Phone Card */}
              <div className="glass-panel rounded-2xl p-4 flex items-center justify-between gap-3">
                <a href={`tel:${PROFILE.phoneRaw}`} className="flex items-center gap-3 min-w-0 group">
                  <div className="w-10 h-10 rounded-xl bg-[#06B6D4]/15 text-[#0E7490] flex items-center justify-center shrink-0">
                    <Phone className="w-4 h-4" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-[11px] font-semibold text-[#575384]">Phone</p>
                    <p className="text-sm font-bold text-[#17153B] group-hover:text-[#0E7490] transition-colors">
                      {PROFILE.phone}
                    </p>
                  </div>
                </a>
                <button
                  type="button"
                  onClick={() => handleCopy(PROFILE.phoneRaw, 'phone')}
                  aria-label="Copy phone number"
                  className="p-2 rounded-xl hover:bg-white/70 text-[#312E59] transition-colors cursor-pointer"
                >
                  {copiedField === 'phone' ? (
                    <Check className="w-4 h-4 text-emerald-600" />
                  ) : (
                    <Copy className="w-4 h-4" />
                  )}
                </button>
              </div>
            </div>

            {/* Action Pills */}
            <div className="flex flex-wrap gap-2.5 pt-1">
              <a
                href={`mailto:${PROFILE.email}`}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-[#17153B] text-white text-xs font-semibold hover:bg-[#4C1D95] transition-colors"
              >
                <Mail className="w-3.5 h-3.5" />
                <span>Email Directly</span>
              </a>
              <a
                href={PROFILE.whatsappUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-[#10B981] text-white text-xs font-semibold hover:bg-[#059669] transition-colors"
              >
                <MessageCircle className="w-3.5 h-3.5" />
                <span>WhatsApp</span>
              </a>
              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full glass-panel text-xs font-semibold text-[#17153B] hover:bg-white transition-colors"
              >
                <LinkedInIcon className="w-3.5 h-3.5 text-[#0A66C2]" />
                <span>LinkedIn</span>
              </a>
              <a
                href={PROFILE.resumeUrl}
                download="Sri-Vatsa-G-Resume.pdf"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full glass-panel text-xs font-semibold text-[#4C1D95] hover:bg-white transition-colors"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Resume PDF</span>
              </a>
            </div>
          </div>

          {/* Right: Working Mailto Composer Form */}
          <form
            onSubmit={handleSubmit}
            className="lg:col-span-7 glass-panel rounded-3xl p-6 sm:p-8 space-y-4"
          >
            <div>
              <h3 className="font-display text-xl font-bold text-[#17153B]">
                Compose a Direct Email
              </h3>
              <p className="text-xs text-[#575384] mt-1">
                Submitting opens your default email client pre-filled with your message to{' '}
                {PROFILE.email}.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="senderName" className="block text-xs font-bold text-[#17153B] mb-1.5">
                  Your Name / Company
                </label>
                <input
                  id="senderName"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Priya Sharma (Growth Lead)"
                  className="w-full px-4 py-2.5 rounded-xl bg-white/80 border border-white text-sm text-[#17153B] placeholder:text-[#575384]/60 focus:outline-none focus:ring-2 focus:ring-[#7C3AED]"
                />
              </div>
              <div>
                <label htmlFor="senderContact" className="block text-xs font-bold text-[#17153B] mb-1.5">
                  Your Email or WhatsApp
                </label>
                <input
                  id="senderContact"
                  type="text"
                  required
                  value={replyContact}
                  onChange={(e) => setReplyContact(e.target.value)}
                  placeholder="e.g. priya@company.com"
                  className="w-full px-4 py-2.5 rounded-xl bg-white/80 border border-white text-sm text-[#17153B] placeholder:text-[#575384]/60 focus:outline-none focus:ring-2 focus:ring-[#7C3AED]"
                />
              </div>
            </div>

            <div>
              <label htmlFor="senderTopic" className="block text-xs font-bold text-[#17153B] mb-1.5">
                Topic of Interest
              </label>
              <select
                id="senderTopic"
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl bg-white/80 border border-white text-sm text-[#17153B] focus:outline-none focus:ring-2 focus:ring-[#7C3AED]"
              >
                <option value="Performance Marketing / Growth Role">
                  Performance Marketing / Growth Role
                </option>
                <option value="Business Development / Client Acquisition">
                  Business Development / Client Acquisition
                </option>
                <option value="Technical SEO / Campaign Consultation">
                  Technical SEO / Campaign Consultation
                </option>
                <option value="Creative Collaboration / SriVexa Digital">
                  Creative Collaboration / SriVexa Digital
                </option>
              </select>
            </div>

            <div>
              <label htmlFor="senderMessage" className="block text-xs font-bold text-[#17153B] mb-1.5">
                Message
              </label>
              <textarea
                id="senderMessage"
                rows={4}
                required
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Hi Sri Vatsa, we'd love to discuss..."
                className="w-full px-4 py-2.5 rounded-xl bg-white/80 border border-white text-sm text-[#17153B] placeholder:text-[#575384]/60 focus:outline-none focus:ring-2 focus:ring-[#7C3AED] resize-none"
              />
            </div>

            <button
              type="submit"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-gradient-to-r from-[#17153B] via-[#6D28D9] to-[#EC4899] text-white text-sm font-semibold shadow-lg hover:opacity-95 transition-opacity cursor-pointer"
            >
              <Send className="w-4 h-4" />
              <span>Open Email to Send</span>
            </button>
          </form>
        </div>
      </motion.div>
    </section>
  );
}
