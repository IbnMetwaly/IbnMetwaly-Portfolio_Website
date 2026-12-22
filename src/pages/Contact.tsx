import {cvDownload} from '../lib/cv'
import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { Mail, Phone, Linkedin, Send, Download, ExternalLink } from 'lucide-react';

export default function Contact() {
  const { t, i18n } = useTranslation();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'success' | 'error' | null>(null);

  const arabic = i18n.language.startsWith('ar');
  const draftBody = [
    (arabic ? 'الاسم' : 'Name') + ': ' + formData.name,
    (arabic ? 'البريد الإلكتروني' : 'Email') + ': ' + formData.email,
    '',
    formData.message
  ].join('\n');
  const emailDraft = 'mailto:k.metwaly@hotmail.com?subject=' +
    encodeURIComponent(formData.subject) + '&body=' + encodeURIComponent(draftBody);

  const fadeInUp = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus(null);

    const controller = new AbortController();
    const timeout = window.setTimeout(() => controller.abort(), 15000);
    try {
      const response = await fetch('https://yvuaka9diyhj4flq.supabase.co/functions/v1/contact-form', {
        method: 'POST',
        signal: controller.signal,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });
      if (!response.ok) throw new Error('Failed to send message');

      setSubmitStatus('success');
      setFormData({ name: '', email: '', subject: '', message: '' });
    } catch {
      setSubmitStatus('error');
    } finally {
      window.clearTimeout(timeout);
      setIsSubmitting(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <>
      
      <div className="pf-contact">
      {/* Page Header */}
      <section className="pf-contact-hero py-2xl">
        <div className="max-w-container mx-auto px-lg text-center">
          <motion.h2
            initial="hidden"
            animate="visible"
            variants={fadeInUp}
            className="pf-title mb-md"
          >
            {t('contact.title')}
          </motion.h2>
          <motion.p
            initial="hidden"
            animate="visible"
            variants={fadeInUp}
            transition={{ delay: 0.1 }}
            className="text-body-large text-neutral-700 dark:text-neutral-300"
          >
            {t('contact.subtitle')}
          </motion.p>
        </div>
      </section>

      {/* Contact Form & Info */}
      <section className="pf-contact-content py-2xl">
        <div className="max-w-container mx-auto px-lg">
          <div className="grid lg:grid-cols-3 gap-xl">
            {/* Contact Form */}
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeInUp}
              className="lg:col-span-2"
            >
              <h2 className="text-h2 font-bold text-neutral-900 dark:text-neutral-100 mb-xl">{t('contact.form.submit')}</h2>
              <form onSubmit={handleSubmit} className="space-y-lg">
                <div>
                  <label htmlFor="name" className="block text-body font-medium text-neutral-900 dark:text-neutral-100 mb-xs">
                    {t('contact.form.name')}
                  </label>
                  <input
                    id="name"
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    placeholder={t('contact.form.namePlaceholder')}
                    className="pf-field w-full px-4 py-3 rounded-md"
                  />
                </div>

                <div>
                  <label htmlFor="email" className="block text-body font-medium text-neutral-900 dark:text-neutral-100 mb-xs">
                    {t('contact.form.email')}
                  </label>
                  <input
                    id="email"
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    placeholder={t('contact.form.emailPlaceholder')}
                    className="pf-field w-full px-4 py-3 rounded-md"
                  />
                </div>

                <div>
                  <label htmlFor="subject" className="block text-body font-medium text-neutral-900 dark:text-neutral-100 mb-xs">
                    {t('contact.form.subject')}
                  </label>
                  <input
                    id="subject"
                    type="text"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    required
                    placeholder={t('contact.form.subjectPlaceholder')}
                    className="pf-field w-full px-4 py-3 rounded-md"
                  />
                </div>

                <div>
                  <label htmlFor="message" className="block text-body font-medium text-neutral-900 dark:text-neutral-100 mb-xs">
                    {t('contact.form.message')}
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={6}
                    placeholder={t('contact.form.messagePlaceholder')}
                    className="pf-field w-full px-4 py-3 rounded-md resize-y"
                  />
                </div>

                {submitStatus && (
                  <div
                    className="pf-form-status p-lg rounded-md" data-state={submitStatus}
                    role={submitStatus === 'error' ? 'alert' : 'status'}>
                    {submitStatus === 'success' ? t('contact.form.success') : <>
                      <p>{arabic ? 'تعذّر الإرسال المباشر. يمكنك فتح مسودة بريد إلكتروني تتضمن رسالتك.' :
                        'Direct sending failed. Open an email draft with your message to send it from your email app.'}</p>
                      <a className="pf-link inline-block mt-3" href={emailDraft}>
                        {arabic ? 'فتح مسودة بريد إلكتروني' : 'Open email draft'}
                      </a>
                    </>}
                  </div>
                )}

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="pf-btn pf-contact-submit disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <Send className="w-5 h-5" />
                  <span>
                    {isSubmitting ? t('contact.form.sending') : t('contact.form.submit')}
                  </span>
                </button>
              </form>
            </motion.div>

            {/* Contact Info */}
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeInUp}
              transition={{ delay: 0.2 }}
              className="lg:col-span-1"
            >
              <div className="pf-contact-info p-xl rounded-lg">
                <h2 className="text-h2 font-bold text-neutral-900 dark:text-neutral-100 mb-xl">{t('contact.info.title')}</h2>

                <div className="space-y-lg mb-xl">
                  <a
                    href="mailto:k.metwaly@hotmail.com"
                    className="flex items-center space-x-md rtl:space-x-reverse hover:text-primary-600 dark:hover:text-primary-400 transition-colors"
                  >
                    <div className="w-12 h-12 bg-primary-100 dark:bg-primary-900 rounded-lg flex items-center justify-center">
                      <Mail className="w-6 h-6 text-primary-600 dark:text-primary-400" />
                    </div>
                    <span className="text-body">{t('contact.info.email')}</span>
                  </a>

                  <a
                    href="tel:+971545009890"
                    className="flex items-center space-x-md rtl:space-x-reverse hover:text-primary-600 dark:hover:text-primary-400 transition-colors"
                  >
                    <div className="w-12 h-12 bg-primary-100 dark:bg-primary-900 rounded-lg flex items-center justify-center">
                      <Phone className="w-6 h-6 text-primary-600 dark:text-primary-400" />
                    </div>
                    <span className="text-body">{t('contact.info.phone')}</span>
                  </a>

                  <a
                    href="https://linkedin.com/in/ibnmetwaly"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center space-x-md rtl:space-x-reverse hover:text-primary-600 dark:hover:text-primary-400 transition-colors"
                  >
                    <div className="w-12 h-12 bg-primary-100 dark:bg-primary-900 rounded-lg flex items-center justify-center">
                      <Linkedin className="w-6 h-6 text-primary-600 dark:text-primary-400" />
                    </div>
                    <span className="text-body">{t('contact.info.linkedin')}<span className="sr-only"> (opens in a new tab)</span></span>
                  </a>
                </div>

                <div className="space-y-md">
                  <a
                    {...cvDownload(i18n.language)}
                    className="pf-btn w-full"
                  >
                    <Download className="w-5 h-5" />
                    <span>{t('contact.links.downloadCV')}</span>
                  </a>

                  <a
                    href="https://aacens.wixsite.com/futurewriters"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="pf-secondary w-full"
                  >
                    <ExternalLink className="w-5 h-5" />
                    <span>{t('contact.links.futureWriters')}<span className="sr-only"> (opens in a new tab)</span></span>
                  </a>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
      </div>
    </>
  );
}
