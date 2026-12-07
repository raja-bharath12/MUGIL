import {
  ArrowLeft,
  ExternalLink,
  MapPin,
  MessageCircle,
  Phone,
  PhoneCall,
  Send,
  Users,
  ZoomIn,
} from 'lucide-react';
import { useState } from 'react';
import type { Translations } from '../i18n/translations';
import type {
  BusinessInfo,
  CategoryOverview,
  EquipmentItem,
  EquipmentUnit,
  Lang,
} from '../types';
import {
  buildInstagramUrl,
  buildTelHref,
  buildWhatsappUrl,
  formatInstagramHandle,
} from '../utils/siteApi';
import { InstagramIcon } from './BrandMark';

interface UnitDetailPageProps {
  category: CategoryOverview;
  version: EquipmentItem;
  unit: EquipmentUnit;
  business: BusinessInfo;
  lang: Lang;
  t: Translations;
  onBackToUnits: () => void;
  onSelectUnit: (unit: EquipmentUnit) => void;
  onRequestCallback: () => void;
}

export function UnitDetailPage({
  category,
  version,
  unit,
  business,
  lang,
  t,
  onBackToUnits,
  onSelectUnit,
  onRequestCallback,
}: UnitDetailPageProps) {
  const [selectedAngleIdx, setSelectedAngleIdx] = useState(0);
  const [zoomed, setZoomed] = useState(false);

  const photos =
    unit.gallery.length > 0
      ? unit.gallery
      : version.gallery.length > 0
      ? version.gallery
      : [{ src: unit.image || version.image, angleLabel: { en: 'Front View', ta: 'முன்புறத் தோற்றம்' } }];

  const specs = unit.specs.length > 0 ? unit.specs : version.specs;
  const activePhoto = photos[selectedAngleIdx] ?? photos[0];
  const otherUnits = version.units.filter((u) => u.id !== unit.id);

  const primaryPhone = business.contactPhones[0]?.phone ?? '+91 98765 43210';
  const primaryWa = business.whatsappNumbers[0]?.number ?? '919876543210';

  const whatsappItemUrl = buildWhatsappUrl(
    primaryWa,
    `${business.brandName[lang]}\n${category.name[lang]} › ${version.name[lang]}\n${unit.label[lang]} (${unit.code})`
  );

  return (
    <section className="product-detail-page" aria-label={unit.label[lang]}>
      <div className="container">
        <div className="detail-topbar">
          <button
            type="button"
            className="btn-outline"
            onClick={onBackToUnits}
            data-testid="back-to-units"
          >
            <ArrowLeft size={17} />
            <span>{t.detailPage.backToUnits}</span>
          </button>

          <span className="mono-kicker">
            {category.name[lang]} • {t.detailPage.unitCodeLabel}: {unit.code} • {version.powerRating}
          </span>
        </div>

        <div className="detail-split-layout">
          {/* LEFT: ALL SIDE PHOTOS */}
          <div className="detail-gallery-col">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
              <span className="mono-kicker">{t.detailPage.angleGalleryLabel}</span>
              <button
                type="button"
                className="cat-btn"
                style={{ padding: '5px 10px', fontSize: '0.76rem' }}
                onClick={() => setZoomed((z) => !z)}
              >
                <ZoomIn size={14} />
                <span>{zoomed ? t.detailPage.zoomReset : t.detailPage.zoomIn}</span>
              </button>
            </div>

            <div className="detail-main-stage">
              <img
                src={activePhoto.src}
                alt={`${unit.label[lang]} — ${activePhoto.angleLabel[lang]}`}
                className={`detail-main-img ${zoomed ? 'zoomed' : ''}`}
                onClick={() => setZoomed((z) => !z)}
              />
              <div className="detail-angle-caption">
                <span className="mono-kicker" style={{ fontSize: '0.72rem' }}>
                  0{selectedAngleIdx + 1} / 0{photos.length}
                </span>
                <span style={{ fontWeight: 700, fontSize: '0.9rem' }}>
                  {activePhoto.angleLabel[lang]}
                </span>
              </div>
            </div>

            <div className="gallery-thumb-grid" role="group" aria-label={t.detailPage.angleGalleryLabel}>
              {photos.map((photo, idx) => (
                <button
                  key={`${photo.src}-${idx}`}
                  type="button"
                  className={`gallery-thumb-btn ${selectedAngleIdx === idx ? 'active' : ''}`}
                  onClick={() => {
                    setSelectedAngleIdx(idx);
                    setZoomed(false);
                  }}
                >
                  <div className="gallery-thumb-media">
                    <img src={photo.src} alt={photo.angleLabel[lang]} />
                  </div>
                  <span className="gallery-thumb-label">{photo.angleLabel[lang]}</span>
                </button>
              ))}
            </div>
          </div>

          {/* RIGHT: UNIT FEATURES + CONTACT + SHOP LINK + WHATSAPP GROUP */}
          <div className="detail-info-col">
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 10 }}>
                <span className="mode-tag" style={{ borderColor: 'var(--brass)', color: 'var(--brass-bright)' }}>
                  #{unit.unitNumber}
                </span>
                {version.availableForSale && (
                  <span className="mode-tag">{t.catalog.forSaleTag}</span>
                )}
                {version.availableForRent && (
                  <span className="mode-tag">{t.catalog.forRentTag}</span>
                )}
              </div>

              <h1 style={{ margin: '0 0 6px', fontFamily: 'var(--font-display)', fontSize: 'clamp(1.55rem, 2.8vw, 2.1rem)', lineHeight: 1.2 }}>
                {version.name[lang]}
              </h1>
              <div style={{ fontSize: '1.05rem', fontWeight: 700, color: 'var(--brass-bright)', marginBottom: 10 }}>
                {unit.label[lang]}
              </div>
              <p style={{ margin: 0, color: 'var(--ivory-muted)', fontSize: '0.95rem' }}>
                {unit.note[lang]} — {version.description[lang]}
              </p>
            </div>

            <div>
              <span className="mono-kicker" style={{ display: 'block', marginBottom: 10 }}>
                {t.detailPage.specsHeading}
              </span>
              <div className="detail-specs-grid">
                {specs.map((spec) => (
                  <div key={spec.label.en} className="detail-spec-cell">
                    <div style={{ fontSize: '0.74rem', color: 'var(--silver-muted)' }}>
                      {spec.label[lang]}
                    </div>
                    <div style={{ fontSize: '0.9rem', fontWeight: 700, marginTop: 3 }}>
                      {spec.value[lang]}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* CONTACT, SHOP LOCATION LINK & WHATSAPP GROUP RIGHT ON UNIT DETAIL PAGE */}
            <div className="unit-contact-hub" data-testid="unit-contact-hub">
              <div>
                <span className="mono-kicker" style={{ fontSize: '0.7rem', display: 'block', marginBottom: 4 }}>
                  {t.detailPage.contactShopHeading}
                </span>
                <p style={{ margin: 0, fontSize: '0.85rem', color: 'var(--ivory-muted)' }}>
                  {t.detailPage.contactShopSubtitle}
                </p>
              </div>

              <div className="detail-action-grid">
                <a href={buildTelHref(primaryPhone)} className="btn-brass">
                  <PhoneCall size={16} />
                  <span>{t.detailPage.callOwnerBtn}</span>
                </a>
                <a
                  href={whatsappItemUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-outline"
                >
                  <MessageCircle size={17} color="#34d399" />
                  <span>{t.detailPage.whatsappItemBtn}</span>
                </a>
                {business.locationMapUrl && (
                  <a
                    href={business.locationMapUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-outline"
                    style={{ gridColumn: '1 / -1' }}
                    data-testid="unit-shop-location-link"
                  >
                    <MapPin size={16} color="#E0A94F" />
                    <span>{t.contact.viewOnMapBtn}</span>
                    <ExternalLink size={14} />
                  </a>
                )}
              </div>

              {business.contactPhones.length > 0 && (
                <div className="contact-list-stack">
                  {business.contactPhones.map((c) => (
                    <a
                      key={c.id}
                      href={buildTelHref(c.phone)}
                      className="contact-entry-row"
                      style={{ background: 'var(--bg-void)' }}
                    >
                      <span className="contact-entry-label">
                        <Phone size={14} color="#E0A94F" style={{ flexShrink: 0 }} />
                        <span>{c.label[lang]}</span>
                      </span>
                      <strong className="contact-entry-value">{c.phone}</strong>
                    </a>
                  ))}
                </div>
              )}

              {business.whatsappGroups.length > 0 && (
                <div className="contact-groups-grid">
                  {business.whatsappGroups.map((grp, idx) => (
                    <div key={grp.id} className="whatsapp-group-card" style={{ padding: 14 }}>
                      <div className="contact-group-head">
                        <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8, minWidth: 0 }}>
                          <Users size={16} color="#34d399" style={{ flexShrink: 0 }} />
                          <strong style={{ fontSize: '0.9rem' }}>{grp.name[lang]}</strong>
                        </span>
                        {grp.groupNumber && (
                          <span className="contact-group-badge">
                            {t.contact.groupNumberLabel}: {grp.groupNumber}
                          </span>
                        )}
                      </div>
                      <a
                        href={grp.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="whatsapp-group-btn"
                        data-testid={idx === 0 ? 'unit-whatsapp-group-link' : `unit-whatsapp-group-${idx}`}
                      >
                        <MessageCircle size={15} />
                        <span>{t.contact.whatsappGroupBtn}</span>
                      </a>
                    </div>
                  ))}
                </div>
              )}

              {(business.instagramAccounts ?? []).length > 0 && (
                <div className="contact-groups-grid">
                  {(business.instagramAccounts ?? []).map((ig, idx) => (
                    <div key={ig.id} className="instagram-card" style={{ padding: 14 }}>
                      <div className="contact-group-head">
                        <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8, minWidth: 0 }}>
                          <InstagramIcon size={16} color="#f472b6" />
                          <strong style={{ fontSize: '0.9rem' }}>{ig.name[lang]}</strong>
                        </span>
                        <span className="instagram-handle-badge">
                          {formatInstagramHandle(ig.handle, ig.url)}
                        </span>
                      </div>
                      <a
                        href={buildInstagramUrl(ig.url, ig.handle)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="instagram-btn"
                        data-testid={idx === 0 ? 'unit-instagram-link' : `unit-instagram-link-${idx}`}
                      >
                        <InstagramIcon size={15} color="#ffffff" />
                        <span>{t.contact.instagramFollowBtn}</span>
                      </a>
                    </div>
                  ))}
                </div>
              )}

              <button
                type="button"
                className="btn-outline"
                style={{ width: '100%' }}
                onClick={onRequestCallback}
              >
                <Send size={15} />
                <span>{t.detailPage.requestCallbackBtn}</span>
              </button>
            </div>
          </div>
        </div>

        {otherUnits.length > 0 && (
          <div style={{ marginTop: 56, paddingTop: 38, borderTop: '1px solid var(--hairline)' }}>
            <h2 style={{ margin: '0 0 20px', fontFamily: 'var(--font-display)', fontSize: '1.35rem' }}>
              {t.detailPage.otherUnitsHeading}
            </h2>
            <div className="gear-grid">
              {otherUnits.map((other) => (
                <article key={other.id} className="gear-card clean-card">
                  <button
                    type="button"
                    className="gear-card-trigger"
                    onClick={() => {
                      setSelectedAngleIdx(0);
                      setZoomed(false);
                      onSelectUnit(other);
                    }}
                  >
                    <div className="gear-media">
                      <img src={other.image || version.image} alt={other.label[lang]} loading="lazy" />
                      <span className="unit-number-badge">
                        {t.catalog.unitNumberTag} #{other.unitNumber}
                      </span>
                    </div>
                    <div className="gear-body clean-body">
                      <span className="mono-kicker" style={{ fontSize: '0.7rem' }}>
                        #{other.unitNumber} • {other.code}
                      </span>
                      <h3 className="gear-title">{other.label[lang]}</h3>
                      <p className="gear-tagline" style={{ marginBottom: 0 }}>
                        {other.note[lang]}
                      </p>
                    </div>
                  </button>
                </article>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
