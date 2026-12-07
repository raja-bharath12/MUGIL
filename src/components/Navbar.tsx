import {
  AlertCircle,
  CheckCircle2,
  ChevronDown,
  LogIn,
  LogOut,
  Mail,
  Menu,
  RefreshCw,
  Shield,
  X,
} from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import type { Translations } from '../i18n/translations';
import { isAuthorizedAdminEmail } from '../lib/firebase';
import type { AuthUser, BusinessInfo, Lang } from '../types';
import { BrandMark } from './BrandMark';
import type { AuthModalMode } from './LoginModal';

interface NavbarProps {
  lang: Lang;
  t: Translations;
  business: BusinessInfo;
  authUser: AuthUser | null;
  onChangeLang: (lang: Lang) => void;
  onOpenLogin: (mode?: AuthModalMode) => void;
  onSignOut: () => void;
  onOpenAdmin: () => void;
  onResendVerification: () => Promise<void>;
  onRefreshVerification: () => Promise<void>;
  onReopenGateway: () => void;
  onNavigateSection: (sectionId: string) => void;
}

function getInitials(name: string, email: string): string {
  const source = name.trim() || email.split('@')[0] || 'U';
  const parts = source.split(/\s+/).filter(Boolean);
  if (parts.length >= 2) {
    return `${parts[0][0]}${parts[1][0]}`.toUpperCase();
  }
  return source.slice(0, 2).toUpperCase();
}

