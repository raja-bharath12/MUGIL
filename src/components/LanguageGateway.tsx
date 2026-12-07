import { ArrowRight } from 'lucide-react';
import { translations } from '../i18n/translations';
import type { BusinessInfo, Lang } from '../types';
import { BrandMark } from './BrandMark';

interface LanguageGatewayProps {
  business: BusinessInfo;
  onSelectLanguage: (lang: Lang) => void;
}

export function LanguageGateway({
  business,
  onSelectLanguage,
}: LanguageGatewayProps) {
  const gw = translations.en.gateway;

  return (
    <main className="gateway-curtain" aria-label="Language selection">
      <img src="/images/hero-stage.jpg" alt="" className="gateway-bg-photo" />
      <div className="gateway-vignette" />

      <header className="gateway-topbar">
        <div className="gateway-brand-lockup">
          <BrandMark size={40} />
          <div>
            <div style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '1.15rem', letterSpacing: '0.04em' }}>
              {business.brandName.en}
            </div>
            <div className="mono-kicker" style={{ fontSize: '0.68rem' }}>
              {business.brandName.ta}
            </div>
          </div>
        </div>

        <div className="gateway-topbar-kicker" style={{ textAlign: 'right', fontSize: '0.82rem', color: 'var(--ivory-muted)' }}>
          <div>{gw.kickerEn}</div>
          <div style={{ color: 'var(--brass)', fontSize: '0.78rem' }}>{gw.kickerTa}</div>
        </div>
      </header>

      <div className="gateway-split">
        <button
          type="button"
          className="gateway-half"
          onClick={() => onSelectLanguage('ta')}
          data-testid="choose-tamil"
        >
          <span className="gateway-half-code">01 / தமிழ் • TAMIL EDITION</span>
          <h1 className="gateway-half-title">{gw.tamilTitle}</h1>
          <p className="gateway-half-sub">{gw.tamilSub}</p>
          <span className="gateway-half-cta">
            <span>{gw.tamilAction.replace(' →', '')}</span>
            <ArrowRight size={17} />
          </span>
        </button>

        <button
          type="button"
          className="gateway-half"
          onClick={() => onSelectLanguage('en')}
          data-testid="choose-english"
        >
          <span className="gateway-half-code">02 / ENGLISH • ஆங்கிலம்</span>
          <h1 className="gateway-half-title">{gw.englishTitle}</h1>
          <p className="gateway-half-sub">{gw.englishSub}</p>
          <span className="gateway-half-cta">
            <span>{gw.englishAction.replace(' →', '')}</span>
            <ArrowRight size={17} />
          </span>
        </button>
      </div>

      <footer className="gateway-bottom-bar">
        <span>{gw.promptTa} • {gw.promptEn}</span>
        <span style={{ color: 'var(--brass)' }}>{gw.footerNote}</span>
      </footer>
    </main>
  );
}
