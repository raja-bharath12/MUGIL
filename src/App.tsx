import { CheckCircle2, PhoneCall } from 'lucide-react';
import { useEffect, useState } from 'react';
import { AdminDashboard } from './components/AdminDashboard';
import { CatalogSection } from './components/CatalogSection';
import { CategoryVersionsPage } from './components/CategoryVersionsPage';
import { HeroSection } from './components/HeroSection';
import { LanguageGateway } from './components/LanguageGateway';
import { type AuthModalMode, LoginModal } from './components/LoginModal';
import { Navbar } from './components/Navbar';
import { TrustAndContact } from './components/TrustAndContact';
import { UnitDetailPage } from './components/UnitDetailPage';
import { VersionUnitsPage } from './components/VersionUnitsPage';
import { DEFAULT_SITE_DATA } from './data/defaultSiteData';
import { translations } from './i18n/translations';
import { isAuthorizedAdminEmail } from './lib/firebase';
import type {
  AuthUser,
  EquipmentCategory,
  EquipmentItem,
  EquipmentUnit,
  Lang,
  SiteData,
} from './types';
import {
  refreshCurrentAuthUser,
  resendVerificationEmail,
  signOutUser,
  subscribeToAuthUser,
  subscribeToSiteData,
} from './utils/siteApi';

function getInitialLanguageFromUrl(): Lang | null {
  if (typeof window === 'undefined') return null;
  const params = new URLSearchParams(window.location.search);
  const urlLang = params.get('lang');
  if (urlLang === 'ta' || urlLang === 'en') return urlLang;
  return null;
}

interface ParsedRoute {
  isAdmin: boolean;
  categoryId: EquipmentCategory | null;
  versionId: string | null;
  unitId: string | null;
}

function getRouteFromHash(): ParsedRoute {
  if (typeof window === 'undefined') {
    return { isAdmin: false, categoryId: null, versionId: null, unitId: null };
  }
  const hash = window.location.hash;
  if (hash === '#admin') {
    return { isAdmin: true, categoryId: null, versionId: null, unitId: null };
  }
  if (hash.startsWith('#category/')) {
    const cat = hash.slice('#category/'.length) as EquipmentCategory;
    return { isAdmin: false, categoryId: cat, versionId: null, unitId: null };
  }
  if (hash.startsWith('#version/')) {
    const ver = hash.slice('#version/'.length);
    return { isAdmin: false, categoryId: null, versionId: ver, unitId: null };
  }
  if (hash.startsWith('#unit/')) {
    const parts = hash.slice('#unit/'.length).split('/');
    return {
      isAdmin: false,
      categoryId: null,
      versionId: parts[0] || null,
      unitId: parts[1] || null,
    };
  }
  return { isAdmin: false, categoryId: null, versionId: null, unitId: null };
}

function normalizeSiteData(raw: SiteData): SiteData {
  const business = {
    ...DEFAULT_SITE_DATA.business,
    ...(raw.business ?? {}),
    instagramAccounts: Array.isArray(raw.business?.instagramAccounts)
      ? raw.business.instagramAccounts
      : DEFAULT_SITE_DATA.business.instagramAccounts ?? [],
  };
  const categories =
    Array.isArray(raw.categories) && raw.categories.length > 0
      ? raw.categories
      : DEFAULT_SITE_DATA.categories;
  const catalog = (raw.catalog ?? DEFAULT_SITE_DATA.catalog).map((item) => {
    const fallback = DEFAULT_SITE_DATA.catalog.find((d) => d.id === item.id);
    return {
      ...item,
      units:
        Array.isArray(item.units) && item.units.length > 0
          ? item.units
          : fallback?.units ?? [],
    };
  });
  return { ...raw, business, categories, catalog };
}

