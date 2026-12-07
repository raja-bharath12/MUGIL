import { ArrowDownRight, PhoneCall } from 'lucide-react';
import { useState } from 'react';
import type { Translations } from '../i18n/translations';
import type { BusinessInfo, HeroShowcaseTab, Lang } from '../types';
import { buildTelHref } from '../utils/siteApi';

interface HeroSectionProps {
  lang: Lang;
  t: Translations;
  business: BusinessInfo;
  showcaseTabs: HeroShowcaseTab[];
}

export function HeroSection({ lang, t, business, showcaseTabs }: HeroSectionProps) {
  const [activeTabIdx, setActiveTabIdx] = useState(0);
  const currentTab = showcaseTabs[activeTabIdx] ?? showcaseTabs[0];
  const primaryPhone = business.contactPhones[0]?.phone ?? '+91 98765 43210';

  return (
    <section id="home" className="hero-editorial">
      <div className="container hero-split-grid">
        <div className="hero-left">
          <div>
            <span className="mono-kicker">{t.hero.locationLabel}</span>
            <h1 className="hero-headline">{t.hero.headline}</h1>
            <p className="hero-subline">{t.hero.subline}</p>

            <div className="hero-btn-row">
              <a
                href={buildTelHref(primaryPhone)}
                className="btn-brass"
              >
                <PhoneCall size={17} />
                <span>{t.hero.primaryCta}</span>
              </a>
              <a href="#catalog" className="btn-outline">
                <span>{t.hero.secondaryCta}</span>
                <ArrowDownRight size={17} />
              </a>
            </div>
          </div>

          <div className="hero-trust-strip">
            {t.hero.trustPoints.map((pt) => (
              <div key={pt.code} className="hero-trust-item">
                <span className="hero-trust-code">{pt.code}</span>
                <span className="hero-trust-label">{pt.label}</span>
              </div>
            ))}
          </div>
        </div>

        {currentTab && (
          <div className="hero-right">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span className="mono-kicker">{t.hero.showcaseCaption}</span>
              <span className="mono-kicker" style={{ color: 'var(--silver-muted)' }}>
                {currentTab.code} / 0{showcaseTabs.length}
              </span>
            </div>

            <div className="showcase-frame">
              <img
                src={currentTab.image}
                alt={currentTab.title[lang]}
                className="showcase-photo"
              />
              <div className="showcase-overlay-info">
                <div style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '1.2rem' }}>
                  {currentTab.title[lang]}
                </div>
                <div style={{ fontSize: '0.88rem', color: 'var(--ivory-muted)', marginTop: 2 }}>
                  {currentTab.subtitle[lang]}
                </div>
                <div className="mono-kicker" style={{ marginTop: 8, fontSize: '0.7rem' }}>
                  {currentTab.specLine[lang]}
                </div>
              </div>
            </div>

            <div className="showcase-tabs" role="tablist" aria-label="Hardware showcase">
              {showcaseTabs.map((tab, idx) => (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={activeTabIdx === idx}
                  className={`showcase-tab-btn ${activeTabIdx === idx ? 'active' : ''}`}
                  onClick={() => setActiveTabIdx(idx)}
                >
                  <div className="mono-kicker" style={{ fontSize: '0.68rem', marginBottom: 4 }}>
                    {tab.code}
                  </div>
                  <div style={{ fontSize: '0.84rem', fontWeight: 700, color: 'var(--ivory)' }}>
                    {tab.title[lang]}
                  </div>
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
