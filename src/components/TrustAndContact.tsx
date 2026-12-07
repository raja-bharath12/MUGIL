import {
  CheckCircle2,
  ChevronDown,
  Clock,
  ExternalLink,
  Globe,
  Lock,
  LogIn,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  PhoneCall,
  Send,
  Users,
} from 'lucide-react';
import { type FormEvent, useState } from 'react';
import type { Translations } from '../i18n/translations';
import type { AuthUser, BusinessInfo, FaqItem, Lang } from '../types';
import {
  buildInstagramUrl,
  buildTelHref,
  buildWhatsappUrl,
  formatInstagramHandle,
  formatWhatsappDisplay,
  submitCallbackRequest,
} from '../utils/siteApi';
import { BrandMark, InstagramIcon } from './BrandMark';
import type { AuthModalMode } from './LoginModal';

const CURRENT_YEAR = new Date().getFullYear();

interface SubmittedCallbackPreview {
  name: string;
  phone: string;
  userEmail: string;
  purposeLabel: string;
  message: string;
  emailDelivered: boolean;
}

interface TrustAndContactProps {
  lang: Lang;
  t: Translations;
  business: BusinessInfo;
  faqs: FaqItem[];
  authUser: AuthUser | null;
  onOpenLogin: (mode?: AuthModalMode) => void;
  onNavigateSection: (sectionId: string) => void;
}

