import React, { useState } from 'react';
import { Send, Check, Copy, AlertCircle, Sparkles, Mail } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';

interface FormValues {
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

export const ContactForm: React.FC = () => {
  const [values, setValues] = useState<FormValues>({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [touched, setTouched] = useState<Record<string, boolean>>({});
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [submissionState, setSubmissionState] = useState<'idle' | 'prepared' | 'copied'>('idle');

  const validate = (formValues: FormValues): FormErrors => {
    const errs: FormErrors = {};

    if (!formValues.name.trim()) {
      errs.name = 'Full name is required';
    } else if (formValues.name.trim().length < 2) {
      errs.name = 'Name must be at least 2 characters';
    }

    if (!formValues.email.trim()) {
      errs.email = 'Email address is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formValues.email.trim())) {
      errs.email = 'Please provide a valid email format';
    }

    if (!formValues.subject.trim()) {
      errs.subject = 'Subject line is required';
    } else if (formValues.subject.trim().length < 3) {
      errs.subject = 'Subject must be at least 3 characters';
    }

    if (!formValues.message.trim()) {
      errs.message = 'Message content is required';
    } else if (formValues.message.trim().length < 10) {
      errs.message = 'Please provide at least 10 characters detailing your initiative';
    }

    return errs;
  };

  const handleBlur = (field: keyof FormValues) => {
    setTouched((prev) => ({ ...prev, [field]: true }));
    const currentErrors = validate(values);
    setErrors(currentErrors);
  };

  const handleChange = (field: keyof FormValues, val: string) => {
    setValues((prev) => ({ ...prev, [field]: val }));
    if (touched[field]) {
      const currentErrors = validate({ ...values, [field]: val });
      setErrors(currentErrors);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // Mark all as touched
    setTouched({
      name: true,
      email: true,
      subject: true,
      message: true,
    });

    const validationErrors = validate(values);
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    // Process submission safely with clear user disclosure
    setIsSubmitting(true);

    setTimeout(() => {
      setIsSubmitting(false);
      setSubmissionState('prepared');

      // Construct verified mailto dispatch URL
      const emailRecipient = 'barathrl.ai@gmail.com';
      const encodedSubject = encodeURIComponent(`[Portfolio Inquiry] ${values.subject.trim()}`);
      const encodedBody = encodeURIComponent(
        `Hi Barath,\n\nName: ${values.name.trim()}\nEmail: ${values.email.trim()}\n\nMessage:\n${values.message.trim()}\n\n---\nSent from Barath R L AI Engineer Portfolio`
      );

      // Open user's default email client
      window.location.href = `mailto:${emailRecipient}?subject=${encodedSubject}&body=${encodedBody}`;
    }, 450);
  };

  const handleCopyFormattedDraft = () => {
    const formattedDraft = `Subject: [Portfolio Inquiry] ${values.subject.trim()}\nTo: barathrl.ai@gmail.com\nFrom: ${values.name.trim()} (${values.email.trim()})\n\n${values.message.trim()}`;
    navigator.clipboard.writeText(formattedDraft);
    setSubmissionState('copied');
    setTimeout(() => setSubmissionState('prepared'), 3000);
  };

  return (
    <div className="w-full rounded-2xl border border-white/10 bg-[#060911] p-6 sm:p-8 md:p-10 shadow-2xl space-y-6">
      <div className="border-b border-white/[0.08] pb-5">
        <div className="flex items-center gap-2 font-mono text-xs text-cyan-400 mb-1">
          <Sparkles className="w-3.5 h-3.5" />
          <span>TRANSMIT DIRECT INQUIRY // VERIFIED CHANNEL</span>
        </div>
        <h4 className="font-display text-xl sm:text-2xl font-bold text-white">
          Send a Direct Message
        </h4>
        <p className="text-slate-400 text-xs sm:text-sm font-sans mt-1">
          Inquire regarding autonomous AI systems, production LLM integration, or contract collaborations.
        </p>
      </div>

      <form onSubmit={handleSubmit} noValidate className="space-y-5">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          {/* Name Field */}
          <div className="space-y-1.5">
            <label
              htmlFor="contact-name"
              className="block font-mono text-xs text-slate-300 uppercase tracking-wider"
            >
              Your Name <span className="text-cyan-400">*</span>
            </label>
            <input
              id="contact-name"
              type="text"
              value={values.name}
              onChange={(e) => handleChange('name', e.target.value)}
              onBlur={() => handleBlur('name')}
              aria-invalid={!!errors.name}
              aria-describedby={errors.name ? 'contact-name-error' : undefined}
              placeholder="e.g. Alex Henderson"
              disabled={isSubmitting}
              className={`w-full px-4 py-3 rounded-xl border bg-[#04060c] font-sans text-sm text-white placeholder:text-slate-600 focus:outline-none transition-all ${
                errors.name && touched.name
                  ? 'border-rose-500/80 focus:border-rose-500'
                  : 'border-white/10 focus:border-cyan-400 focus:bg-[#070b14]'
              }`}
            />
            {errors.name && touched.name && (
              <p id="contact-name-error" className="font-mono text-[11px] text-rose-400 flex items-center gap-1 mt-1">
                <AlertCircle className="w-3 h-3" />
                <span>{errors.name}</span>
              </p>
            )}
          </div>

          {/* Email Field */}
          <div className="space-y-1.5">
            <label
              htmlFor="contact-email"
              className="block font-mono text-xs text-slate-300 uppercase tracking-wider"
            >
              Email Address <span className="text-cyan-400">*</span>
            </label>
            <input
              id="contact-email"
              type="email"
              value={values.email}
              onChange={(e) => handleChange('email', e.target.value)}
              onBlur={() => handleBlur('email')}
              aria-invalid={!!errors.email}
              aria-describedby={errors.email ? 'contact-email-error' : undefined}
              placeholder="alex@company.com"
              disabled={isSubmitting}
              className={`w-full px-4 py-3 rounded-xl border bg-[#04060c] font-sans text-sm text-white placeholder:text-slate-600 focus:outline-none transition-all ${
                errors.email && touched.email
                  ? 'border-rose-500/80 focus:border-rose-500'
                  : 'border-white/10 focus:border-cyan-400 focus:bg-[#070b14]'
              }`}
            />
            {errors.email && touched.email && (
              <p id="contact-email-error" className="font-mono text-[11px] text-rose-400 flex items-center gap-1 mt-1">
                <AlertCircle className="w-3 h-3" />
                <span>{errors.email}</span>
              </p>
            )}
          </div>
        </div>

        {/* Subject Field */}
        <div className="space-y-1.5">
          <label
            htmlFor="contact-subject"
            className="block font-mono text-xs text-slate-300 uppercase tracking-wider"
          >
            Subject / Project Scope <span className="text-cyan-400">*</span>
          </label>
          <input
            id="contact-subject"
            type="text"
            value={values.subject}
            onChange={(e) => handleChange('subject', e.target.value)}
            onBlur={() => handleBlur('subject')}
            aria-invalid={!!errors.subject}
            aria-describedby={errors.subject ? 'contact-subject-error' : undefined}
            placeholder="AI Agent Architecture / Document Processing Initiative"
            disabled={isSubmitting}
            className={`w-full px-4 py-3 rounded-xl border bg-[#04060c] font-sans text-sm text-white placeholder:text-slate-600 focus:outline-none transition-all ${
              errors.subject && touched.subject
                ? 'border-rose-500/80 focus:border-rose-500'
                : 'border-white/10 focus:border-cyan-400 focus:bg-[#070b14]'
            }`}
          />
          {errors.subject && touched.subject && (
            <p id="contact-subject-error" className="font-mono text-[11px] text-rose-400 flex items-center gap-1 mt-1">
              <AlertCircle className="w-3 h-3" />
              <span>{errors.subject}</span>
            </p>
          )}
        </div>

        {/* Message Field */}
        <div className="space-y-1.5">
          <label
            htmlFor="contact-message"
            className="block font-mono text-xs text-slate-300 uppercase tracking-wider"
          >
            Message <span className="text-cyan-400">*</span>
          </label>
          <textarea
            id="contact-message"
            rows={5}
            value={values.message}
            onChange={(e) => handleChange('message', e.target.value)}
            onBlur={() => handleBlur('message')}
            aria-invalid={!!errors.message}
            aria-describedby={errors.message ? 'contact-message-error' : undefined}
            placeholder="Describe your project requirements, timeline, or engineering objectives..."
            disabled={isSubmitting}
            className={`w-full px-4 py-3 rounded-xl border bg-[#04060c] font-sans text-sm text-white placeholder:text-slate-600 focus:outline-none transition-all resize-y min-h-[120px] ${
              errors.message && touched.message
                ? 'border-rose-500/80 focus:border-rose-500'
                : 'border-white/10 focus:border-cyan-400 focus:bg-[#070b14]'
            }`}
          />
          {errors.message && touched.message && (
            <p id="contact-message-error" className="font-mono text-[11px] text-rose-400 flex items-center gap-1 mt-1">
              <AlertCircle className="w-3 h-3" />
              <span>{errors.message}</span>
            </p>
          )}
        </div>

        {/* Submit Actions */}
        <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <button
            type="submit"
            disabled={isSubmitting}
            className="px-7 py-3.5 rounded-xl bg-white text-black font-display font-bold text-sm hover:bg-cyan-300 transition-all duration-300 shadow-[0_0_25px_rgba(255,255,255,0.15)] flex items-center justify-center gap-2 cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed"
          >
            <Send className={`w-4 h-4 text-black ${isSubmitting ? 'animate-pulse' : ''}`} />
            <span>{isSubmitting ? 'PREPARING DISPATCH...' : 'TRANSMIT VIA EMAIL'}</span>
          </button>

          <span className="font-mono text-[11px] text-slate-500 text-center sm:text-right">
            Dispatches directly to {personalInfo.links.email.replace('mailto:', '')}
          </span>
        </div>

        {/* Post-Submit Status Banner & Mail Client Fallback */}
        {submissionState !== 'idle' && (
          <div className="mt-4 p-4 rounded-xl border border-cyan-500/30 bg-cyan-950/20 space-y-3 font-mono text-xs">
            <div className="flex items-center gap-2 text-cyan-300 font-semibold">
              <Check className="w-4 h-4 text-emerald-400" />
              <span>DRAFT PREPARED // DISPATCHED TO CLIENT</span>
            </div>
            <p className="text-slate-300 font-sans text-xs leading-relaxed">
              Your default email client has been triggered with the prefilled draft. If your mail client did not automatically launch, you can copy the preformatted message text below.
            </p>
            <div className="flex items-center gap-2 pt-1">
              <button
                type="button"
                onClick={handleCopyFormattedDraft}
                className="px-3 py-1.5 rounded-lg border border-white/10 hover:border-cyan-400 bg-black/40 text-slate-300 hover:text-white flex items-center gap-1.5 transition-colors cursor-pointer"
              >
                {submissionState === 'copied' ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-400" />
                    <span className="text-emerald-400">COPIED DRAFT</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    <span>COPY PREFORMATTED DRAFT</span>
                  </>
                )}
              </button>
              <a
                href={personalInfo.links.email}
                className="px-3 py-1.5 rounded-lg border border-white/10 hover:border-cyan-400 bg-black/40 text-slate-300 hover:text-white flex items-center gap-1.5 transition-colors"
              >
                <Mail className="w-3.5 h-3.5 text-cyan-400" />
                <span>OPEN RAW MAIL CLIENT</span>
              </a>
            </div>
          </div>
        )}
      </form>
    </div>
  );
};