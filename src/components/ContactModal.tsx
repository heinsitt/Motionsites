import { FormEvent, useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Check, Copy, Send, X } from 'lucide-react';
import { SERVICES } from '../data/portfolio';

interface ContactModalProps {
  isOpen: boolean;
  initialProject?: string;
  onClose: () => void;
}

const EMAIL = 'heinsitttun2002@gmail.com';

export function ContactModal({
  isOpen,
  initialProject = '',
  onClose,
}: ContactModalProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [selectedService, setSelectedService] = useState(SERVICES[0].name);
  const [message, setMessage] = useState('');
  const [copied, setCopied] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (initialProject) {
      setMessage(`Interested in a project similar to ${initialProject}.`);
    }
  }, [initialProject]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;
    setSubmitted(true);
  };

  const handleResetAndClose = () => {
    setSubmitted(false);
    setName('');
    setEmail('');
    setMessage('');
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="contact-modal-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={handleResetAndClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4 sm:p-6"
        >
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.97 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-xl rounded-[32px] border border-[#D7E2EA]/25 bg-[#0C0C0C] p-6 sm:p-8 text-[#D7E2EA]"
          >
            <div className="flex items-start justify-between gap-4 mb-6">
              <div>
                <p className="text-xs uppercase tracking-widest text-[#D7E2EA]/50 mb-1">
                  Start a Conversation
                </p>
                <h2
                  id="contact-modal-title"
                  className="text-2xl sm:text-3xl font-bold uppercase tracking-tight text-[#D7E2EA]"
                >
                  Work With Hein Sitt
                </h2>
              </div>

              <button
                type="button"
                onClick={handleResetAndClose}
                aria-label="Close contact dialog"
                className="p-2.5 rounded-full border border-[#D7E2EA]/20 text-[#D7E2EA] hover:bg-[#D7E2EA]/10 transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 py-3 px-4 mb-6 rounded-2xl border border-[#D7E2EA]/15 bg-[#121215]">
              <a
                href={`mailto:${EMAIL}`}
                className="text-sm sm:text-base text-[#D7E2EA] hover:opacity-80 transition-opacity truncate"
              >
                {EMAIL}
              </a>
              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex items-center gap-2 text-xs uppercase tracking-wider text-[#D7E2EA]/80 hover:text-white transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                {copied ? (
                  <>
                    <Check className="w-4 h-4" />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4" />
                    <span>Copy Email</span>
                  </>
                )}
              </button>
            </div>

            {submitted ? (
              <div className="py-10 text-center flex flex-col items-center gap-4">
                <div className="w-12 h-12 rounded-full border border-[#D7E2EA]/30 flex items-center justify-center">
                  <Check className="w-6 h-6 text-[#D7E2EA]" />
                </div>
                <h3 className="text-xl font-semibold uppercase tracking-wide">
                  Inquiry Prepared
                </h3>
                <p className="text-sm text-[#D7E2EA]/70 max-w-sm leading-relaxed">
                  Thank you, {name}. Your brief for {selectedService} has been
                  noted—reach out directly at {EMAIL} anytime for urgent
                  timelines.
                </p>
                <button
                  type="button"
                  onClick={handleResetAndClose}
                  className="mt-2 px-8 py-3 rounded-full border border-[#D7E2EA] text-xs uppercase tracking-widest hover:bg-[#D7E2EA]/10 transition-colors cursor-pointer"
                >
                  Done
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <label className="flex flex-col gap-1.5 text-xs uppercase tracking-wider text-[#D7E2EA]/70">
                    <span>Name</span>
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Your name"
                      className="w-full rounded-xl border border-[#D7E2EA]/20 bg-[#121215] px-4 py-3 text-sm text-[#D7E2EA] placeholder:text-[#D7E2EA]/35 focus:outline-none focus:border-[#BBCCD7]"
                    />
                  </label>

                  <label className="flex flex-col gap-1.5 text-xs uppercase tracking-wider text-[#D7E2EA]/70">
                    <span>Email</span>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@company.com"
                      className="w-full rounded-xl border border-[#D7E2EA]/20 bg-[#121215] px-4 py-3 text-sm text-[#D7E2EA] placeholder:text-[#D7E2EA]/35 focus:outline-none focus:border-[#BBCCD7]"
                    />
                  </label>
                </div>

                <div className="flex flex-col gap-1.5">
                  <span className="text-xs uppercase tracking-wider text-[#D7E2EA]/70">
                    Service Focus
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {SERVICES.map((service) => {
                      const active = selectedService === service.name;
                      return (
                        <button
                          key={service.number}
                          type="button"
                          onClick={() => setSelectedService(service.name)}
                          className={`px-3.5 py-2 rounded-lg text-xs uppercase tracking-wider transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                            active
                              ? 'bg-[#D7E2EA] text-[#0C0C0C] font-medium'
                              : 'bg-[#141418] text-[#D7E2EA]/75 border border-[#D7E2EA]/15 hover:text-[#D7E2EA]'
                          }`}
                        >
                          {service.name}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <label className="flex flex-col gap-1.5 text-xs uppercase tracking-wider text-[#D7E2EA]/70">
                  <span>Project Brief</span>
                  <textarea
                    required
                    rows={3}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Share your goals, timeline, and scope..."
                    className="w-full rounded-xl border border-[#D7E2EA]/20 bg-[#121215] px-4 py-3 text-sm text-[#D7E2EA] placeholder:text-[#D7E2EA]/35 focus:outline-none focus:border-[#BBCCD7] resize-none"
                  />
                </label>

                <button
                  type="submit"
                  style={{
                    background:
                      'linear-gradient(123deg, #18011F 7%, #B600A8 37%, #7621B0 72%, #BE4C00 100%)',
                    boxShadow:
                      '0px 4px 4px rgba(181, 1, 167, 0.25), 4px 4px 12px #7721B1 inset',
                    outline: '2px solid #FFFFFF',
                    outlineOffset: '-3px',
                  }}
                  className="mt-2 inline-flex items-center justify-center gap-2 rounded-full py-3.5 px-8 text-xs sm:text-sm font-medium uppercase tracking-widest text-white cursor-pointer hover:opacity-95 transition-opacity"
                >
                  <Send className="w-4 h-4" />
                  <span>Send Inquiry</span>
                </button>
              </form>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