export function TrustAndContact({
  lang,
  t,
  business,
  faqs,
  authUser,
  onOpenLogin,
  onNavigateSection,
}: TrustAndContactProps) {
  const [openFaq, setOpenFaq] = useState<string | null>(faqs[0]?.id ?? null);

  const [name, setName] = useState<string | null>(null);
  const [phone, setPhone] = useState('');
  const [purpose, setPurpose] = useState<'sale' | 'rent' | 'both'>('rent');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submittedData, setSubmittedData] = useState<SubmittedCallbackPreview | null>(null);

  const effectiveName = name ?? authUser?.displayName ?? '';

  const primaryPhone = business.contactPhones[0]?.phone ?? '+91 98765 43210';
  const primaryWa = business.whatsappNumbers[0]?.number ?? '919876543210';

  const getPurposeLabel = (p: 'sale' | 'rent' | 'both') =>
    p === 'rent' ? t.contact.purposeRent : p === 'sale' ? t.contact.purposeSale : t.contact.purposeBoth;

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!authUser) {
      onOpenLogin();
      return;
    }
    const digits = phone.replace(/\D/g, '');
    if (!effectiveName.trim() || !message.trim()) {
      setError(t.contact.errorRequired);
      return;
    }
    if (digits.length < 10) {
      setError(t.contact.errorPhone);
      return;
    }
    setError('');
    setSubmitting(true);
    const cleanName = effectiveName.trim();
    const cleanPhone = phone.trim();
    const cleanMessage = message.trim();
    const purposeLabel = getPurposeLabel(purpose);
    try {
      const result = await submitCallbackRequest({
        userEmail: authUser.email,
        name: cleanName,
        phone: cleanPhone,
        purpose,
        message: cleanMessage,
        ownerEmail: business.email,
        purposeLabel,
      });
      setSubmittedData({
        name: cleanName,
        phone: cleanPhone,
        userEmail: authUser.email,
        purposeLabel,
        message: cleanMessage,
        emailDelivered: result.emailDelivered,
      });
    } catch {
      setError(t.contact.errorRequired);
    } finally {
      setSubmitting(false);
    }
  };

  const whatsappDirectUrl = buildWhatsappUrl(
    primaryWa,
    `${business.brandName[lang]} — ${t.contact.whatsappBtn}`
  );

  const mailtoHref = submittedData
    ? `mailto:${business.email}?subject=${encodeURIComponent(
        `MUGIL SOUNDS Callback Request — ${submittedData.name} (${submittedData.phone})`
      )}&body=${encodeURIComponent(
        [
          `Name: ${submittedData.name}`,
          `Phone / WhatsApp: ${submittedData.phone}`,
          `Customer Email: ${submittedData.userEmail}`,
          `Inquiry Type: ${submittedData.purposeLabel}`,
          '',
          'Message:',
          submittedData.message,
        ].join('\n')
      )}`
    : '';

  return (
    <>
      {/* PAGE 3: TRUST STANDARDS & FAQ */}
      <section id="trust" className="section-band">
        <div className="container">
          <div className="section-head-row">
            <div>
              <span className="mono-kicker">{t.trust.sectionCode}</span>
              <h2 className="section-heading">{t.trust.title}</h2>
            </div>
            <p className="section-desc">{t.trust.subtitle}</p>
          </div>

          <div className="trust-grid">
            {t.trust.pillars.map((pillar) => (
              <article key={pillar.index} className="trust-cell">
                <span className="mono-kicker">{pillar.index}</span>
                <h3 style={{ margin: 0, fontFamily: 'var(--font-display)', fontSize: '1.1rem' }}>
                  {pillar.title}
                </h3>
                <p style={{ margin: 0, color: 'var(--ivory-muted)', fontSize: '0.88rem' }}>
                  {pillar.desc}
                </p>
              </article>
            ))}
          </div>

          <div style={{ marginBottom: 18 }}>
            <span className="mono-kicker">{t.trust.faqCode}</span>
            <h3 style={{ margin: '8px 0 0', fontFamily: 'var(--font-display)', fontSize: '1.5rem' }}>
              {t.trust.faqHeading}
            </h3>
          </div>

          <div className="faq-stack">
            {faqs.map((faq) => {
              const isOpen = openFaq === faq.id;
              return (
                <div key={faq.id} className="faq-row">
                  <button
                    type="button"
                    className="faq-btn"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaq(isOpen ? null : faq.id)}
                  >
                    <span>{faq.question[lang]}</span>
                    <ChevronDown
                      size={18}
                      style={{
                        flexShrink: 0,
                        transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)',
                        transition: 'transform 0.2s ease',
                        color: 'var(--brass)',
                      }}
                    />
                  </button>
                  {isOpen && (
                    <div style={{ padding: '0 4px 20px', color: 'var(--ivory-muted)', fontSize: '0.92rem' }}>
                      {faq.answer[lang]}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* PAGE 4: DIRECT OWNER CONTACT, MULTIPLE NUMBERS, WHATSAPP GROUPS, MAP & LOGIN-GATED CALLBACK */}
      <section id="contact" className="section-band alt">
        <div className="container">
          <div className="section-head-row">
            <div>
              <span className="mono-kicker">{t.contact.sectionCode}</span>
              <h2 className="section-heading">{t.contact.title}</h2>
            </div>
            <p className="section-desc">{t.contact.subtitle}</p>
          </div>

          <div className="contact-split">
            <div className="contact-panel" style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
              <div className="contact-actions-grid">
                <a
                  href={buildTelHref(primaryPhone)}
                  className="btn-brass contact-action-btn"
                >
                  <PhoneCall size={17} style={{ flexShrink: 0 }} />
                  <span>{t.contact.directCallBtn}</span>
                </a>
                <a
                  href={whatsappDirectUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-outline contact-action-btn"
                >
                  <MessageCircle size={17} color="#34d399" style={{ flexShrink: 0 }} />
                  <span>{t.contact.whatsappBtn}</span>
                </a>
                {business.locationMapUrl && (
                  <a
                    href={business.locationMapUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-outline contact-action-btn contact-action-wide"
                    data-testid="shop-location-link"
                  >
                    <MapPin size={17} color="#E0A94F" style={{ flexShrink: 0 }} />
                    <span>{t.contact.viewOnMapBtn}</span>
                    <ExternalLink size={14} style={{ flexShrink: 0 }} />
                  </a>
                )}
              </div>

              {business.contactPhones.length > 0 && (
                <div className="contact-section-block">
                  <span className="mono-kicker" style={{ fontSize: '0.7rem', display: 'block', marginBottom: 10 }}>
                    {t.contact.contactPhonesHeading}
                  </span>
                  <div className="contact-list-stack">
                    {business.contactPhones.map((entry) => (
                      <a
                        key={entry.id}
                        href={buildTelHref(entry.phone)}
                        className="contact-entry-row"
                      >
                        <span className="contact-entry-label">
                          <Phone size={15} color="#E0A94F" style={{ flexShrink: 0 }} />
                          <span>{entry.label[lang]}</span>
                        </span>
                        <strong className="contact-entry-value">{entry.phone}</strong>
                      </a>
                    ))}
                  </div>
                </div>
              )}

              {business.whatsappNumbers.length > 0 && (
                <div className="contact-section-block">
                  <span className="mono-kicker" style={{ fontSize: '0.7rem', display: 'block', marginBottom: 10 }}>
                    {t.contact.whatsappNumbersHeading}
                  </span>
                  <div className="contact-list-stack">
                    {business.whatsappNumbers.map((wa) => (
                      <a
                        key={wa.id}
                        href={buildWhatsappUrl(wa.number, `${business.brandName[lang]} — ${t.contact.whatsappBtn}`)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="contact-entry-row"
                      >
                        <span className="contact-entry-label">
                          <MessageCircle size={15} color="#34d399" style={{ flexShrink: 0 }} />
                          <span>{wa.label[lang]}</span>
                        </span>
                        <strong className="contact-entry-value" style={{ color: '#34d399' }}>
                          {formatWhatsappDisplay(wa.number)}
                        </strong>
                      </a>
                    ))}
                  </div>
                </div>
              )}

              {business.whatsappGroups.length > 0 && (
                <div className="contact-section-block">
                  <span className="mono-kicker" style={{ fontSize: '0.7rem', display: 'block', marginBottom: 10 }}>
                    {t.contact.whatsappGroupsHeading}
                  </span>
                  <div className="contact-groups-grid">
                    {business.whatsappGroups.map((grp, idx) => (
                      <div key={grp.id} className="whatsapp-group-card">
                        <div>
                          <div className="contact-group-head">
                            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8, minWidth: 0 }}>
                              <Users size={17} color="#34d399" style={{ flexShrink: 0 }} />
                              <strong style={{ fontSize: '0.94rem', fontFamily: 'var(--font-display)', lineHeight: 1.3 }}>
                                {grp.name[lang]}
                              </strong>
                            </span>
                            {grp.groupNumber && (
                              <span className="contact-group-badge">
                                {t.contact.groupNumberLabel}: {grp.groupNumber}
                              </span>
                            )}
                          </div>
                          <p style={{ margin: '0 0 14px', fontSize: '0.84rem', color: 'var(--ivory-muted)' }}>
                            {grp.description[lang]}
                          </p>
                        </div>
                        <a
                          href={grp.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="whatsapp-group-btn"
                          data-testid={idx === 0 ? 'whatsapp-group-link' : `whatsapp-group-link-${idx}`}
                        >
                          <MessageCircle size={16} />
                          <span>{t.contact.whatsappGroupBtn}</span>
                        </a>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {(business.instagramAccounts ?? []).length > 0 && (
                <div className="contact-section-block">
                  <span className="mono-kicker" style={{ fontSize: '0.7rem', display: 'block', marginBottom: 10 }}>
                    {t.contact.instagramHeading}
                  </span>
                  <div className="contact-groups-grid">
                    {(business.instagramAccounts ?? []).map((ig, idx) => (
                      <div key={ig.id} className="instagram-card">
                        <div>
                          <div className="contact-group-head">
                            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8, minWidth: 0 }}>
                              <InstagramIcon size={17} color="#f472b6" />
                              <strong style={{ fontSize: '0.94rem', fontFamily: 'var(--font-display)', lineHeight: 1.3 }}>
                                {ig.name[lang]}
                              </strong>
                            </span>
                            <span className="instagram-handle-badge">
                              {formatInstagramHandle(ig.handle, ig.url)}
                            </span>
                          </div>
                          {ig.description[lang] && (
                            <p style={{ margin: '0 0 14px', fontSize: '0.84rem', color: 'var(--ivory-muted)' }}>
                              {ig.description[lang]}
                            </p>
                          )}
                        </div>
                        <a
                          href={buildInstagramUrl(ig.url, ig.handle)}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="instagram-btn"
                          data-testid={idx === 0 ? 'instagram-profile-link' : `instagram-profile-link-${idx}`}
                        >
                          <InstagramIcon size={16} color="#ffffff" />
                          <span>{t.contact.instagramFollowBtn}</span>
                        </a>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              <div className="contact-section-block">
                <div className="contact-info-grid">
                  <div className="contact-info-card">
                    <Mail size={16} color="#E0A94F" style={{ flexShrink: 0, marginTop: 2 }} />
                    <div style={{ minWidth: 0 }}>
                      <div style={{ fontSize: '0.74rem', color: 'var(--silver-muted)' }}>{t.contact.emailLabel}</div>
                      <a href={`mailto:${business.email}`} style={{ fontWeight: 600, fontSize: '0.86rem', wordBreak: 'break-word' }}>
                        {business.email}
                      </a>
                    </div>
                  </div>

                  <div className="contact-info-card">
                    <MapPin size={16} color="#E0A94F" style={{ flexShrink: 0, marginTop: 2 }} />
                    <div style={{ minWidth: 0 }}>
                      <div style={{ fontSize: '0.74rem', color: 'var(--silver-muted)' }}>{t.contact.addressLabel}</div>
                      <div style={{ fontWeight: 600, fontSize: '0.86rem' }}>{business.address[lang]}</div>
                    </div>
                  </div>

                  <div className="contact-info-card">
                    <Clock size={16} color="#E0A94F" style={{ flexShrink: 0, marginTop: 2 }} />
                    <div style={{ minWidth: 0 }}>
                      <div style={{ fontSize: '0.74rem', color: 'var(--silver-muted)' }}>{t.contact.hoursLabel}</div>
                      <div style={{ fontWeight: 600, fontSize: '0.86rem' }}>{business.hours[lang]}</div>
                    </div>
                  </div>

                  <div className="contact-info-card">
                    <Globe size={16} color="#E0A94F" style={{ flexShrink: 0, marginTop: 2 }} />
                    <div style={{ minWidth: 0 }}>
                      <div style={{ fontSize: '0.74rem', color: 'var(--silver-muted)' }}>{t.contact.coverageLabel}</div>
                      <div style={{ fontSize: '0.84rem', color: 'var(--ivory-muted)' }}>{business.serviceArea[lang]}</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* LOGIN-GATED REQUEST OWNER CALLBACK */}
            <div className="contact-panel">
              {!authUser ? (
                <div
                  style={{
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'center',
                    alignItems: 'center',
                    textAlign: 'center',
                    padding: '46px 18px',
                    gap: 14,
                  }}
                  data-testid="callback-login-gate"
                >
                  <div
                    style={{
                      width: 52,
                      height: 52,
                      borderRadius: 4,
                      background: 'var(--brass-dim)',
                      border: '1px solid var(--brass)',
                      display: 'inline-flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    <Lock size={22} color="#E0A94F" />
                  </div>
                  <h3 style={{ margin: 0, fontFamily: 'var(--font-display)', fontSize: '1.25rem' }}>
                    {t.contact.loginGateTitle}
                  </h3>
                  <p style={{ margin: 0, color: 'var(--ivory-muted)', fontSize: '0.9rem', maxWidth: 400 }}>
                    {t.contact.loginGateDesc}
                  </p>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, marginTop: 6, justifyContent: 'center' }}>
                    <button
                      type="button"
                      className="btn-brass"
                      onClick={() => onOpenLogin('signin')}
                      data-testid="callback-login-btn"
                    >
                      <LogIn size={16} />
                      <span>{t.contact.loginGateBtn}</span>
                    </button>
                    <button
                      type="button"
                      className="btn-outline"
                      onClick={() => onOpenLogin('signup')}
                      data-testid="callback-signup-btn"
                    >
                      <span>{t.contact.createAccountGateBtn}</span>
                    </button>
                  </div>
                </div>
              ) : submittedData ? (
                <div style={{ textAlign: 'center', padding: '36px 16px' }}>
                  <CheckCircle2 size={44} color="#34d399" style={{ margin: '0 auto 14px' }} />
                  <h3 style={{ margin: '0 0 8px', fontFamily: 'var(--font-display)' }}>
                    {t.contact.successTitle}
                  </h3>
                  <p style={{ margin: '0 0 10px', color: 'var(--ivory-muted)' }}>
                    {t.contact.successBody}
                  </p>
                  <p style={{ margin: '0 0 20px', fontSize: '0.84rem', color: submittedData.emailDelivered ? '#34d399' : 'var(--brass-bright)' }}>
                    {submittedData.emailDelivered
                      ? t.contact.successMailSentNote(business.email)
                      : t.contact.successMailFallbackNote(business.email)}
                  </p>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, justifyContent: 'center' }}>
                    <a
                      href={mailtoHref}
                      className={submittedData.emailDelivered ? 'btn-outline' : 'btn-brass'}
                      data-testid="callback-mailto-link"
                    >
                      <Mail size={16} />
                      <span>{t.contact.openMailAppBtn}</span>
                    </a>
                    <button
                      type="button"
                      className="btn-outline"
                      onClick={() => {
                        setSubmittedData(null);
                        setName(null);
                        setPhone('');
                        setMessage('');
                      }}
                    >
                      {t.contact.newMessageBtn}
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 10, marginBottom: 6 }}>
                    <h3 style={{ margin: 0, fontFamily: 'var(--font-display)', fontSize: '1.25rem' }}>
                      {t.contact.formTitle}
                    </h3>
                  </div>
                  <p style={{ margin: '0 0 8px', fontSize: '0.86rem', color: 'var(--ivory-muted)' }}>
                    {t.contact.formNote}
                  </p>
                  <div
                    className="mono-kicker"
                    style={{ fontSize: '0.7rem', marginBottom: 16, display: 'inline-block' }}
                  >
                    {t.contact.signedInAsNote}: {authUser.displayName} ({authUser.email})
                  </div>

                  <div style={{ marginBottom: 14 }}>
                    <label htmlFor="owner-contact-name" style={{ display: 'block', fontSize: '0.82rem', fontWeight: 700, marginBottom: 5 }}>
                      {t.contact.nameLabel}
                    </label>
                    <input
                      id="owner-contact-name"
                      type="text"
                      className="field-input"
                      value={effectiveName}
                      onChange={(e) => setName(e.target.value)}
                      placeholder={t.contact.namePlaceholder}
                      data-testid="callback-name-input"
                    />
                  </div>

                  <div style={{ marginBottom: 14 }}>
                    <label htmlFor="owner-contact-phone" style={{ display: 'block', fontSize: '0.82rem', fontWeight: 700, marginBottom: 5 }}>
                      {t.contact.phoneInputLabel}
                    </label>
                    <input
                      id="owner-contact-phone"
                      type="tel"
                      className="field-input"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder={t.contact.phonePlaceholder}
                      data-testid="callback-phone-input"
                    />
                  </div>

                  <div style={{ marginBottom: 14 }}>
                    <span style={{ display: 'block', fontSize: '0.82rem', fontWeight: 700, marginBottom: 6 }}>
                      {t.contact.purposeLabel}
                    </span>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                      {(
                        [
                          { id: 'rent', label: t.contact.purposeRent },
                          { id: 'sale', label: t.contact.purposeSale },
                          { id: 'both', label: t.contact.purposeBoth },
                        ] as const
                      ).map((opt) => (
                        <button
                          key={opt.id}
                          type="button"
                          className={`cat-btn ${purpose === opt.id ? 'active' : ''}`}
                          onClick={() => setPurpose(opt.id)}
                        >
                          {opt.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div style={{ marginBottom: 16 }}>
                    <label htmlFor="owner-contact-msg" style={{ display: 'block', fontSize: '0.82rem', fontWeight: 700, marginBottom: 5 }}>
                      {t.contact.messageLabel}
                    </label>
                    <textarea
                      id="owner-contact-msg"
                      rows={3}
                      className="field-textarea"
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder={t.contact.messagePlaceholder}
                      data-testid="callback-msg-input"
                    />
                  </div>

                  {error && (
                    <p style={{ color: 'var(--rose)', fontSize: '0.84rem', margin: '0 0 12px', fontWeight: 600 }}>
                      {error}
                    </p>
                  )}

                  <button
                    type="submit"
                    className="btn-brass"
                    style={{ width: '100%' }}
                    disabled={submitting}
                    data-testid="callback-submit-btn"
                  >
                    <Send size={16} />
                    <span>{submitting ? t.contact.submittingBtn : t.contact.submitBtn}</span>
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="footer-band">
        <div className="container">
          <div className="footer-cols">
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 12 }}>
                <BrandMark size={36} />
                <div>
                  <div style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '1.05rem' }}>
                    {business.brandName[lang]}
                  </div>
                  <div className="mono-kicker" style={{ fontSize: '0.68rem' }}>
                    {business.brandName[lang === 'ta' ? 'en' : 'ta']}
                  </div>
                </div>
              </div>
              <p style={{ margin: 0, color: 'var(--ivory-muted)', fontSize: '0.88rem', maxWidth: 460 }}>
                {t.footer.tagline}
              </p>
            </div>

            <div>
              <h4 style={{ margin: '0 0 12px', fontSize: '0.9rem' }}>{t.footer.quickLinks}</h4>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 8, color: 'var(--ivory-muted)', fontSize: '0.86rem' }}>
                <a href="#home" onClick={(e) => { e.preventDefault(); onNavigateSection('home'); }}>{t.nav.home}</a>
                <a href="#catalog" onClick={(e) => { e.preventDefault(); onNavigateSection('catalog'); }}>{t.nav.catalog}</a>
                <a href="#trust" onClick={(e) => { e.preventDefault(); onNavigateSection('trust'); }}>{t.nav.trust}</a>
                <a href="#contact" onClick={(e) => { e.preventDefault(); onNavigateSection('contact'); }}>{t.nav.contact}</a>
              </div>
            </div>
          </div>

          <div
            style={{
              borderTop: '1px solid var(--hairline)',
              paddingTop: 18,
              color: 'var(--silver-muted)',
              fontSize: '0.8rem',
              display: 'flex',
              flexWrap: 'wrap',
              justifyContent: 'space-between',
              gap: 10,
            }}
          >
            <span>© {CURRENT_YEAR} {t.footer.rights}</span>
            <span>{primaryPhone}</span>
          </div>
        </div>
      </footer>
    </>
  );
}
