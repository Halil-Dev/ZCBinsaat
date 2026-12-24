'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useLanguage } from '../context/LanguageContext';
import { useToast } from '../context/ToastContext';
import { siteData } from '../data';
import { submitContactForm, type ContactFormErrorCode } from '../app/actions';
import { trackEvent } from '@/lib/analytics';
import type { SiteSettings } from '@/types/sanity';

function getSafeGoogleMapsUrl(rawUrl?: string): string {
  const fallback = siteData.contactInfo.googleMapsIframe;
  if (!rawUrl) return fallback;
  try {
    const parsed = new URL(rawUrl);
    if (
      parsed.protocol === 'https:' &&
      (parsed.hostname === 'maps.google.com' ||
        parsed.hostname === 'www.google.com' ||
        parsed.hostname.endsWith('.google.com'))
    ) {
      return parsed.toString();
    }
  } catch {
    // Geçersiz URL durumunda güvenli varsayılana dön
  }
  return fallback;
}

interface ContactProps {
  settings?: SiteSettings | null;
}

interface FieldErrors {
  name?: string;
  phone?: string;
  email?: string;
  message?: string;
  kvkkAccepted?: string;
}

const SERVER_ERROR_MESSAGES: Record<'TR' | 'EN' | 'RU', Record<ContactFormErrorCode, string>> = {
  TR: {
    RATE_LIMITED: 'Çok fazla talep gönderdiniz. Lütfen birkaç dakika sonra tekrar deneyiniz.',
    KVKK_REQUIRED: 'Devam etmek için KVKK Aydınlatma Metni onay kutusunu işaretlemelisiniz.',
    MISSING_FIELDS: 'Lütfen tüm zorunlu alanları doldurun.',
    FIELD_TOO_LONG: 'Gönderilen bilgiler geçerli karakter sınırlarını aşıyor.',
    INVALID_PHONE: 'Lütfen geçerli bir telefon numarası giriniz.',
    INVALID_EMAIL: 'Lütfen geçerli bir e-posta adresi giriniz.',
    CONFIG_ERROR: 'Sistem yapılandırma hatası. Lütfen daha sonra tekrar deneyiniz.',
    SUBMIT_FAILED: 'Mesajınız iletilirken bir hata oluştu. Lütfen daha sonra tekrar deneyiniz.',
  },
  EN: {
    RATE_LIMITED: 'Too many requests. Please try again in a few minutes.',
    KVKK_REQUIRED: 'Please check the KVKK clarification text box to continue.',
    MISSING_FIELDS: 'Please fill in all required fields.',
    FIELD_TOO_LONG: 'Submitted fields exceed the allowed character limits.',
    INVALID_PHONE: 'Please enter a valid phone number.',
    INVALID_EMAIL: 'Please enter a valid email address.',
    CONFIG_ERROR: 'System configuration error. Please try again later.',
    SUBMIT_FAILED: 'An error occurred while sending your message. Please try again later.',
  },
  RU: {
    RATE_LIMITED: 'Слишком много запросов. Пожалуйста, попробуйте через несколько минут.',
    KVKK_REQUIRED: 'Пожалуйста, отметьте согласие с текстом KVKK для продолжения.',
    MISSING_FIELDS: 'Пожалуйста, заполните все обязательные поля.',
    FIELD_TOO_LONG: 'Введенные данные превышают допустимую длину.',
    INVALID_PHONE: 'Пожалуйста, введите корректный номер телефона.',
    INVALID_EMAIL: 'Пожалуйста, введите корректный адрес электронной почты.',
    CONFIG_ERROR: 'Ошибка конфигурации системы. Пожалуйста, попробуйте позже.',
    SUBMIT_FAILED: 'Произошла ошибка при отправке сообщения. Пожалуйста, попробуйте позже.',
  },
};