export function Navbar({
  lang,
  t,
  business,
  authUser,
  onChangeLang,
  onOpenLogin,
  onSignOut,
  onOpenAdmin,
  onResendVerification,
  onRefreshVerification,
  onReopenGateway,
  onNavigateSection,
}: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [accountOpen, setAccountOpen] = useState(false);
  const [resending, setResending] = useState(false);
  const [checkingVerify, setCheckingVerify] = useState(false);
  const accountMenuRef = useRef<HTMLDivElement | null>(null);

  const isAccountMenuOpen = Boolean(authUser && accountOpen);

  useEffect(() => {
    if (!isAccountMenuOpen) return;
    const handleOutside = (e: MouseEvent) => {
      if (accountMenuRef.current && !accountMenuRef.current.contains(e.target as Node)) {
        setAccountOpen(false);
      }
    };
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setAccountOpen(false);
    };
    document.addEventListener('mousedown', handleOutside);
    window.addEventListener('keydown', handleEsc);
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      window.removeEventListener('keydown', handleEsc);
    };
  }, [isAccountMenuOpen]);

  const navLinks = [
    { id: 'home', label: t.nav.home },
    { id: 'catalog', label: t.nav.catalog },
    { id: 'trust', label: t.nav.trust },
    { id: 'contact', label: t.nav.contact },
  ];

  const handleLinkClick = (sectionId: string) => {
    setMobileOpen(false);
    onNavigateSection(sectionId);
  };

  const handleResend = async () => {
    setResending(true);
    try {
      await onResendVerification();
    } finally {
      setResending(false);
    }
  };

  const handleCheckVerify = async () => {
    setCheckingVerify(true);
    try {
      await onRefreshVerification();
    } finally {
      setCheckingVerify(false);
    }
  };

  const isOwnerUnverified = Boolean(
    authUser && isAuthorizedAdminEmail(authUser.email) && !authUser.isAdmin
  );

  const initials = authUser ? getInitials(authUser.displayName, authUser.email) : '';

  return (
    <header className="navbar">
      <div className="container navbar-inner">
        <a
          href="#home"
          className="nav-brand"
          onClick={(e) => {
            e.preventDefault();
            handleLinkClick('home');
          }}
        >
          <BrandMark size={38} />
          <div>
            <span className="nav-brand-name">{business.brandName[lang]}</span>
            <span className="nav-brand-sub">
              {lang === 'ta' ? 'விற்பனை & வாடகை' : 'AUDIO • LIGHTING'}
            </span>
          </div>
        </a>

        <nav className="nav-links" aria-label="Main navigation">
          {navLinks.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className="nav-link"
              onClick={(e) => {
                e.preventDefault();
                handleLinkClick(item.id);
              }}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="nav-actions">
          <div className="lang-toggle" role="group" aria-label="Language switch">
            <button
              type="button"
              className={`lang-toggle-btn ${lang === 'ta' ? 'active' : ''}`}
              onClick={() => onChangeLang('ta')}
              data-testid="nav-lang-ta"
            >
              தமிழ்
            </button>
            <button
              type="button"
              className={`lang-toggle-btn ${lang === 'en' ? 'active' : ''}`}
              onClick={() => onChangeLang('en')}
              data-testid="nav-lang-en"
            >
              EN
            </button>
          </div>

          {!authUser ? (
            <button
              type="button"
              className="inquiry-nav-btn"
              onClick={() => onOpenLogin('signin')}
              data-testid="nav-login-btn"
            >
              <LogIn size={15} />
              <span className="btn-label">{t.nav.loginBtn}</span>
            </button>
          ) : (
            <>
              {authUser.isAdmin && (
                <button
                  type="button"
                  className="inquiry-nav-btn"
                  onClick={onOpenAdmin}
                  data-testid="nav-admin-btn"
                >
                  <Shield size={15} />
                  <span className="btn-label">{t.nav.adminBtn}</span>
                </button>
              )}

              <div className="nav-account-wrap" ref={accountMenuRef}>
                <button
                  type="button"
                  className="nav-account-trigger"
                  aria-label={t.nav.accountMenuLabel}
                  aria-haspopup="menu"
                  aria-expanded={isAccountMenuOpen}
                  onClick={() => setAccountOpen((prev) => !prev)}
                  data-testid="nav-account-btn"
                >
                  <span className="nav-avatar">
                    {authUser.photoURL ? (
                      <img
                        src={authUser.photoURL}
                        alt={authUser.displayName}
                        referrerPolicy="no-referrer"
                      />
                    ) : (
                      initials
                    )}
                  </span>
                  <span className="nav-account-name">{authUser.displayName}</span>
                  <ChevronDown
                    size={14}
                    style={{
                      transform: isAccountMenuOpen ? 'rotate(180deg)' : 'rotate(0deg)',
                      transition: 'transform 0.16s ease',
                      color: 'var(--ivory-muted)',
                    }}
                  />
                </button>

                {isAccountMenuOpen && (
                  <div className="nav-account-menu" role="menu">
                    <div className="nav-account-header">
                      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8 }}>
                        <strong style={{ fontSize: '0.92rem', fontFamily: 'var(--font-display)' }}>
                          {authUser.displayName}
                        </strong>
                        <span
                          className="mono-kicker"
                          style={{ fontSize: '0.62rem', letterSpacing: '0.08em' }}
                        >
                          {authUser.isAdmin ? t.nav.roleAdminBadge : t.nav.roleCustomerBadge}
                        </span>
                      </div>
                      <span
                        style={{
                          fontSize: '0.78rem',
                          color: 'var(--ivory-muted)',
                          wordBreak: 'break-all',
                        }}
                      >
                        {authUser.email}
                      </span>

                      {authUser.emailVerified !== undefined && (
                        <span
                          className={`nav-status-pill ${
                            authUser.emailVerified ? 'verified' : 'unverified'
                          }`}
                        >
                          {authUser.emailVerified ? (
                            <CheckCircle2 size={12} />
                          ) : (
                            <AlertCircle size={12} />
                          )}
                          <span>
                            {authUser.emailVerified ? t.nav.verifiedBadge : t.nav.unverifiedBadge}
                          </span>
                        </span>
                      )}
                    </div>

                    <div className="nav-menu-list">
                      {authUser.emailVerified === false && (
                        <>
                          <button
                            type="button"
                            className="nav-menu-item"
                            role="menuitem"
                            disabled={resending || checkingVerify}
                            onClick={handleCheckVerify}
                          >
                            <RefreshCw size={15} color="#34d399" />
                            <span>
                              {checkingVerify
                                ? t.nav.checkingVerificationBtn
                                : t.nav.checkVerificationBtn}
                            </span>
                          </button>
                          <button
                            type="button"
                            className="nav-menu-item"
                            role="menuitem"
                            disabled={resending || checkingVerify}
                            onClick={handleResend}
                          >
                            <Mail size={15} color="#E0A94F" />
                            <span>
                              {resending
                                ? t.nav.resendingVerificationBtn
                                : t.nav.resendVerificationBtn}
                            </span>
                          </button>
                        </>
                      )}

                      {(authUser.isAdmin || isOwnerUnverified) && (
                        <button
                          type="button"
                          className="nav-menu-item"
                          role="menuitem"
                          onClick={() => {
                            setAccountOpen(false);
                            onOpenAdmin();
                          }}
                        >
                          <Shield size={15} color="#E0A94F" />
                          <span>
                            {authUser.isAdmin ? t.nav.adminBtn : t.nav.unlockAdminBtn}
                          </span>
                        </button>
                      )}

                      <button
                        type="button"
                        className="nav-menu-item danger"
                        role="menuitem"
                        onClick={() => {
                          setAccountOpen(false);
                          onSignOut();
                        }}
                        data-testid="nav-logout-btn"
                      >
                        <LogOut size={15} />
                        <span>{t.nav.logoutBtn}</span>
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </>
          )}

          <button
            type="button"
            className="mobile-menu-btn"
            aria-label="Toggle navigation"
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
          >
            {mobileOpen ? <X size={19} /> : <Menu size={19} />}
          </button>
        </div>
      </div>

      <div className={`mobile-drawer ${mobileOpen ? 'open' : ''}`}>
        {navLinks.map((item) => (
          <a
            key={item.id}
            href={`#${item.id}`}
            className="nav-link"
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick(item.id);
            }}
          >
            {item.label}
          </a>
        ))}

        {!authUser ? (
          <div style={{ display: 'flex', gap: 8, padding: '8px 12px' }}>
            <button
              type="button"
              className="btn-brass"
              style={{ flex: 1, padding: '9px 12px', fontSize: '0.84rem' }}
              onClick={() => {
                setMobileOpen(false);
                onOpenLogin('signin');
              }}
            >
              {t.auth.signInTab}
            </button>
            <button
              type="button"
              className="btn-outline"
              style={{ flex: 1, padding: '9px 12px', fontSize: '0.84rem' }}
              onClick={() => {
                setMobileOpen(false);
                onOpenLogin('signup');
              }}
            >
              {t.auth.signUpTab}
            </button>
          </div>
        ) : (
          <div
            style={{
              margin: '6px 0',
              padding: '10px 12px',
              background: 'var(--bg-void)',
              border: '1px solid var(--hairline)',
              borderRadius: 4,
              display: 'flex',
              flexDirection: 'column',
              gap: 6,
            }}
          >
            <strong style={{ fontSize: '0.88rem' }}>{authUser.displayName}</strong>
            <span style={{ fontSize: '0.76rem', color: 'var(--ivory-muted)' }}>
              {authUser.email}
            </span>
            {authUser.emailVerified === false && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
                <button
                  type="button"
                  className="auth-link-btn"
                  style={{ textAlign: 'left', fontSize: '0.76rem', color: '#34d399' }}
                  disabled={resending || checkingVerify}
                  onClick={handleCheckVerify}
                >
                  {checkingVerify ? t.nav.checkingVerificationBtn : t.nav.checkVerificationBtn}
                </button>
                <button
                  type="button"
                  className="auth-link-btn"
                  style={{ textAlign: 'left', fontSize: '0.76rem' }}
                  disabled={resending || checkingVerify}
                  onClick={handleResend}
                >
                  {resending ? t.nav.resendingVerificationBtn : t.nav.resendVerificationBtn}
                </button>
              </div>
            )}
            <div style={{ display: 'flex', gap: 8, marginTop: 4 }}>
              {(authUser.isAdmin || isOwnerUnverified) && (
                <button
                  type="button"
                  className="btn-brass"
                  style={{ flex: 1, padding: '7px 10px', fontSize: '0.78rem' }}
                  onClick={() => {
                    setMobileOpen(false);
                    onOpenAdmin();
                  }}
                >
                  <Shield size={14} />
                  <span>{authUser.isAdmin ? t.nav.adminBtn : t.nav.unlockAdminBtn}</span>
                </button>
              )}
              <button
                type="button"
                className="btn-outline"
                style={{ flex: 1, padding: '7px 10px', fontSize: '0.78rem', color: 'var(--rose)' }}
                onClick={() => {
                  setMobileOpen(false);
                  onSignOut();
                }}
                data-testid="mobile-logout-btn"
              >
                <LogOut size={14} />
                <span>{t.nav.logoutBtn}</span>
              </button>
            </div>
          </div>
        )}

        <button
          type="button"
          className="nav-link"
          style={{
            textAlign: 'left',
            background: 'none',
            border: 'none',
            cursor: 'pointer',
            color: 'var(--brass)',
          }}
          onClick={() => {
            setMobileOpen(false);
            onReopenGateway();
          }}
        >
          {t.nav.changeGateway}
        </button>
      </div>
    </header>
  );
}
