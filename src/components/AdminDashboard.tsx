import {
  AlertCircle,
  ArrowLeft,
  Check,
  ExternalLink,
  ImagePlus,
  Inbox,
  Loader2,
  LogOut,
  Mail,
  Package,
  Phone,
  Plus,
  RefreshCw,
  RotateCcw,
  Save,
  Shield,
  SlidersHorizontal,
  Trash2,
  Undo2,
  Upload,
  X,
} from 'lucide-react';
import { type ChangeEvent, useEffect, useState } from 'react';
import type { Translations } from '../i18n/translations';
import { isAuthorizedAdminEmail, isFirebaseConfigured } from '../lib/firebase';
import type {
  AuthUser,
  CallbackRequest,
  EquipmentCategory,
  EquipmentItem,
  EquipmentUnit,
  Lang,
  SiteData,
} from '../types';
import {
  adminResetSiteData,
  adminSaveSiteData,
  adminUploadImage,
  deleteCallbackRequest,
  signInWithGoogle,
  subscribeToCallbackRequests,
} from '../utils/siteApi';

interface AdminDashboardProps {
  lang: Lang;
  t: Translations;
  siteData: SiteData;
  authUser: AuthUser | null;
  onChangeLang: (lang: Lang) => void;
  onUpdateSiteData: (next: SiteData) => void;
  onOpenLogin: () => void;
  onAuthenticated?: (user: AuthUser) => void;
  onResendVerification?: () => Promise<void>;
  onRefreshVerification?: () => Promise<void>;
  onSignOut: () => void;
  onExit: () => void;
  onShowToast: (msg: string) => void;
}

type AdminTab = 'business' | 'products' | 'callbacks' | 'hero';