export default function Contact({ settings }: ContactProps) {
  const { language, t } = useLanguage();
  const { showToast } = useToast();

  const phone = settings?.phone || siteData.contactInfo.phone;
  const phone2 = settings?.phone2 || siteData.contactInfo.phone2;
  const phoneRaw = settings?.phoneRaw || siteData.contactInfo.phoneRaw;
  const phoneRaw2 = settings?.phoneRaw2 || siteData.contactInfo.phoneRaw2;
  const email = settings?.email || siteData.contactInfo.email;
  const address = settings?.address || siteData.contactInfo.address;
  const googleMapsIframe = getSafeGoogleMapsUrl(settings?.googleMapsIframe);

  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    message: '',
    kvkkAccepted: false,
    marketingAccepted: false,
    website: '', // Bot honeypot
  });
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});
  const [sending, setSending] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (name in fieldErrors) {
      setFieldErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleCheckboxChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, checked } = e.target;
    setFormData((prev) => ({ ...prev, [name]: checked }));
    if (name === 'kvkkAccepted' && fieldErrors.kvkkAccepted) {
      setFieldErrors((prev) => ({ ...prev, kvkkAccepted: undefined }));
    }
  };

  const validateForm = (): FieldErrors => {
    const errors: FieldErrors = {};
    const name = formData.name.trim();
    const phoneVal = formData.phone.trim();
    const emailVal = formData.email.trim();
    const message = formData.message.trim();

    if (!name) errors.name = t('formErrorMsg');
    if (!phoneVal) {
      errors.phone = t('formErrorMsg');
    } else if (!/^[+\d\s()-]{7,25}$/.test(phoneVal)) {
      errors.phone = t('formPhoneError');
    }

    if (!emailVal) {
      errors.email = t('formErrorMsg');
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailVal)) {
      errors.email = t('formEmailError');
    }

    if (!message) errors.message = t('formErrorMsg');
    if (!formData.kvkkAccepted) errors.kvkkAccepted = t('formKvkkError');

    return errors;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (sending) return;

    const errors = validateForm();
    if (Object.keys(errors).length > 0) {
      setFieldErrors(errors);
      const firstError =
        errors.name || errors.phone || errors.email || errors.message || errors.kvkkAccepted || t('formErrorMsg');
      showToast(t('formErrorTitle'), firstError, true);
      return;
    }

    setFieldErrors({});
    setSending(true);

    try {
      const result = await submitContactForm({
        name: formData.name,
        phone: formData.phone,
        email: formData.email,
        message: formData.message,
        kvkkAccepted: formData.kvkkAccepted,
        marketingAccepted: formData.marketingAccepted,
        honeypot: formData.website,
      });

      if (result.success) {
        trackEvent('generate_lead', { form_name: 'contact_form' });
        showToast(t('formSuccessTitle'), t('formSuccessMsg'), false);
        setFormData({
          name: '',
          phone: '',
          email: '',
          message: '',
          kvkkAccepted: false,
          marketingAccepted: false,
          website: '',
        });
      } else {
        const localizedError = result.errorCode
          ? SERVER_ERROR_MESSAGES[language][result.errorCode]
          : result.error || t('formErrorMsg');
        showToast(t('formErrorTitle'), localizedError, true);
      }
    } catch {
      showToast(t('formErrorTitle'), SERVER_ERROR_MESSAGES[language].SUBMIT_FAILED, true);
    } finally {
      setSending(false);
    }
  };

  return (
    <section id="contact" className="sec-padding bg-dark text-white" style={{ position: 'relative' }}>
      <div className="container">
        <div className="contact-grid" style={{ display: 'grid', gridTemplateColumns: '1fr 1.2fr', gap: '6rem' }}>

          {/* Left Column: Contact Details & Map */}
          <div className="contact-info-col">
            <span className="section-tag tag-light">{t('contactTag')}</span>
            <h2 className="section-title text-white" style={{ marginBottom: '2.5rem' }}>{t('contactTitle')}</h2>
            <p className="text-light-muted" style={{ marginBottom: '3rem', fontSize: '1.05rem', lineHeight: '1.7' }}>
              {t('contactSub')}
            </p>

            <div className="contact-details-list" style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
              <div className="detail-item-box" style={{ display: 'flex', gap: '1.5rem', alignItems: 'flex-start' }}>
                <div style={{ color: 'var(--color-accent)' }}>
                  <svg width="24" height="24" fill="currentColor" viewBox="0 0 16 16" aria-hidden="true">
                    <path d="M12.166 8.94c-.524-1.062-1.234-1.97-1.96-2.658a1 1 0 0 0-1.42 0c-.726.687-1.436 1.596-1.96 2.658C6.313 10.007 6 11.13 6 12a4 4 0 0 0 8 0c0-.87-.313-1.993-.834-3.06z" />
                    <path d="M8 1a5 5 0 0 0-5 5c0 4.093 4.17 8.795 4.673 9.343a.5.5 0 0 0 .654 0C8.83 14.795 13 10.093 13 6a5 5 0 0 0-5-5zm0 9a4 4 0 1 1 0-8 4 4 0 0 1 0 8z" />
                  </svg>
                </div>
                <div>
                  <h4 style={{ fontSize: '0.85rem', color: '#a5a9b4', textTransform: 'uppercase', letterSpacing: '0.15em', marginBottom: '0.35rem' }}>
                    {t('contactLabelAddressTitle')}
                  </h4>
                  <p style={{ color: 'var(--color-white)', fontWeight: '600', margin: 0, overflowWrap: 'anywhere' }}>
                    {address}
                  </p>
                </div>
              </div>

              <div className="detail-item-box" style={{ display: 'flex', gap: '1.5rem', alignItems: 'flex-start' }}>
                <div style={{ color: 'var(--color-accent)' }}>
                  <svg width="24" height="24" fill="currentColor" viewBox="0 0 16 16" aria-hidden="true">
                    <path d="M1.885.511a1.745 1.745 0 0 1 2.61.163L6.29 2.98c.329.423.445.974.315 1.494l-.547 2.19a.678.678 0 0 0 .178.643l2.457 2.457a.678.678 0 0 0 .644.178l2.189-.547a1.745 1.745 0 0 1 1.494.315l2.306 1.794c.829.645.905 1.87.163 2.611l-1.034 1.034c-.74.74-1.846 1.065-2.877.702a18.634 18.634 0 0 1-7.01-4.42 18.634 18.634 0 0 1-4.42-7.009c-.362-1.03-.037-2.137.703-2.877L1.885.511z" />
                  </svg>
                </div>
                <div>
                  <h4 style={{ fontSize: '0.85rem', color: '#a5a9b4', textTransform: 'uppercase', letterSpacing: '0.15em', marginBottom: '0.35rem' }}>
                    {t('contactLabelPhoneTitle')}
                  </h4>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
                    <a
                      href={`tel:${phoneRaw}`}
                      style={{ color: 'var(--color-white)', fontWeight: '700', fontSize: '1.15rem' }}
                      onClick={() => trackEvent('contact_phone_click', { location: 'contact', phone: phoneRaw })}
                    >
                      {phone}
                    </a>
                    {phone2 && (
                      <a
                        href={`tel:${phoneRaw2 || phone2}`}
                        style={{ color: 'var(--color-white)', fontWeight: '700', fontSize: '1.15rem' }}
                        onClick={() => trackEvent('contact_phone_click', { location: 'contact', phone: phoneRaw2 || phone2 })}
                      >
                        {phone2}
                      </a>
                    )}
                  </div>
                </div>
              </div>

              <div className="detail-item-box" style={{ display: 'flex', gap: '1.5rem', alignItems: 'flex-start' }}>
                <div style={{ color: 'var(--color-accent)' }}>
                  <svg width="24" height="24" fill="currentColor" viewBox="0 0 16 16" aria-hidden="true">
                    <path d="M0 4a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H2a2 2 0 0 1-2-2V4zm2-1a1 1 0 0 0-1 1v.217l7 4.2 7-4.2V4a1 1 0 0 0-1-1H2zm13 2.383-4.708 2.825L15 11.105V5.383zm-.034 6.876-5.64-3.471L8 9.583l-1.326-.795-5.64 3.47A1 1 0 0 0 2 13h12a1 1 0 0 0 .966-.741zM1 11.105l4.708-2.897L1 5.383v5.722z" />
                  </svg>
                </div>
                <div>
                  <h4 style={{ fontSize: '0.85rem', color: '#a5a9b4', textTransform: 'uppercase', letterSpacing: '0.15em', marginBottom: '0.35rem' }}>
                    {t('contactLabelEmailTitle')}
                  </h4>
                  <a
                    href={`mailto:${email}`}
                    style={{ color: 'var(--color-white)', fontWeight: '600', overflowWrap: 'anywhere' }}
                    onClick={() => trackEvent('contact_email_click', { location: 'contact' })}
                  >
                    {email}
                  </a>
                </div>
              </div>
            </div>

            {/* Google Map */}
            <div className="map-container">
              <div className="styled-map-placeholder" style={{ position: 'relative', overflow: 'hidden', height: '240px' }}>
                <iframe
                  src={googleMapsIframe}
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="ZCB İnşaat & Mühendislik Google Maps Konumu"
                ></iframe>
              </div>
            </div>
          </div>

          {/* Right Column: Info Request Form */}
          <div className="contact-form-col" style={{ display: 'flex', alignItems: 'center' }}>
            <div className="form-wrapper" style={{ backgroundColor: 'var(--color-white)', padding: '3.5rem', boxShadow: '0 20px 50px rgba(0,0,0,0.15)', width: '100%' }}>
              <h3 style={{ fontSize: '1.75rem', color: 'var(--color-dark)', marginBottom: '0.75rem', fontWeight: '700' }}>
                {t('contactFormTitle')}
              </h3>
              <p style={{ color: 'var(--color-grey)', fontSize: '0.95rem', marginBottom: '3rem', lineHeight: '1.6' }}>
                {t('contactFormText')}
              </p>

              <form onSubmit={handleSubmit} noValidate style={{ display: 'flex', flexDirection: 'column', gap: '2.25rem' }}>

                {/* Bot (Spam) koruması için gizli alan */}
                <div style={{ display: 'none', position: 'absolute', left: '-9999px', opacity: 0 }} aria-hidden="true">
                  <input
                    type="text"
                    name="website"
                    tabIndex={-1}
                    autoComplete="off"
                    value={formData.website}
                    onChange={handleChange}
                  />
                </div>

                <div className="form-group" style={{ position: 'relative', marginBottom: 0 }}>
                  <input
                    id="contact-name"
                    type="text"
                    name="name"
                    autoComplete="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder=" "
                    required
                    aria-invalid={Boolean(fieldErrors.name)}
                    aria-describedby={fieldErrors.name ? 'contact-name-error' : undefined}
                  />
                  <label htmlFor="contact-name">{t('contactLabelName')}</label>
                  {fieldErrors.name && (
                    <span id="contact-name-error" className="form-field-error" role="alert">
                      {fieldErrors.name}
                    </span>
                  )}
                </div>

                <div className="form-group" style={{ position: 'relative', marginBottom: 0 }}>
                  <input
                    id="contact-phone"
                    type="tel"
                    name="phone"
                    autoComplete="tel"
                    inputMode="tel"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder=" "
                    required
                    aria-invalid={Boolean(fieldErrors.phone)}
                    aria-describedby={fieldErrors.phone ? 'contact-phone-error' : undefined}
                  />
                  <label htmlFor="contact-phone">{t('contactLabelPhone')}</label>
                  {fieldErrors.phone && (
                    <span id="contact-phone-error" className="form-field-error" role="alert">
                      {fieldErrors.phone}
                    </span>
                  )}
                </div>

                <div className="form-group" style={{ position: 'relative', marginBottom: 0 }}>
                  <input
                    id="contact-email"
                    type="email"
                    name="email"
                    autoComplete="email"
                    inputMode="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder=" "
                    required
                    aria-invalid={Boolean(fieldErrors.email)}
                    aria-describedby={fieldErrors.email ? 'contact-email-error' : undefined}
                  />
                  <label htmlFor="contact-email">{t('contactLabelEmail')}</label>
                  {fieldErrors.email && (
                    <span id="contact-email-error" className="form-field-error" role="alert">
                      {fieldErrors.email}
                    </span>
                  )}
                </div>

                <div className="form-group" style={{ position: 'relative', marginBottom: 0 }}>
                  <textarea
                    id="contact-message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    placeholder=" "
                    required
                    aria-invalid={Boolean(fieldErrors.message)}
                    aria-describedby={fieldErrors.message ? 'contact-message-error' : undefined}
                  ></textarea>
                  <label htmlFor="contact-message">{t('contactLabelMessage')}</label>
                  {fieldErrors.message && (
                    <span id="contact-message-error" className="form-field-error" role="alert">
                      {fieldErrors.message}
                    </span>
                  )}
                </div>

                {/* KVKK & İYS Onay Kutuları */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
                  <div>
                    <label
                      htmlFor="contact-kvkk"
                      style={{
                        display: 'flex',
                        alignItems: 'flex-start',
                        gap: '0.65rem',
                        fontSize: '0.85rem',
                        lineHeight: '1.5',
                        color: 'var(--color-grey)',
                        cursor: 'pointer',
                      }}
                    >
                      <input
                        id="contact-kvkk"
                        type="checkbox"
                        name="kvkkAccepted"
                        checked={formData.kvkkAccepted}
                        onChange={handleCheckboxChange}
                        required
                        aria-invalid={Boolean(fieldErrors.kvkkAccepted)}
                        aria-describedby={fieldErrors.kvkkAccepted ? 'contact-kvkk-error' : undefined}
                        style={{ marginTop: '0.2rem', width: '16px', height: '16px', flexShrink: 0, accentColor: 'var(--color-accent)' }}
                      />
                      <span>
                        <Link
                          href="/kvkk"
                          target="_blank"
                          rel="noopener noreferrer"
                          style={{ color: 'var(--color-dark)', fontWeight: 600, textDecoration: 'underline' }}
                        >
                          {t('contactKvkkLink')}
                        </Link>
                        {t('contactKvkkText')} <span style={{ color: '#ef4444' }}>*</span>
                      </span>
                    </label>
                    {fieldErrors.kvkkAccepted && (
                      <span id="contact-kvkk-error" className="form-field-error" role="alert">
                        {fieldErrors.kvkkAccepted}
                      </span>
                    )}
                  </div>

                  <label
                    htmlFor="contact-marketing"
                    style={{
                      display: 'flex',
                      alignItems: 'flex-start',
                      gap: '0.65rem',
                      fontSize: '0.85rem',
                      lineHeight: '1.5',
                      color: 'var(--color-grey)',
                      cursor: 'pointer',
                    }}
                  >
                    <input
                      id="contact-marketing"
                      type="checkbox"
                      name="marketingAccepted"
                      checked={formData.marketingAccepted}
                      onChange={handleCheckboxChange}
                      style={{ marginTop: '0.2rem', width: '16px', height: '16px', flexShrink: 0, accentColor: 'var(--color-accent)' }}
                    />
                    <span>{t('contactMarketingText')}</span>
                  </label>
                </div>

                <button
                  type="submit"
                  className="btn btn-primary btn-block btn-glow"
                  disabled={sending}
                  style={{ marginTop: '0.5rem' }}
                >
                  {sending && <span className="btn-spinner" aria-hidden="true"></span>}
                  {sending ? t('contactBtnSending') : t('contactBtnSend')}
                </button>

              </form>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