export function App() {
  const [siteData, setSiteData] = useState<SiteData>(DEFAULT_SITE_DATA);
  const [authUser, setAuthUser] = useState<AuthUser | null>(null);
  const [lang, setLang] = useState<Lang | null>(() => getInitialLanguageFromUrl());

  const [route, setRoute] = useState<ParsedRoute>(() => getRouteFromHash());
  const [loginModalOpen, setLoginModalOpen] = useState(false);
  const [loginModalMode, setLoginModalMode] = useState<AuthModalMode>('signin');
  const [toastMsg, setToastMsg] = useState<string | null>(null);

  const activeLang: Lang = lang ?? 'en';
  const t = translations[activeLang];

  useEffect(() => {
    const unsubSite = subscribeToSiteData((data) => setSiteData(normalizeSiteData(data)));
    const unsubAuth = subscribeToAuthUser((user) => setAuthUser(user));
    return () => {
      unsubSite();
      unsubAuth();
    };
  }, []);

  useEffect(() => {
    document.documentElement.lang = activeLang;
    document.title = lang ? translations[lang].metaTitle : 'MUGIL SOUNDS | தமிழ் • English';
  }, [activeLang, lang]);

  useEffect(() => {
    const onHashChange = () => {
      setRoute(getRouteFromHash());
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  useEffect(() => {
    if (!toastMsg) return;
    const timer = window.setTimeout(() => setToastMsg(null), 2800);
    return () => window.clearTimeout(timer);
  }, [toastMsg]);

  const showToast = (msg: string) => setToastMsg(msg);

  const pushRoute = (nextHash: string, nextRoute: ParsedRoute) => {
    setRoute(nextRoute);
    window.history.pushState(null, '', nextHash);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectGatewayLang = (chosen: Lang) => {
    setLang(chosen);
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  };

  const handleChangeLang = (chosen: Lang) => {
    if (chosen === lang) return;
    setLang(chosen);
    showToast(translations[chosen].toast.langSwitched);
  };

  const handleNavigateSection = (sectionId: string) => {
    setRoute({ isAdmin: false, categoryId: null, versionId: null, unitId: null });
    window.history.pushState(null, '', `#${sectionId}`);
    window.setTimeout(() => {
      document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
    }, 30);
  };

  const openLoginModal = (mode: AuthModalMode = 'signin') => {
    setLoginModalMode(mode);
    setLoginModalOpen(true);
  };

  const handleAuthenticated = (user: AuthUser, meta?: { isNewRegistration?: boolean }) => {
    setAuthUser(user);
    setLoginModalOpen(false);
    if (meta?.isNewRegistration) {
      showToast(t.auth.signedUpToast(user.email));
    } else {
      showToast(t.auth.signedInToast(user.displayName || user.email));
    }
    if ((user.isAdmin || isAuthorizedAdminEmail(user.email)) && !route.isAdmin) {
      pushRoute('#admin', { isAdmin: true, categoryId: null, versionId: null, unitId: null });
    }
  };

  const handleResendVerification = async () => {
    if (!authUser) return;
    try {
      await resendVerificationEmail();
      showToast(t.auth.verificationSentToast(authUser.email));
    } catch {
      showToast(t.auth.verificationFailedToast);
    }
  };

  const handleRefreshVerification = async (silent = false) => {
    try {
      const refreshed = await refreshCurrentAuthUser();
      if (!refreshed) return;
      setAuthUser(refreshed);
      if (refreshed.isAdmin) {
        showToast(t.auth.verificationUnlockedToast);
        if (!route.isAdmin) {
          pushRoute('#admin', { isAdmin: true, categoryId: null, versionId: null, unitId: null });
        }
      } else if (!silent) {
        showToast(t.auth.verificationStillPendingToast);
      }
    } catch {
      if (!silent) {
        showToast(t.auth.verificationStillPendingToast);
      }
    }
  };

  useEffect(() => {
    if (!authUser || authUser.isAdmin || !isAuthorizedAdminEmail(authUser.email)) {
      return;
    }
    const syncOnReturn = () => {
      if (document.visibilityState === 'hidden') return;
      void refreshCurrentAuthUser()
        .then((refreshed) => {
          if (refreshed && refreshed.isAdmin) {
            setAuthUser(refreshed);
            setToastMsg(translations[lang ?? 'en'].auth.verificationUnlockedToast);
            setRoute({ isAdmin: true, categoryId: null, versionId: null, unitId: null });
            window.history.pushState(null, '', '#admin');
          }
        })
        .catch(() => {});
    };
    window.addEventListener('focus', syncOnReturn);
    document.addEventListener('visibilitychange', syncOnReturn);
    return () => {
      window.removeEventListener('focus', syncOnReturn);
      document.removeEventListener('visibilitychange', syncOnReturn);
    };
  }, [authUser, lang]);

  const handleSignOut = async () => {
    await signOutUser();
    setAuthUser(null);
    if (route.isAdmin) {
      pushRoute('#home', { isAdmin: false, categoryId: null, versionId: null, unitId: null });
    }
    showToast(t.auth.signedOutToast);
  };

  // Resolve current Category / Version / Unit from route
  const activeVersion: EquipmentItem | null = route.versionId
    ? siteData.catalog.find((item) => item.id === route.versionId) ?? null
    : null;

  const activeCategory =
    route.categoryId
      ? siteData.categories.find((c) => c.id === route.categoryId) ?? null
      : activeVersion
      ? siteData.categories.find((c) => c.id === activeVersion.category) ?? null
      : null;

  const activeUnit: EquipmentUnit | null =
    activeVersion && route.unitId
      ? activeVersion.units.find((u) => u.id === route.unitId) ?? null
      : null;

  if (route.isAdmin) {
    return (
      <>
        <AdminDashboard
          lang={activeLang}
          t={t}
          siteData={siteData}
          authUser={authUser}
          onChangeLang={(chosen) => setLang(chosen)}
          onUpdateSiteData={(next) => setSiteData(normalizeSiteData(next))}
          onOpenLogin={() => openLoginModal('signin')}
          onAuthenticated={(user) => handleAuthenticated(user, { isNewRegistration: false })}
          onResendVerification={handleResendVerification}
          onRefreshVerification={() => handleRefreshVerification(false)}
          onSignOut={handleSignOut}
          onExit={() =>
            pushRoute('#home', { isAdmin: false, categoryId: null, versionId: null, unitId: null })
          }
          onShowToast={showToast}
        />
        <button
        type="button"
        className="floating-contact-btn"
        onClick={() => handleNavigateSection('contact')}
        aria-label={t.nav.contact}
        data-testid="floating-contact-btn"
      >
        <PhoneCall size={17} />
        <span>{t.nav.contact}</span>
      </button>

      <LoginModal
          open={loginModalOpen}
          initialMode={loginModalMode}
          lang={activeLang}
          t={t}
          onClose={() => setLoginModalOpen(false)}
          onAuthenticated={handleAuthenticated}
        />
        {toastMsg && (
          <div className="toast-bar" role="status" aria-live="polite">
            <CheckCircle2 size={17} color="#E0A94F" />
            <span>{toastMsg}</span>
          </div>
        )}
      </>
    );
  }

  if (lang === null) {
    return (
      <LanguageGateway
        business={siteData.business}
        onSelectLanguage={handleSelectGatewayLang}
      />
    );
  }

  return (
    <div>
      <Navbar
        lang={lang}
        t={t}
        business={siteData.business}
        authUser={authUser}
        onChangeLang={handleChangeLang}
        onOpenLogin={openLoginModal}
        onSignOut={handleSignOut}
        onOpenAdmin={() =>
          pushRoute('#admin', { isAdmin: true, categoryId: null, versionId: null, unitId: null })
        }
        onResendVerification={handleResendVerification}
        onRefreshVerification={() => handleRefreshVerification(false)}
        onReopenGateway={() => setLang(null)}
        onNavigateSection={handleNavigateSection}
      />

      <main>
        {activeCategory && activeVersion && activeUnit ? (
          <UnitDetailPage
            category={activeCategory}
            version={activeVersion}
            unit={activeUnit}
            business={siteData.business}
            lang={lang}
            t={t}
            onBackToUnits={() =>
              pushRoute(`#version/${activeVersion.id}`, {
                isAdmin: false,
                categoryId: null,
                versionId: activeVersion.id,
                unitId: null,
              })
            }
            onSelectUnit={(unit) =>
              pushRoute(`#unit/${activeVersion.id}/${unit.id}`, {
                isAdmin: false,
                categoryId: null,
                versionId: activeVersion.id,
                unitId: unit.id,
              })
            }
            onRequestCallback={() => handleNavigateSection('contact')}
          />
        ) : activeCategory && activeVersion ? (
          <VersionUnitsPage
            category={activeCategory}
            version={activeVersion}
            lang={lang}
            t={t}
            onBackToVersions={() =>
              pushRoute(`#category/${activeCategory.id}`, {
                isAdmin: false,
                categoryId: activeCategory.id,
                versionId: null,
                unitId: null,
              })
            }
            onSelectUnit={(unit) =>
              pushRoute(`#unit/${activeVersion.id}/${unit.id}`, {
                isAdmin: false,
                categoryId: null,
                versionId: activeVersion.id,
                unitId: unit.id,
              })
            }
          />
        ) : activeCategory ? (
          <CategoryVersionsPage
            category={activeCategory}
            versions={siteData.catalog.filter((item) => item.category === activeCategory.id)}
            lang={lang}
            t={t}
            onBack={() => handleNavigateSection('catalog')}
            onSelectVersion={(ver) =>
              pushRoute(`#version/${ver.id}`, {
                isAdmin: false,
                categoryId: null,
                versionId: ver.id,
                unitId: null,
              })
            }
          />
        ) : (
          <>
            <HeroSection
              lang={lang}
              t={t}
              showcaseTabs={siteData.showcaseTabs}
            />

            <CatalogSection
              lang={lang}
              t={t}
              categories={siteData.categories}
              catalog={siteData.catalog}
              onSelectCategory={(catId) =>
                pushRoute(`#category/${catId}`, {
                  isAdmin: false,
                  categoryId: catId,
                  versionId: null,
                  unitId: null,
                })
              }
            />

            <TrustAndContact
              lang={lang}
              t={t}
              business={siteData.business}
              faqs={siteData.faqs}
              authUser={authUser}
              onOpenLogin={openLoginModal}
              onNavigateSection={handleNavigateSection}
            />
          </>
        )}
      </main>

      <button
        type="button"
        className="floating-contact-btn"
        onClick={() => handleNavigateSection('contact')}
        aria-label={t.nav.contact}
        data-testid="floating-contact-btn"
      >
        <PhoneCall size={17} />
        <span>{t.nav.contact}</span>
      </button>

      <LoginModal
        open={loginModalOpen}
        initialMode={loginModalMode}
        lang={lang}
        t={t}
        onClose={() => setLoginModalOpen(false)}
        onAuthenticated={handleAuthenticated}
      />

      {toastMsg && (
        <div className="toast-bar" role="status" aria-live="polite">
          <CheckCircle2 size={17} color="#E0A94F" />
          <span>{toastMsg}</span>
        </div>
      )}
    </div>
  );
}

export default App;