export function AdminDashboard({
  lang,
  t,
  siteData,
  authUser,
  onChangeLang,
  onUpdateSiteData,
  onOpenLogin,
  onAuthenticated,
  onResendVerification,
  onRefreshVerification,
  onSignOut,
  onExit,
  onShowToast,
}: AdminDashboardProps) {
  const [draftOverride, setDraftOverride] = useState<SiteData | null>(null);
  const [activeTab, setActiveTab] = useState<AdminTab>('business');
  const [saving, setSaving] = useState(false);
  const [uploadingSlot, setUploadingSlot] = useState<string | null>(null);

  const [editingProductId, setEditingProductId] = useState<string | null>(null);
  const [editingUnitId, setEditingUnitId] = useState<string | null>(null);
  const [callbacks, setCallbacks] = useState<CallbackRequest[]>([]);
  const [callbacksError, setCallbacksError] = useState(false);
  const [googleSigningIn, setGoogleSigningIn] = useState(false);
  const [resendingVerify, setResendingVerify] = useState(false);
  const [checkingVerify, setCheckingVerify] = useState(false);
  const [gateError, setGateError] = useState('');
  const [saveError, setSaveError] = useState('');

  const draft = draftOverride ?? siteData;
  const hasUnsavedChanges = draftOverride !== null;

  const setDraft = (updater: SiteData | ((prev: SiteData) => SiteData)) => {
    setDraftOverride((prev) => {
      const base = prev ?? structuredClone(siteData);
      return typeof updater === 'function' ? updater(base) : updater;
    });
  };

  useEffect(() => {
    if (!authUser?.isAdmin) return;
    return subscribeToCallbackRequests(
      (items) => {
        setCallbacksError(false);
        setCallbacks(items);
      },
      () => {
        setCallbacksError(true);
      }
    );
  }, [authUser?.isAdmin]);

  const handleAdminGoogleLogin = async () => {
    setGateError('');
    setGoogleSigningIn(true);
    try {
      const user = await signInWithGoogle();
      onAuthenticated?.(user);
      if (!user.isAdmin) {
        setGateError(t.admin.adminRoleError(user.email));
      }
    } catch (err) {
      const code = err instanceof Error ? err.message : '';
      if (code === 'AUTH_POPUP_CLOSED') {
        setGateError(t.auth.errorPopupClosed);
      } else if (code === 'AUTH_POPUP_BLOCKED') {
        setGateError(t.auth.errorPopupBlocked);
      } else if (code === 'AUTH_UNAUTHORIZED_DOMAIN') {
        setGateError(t.auth.errorUnauthorizedDomain);
      } else {
        setGateError(t.auth.errorGeneric);
      }
    } finally {
      setGoogleSigningIn(false);
    }
  };

  if (!authUser || !authUser.isAdmin) {
    const isOwnerUnverified = Boolean(authUser && isAuthorizedAdminEmail(authUser.email));
    return (
      <main className="admin-login-shell">
        <div className="admin-topbar">
          <div className="container admin-topbar-inner">
            <button type="button" className="btn-outline" onClick={onExit}>
              <ArrowLeft size={16} />
              <span>{t.admin.exitToSite}</span>
            </button>
          </div>
        </div>
        <div className="admin-login-card" style={{ textAlign: 'center' }}>
          <div
            style={{
              width: 50,
              height: 50,
              margin: '0 auto 14px',
              borderRadius: 4,
              background: 'var(--brass-dim)',
              border: '1px solid var(--brass)',
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <Shield size={22} color="#E0A94F" />
          </div>
          <h1 style={{ margin: '0 0 12px', fontFamily: 'var(--font-display)', fontSize: '1.3rem' }}>
            {t.admin.dashboardTitle}
          </h1>
          <p style={{ margin: '0 0 20px', color: 'var(--ivory-muted)', fontSize: '0.92rem' }}>
            {isOwnerUnverified
              ? t.admin.ownerNeedsVerifyNotice
              : authUser
              ? t.admin.signedInCustomerNotice(authUser.email)
              : t.admin.unauthorizedBanner}
          </p>

          {gateError && (
            <div className="auth-alert" role="alert" style={{ textAlign: 'left' }}>
              <AlertCircle size={17} style={{ flexShrink: 0, marginTop: 1 }} />
              <span>{gateError}</span>
            </div>
          )}

          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {isFirebaseConfigured ? (
              <button
                type="button"
                className="auth-google-btn"
                onClick={handleAdminGoogleLogin}
                disabled={googleSigningIn || resendingVerify || checkingVerify}
                data-testid="admin-google-login-btn"
              >
                {googleSigningIn ? (
                  <Loader2 size={17} className="auth-spin" />
                ) : (
                  <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true">
                    <path
                      fill="#4285F4"
                      d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17Z"
                    />
                    <path
                      fill="#34A853"
                      d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.29v3.14C3.26 21.3 7.31 24 12 24Z"
                    />
                    <path
                      fill="#FBBC05"
                      d="M5.28 14.24c-.24-.72-.38-1.49-.38-2.24s.14-1.52.38-2.24V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.99-3.14Z"
                    />
                    <path
                      fill="#EA4335"
                      d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.99 3.14c.95-2.85 3.6-4.96 6.72-4.96Z"
                    />
                  </svg>
                )}
                <span>
                  {authUser && !isOwnerUnverified
                    ? t.admin.switchGoogleAdminBtn
                    : t.admin.adminGoogleBtn}
                </span>
              </button>
            ) : (
              <button type="button" className="btn-brass" onClick={onOpenLogin}>
                {t.nav.loginBtn}
              </button>
            )}

            {isOwnerUnverified && onRefreshVerification && (
              <button
                type="button"
                className="btn-brass"
                disabled={googleSigningIn || resendingVerify || checkingVerify}
                onClick={async () => {
                  setCheckingVerify(true);
                  try {
                    await onRefreshVerification();
                  } finally {
                    setCheckingVerify(false);
                  }
                }}
              >
                {checkingVerify ? (
                  <Loader2 size={16} className="auth-spin" />
                ) : (
                  <RefreshCw size={16} />
                )}
                <span>
                  {checkingVerify ? t.admin.verifyingRefreshBtn : t.admin.verifyRefreshBtn}
                </span>
              </button>
            )}

            {isOwnerUnverified && onResendVerification && (
              <button
                type="button"
                className="btn-outline"
                disabled={googleSigningIn || resendingVerify || checkingVerify}
                onClick={async () => {
                  setResendingVerify(true);
                  try {
                    await onResendVerification();
                  } finally {
                    setResendingVerify(false);
                  }
                }}
              >
                <Mail size={15} color="#E0A94F" />
                <span>
                  {resendingVerify ? t.admin.resendingVerifyBtn : t.admin.resendVerifyBtn}
                </span>
              </button>
            )}

            {isFirebaseConfigured && !isOwnerUnverified && (
              <button
                type="button"
                className="btn-outline"
                onClick={onOpenLogin}
                disabled={googleSigningIn}
              >
                {t.admin.adminEmailSignInBtn}
              </button>
            )}

            {authUser && (
              <button
                type="button"
                className="btn-outline"
                style={{ color: 'var(--rose)' }}
                onClick={onSignOut}
                disabled={googleSigningIn}
              >
                <LogOut size={15} />
                <span>{t.admin.logoutBtn}</span>
              </button>
            )}

            <button
              type="button"
              className="btn-outline"
              onClick={onExit}
              disabled={googleSigningIn}
            >
              {t.admin.exitToSite}
            </button>
          </div>
        </div>
      </main>
    );
  }

  const persistDraft = async (nextDraft: SiteData) => {
    setSaveError('');
    setSaving(true);
    try {
      const saved = await adminSaveSiteData(nextDraft);
      onUpdateSiteData(saved);
      setDraftOverride(null);
      onShowToast(t.admin.savedToast);
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Save error';
      setSaveError(msg);
      onShowToast(msg);
    } finally {
      setSaving(false);
    }
  };

  const handleUploadFile = async (
    file: File | undefined,
    slotKey: string,
    folder: 'products' | 'hero',
    onUrl: (url: string) => void
  ) => {
    if (!file) return;
    setSaveError('');
    setUploadingSlot(slotKey);
    try {
      const uploadedUrl = await adminUploadImage(file, folder);
      onUrl(uploadedUrl);
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Upload failed';
      setSaveError(msg);
      onShowToast(msg);
    } finally {
      setUploadingSlot(null);
    }
  };

  const editingProduct = editingProductId
    ? draft.catalog.find((p) => p.id === editingProductId) ?? null
    : null;

  const editingUnit =
    editingProduct && editingUnitId
      ? editingProduct.units.find((u) => u.id === editingUnitId) ?? null
      : null;

  const updateProduct = (productId: string, updater: (prev: EquipmentItem) => EquipmentItem) => {
    setDraft((prev) => ({
      ...prev,
      catalog: prev.catalog.map((item) => (item.id === productId ? updater(item) : item)),
    }));
  };

  const updateUnit = (
    productId: string,
    unitId: string,
    updater: (prev: EquipmentUnit) => EquipmentUnit
  ) => {
    updateProduct(productId, (prod) => ({
      ...prod,
      units: prod.units.map((u) => (u.id === unitId ? updater(u) : u)),
    }));
  };

  const handleAddNewProduct = () => {
    const newId = `item-${Date.now()}`;
    const sku = `MGL-${Math.floor(100 + Math.random() * 900)}`;
    const newItem: EquipmentItem = {
      id: newId,
      sku,
      category: 'amplifiers',
      name: { en: 'New Equipment Version', ta: 'புதிய சாதன மாடல்' },
      tagline: {
        en: 'Pro grade specification • Contact owner for rate',
        ta: 'உயர் தர சாதனம் • விலைக்கு உரிமையாளரைத் தொடர்பு கொள்ள',
      },
      description: {
        en: 'Enter detailed version overview here.',
        ta: 'சாதனத்தின் முழு விளக்கத்தை இங்கே எழுதவும்.',
      },
      image: '/images/amps-mixer.jpg',
      gallery: [
        { src: '/images/amps-mixer.jpg', angleLabel: { en: 'Front View', ta: 'முன்புறத் தோற்றம்' } },
      ],
      powerRating: '1500W RMS',
      availableForSale: true,
      availableForRent: true,
      specs: [
        { label: { en: 'Power', ta: 'சக்தி' }, value: { en: '1500W RMS', ta: '1500W RMS' } },
      ],
      units: [
        {
          id: `${sku.toLowerCase()}-u01`,
          unitNumber: '01',
          code: `${sku}-01`,
          label: { en: 'Unit #01 • Primary Set', ta: 'எண் #01 • முதன்மை செட்' },
          note: { en: 'Tested & Ready', ta: 'சோதனை செய்யப்பட்டு தயார்' },
          image: '/images/amps-mixer.jpg',
          gallery: [
            { src: '/images/amps-mixer.jpg', angleLabel: { en: 'Front View', ta: 'முன்புறத் தோற்றம்' } },
          ],
          specs: [
            { label: { en: 'Power', ta: 'சக்தி' }, value: { en: '1500W RMS', ta: '1500W RMS' } },
          ],
        },
      ],
    };
    setDraft((prev) => ({
      ...prev,
      catalog: [newItem, ...prev.catalog],
    }));
    setEditingProductId(newId);
    setEditingUnitId(null);
  };

  const handleAddUnitToProduct = (prod: EquipmentItem) => {
    const nextIdx = prod.units.length + 1;
    const padded = String(nextIdx).padStart(2, '0');
    const unitId = `${prod.id}-u${Date.now()}`;
    const newUnit: EquipmentUnit = {
      id: unitId,
      unitNumber: padded,
      code: `${prod.sku}-${padded}`,
      label: { en: `Unit #${padded} • Event Ready`, ta: `எண் #${padded} • நிகழ்ச்சி செட்` },
      note: { en: 'Tested & Ready • Contact Owner', ta: 'சோதனை செய்யப்பட்டு தயார்' },
      image: prod.image,
      gallery: prod.gallery.map((g) => ({ ...g })),
      specs: prod.specs.map((s) => ({ ...s })),
    };
    updateProduct(prod.id, (p) => ({
      ...p,
      units: [...p.units, newUnit],
    }));
    setEditingUnitId(unitId);
  };

  const handleReset = async () => {
    if (!window.confirm(t.admin.resetConfirm)) return;
    setSaveError('');
    try {
      const fresh = await adminResetSiteData();
      setDraftOverride(null);
      onUpdateSiteData(fresh);
      setEditingProductId(null);
      setEditingUnitId(null);
      onShowToast(t.admin.savedToast);
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Reset error';
      setSaveError(msg);
      onShowToast(msg);
    }
  };

  const handleMarkCallbackDone = async (id: string) => {
    try {
      await deleteCallbackRequest(id);
      setCallbacks((prev) => prev.filter((c) => c.id !== id));
      onShowToast(t.admin.callbackRemovedToast);
    } catch (err) {
      onShowToast(err instanceof Error ? err.message : 'Failed to update callback request');
    }
  };

  return (
    <div className="admin-shell">
      <header className="admin-topbar">
        <div className="container admin-topbar-inner">
          <div className="admin-topbar-brand">
            <button
              type="button"
              className="admin-icon-btn compact-mobile"
              onClick={onExit}
              title={t.admin.exitToSite}
              aria-label={t.admin.exitToSite}
              data-testid="admin-exit-btn"
            >
              <ArrowLeft size={16} />
              <span className="admin-btn-text">{t.admin.shortExitBtn}</span>
            </button>
            <div className="admin-header-title">
              <strong>{t.admin.dashboardTitle}</strong>
              <span>{authUser.email}</span>
            </div>
          </div>

          <div className="admin-topbar-actions">
            <div className="lang-toggle" role="group" aria-label="Language switch">
              <button
                type="button"
                className={`lang-toggle-btn ${lang === 'ta' ? 'active' : ''}`}
                onClick={() => onChangeLang('ta')}
              >
                தமிழ்
              </button>
              <button
                type="button"
                className={`lang-toggle-btn ${lang === 'en' ? 'active' : ''}`}
                onClick={() => onChangeLang('en')}
              >
                EN
              </button>
            </div>

            {hasUnsavedChanges && (
              <button
                type="button"
                className="admin-icon-btn"
                onClick={() => {
                  setSaveError('');
                  setDraftOverride(null);
                }}
                disabled={saving}
                title={t.admin.discardChangesBtn}
                aria-label={t.admin.discardChangesBtn}
              >
                <Undo2 size={15} color="#E0A94F" />
                <span>{t.admin.discardChangesBtn}</span>
              </button>
            )}

            <button
              type="button"
              className="admin-save-btn"
              onClick={() => persistDraft(draft)}
              disabled={saving}
              title={t.admin.saveAllBtn}
              data-testid="admin-save-all"
            >
              {saving ? <Loader2 size={15} className="auth-spin" /> : <Save size={15} />}
              <span>{saving ? t.admin.savingText : t.admin.shortSaveBtn}</span>
            </button>

            <button
              type="button"
              className="admin-icon-btn compact-mobile"
              onClick={onSignOut}
              title={t.admin.logoutBtn}
              aria-label={t.admin.logoutBtn}
              style={{ color: 'var(--rose)' }}
            >
              <LogOut size={15} />
              <span className="admin-btn-text">{t.admin.logoutBtn}</span>
            </button>
          </div>
        </div>
      </header>

      <main className="container" style={{ paddingTop: 28, paddingBottom: 72 }}>
        {saveError && (
          <div
            className="auth-alert"
            role="alert"
            style={{ justifyContent: 'space-between', alignItems: 'center', marginBottom: 18 }}
          >
            <div style={{ display: 'flex', alignItems: 'flex-start', gap: 10 }}>
              <AlertCircle size={17} style={{ flexShrink: 0, marginTop: 1 }} />
              <span>{saveError}</span>
            </div>
            <button
              type="button"
              onClick={() => setSaveError('')}
              aria-label="Dismiss error"
              style={{
                background: 'none',
                border: 'none',
                color: 'inherit',
                cursor: 'pointer',
                padding: 4,
                display: 'inline-flex',
              }}
            >
              <X size={15} />
            </button>
          </div>
        )}

        <div className="admin-tab-grid" role="tablist">
          <button
            type="button"
            className={`admin-tab-btn ${activeTab === 'business' ? 'active' : ''}`}
            onClick={() => setActiveTab('business')}
            title={t.admin.tabBusiness}
            data-testid="admin-tab-business"
          >
            <Phone size={16} />
            <span>{t.admin.shortTabBusiness}</span>
          </button>
          <button
            type="button"
            className={`admin-tab-btn ${activeTab === 'products' ? 'active' : ''}`}
            onClick={() => setActiveTab('products')}
            title={t.admin.tabProducts}
            data-testid="admin-tab-products"
          >
            <Package size={16} />
            <span>{t.admin.shortTabProducts}</span>
          </button>
          <button
            type="button"
            className={`admin-tab-btn ${activeTab === 'callbacks' ? 'active' : ''}`}
            onClick={() => setActiveTab('callbacks')}
            title={t.admin.tabCallbacks}
            data-testid="admin-tab-callbacks"
          >
            <Inbox size={16} />
            <span>{t.admin.shortTabCallbacks}</span>
            {callbacks.length > 0 && (
              <span className="admin-tab-badge">{callbacks.length}</span>
            )}
          </button>
          <button
            type="button"
            className={`admin-tab-btn ${activeTab === 'hero' ? 'active' : ''}`}
            onClick={() => setActiveTab('hero')}
            title={t.admin.tabHeroSecurity}
            data-testid="admin-tab-hero"
          >
            <SlidersHorizontal size={16} />
            <span>{t.admin.shortTabHero}</span>
          </button>
        </div>

        {/* TAB 1: CONTACTS, WHATSAPP, GROUPS & LOCATION */}
        {activeTab === 'business' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
            <section className="admin-card">
              <h2 className="admin-section-title">{t.admin.shopIdentityHeading}</h2>
              <div className="admin-two-col">
                <div>
                  <label className="admin-label">{t.admin.emailField}</label>
                  <input
                    type="email"
                    className="field-input"
                    value={draft.business.email}
                    onChange={(e) =>
                      setDraft((prev) => ({
                        ...prev,
                        business: { ...prev.business, email: e.target.value },
                      }))
                    }
                    data-testid="admin-email-input"
                  />
                </div>

                <div>
                  <label className="admin-label">{t.admin.mapUrlField}</label>
                  <div style={{ display: 'flex', gap: 8 }}>
                    <input
                      type="url"
                      className="field-input"
                      value={draft.business.locationMapUrl}
                      onChange={(e) =>
                        setDraft((prev) => ({
                          ...prev,
                          business: { ...prev.business, locationMapUrl: e.target.value },
                        }))
                      }
                      data-testid="admin-map-url-input"
                    />
                    {draft.business.locationMapUrl && (
                      <a
                        href={draft.business.locationMapUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-outline"
                        style={{ whiteSpace: 'nowrap', padding: '9px 12px', fontSize: '0.8rem' }}
                      >
                        <ExternalLink size={14} />
                      </a>
                    )}
                  </div>
                </div>

                <div>
                  <label className="admin-label">{t.admin.addressEn}</label>
                  <input
                    type="text"
                    className="field-input"
                    value={draft.business.address.en}
                    onChange={(e) =>
                      setDraft((prev) => ({
                        ...prev,
                        business: {
                          ...prev.business,
                          address: { ...prev.business.address, en: e.target.value },
                        },
                      }))
                    }
                  />
                </div>

                <div>
                  <label className="admin-label">{t.admin.addressTa}</label>
                  <input
                    type="text"
                    className="field-input"
                    value={draft.business.address.ta}
                    onChange={(e) =>
                      setDraft((prev) => ({
                        ...prev,
                        business: {
                          ...prev.business,
                          address: { ...prev.business.address, ta: e.target.value },
                        },
                      }))
                    }
                  />
                </div>

                <div>
                  <label className="admin-label">{t.admin.hoursEn}</label>
                  <input
                    type="text"
                    className="field-input"
                    value={draft.business.hours.en}
                    onChange={(e) =>
                      setDraft((prev) => ({
                        ...prev,
                        business: {
                          ...prev.business,
                          hours: { ...prev.business.hours, en: e.target.value },
                        },
                      }))
                    }
                  />
                </div>

                <div>
                  <label className="admin-label">{t.admin.hoursTa}</label>
                  <input
                    type="text"
                    className="field-input"
                    value={draft.business.hours.ta}
                    onChange={(e) =>
                      setDraft((prev) => ({
                        ...prev,
                        business: {
                          ...prev.business,
                          hours: { ...prev.business.hours, ta: e.target.value },
                        },
                      }))
                    }
                  />
                </div>
              </div>
            </section>

            <section className="admin-card">
              <div className="admin-card-head">
                <h2 className="admin-section-title" style={{ margin: 0 }}>{t.admin.contactPhonesHeading}</h2>
                <button
                  type="button"
                  className="btn-outline"
                  style={{ padding: '7px 12px', fontSize: '0.82rem' }}
                  onClick={() =>
                    setDraft((prev) => ({
                      ...prev,
                      business: {
                        ...prev.business,
                        contactPhones: [
                          ...prev.business.contactPhones,
                          {
                            id: `ph-${Date.now()}`,
                            label: { en: 'Additional Contact', ta: 'கூடுதல் தொடர்பு எண்' },
                            phone: '+91 ',
                          },
                        ],
                      },
                    }))
                  }
                  data-testid="admin-add-phone-btn"
                >
                  <Plus size={15} />
                  <span>{t.admin.addPhoneBtn.replace('+ ', '')}</span>
                </button>
              </div>

              <div className="admin-list-stack">
                {draft.business.contactPhones.map((entry, idx) => (
                  <div key={entry.id} className="admin-row-box">
                    <div className="admin-three-col">
                      <div>
                        <label className="admin-label">{t.admin.labelEn}</label>
                        <input
                          type="text"
                          className="field-input"
                          value={entry.label.en}
                          onChange={(e) =>
                            setDraft((prev) => ({
                              ...prev,
                              business: {
                                ...prev.business,
                                contactPhones: prev.business.contactPhones.map((c, i) =>
                                  i === idx ? { ...c, label: { ...c.label, en: e.target.value } } : c
                                ),
                              },
                            }))
                          }
                        />
                      </div>
                      <div>
                        <label className="admin-label">{t.admin.labelTa}</label>
                        <input
                          type="text"
                          className="field-input"
                          value={entry.label.ta}
                          onChange={(e) =>
                            setDraft((prev) => ({
                              ...prev,
                              business: {
                                ...prev.business,
                                contactPhones: prev.business.contactPhones.map((c, i) =>
                                  i === idx ? { ...c, label: { ...c.label, ta: e.target.value } } : c
                                ),
                              },
                            }))
                          }
                        />
                      </div>
                      <div>
                        <label className="admin-label">{t.admin.phoneValue}</label>
                        <div style={{ display: 'flex', gap: 8 }}>
                          <input
                            type="tel"
                            className="field-input"
                            value={entry.phone}
                            onChange={(e) =>
                              setDraft((prev) => ({
                                ...prev,
                                business: {
                                  ...prev.business,
                                  contactPhones: prev.business.contactPhones.map((c, i) =>
                                    i === idx ? { ...c, phone: e.target.value } : c
                                  ),
                                },
                              }))
                            }
                          />
                          <button
                            type="button"
                            className="btn-outline"
                            style={{ padding: '8px 10px', color: 'var(--rose)' }}
                            onClick={() =>
                              setDraft((prev) => ({
                                ...prev,
                                business: {
                                  ...prev.business,
                                  contactPhones: prev.business.contactPhones.filter((_, i) => i !== idx),
                                },
                              }))
                            }
                            aria-label={t.admin.removeBtn}
                          >
                            <Trash2 size={15} />
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            <section className="admin-card">
              <div className="admin-card-head">
                <h2 className="admin-section-title" style={{ margin: 0 }}>{t.admin.whatsappNumbersHeading}</h2>
                <button
                  type="button"
                  className="btn-outline"
                  style={{ padding: '7px 12px', fontSize: '0.82rem' }}
                  onClick={() =>
                    setDraft((prev) => ({
                      ...prev,
                      business: {
                        ...prev.business,
                        whatsappNumbers: [
                          ...prev.business.whatsappNumbers,
                          {
                            id: `wa-${Date.now()}`,
                            label: { en: 'Rental WhatsApp Desk', ta: 'வாடகை வாட்ஸ்அப் எண்' },
                            number: '91',
                          },
                        ],
                      },
                    }))
                  }
                  data-testid="admin-add-wa-btn"
                >
                  <Plus size={15} />
                  <span>{t.admin.addWhatsappBtn.replace('+ ', '')}</span>
                </button>
              </div>

              <div className="admin-list-stack">
                {draft.business.whatsappNumbers.map((entry, idx) => (
                  <div key={entry.id} className="admin-row-box">
                    <div className="admin-three-col">
                      <div>
                        <label className="admin-label">{t.admin.labelEn}</label>
                        <input
                          type="text"
                          className="field-input"
                          value={entry.label.en}
                          onChange={(e) =>
                            setDraft((prev) => ({
                              ...prev,
                              business: {
                                ...prev.business,
                                whatsappNumbers: prev.business.whatsappNumbers.map((w, i) =>
                                  i === idx ? { ...w, label: { ...w.label, en: e.target.value } } : w
                                ),
                              },
                            }))
                          }
                        />
                      </div>
                      <div>
                        <label className="admin-label">{t.admin.labelTa}</label>
                        <input
                          type="text"
                          className="field-input"
                          value={entry.label.ta}
                          onChange={(e) =>
                            setDraft((prev) => ({
                              ...prev,
                              business: {
                                ...prev.business,
                                whatsappNumbers: prev.business.whatsappNumbers.map((w, i) =>
                                  i === idx ? { ...w, label: { ...w.label, ta: e.target.value } } : w
                                ),
                              },
                            }))
                          }
                        />
                      </div>
                      <div>
                        <label className="admin-label">{t.admin.phoneValue}</label>
                        <div style={{ display: 'flex', gap: 8 }}>
                          <input
                            type="tel"
                            className="field-input"
                            value={entry.number}
                            onChange={(e) =>
                              setDraft((prev) => ({
                                ...prev,
                                business: {
                                  ...prev.business,
                                  whatsappNumbers: prev.business.whatsappNumbers.map((w, i) =>
                                    i === idx ? { ...w, number: e.target.value } : w
                                  ),
                                },
                              }))
                            }
                          />
                          <button
                            type="button"
                            className="btn-outline"
                            style={{ padding: '8px 10px', color: 'var(--rose)' }}
                            onClick={() =>
                              setDraft((prev) => ({
                                ...prev,
                                business: {
                                  ...prev.business,
                                  whatsappNumbers: prev.business.whatsappNumbers.filter((_, i) => i !== idx),
                                },
                              }))
                            }
                            aria-label={t.admin.removeBtn}
                          >
                            <Trash2 size={15} />
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            <section className="admin-card">
              <div className="admin-card-head">
                <h2 className="admin-section-title" style={{ margin: 0 }}>{t.admin.whatsappGroupsHeading}</h2>
                <button
                  type="button"
                  className="btn-outline"
                  style={{ padding: '7px 12px', fontSize: '0.82rem' }}
                  onClick={() =>
                    setDraft((prev) => ({
                      ...prev,
                      business: {
                        ...prev.business,
                        whatsappGroups: [
                          ...prev.business.whatsappGroups,
                          {
                            id: `wg-${Date.now()}`,
                            name: { en: 'MUGIL SOUNDS Event Updates', ta: 'முகில் சவுண்ட்ஸ் நிகழ்ச்சி குழு' },
                            link: 'https://chat.whatsapp.com/',
                            groupNumber: '+91 98765 43210',
                            description: {
                              en: 'Join for stock updates & lighting reels.',
                              ta: 'புதிய சாதனங்கள் மற்றும் லைட்டிங் வீடியோக்களைப் பார்க்க இணையுங்கள்.',
                            },
                          },
                        ],
                      },
                    }))
                  }
                  data-testid="admin-add-group-btn"
                >
                  <Plus size={15} />
                  <span>{t.admin.addGroupBtn.replace('+ ', '')}</span>
                </button>
              </div>

              <div className="admin-list-stack">
                {draft.business.whatsappGroups.map((grp, idx) => (
                  <div key={grp.id} className="admin-row-box">
                    <div className="admin-two-col">
                      <div>
                        <label className="admin-label">{t.admin.groupNameEn}</label>
                        <input
                          type="text"
                          className="field-input"
                          value={grp.name.en}
                          onChange={(e) =>
                            setDraft((prev) => ({
                              ...prev,
                              business: {
                                ...prev.business,
                                whatsappGroups: prev.business.whatsappGroups.map((g, i) =>
                                  i === idx ? { ...g, name: { ...g.name, en: e.target.value } } : g
                                ),
                              },
                            }))
                          }
                        />
                      </div>
                      <div>
                        <label className="admin-label">{t.admin.groupNameTa}</label>
                        <input
                          type="text"
                          className="field-input"
                          value={grp.name.ta}
                          onChange={(e) =>
                            setDraft((prev) => ({
                              ...prev,
                              business: {
                                ...prev.business,
                                whatsappGroups: prev.business.whatsappGroups.map((g, i) =>
                                  i === idx ? { ...g, name: { ...g.name, ta: e.target.value } } : g
                                ),
                              },
                            }))
                          }
                        />
                      </div>
                      <div>
                        <label className="admin-label">{t.admin.groupLink}</label>
                        <input
                          type="url"
                          className="field-input"
                          value={grp.link}
                          onChange={(e) =>
                            setDraft((prev) => ({
                              ...prev,
                              business: {
                                ...prev.business,
                                whatsappGroups: prev.business.whatsappGroups.map((g, i) =>
                                  i === idx ? { ...g, link: e.target.value } : g
                                ),
                              },
                            }))
                          }
                        />
                      </div>
                      <div>
                        <label className="admin-label">{t.admin.groupNumber}</label>
                        <input
                          type="text"
                          className="field-input"
                          value={grp.groupNumber}
                          onChange={(e) =>
                            setDraft((prev) => ({
                              ...prev,
                              business: {
                                ...prev.business,
                                whatsappGroups: prev.business.whatsappGroups.map((g, i) =>
                                  i === idx ? { ...g, groupNumber: e.target.value } : g
                                ),
                              },
                            }))
                          }
                        />
                      </div>
                      <div>
                        <label className="admin-label">{t.admin.groupDescEn}</label>
                        <input
                          type="text"
                          className="field-input"
                          value={grp.description.en}
                          onChange={(e) =>
                            setDraft((prev) => ({
                              ...prev,
                              business: {
                                ...prev.business,
                                whatsappGroups: prev.business.whatsappGroups.map((g, i) =>
                                  i === idx
                                    ? { ...g, description: { ...g.description, en: e.target.value } }
                                    : g
                                ),
                              },
                            }))
                          }
                        />
                      </div>
                      <div>
                        <label className="admin-label">{t.admin.groupDescTa}</label>
                        <div style={{ display: 'flex', gap: 8 }}>
                          <input
                            type="text"
                            className="field-input"
                            value={grp.description.ta}
                            onChange={(e) =>
                              setDraft((prev) => ({
                                ...prev,
                                business: {
                                  ...prev.business,
                                  whatsappGroups: prev.business.whatsappGroups.map((g, i) =>
                                    i === idx
                                      ? { ...g, description: { ...g.description, ta: e.target.value } }
                                      : g
                                  ),
                                },
                              }))
                            }
                          />
                          <button
                            type="button"
                            className="btn-outline"
                            style={{ padding: '8px 10px', color: 'var(--rose)' }}
                            onClick={() =>
                              setDraft((prev) => ({
                                ...prev,
                                business: {
                                  ...prev.business,
                                  whatsappGroups: prev.business.whatsappGroups.filter((_, i) => i !== idx),
                                },
                              }))
                            }
                            aria-label={t.admin.removeBtn}
                          >
                            <Trash2 size={15} />
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            <section className="admin-card">
              <div className="admin-card-head">
                <h2 className="admin-section-title" style={{ margin: 0 }}>{t.admin.instagramAccountsHeading}</h2>
                <button
                  type="button"
                  className="btn-outline"
                  style={{ padding: '7px 12px', fontSize: '0.82rem' }}
                  onClick={() =>
                    setDraft((prev) => ({
                      ...prev,
                      business: {
                        ...prev.business,
                        instagramAccounts: [
                          ...(prev.business.instagramAccounts ?? []),
                          {
                            id: `ig-${Date.now()}`,
                            name: { en: 'MUGIL SOUNDS Official', ta: 'முகில் சவுண்ட்ஸ் Instagram' },
                            handle: '@mugilsounds',
                            url: 'https://instagram.com/mugilsounds',
                            description: {
                              en: 'Follow for live event clips, soundcheck reels, and new gear drops.',
                              ta: 'நேரடி நிகழ்ச்சி வீடியோக்கள் மற்றும் புதிய சாதனங்களைப் பார்க்க பின்தொடருங்கள்.',
                            },
                          },
                        ],
                      },
                    }))
                  }
                  data-testid="admin-add-instagram-btn"
                >
                  <Plus size={15} />
                  <span>{t.admin.addInstagramBtn.replace('+ ', '')}</span>
                </button>
              </div>

              {(draft.business.instagramAccounts ?? []).length === 0 ? (
                <p style={{ margin: 0, fontSize: '0.88rem', color: 'var(--ivory-muted)' }}>
                  {t.admin.noInstagramNotice}
                </p>
              ) : (
                <div className="admin-list-stack">
                  {(draft.business.instagramAccounts ?? []).map((ig, idx) => (
                    <div key={ig.id} className="admin-row-box">
                      <div className="admin-two-col">
                        <div>
                          <label className="admin-label">{t.admin.instagramNameEn}</label>
                          <input
                            type="text"
                            className="field-input"
                            value={ig.name.en}
                            onChange={(e) =>
                              setDraft((prev) => ({
                                ...prev,
                                business: {
                                  ...prev.business,
                                  instagramAccounts: (prev.business.instagramAccounts ?? []).map((item, i) =>
                                    i === idx ? { ...item, name: { ...item.name, en: e.target.value } } : item
                                  ),
                                },
                              }))
                            }
                          />
                        </div>
                        <div>
                          <label className="admin-label">{t.admin.instagramNameTa}</label>
                          <input
                            type="text"
                            className="field-input"
                            value={ig.name.ta}
                            onChange={(e) =>
                              setDraft((prev) => ({
                                ...prev,
                                business: {
                                  ...prev.business,
                                  instagramAccounts: (prev.business.instagramAccounts ?? []).map((item, i) =>
                                    i === idx ? { ...item, name: { ...item.name, ta: e.target.value } } : item
                                  ),
                                },
                              }))
                            }
                          />
                        </div>
                        <div>
                          <label className="admin-label">{t.admin.instagramHandle}</label>
                          <input
                            type="text"
                            className="field-input"
                            value={ig.handle}
                            onChange={(e) =>
                              setDraft((prev) => ({
                                ...prev,
                                business: {
                                  ...prev.business,
                                  instagramAccounts: (prev.business.instagramAccounts ?? []).map((item, i) =>
                                    i === idx ? { ...item, handle: e.target.value } : item
                                  ),
                                },
                              }))
                            }
                          />
                        </div>
                        <div>
                          <label className="admin-label">{t.admin.instagramUrl}</label>
                          <input
                            type="url"
                            className="field-input"
                            value={ig.url}
                            onChange={(e) =>
                              setDraft((prev) => ({
                                ...prev,
                                business: {
                                  ...prev.business,
                                  instagramAccounts: (prev.business.instagramAccounts ?? []).map((item, i) =>
                                    i === idx ? { ...item, url: e.target.value } : item
                                  ),
                                },
                              }))
                            }
                          />
                        </div>
                        <div>
                          <label className="admin-label">{t.admin.instagramDescEn}</label>
                          <input
                            type="text"
                            className="field-input"
                            value={ig.description.en}
                            onChange={(e) =>
                              setDraft((prev) => ({
                                ...prev,
                                business: {
                                  ...prev.business,
                                  instagramAccounts: (prev.business.instagramAccounts ?? []).map((item, i) =>
                                    i === idx
                                      ? { ...item, description: { ...item.description, en: e.target.value } }
                                      : item
                                  ),
                                },
                              }))
                            }
                          />
                        </div>
                        <div>
                          <label className="admin-label">{t.admin.instagramDescTa}</label>
                          <div style={{ display: 'flex', gap: 8 }}>
                            <input
                              type="text"
                              className="field-input"
                              value={ig.description.ta}
                              onChange={(e) =>
                                setDraft((prev) => ({
                                  ...prev,
                                  business: {
                                    ...prev.business,
                                    instagramAccounts: (prev.business.instagramAccounts ?? []).map((item, i) =>
                                      i === idx
                                        ? { ...item, description: { ...item.description, ta: e.target.value } }
                                        : item
                                    ),
                                  },
                                }))
                              }
                            />
                            <button
                              type="button"
                              className="btn-outline"
                              style={{ padding: '8px 10px', color: 'var(--rose)' }}
                              onClick={() =>
                                setDraft((prev) => ({
                                  ...prev,
                                  business: {
                                    ...prev.business,
                                    instagramAccounts: (prev.business.instagramAccounts ?? []).filter(
                                      (_, i) => i !== idx
                                    ),
                                  },
                                }))
                              }
                              aria-label={t.admin.removeBtn}
                            >
                              <Trash2 size={15} />
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </section>
          </div>
        )}

        {/* TAB 2: VERSIONS & NUMBERED UNITS + MULTI-ANGLE PHOTOS */}
        {activeTab === 'products' && (
          <div>
            {editingProduct && editingUnit ? (
              <section className="admin-card">
                <div className="admin-card-head">
                  <h2 className="admin-section-title" style={{ margin: 0 }}>
                    {editingProduct.name[lang]} — #{editingUnit.unitNumber}
                  </h2>
                  <button
                    type="button"
                    className="btn-brass"
                    onClick={() => setEditingUnitId(null)}
                    data-testid="admin-done-edit-unit"
                  >
                    {t.admin.backToVersionEdit}
                  </button>
                </div>

                <div className="admin-row-box" style={{ marginBottom: 18 }}>
                  <label className="admin-label">{t.admin.mainPhotoHeading}</label>
                  <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 16 }}>
                    <img
                      src={editingUnit.image}
                      alt={editingUnit.label[lang]}
                      style={{ width: 130, height: 98, objectFit: 'cover', borderRadius: 4, border: '1px solid var(--hairline-strong)' }}
                    />
                    <div style={{ flex: 1, minWidth: 240, display: 'flex', flexDirection: 'column', gap: 10 }}>
                      <label className="btn-outline" style={{ width: 'fit-content', cursor: 'pointer' }}>
                        <Upload size={15} />
                        <span>
                          {uploadingSlot === 'unit-main' ? t.admin.uploadingText : t.admin.uploadPhotoBtn}
                        </span>
                        <input
                          type="file"
                          accept="image/png,image/jpeg,image/webp"
                          style={{ display: 'none' }}
                          onChange={(e: ChangeEvent<HTMLInputElement>) =>
                            handleUploadFile(e.target.files?.[0], 'unit-main', 'products', (url) =>
                              updateUnit(editingProduct.id, editingUnit.id, (u) => ({
                                ...u,
                                image: url,
                              }))
                            )
                          }
                        />
                      </label>
                      <input
                        type="text"
                        className="field-input"
                        value={editingUnit.image}
                        onChange={(e) =>
                          updateUnit(editingProduct.id, editingUnit.id, (u) => ({
                            ...u,
                            image: e.target.value,
                          }))
                        }
                      />
                    </div>
                  </div>
                </div>

                <div className="admin-row-box" style={{ marginBottom: 18 }}>
                  <div className="admin-card-head" style={{ marginBottom: 12 }}>
                    <label className="admin-label" style={{ margin: 0 }}>{t.admin.anglePhotosHeading}</label>
                    <label className="btn-outline" style={{ padding: '7px 12px', fontSize: '0.82rem', cursor: 'pointer' }}>
                      <ImagePlus size={15} />
                      <span>
                        {uploadingSlot === 'unit-angle' ? t.admin.uploadingText : t.admin.addAngleBtn.replace('+ ', '')}
                      </span>
                      <input
                        type="file"
                        accept="image/png,image/jpeg,image/webp"
                        style={{ display: 'none' }}
                        onChange={(e: ChangeEvent<HTMLInputElement>) =>
                          handleUploadFile(e.target.files?.[0], 'unit-angle', 'products', (url) =>
                            updateUnit(editingProduct.id, editingUnit.id, (u) => ({
                              ...u,
                              gallery: [
                                ...u.gallery,
                                {
                                  src: url,
                                  angleLabel: { en: 'Side / Rear View', ta: 'பக்கவாட்டு / பின்புறம்' },
                                },
                              ],
                            }))
                          )
                        }
                      />
                    </label>
                  </div>

                  <div className="admin-list-stack">
                    {editingUnit.gallery.map((g, idx) => (
                      <div key={`${g.src}-${idx}`} className="admin-angle-row">
                        <img
                          src={g.src}
                          alt={g.angleLabel[lang]}
                          style={{ width: 92, height: 68, objectFit: 'cover', borderRadius: 3, border: '1px solid var(--hairline)' }}
                        />
                        <div className="admin-two-col" style={{ flex: 1 }}>
                          <div>
                            <label className="admin-label">{t.admin.angleLabelEn}</label>
                            <input
                              type="text"
                              className="field-input"
                              value={g.angleLabel.en}
                              onChange={(e) =>
                                updateUnit(editingProduct.id, editingUnit.id, (u) => ({
                                  ...u,
                                  gallery: u.gallery.map((ph, i) =>
                                    i === idx
                                      ? { ...ph, angleLabel: { ...ph.angleLabel, en: e.target.value } }
                                      : ph
                                  ),
                                }))
                              }
                            />
                          </div>
                          <div>
                            <label className="admin-label">{t.admin.angleLabelTa}</label>
                            <input
                              type="text"
                              className="field-input"
                              value={g.angleLabel.ta}
                              onChange={(e) =>
                                updateUnit(editingProduct.id, editingUnit.id, (u) => ({
                                  ...u,
                                  gallery: u.gallery.map((ph, i) =>
                                    i === idx
                                      ? { ...ph, angleLabel: { ...ph.angleLabel, ta: e.target.value } }
                                      : ph
                                  ),
                                }))
                              }
                            />
                          </div>
                        </div>
                        <button
                          type="button"
                          className="btn-outline"
                          style={{ padding: '6px 10px', fontSize: '0.74rem', color: 'var(--rose)' }}
                          onClick={() =>
                            updateUnit(editingProduct.id, editingUnit.id, (u) => ({
                              ...u,
                              gallery: u.gallery.filter((_, i) => i !== idx),
                            }))
                          }
                        >
                          {t.admin.removeBtn}
                        </button>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="admin-two-col">
                  <div>
                    <label className="admin-label">{t.admin.unitNumberField}</label>
                    <input
                      type="text"
                      className="field-input"
                      value={editingUnit.unitNumber}
                      onChange={(e) =>
                        updateUnit(editingProduct.id, editingUnit.id, (u) => ({
                          ...u,
                          unitNumber: e.target.value,
                        }))
                      }
                    />
                  </div>
                  <div>
                    <label className="admin-label">{t.admin.unitCodeField}</label>
                    <input
                      type="text"
                      className="field-input"
                      value={editingUnit.code}
                      onChange={(e) =>
                        updateUnit(editingProduct.id, editingUnit.id, (u) => ({
                          ...u,
                          code: e.target.value,
                        }))
                      }
                    />
                  </div>
                  <div>
                    <label className="admin-label">{t.admin.unitLabelEn}</label>
                    <input
                      type="text"
                      className="field-input"
                      value={editingUnit.label.en}
                      onChange={(e) =>
                        updateUnit(editingProduct.id, editingUnit.id, (u) => ({
                          ...u,
                          label: { ...u.label, en: e.target.value },
                        }))
                      }
                    />
                  </div>
                  <div>
                    <label className="admin-label">{t.admin.unitLabelTa}</label>
                    <input
                      type="text"
                      className="field-input"
                      value={editingUnit.label.ta}
                      onChange={(e) =>
                        updateUnit(editingProduct.id, editingUnit.id, (u) => ({
                          ...u,
                          label: { ...u.label, ta: e.target.value },
                        }))
                      }
                    />
                  </div>
                  <div>
                    <label className="admin-label">{t.admin.unitNoteEn}</label>
                    <input
                      type="text"
                      className="field-input"
                      value={editingUnit.note.en}
                      onChange={(e) =>
                        updateUnit(editingProduct.id, editingUnit.id, (u) => ({
                          ...u,
                          note: { ...u.note, en: e.target.value },
                        }))
                      }
                    />
                  </div>
                  <div>
                    <label className="admin-label">{t.admin.unitNoteTa}</label>
                    <input
                      type="text"
                      className="field-input"
                      value={editingUnit.note.ta}
                      onChange={(e) =>
                        updateUnit(editingProduct.id, editingUnit.id, (u) => ({
                          ...u,
                          note: { ...u.note, ta: e.target.value },
                        }))
                      }
                    />
                  </div>
                </div>
              </section>
            ) : editingProduct ? (
              <section className="admin-card">
                <div className="admin-card-head">
                  <h2 className="admin-section-title" style={{ margin: 0 }}>
                    {t.admin.editorTitleEdit}
                  </h2>
                  <button
                    type="button"
                    className="btn-brass"
                    onClick={() => setEditingProductId(null)}
                    data-testid="admin-done-edit-product"
                  >
                    {t.admin.doneEditBtn}
                  </button>
                </div>

                <div className="admin-row-box" style={{ marginBottom: 18 }}>
                  <label className="admin-label">{t.admin.mainPhotoHeading}</label>
                  <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 16 }}>
                    <img
                      src={editingProduct.image}
                      alt={editingProduct.name[lang]}
                      style={{ width: 130, height: 98, objectFit: 'cover', borderRadius: 4, border: '1px solid var(--hairline-strong)' }}
                    />
                    <div style={{ flex: 1, minWidth: 240, display: 'flex', flexDirection: 'column', gap: 10 }}>
                      <label className="btn-outline" style={{ width: 'fit-content', cursor: 'pointer' }}>
                        <Upload size={15} />
                        <span>
                          {uploadingSlot === 'main' ? t.admin.uploadingText : t.admin.uploadPhotoBtn}
                        </span>
                        <input
                          type="file"
                          accept="image/png,image/jpeg,image/webp"
                          style={{ display: 'none' }}
                          onChange={(e: ChangeEvent<HTMLInputElement>) =>
                            handleUploadFile(e.target.files?.[0], 'main', 'products', (url) =>
                              updateProduct(editingProduct.id, (p) => ({ ...p, image: url }))
                            )
                          }
                        />
                      </label>
                      <input
                        type="text"
                        className="field-input"
                        value={editingProduct.image}
                        onChange={(e) =>
                          updateProduct(editingProduct.id, (p) => ({ ...p, image: e.target.value }))
                        }
                        placeholder={t.admin.photoUrlPlaceholder}
                      />
                    </div>
                  </div>
                </div>

                {/* NUMBERED UNITS INSIDE VERSION */}
                <div className="admin-row-box" style={{ marginBottom: 18 }}>
                  <div className="admin-card-head" style={{ marginBottom: 12 }}>
                    <label className="admin-label" style={{ margin: 0 }}>{t.admin.unitsHeading}</label>
                    <button
                      type="button"
                      className="btn-outline"
                      style={{ padding: '7px 12px', fontSize: '0.82rem' }}
                      onClick={() => handleAddUnitToProduct(editingProduct)}
                      data-testid="admin-add-unit-btn"
                    >
                      <Plus size={15} />
                      <span>{t.admin.addUnitBtn.replace('+ ', '')}</span>
                    </button>
                  </div>

                  <div className="admin-list-stack">
                    {editingProduct.units.map((u) => (
                      <div key={u.id} className="admin-angle-row">
                        <img
                          src={u.image || editingProduct.image}
                          alt={u.label[lang]}
                          style={{ width: 78, height: 58, objectFit: 'cover', borderRadius: 3 }}
                        />
                        <div style={{ flex: 1 }}>
                          <div className="mono-kicker" style={{ fontSize: '0.7rem' }}>
                            #{u.unitNumber} • {u.code}
                          </div>
                          <div style={{ fontWeight: 700, fontSize: '0.92rem' }}>{u.label[lang]}</div>
                          <div style={{ fontSize: '0.8rem', color: 'var(--ivory-muted)' }}>{u.note[lang]}</div>
                        </div>
                        <div style={{ display: 'flex', gap: 8 }}>
                          <button
                            type="button"
                            className="btn-outline"
                            style={{ padding: '7px 11px', fontSize: '0.78rem' }}
                            onClick={() => setEditingUnitId(u.id)}
                          >
                            {t.admin.editUnitBtn}
                          </button>
                          <button
                            type="button"
                            className="btn-outline"
                            style={{ padding: '7px 10px', color: 'var(--rose)' }}
                            onClick={() =>
                              updateProduct(editingProduct.id, (p) => ({
                                ...p,
                                units: p.units.filter((x) => x.id !== u.id),
                              }))
                            }
                          >
                            <Trash2 size={14} />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="admin-two-col">
                  <div>
                    <label className="admin-label">{t.admin.nameEnField}</label>
                    <input
                      type="text"
                      className="field-input"
                      value={editingProduct.name.en}
                      onChange={(e) =>
                        updateProduct(editingProduct.id, (p) => ({
                          ...p,
                          name: { ...p.name, en: e.target.value },
                        }))
                      }
                    />
                  </div>
                  <div>
                    <label className="admin-label">{t.admin.nameTaField}</label>
                    <input
                      type="text"
                      className="field-input"
                      value={editingProduct.name.ta}
                      onChange={(e) =>
                        updateProduct(editingProduct.id, (p) => ({
                          ...p,
                          name: { ...p.name, ta: e.target.value },
                        }))
                      }
                    />
                  </div>
                  <div>
                    <label className="admin-label">{t.admin.taglineEnField}</label>
                    <input
                      type="text"
                      className="field-input"
                      value={editingProduct.tagline.en}
                      onChange={(e) =>
                        updateProduct(editingProduct.id, (p) => ({
                          ...p,
                          tagline: { ...p.tagline, en: e.target.value },
                        }))
                      }
                    />
                  </div>
                  <div>
                    <label className="admin-label">{t.admin.taglineTaField}</label>
                    <input
                      type="text"
                      className="field-input"
                      value={editingProduct.tagline.ta}
                      onChange={(e) =>
                        updateProduct(editingProduct.id, (p) => ({
                          ...p,
                          tagline: { ...p.tagline, ta: e.target.value },
                        }))
                      }
                    />
                  </div>
                  <div>
                    <label className="admin-label">{t.admin.descEnField}</label>
                    <textarea
                      rows={3}
                      className="field-textarea"
                      value={editingProduct.description.en}
                      onChange={(e) =>
                        updateProduct(editingProduct.id, (p) => ({
                          ...p,
                          description: { ...p.description, en: e.target.value },
                        }))
                      }
                    />
                  </div>
                  <div>
                    <label className="admin-label">{t.admin.descTaField}</label>
                    <textarea
                      rows={3}
                      className="field-textarea"
                      value={editingProduct.description.ta}
                      onChange={(e) =>
                        updateProduct(editingProduct.id, (p) => ({
                          ...p,
                          description: { ...p.description, ta: e.target.value },
                        }))
                      }
                    />
                  </div>
                  <div>
                    <label className="admin-label">{t.admin.powerRatingField}</label>
                    <input
                      type="text"
                      className="field-input"
                      value={editingProduct.powerRating}
                      onChange={(e) =>
                        updateProduct(editingProduct.id, (p) => ({ ...p, powerRating: e.target.value }))
                      }
                    />
                  </div>
                  <div>
                    <label className="admin-label">{t.admin.skuField}</label>
                    <input
                      type="text"
                      className="field-input"
                      value={editingProduct.sku}
                      onChange={(e) =>
                        updateProduct(editingProduct.id, (p) => ({ ...p, sku: e.target.value }))
                      }
                    />
                  </div>
                  <div>
                    <label className="admin-label">{t.admin.categoryField}</label>
                    <select
                      className="field-input"
                      value={editingProduct.category}
                      onChange={(e) =>
                        updateProduct(editingProduct.id, (p) => ({
                          ...p,
                          category: e.target.value as EquipmentCategory,
                        }))
                      }
                    >
                      <option value="speakers">Speakers</option>
                      <option value="amplifiers">Amplifiers</option>
                      <option value="lighting">Stage Lighting</option>
                      <option value="mixers">Mixers & Mics</option>
                    </select>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 18, paddingTop: 22 }}>
                    <label style={{ display: 'inline-flex', alignItems: 'center', gap: 8, cursor: 'pointer' }}>
                      <input
                        type="checkbox"
                        checked={editingProduct.availableForSale}
                        onChange={(e) =>
                          updateProduct(editingProduct.id, (p) => ({
                            ...p,
                            availableForSale: e.target.checked,
                          }))
                        }
                      />
                      <span>{t.admin.saleToggle}</span>
                    </label>
                    <label style={{ display: 'inline-flex', alignItems: 'center', gap: 8, cursor: 'pointer' }}>
                      <input
                        type="checkbox"
                        checked={editingProduct.availableForRent}
                        onChange={(e) =>
                          updateProduct(editingProduct.id, (p) => ({
                            ...p,
                            availableForRent: e.target.checked,
                          }))
                        }
                      />
                      <span>{t.admin.rentToggle}</span>
                    </label>
                  </div>
                </div>
              </section>
            ) : (
              <section className="admin-card">
                <div className="admin-card-head">
                  <h2 className="admin-section-title" style={{ margin: 0 }}>{t.admin.productsHeading}</h2>
                  <button
                    type="button"
                    className="btn-brass"
                    onClick={handleAddNewProduct}
                    data-testid="admin-add-product-btn"
                  >
                    <Plus size={16} />
                    <span>{t.admin.addProductBtn.replace('+ ', '')}</span>
                  </button>
                </div>

                <div className="admin-list-stack">
                  {draft.catalog.map((item) => (
                    <div key={item.id} className="admin-product-row">
                      <img
                        src={item.image}
                        alt={item.name[lang]}
                        style={{ width: 96, height: 72, objectFit: 'cover', borderRadius: 3, border: '1px solid var(--hairline)' }}
                      />
                      <div style={{ flex: 1, minWidth: 200 }}>
                        <div className="mono-kicker" style={{ fontSize: '0.68rem' }}>
                          {item.category.toUpperCase()} • {item.sku} • {item.units.length} units
                        </div>
                        <div style={{ fontWeight: 700, fontSize: '1rem' }}>{item.name[lang]}</div>
                        <div style={{ fontSize: '0.84rem', color: 'var(--ivory-muted)' }}>
                          {item.tagline[lang]}
                        </div>
                      </div>
                      <div style={{ display: 'flex', gap: 8 }}>
                        <button
                          type="button"
                          className="btn-outline"
                          style={{ padding: '8px 12px', fontSize: '0.82rem' }}
                          onClick={() => {
                            setEditingProductId(item.id);
                            setEditingUnitId(null);
                          }}
                          data-testid={`admin-edit-${item.id}`}
                        >
                          {t.admin.editBtn}
                        </button>
                        <button
                          type="button"
                          className="btn-outline"
                          style={{ padding: '8px 12px', fontSize: '0.82rem', color: 'var(--rose)' }}
                          onClick={() =>
                            setDraft((prev) => ({
                              ...prev,
                              catalog: prev.catalog.filter((p) => p.id !== item.id),
                            }))
                          }
                        >
                          <Trash2 size={15} />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            )}
          </div>
        )}

        {/* TAB 3: CALLBACK REQUESTS INBOX */}
        {activeTab === 'callbacks' && (
          <section className="admin-card">
            <h2 className="admin-section-title">{t.admin.callbacksHeading}</h2>
            {callbacksError ? (
              <div className="auth-alert" role="alert">
                <AlertCircle size={17} style={{ flexShrink: 0, marginTop: 1 }} />
                <span>{t.admin.callbacksLoadError}</span>
              </div>
            ) : callbacks.length === 0 ? (
              <p style={{ margin: 0, color: 'var(--ivory-muted)', fontSize: '0.92rem' }}>
                {t.admin.noCallbacks}
              </p>
            ) : (
              <div className="admin-list-stack">
                {callbacks.map((cb) => (
                  <div key={cb.id} className="admin-row-box">
                    <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', gap: 12 }}>
                      <div>
                        <div className="mono-kicker" style={{ fontSize: '0.7rem' }}>
                          {cb.purpose.toUpperCase()} • {cb.userEmail}
                        </div>
                        <div style={{ fontWeight: 700, fontSize: '1rem', marginTop: 4 }}>
                          {cb.name} — {cb.phone}
                        </div>
                        <p style={{ margin: '6px 0 0', fontSize: '0.88rem', color: 'var(--ivory-muted)' }}>
                          {cb.message}
                        </p>
                      </div>
                      <button
                        type="button"
                        className="btn-outline"
                        style={{ height: 'fit-content', padding: '7px 12px', fontSize: '0.8rem' }}
                        onClick={() => handleMarkCallbackDone(cb.id)}
                      >
                        <Check size={14} color="#34d399" />
                        <span>{t.admin.markDoneBtn}</span>
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </section>
        )}

        {/* TAB 4: CATEGORIES, HERO SHOWCASE & SECURITY */}
        {activeTab === 'hero' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
            <section className="admin-card">
              <h2 className="admin-section-title">{t.admin.categoriesHeading}</h2>
              <div className="admin-list-stack">
                {draft.categories.map((cat, idx) => (
                  <div key={cat.id} className="admin-row-box">
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 16, alignItems: 'center' }}>
                      <img
                        src={cat.image}
                        alt={cat.name[lang]}
                        style={{ width: 120, height: 86, objectFit: 'cover', borderRadius: 4, border: '1px solid var(--hairline)' }}
                      />
                      <div style={{ flex: 1, minWidth: 240 }} className="admin-two-col">
                        <div>
                          <label className="admin-label">{t.admin.nameEnField}</label>
                          <input
                            type="text"
                            className="field-input"
                            value={cat.name.en}
                            onChange={(e) =>
                              setDraft((prev) => ({
                                ...prev,
                                categories: prev.categories.map((c, i) =>
                                  i === idx ? { ...c, name: { ...c.name, en: e.target.value } } : c
                                ),
                              }))
                            }
                          />
                        </div>
                        <div>
                          <label className="admin-label">{t.admin.nameTaField}</label>
                          <input
                            type="text"
                            className="field-input"
                            value={cat.name.ta}
                            onChange={(e) =>
                              setDraft((prev) => ({
                                ...prev,
                                categories: prev.categories.map((c, i) =>
                                  i === idx ? { ...c, name: { ...c.name, ta: e.target.value } } : c
                                ),
                              }))
                            }
                          />
                        </div>
                        <div style={{ gridColumn: '1 / -1' }}>
                          <label className="btn-outline" style={{ width: 'fit-content', padding: '7px 12px', fontSize: '0.82rem', cursor: 'pointer' }}>
                            <Upload size={14} />
                            <span>
                              {uploadingSlot === `cat-${idx}` ? t.admin.uploadingText : t.admin.uploadPhotoBtn}
                            </span>
                            <input
                              type="file"
                              accept="image/png,image/jpeg,image/webp"
                              style={{ display: 'none' }}
                              onChange={(e: ChangeEvent<HTMLInputElement>) =>
                                handleUploadFile(e.target.files?.[0], `cat-${idx}`, 'products', (url) =>
                                  setDraft((prev) => ({
                                    ...prev,
                                    categories: prev.categories.map((c, i) =>
                                      i === idx ? { ...c, image: url } : c
                                    ),
                                  }))
                                )
                              }
                            />
                          </label>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            <section className="admin-card">
              <h2 className="admin-section-title">{t.admin.heroShowcaseHeading}</h2>
              <div className="admin-list-stack">
                {draft.showcaseTabs.map((tab, idx) => (
                  <div key={tab.id} className="admin-row-box">
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 16, alignItems: 'center' }}>
                      <img
                        src={tab.image}
                        alt={tab.title[lang]}
                        style={{ width: 120, height: 86, objectFit: 'cover', borderRadius: 4, border: '1px solid var(--hairline)' }}
                      />
                      <div style={{ flex: 1, minWidth: 240 }} className="admin-two-col">
                        <div>
                          <label className="admin-label">{t.admin.nameEnField}</label>
                          <input
                            type="text"
                            className="field-input"
                            value={tab.title.en}
                            onChange={(e) =>
                              setDraft((prev) => ({
                                ...prev,
                                showcaseTabs: prev.showcaseTabs.map((s, i) =>
                                  i === idx ? { ...s, title: { ...s.title, en: e.target.value } } : s
                                ),
                              }))
                            }
                          />
                        </div>
                        <div>
                          <label className="admin-label">{t.admin.nameTaField}</label>
                          <input
                            type="text"
                            className="field-input"
                            value={tab.title.ta}
                            onChange={(e) =>
                              setDraft((prev) => ({
                                ...prev,
                                showcaseTabs: prev.showcaseTabs.map((s, i) =>
                                  i === idx ? { ...s, title: { ...s.title, ta: e.target.value } } : s
                                ),
                              }))
                            }
                          />
                        </div>
                        <div style={{ gridColumn: '1 / -1' }}>
                          <label className="btn-outline" style={{ width: 'fit-content', padding: '7px 12px', fontSize: '0.82rem', cursor: 'pointer' }}>
                            <Upload size={14} />
                            <span>
                              {uploadingSlot === `hero-${idx}` ? t.admin.uploadingText : t.admin.uploadPhotoBtn}
                            </span>
                            <input
                              type="file"
                              accept="image/png,image/jpeg,image/webp"
                              style={{ display: 'none' }}
                              onChange={(e: ChangeEvent<HTMLInputElement>) =>
                                handleUploadFile(e.target.files?.[0], `hero-${idx}`, 'hero', (url) =>
                                  setDraft((prev) => ({
                                    ...prev,
                                    showcaseTabs: prev.showcaseTabs.map((s, i) =>
                                      i === idx ? { ...s, image: url } : s
                                    ),
                                  }))
                                )
                              }
                            />
                          </label>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            <section className="admin-card">
              <h2 className="admin-section-title">{t.admin.securityHeading}</h2>
              <p style={{ margin: '0 0 18px', color: 'var(--ivory-muted)', fontSize: '0.9rem' }}>
                {t.admin.securityAccountNote}
              </p>

              <button
                type="button"
                className="btn-outline"
                style={{ color: 'var(--rose)' }}
                onClick={handleReset}
              >
                <RotateCcw size={15} />
                <span>{t.admin.resetDataBtn}</span>
              </button>
            </section>
          </div>
        )}
      </main>
    </div>
  );
}
