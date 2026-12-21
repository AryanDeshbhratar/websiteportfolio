import { useState } from 'react';
import { CheckCircle2, Github, Linkedin, Mail, MapPin } from 'lucide-react';
import { PROFILE_CONFIG } from '../data/portfolioData';

interface ContactSectionProps {
  onResumeClick: () => void;
  onPlaceholderClick: (label: string, configHint: string) => void;
}

interface FormState {
  name: string;
  email: string;
  subject: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

interface StoredSubmission extends FormState {
  submittedAt: string;
}

const STORAGE_KEY = 'aryan_portfolio_inquiries_v1';

export function ContactSection({
  onResumeClick,
  onPlaceholderClick,
}: ContactSectionProps) {
  const [form, setForm] = useState<FormState>({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedRecord, setSubmittedRecord] = useState<StoredSubmission | null>(null);

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (!form.name.trim()) next.name = 'Please enter your name.';
    if (!form.email.trim()) {
      next.email = 'Please enter your email address.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (!form.subject.trim()) next.subject = 'Please add a subject.';
    if (form.message.trim().length < 10) {
      next.message = 'Please enter at least 10 characters.';
    }
    return next;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});
    const record: StoredSubmission = {
      name: form.name.trim(),
      email: form.email.trim(),
      subject: form.subject.trim(),
      message: form.message.trim(),
      submittedAt: new Date().toLocaleDateString('en-IN', {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
      }),
    };

    try {
      const existingRaw = localStorage.getItem(STORAGE_KEY);
      const existing: StoredSubmission[] = existingRaw ? JSON.parse(existingRaw) : [];
      localStorage.setItem(STORAGE_KEY, JSON.stringify([record, ...existing].slice(0, 10)));
    } catch {
      // Ignore storage quota issues
    }

    setSubmittedRecord(record);
    setForm({ name: '', email: '', subject: '', message: '' });
  };

  const handleChange = (field: keyof FormState, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const handleLinkClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    label: string,
    url: string,
    configHint: string
  ) => {
    if (!url.trim()) {
      e.preventDefault();
      onPlaceholderClick(label, configHint);
    }
  };

  const mailtoHref =
    submittedRecord && PROFILE_CONFIG.email.trim()
      ? `mailto:${encodeURIComponent(PROFILE_CONFIG.email.trim())}?subject=${encodeURIComponent(
          submittedRecord.subject
        )}&body=${encodeURIComponent(
          `From: ${submittedRecord.name} (${submittedRecord.email})\n\n${submittedRecord.message}`
        )}`
      : null;

  const inputClass = (hasError?: boolean) =>
    `w-full rounded-md bg-[#11151D] border px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 transition-colors focus:outline-none focus:ring-1 focus:ring-blue-500 ${
      hasError ? 'border-rose-500/80' : 'border-[#1F2633] focus:border-blue-500'
    }`;

  return (
    <section id="contact" className="py-16 sm:py-20 border-t border-[#1F2633]">
      <div className="max-w-5xl mx-auto px-5 sm:px-6">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-12">
          <div className="lg:col-span-5">
            <h2 className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-white">
              Contact
            </h2>
            <p className="text-sm text-slate-400 mt-2 leading-relaxed">
              Available for junior Data Analyst roles, internships, and reporting work.
            </p>

            <div className="mt-6 space-y-3.5 text-sm">
              <a
                href={PROFILE_CONFIG.email ? `mailto:${PROFILE_CONFIG.email}` : '#contact'}
                onClick={(e) =>
                  handleLinkClick(e, 'Email Address', PROFILE_CONFIG.email, 'PROFILE_CONFIG.email')
                }
                className="flex items-center gap-3 text-slate-300 hover:text-white transition-colors"
              >
                <Mail className="w-4 h-4 text-slate-400 shrink-0" aria-hidden="true" />
                <span className="truncate">{PROFILE_CONFIG.email || '[ADD YOUR EMAIL]'}</span>
              </a>

              <a
                href={PROFILE_CONFIG.linkedinUrl || '#contact'}
                target={PROFILE_CONFIG.linkedinUrl ? '_blank' : undefined}
                rel={PROFILE_CONFIG.linkedinUrl ? 'noopener noreferrer' : undefined}
                onClick={(e) =>
                  handleLinkClick(
                    e,
                    'LinkedIn Profile',
                    PROFILE_CONFIG.linkedinUrl,
                    'PROFILE_CONFIG.linkedinUrl'
                  )
                }
                className="flex items-center gap-3 text-slate-300 hover:text-white transition-colors"
              >
                <Linkedin className="w-4 h-4 text-slate-400 shrink-0" aria-hidden="true" />
                <span className="truncate">
                  {PROFILE_CONFIG.linkedinUrl || '[ADD YOUR LINKEDIN URL]'}
                </span>
              </a>

              <a
                href={PROFILE_CONFIG.githubUrl || '#contact'}
                target={PROFILE_CONFIG.githubUrl ? '_blank' : undefined}
                rel={PROFILE_CONFIG.githubUrl ? 'noopener noreferrer' : undefined}
                onClick={(e) =>
                  handleLinkClick(
                    e,
                    'GitHub Profile',
                    PROFILE_CONFIG.githubUrl,
                    'PROFILE_CONFIG.githubUrl'
                  )
                }
                className="flex items-center gap-3 text-slate-300 hover:text-white transition-colors"
              >
                <Github className="w-4 h-4 text-slate-400 shrink-0" aria-hidden="true" />
                <span className="truncate">
                  {PROFILE_CONFIG.githubUrl || '[ADD YOUR GITHUB URL]'}
                </span>
              </a>

              <div className="flex items-center gap-3 text-slate-400">
                <MapPin className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>{PROFILE_CONFIG.location}</span>
              </div>
            </div>

            <button
              type="button"
              onClick={onResumeClick}
              className="mt-7 inline-flex items-center px-4 py-2 text-xs font-medium text-slate-200 bg-[#11151D] hover:bg-[#181E29] border border-[#1F2633] rounded-md transition-colors cursor-pointer"
            >
              Download Resume (PDF)
            </button>
          </div>

          <div className="lg:col-span-7">
            {submittedRecord && (
              <div
                role="status"
                className="mb-5 rounded-md bg-blue-500/10 border border-blue-500/30 p-4 flex items-start gap-3 text-sm text-slate-200"
              >
                <CheckCircle2 className="w-4 h-4 text-blue-400 shrink-0 mt-0.5" aria-hidden="true" />
                <div className="space-y-1">
                  <p className="font-medium text-white">
                    Message saved for {submittedRecord.name}.
                  </p>
                  <div className="flex items-center gap-4 text-xs">
                    {mailtoHref && (
                      <a href={mailtoHref} className="text-blue-400 hover:text-blue-300 underline">
                        Open in email app
                      </a>
                    )}
                    <button
                      type="button"
                      onClick={() => setSubmittedRecord(null)}
                      className="text-slate-400 hover:text-white cursor-pointer"
                    >
                      Dismiss
                    </button>
                  </div>
                </div>
              </div>
            )}

            <form onSubmit={handleSubmit} noValidate className="space-y-4">
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="contact-name" className="block text-xs text-slate-400 mb-1.5">
                    Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    value={form.name}
                    onChange={(e) => handleChange('name', e.target.value)}
                    placeholder="Your name"
                    className={inputClass(Boolean(errors.name))}
                  />
                  {errors.name && <p className="mt-1 text-xs text-rose-400">{errors.name}</p>}
                </div>

                <div>
                  <label htmlFor="contact-email" className="block text-xs text-slate-400 mb-1.5">
                    Email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    value={form.email}
                    onChange={(e) => handleChange('email', e.target.value)}
                    placeholder="you@company.com"
                    className={inputClass(Boolean(errors.email))}
                  />
                  {errors.email && <p className="mt-1 text-xs text-rose-400">{errors.email}</p>}
                </div>
              </div>

              <div>
                <label htmlFor="contact-subject" className="block text-xs text-slate-400 mb-1.5">
                  Subject
                </label>
                <input
                  id="contact-subject"
                  type="text"
                  value={form.subject}
                  onChange={(e) => handleChange('subject', e.target.value)}
                  placeholder="Role or project inquiry"
                  className={inputClass(Boolean(errors.subject))}
                />
                {errors.subject && <p className="mt-1 text-xs text-rose-400">{errors.subject}</p>}
              </div>

              <div>
                <label htmlFor="contact-message" className="block text-xs text-slate-400 mb-1.5">
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  value={form.message}
                  onChange={(e) => handleChange('message', e.target.value)}
                  placeholder="Write your message..."
                  className={`${inputClass(Boolean(errors.message))} resize-y`}
                />
                {errors.message && <p className="mt-1 text-xs text-rose-400">{errors.message}</p>}
              </div>

              <button
                type="submit"
                className="px-5 py-2.5 text-sm font-medium text-white bg-blue-600 hover:bg-blue-500 rounded-md transition-colors cursor-pointer"
              >
                Send Message
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
