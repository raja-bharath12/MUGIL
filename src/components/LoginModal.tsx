import {
  AlertCircle,
  ArrowLeft,
  Check,
  CheckCircle2,
  Eye,
  EyeOff,
  Loader2,
  Lock,
  Mail,
  User,
  X,
} from 'lucide-react';
import { type FormEvent, useEffect, useState } from 'react';
import type { Translations } from '../i18n/translations';
import { isFirebaseConfigured } from '../lib/firebase';
import type { AuthUser, Lang } from '../types';
import {
  isValidEmail,
  registerWithEmail,
  requestPasswordReset,
  signInWithEmail,
  signInWithGoogle,
} from '../utils/siteApi';
import { BrandMark } from './BrandMark';

export type AuthModalMode = 'signin' | 'signup';

interface LoginModalProps {
  open: boolean;
  initialMode?: AuthModalMode;
  lang: Lang;
  t: Translations;
  onClose: () => void;
  onAuthenticated: (user: AuthUser, meta?: { isNewRegistration?: boolean }) => void;
}

type ModalView = 'signin' | 'signup' | 'reset';

interface FieldErrors {
  fullName?: string;
  email?: string;
  password?: string;
  confirmPassword?: string;
}

function GoogleGlyph() {
  return (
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
  );
}

function getPasswordEvaluation(password: string) {
  const hasMinChars = password.length >= 6;
  const hasMixedChars =
    /[a-zA-Z]/.test(password) && (/[0-9]/.test(password) || /[^a-zA-Z0-9]/.test(password));
  const isLong = password.length >= 8;

  let level: 0 | 1 | 2 | 3 = 0;
  if (password.length > 0) {
    if (!hasMinChars) {
      level = 1;
    } else if (isLong && hasMixedChars) {
      level = 3;
    } else if (isLong || hasMixedChars) {
      level = 2;
    } else {
      level = 1;
    }
  }

  return { hasMinChars, hasMixedChars, isLong, level };
}

function resolveAuthErrorMessage(code: string, t: Translations): string {
  switch (code) {
    case 'AUTH_NAME_REQUIRED':
      return t.auth.nameRequiredError;
    case 'AUTH_INVALID_EMAIL':
      return t.auth.emailInvalidError;
    case 'AUTH_INVALID_CREDENTIALS':
      return t.auth.errorInvalidCredentials;
    case 'AUTH_EMAIL_IN_USE':
      return t.auth.errorEmailInUse;
    case 'AUTH_WEAK_PASSWORD':
      return t.auth.weakPasswordError;
    case 'AUTH_TOO_MANY_REQUESTS':
      return t.auth.errorTooManyRequests;
    case 'AUTH_NETWORK_ERROR':
      return t.auth.errorNetwork;
    case 'AUTH_POPUP_CLOSED':
      return t.auth.errorPopupClosed;
    case 'AUTH_POPUP_BLOCKED':
      return t.auth.errorPopupBlocked;
    case 'AUTH_OPERATION_NOT_ALLOWED':
      return t.auth.errorProviderDisabled;
    case 'AUTH_UNAUTHORIZED_DOMAIN':
      return t.auth.errorUnauthorizedDomain;
    case 'AUTH_USER_DISABLED':
      return t.auth.errorUserDisabled;
    default:
      return t.auth.errorGeneric;
  }
}

export function LoginModal(props: LoginModalProps) {
  if (!props.open) return null;
  return <LoginModalContent key={props.initialMode ?? 'signin'} {...props} />;
}

function LoginModalContent({
  initialMode = 'signin',
  lang,
  t,
  onClose,
  onAuthenticated,
}: LoginModalProps) {
  const [view, setView] = useState<ModalView>(initialMode);
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [errorCode, setErrorCode] = useState('');
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});
  const [submittingAction, setSubmittingAction] = useState<null | 'email' | 'google' | 'reset'>(null);
  const [resetSentEmail, setResetSentEmail] = useState<string | null>(null);

  useEffect(() => {
    const onEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && submittingAction === null) onClose();
    };
    window.addEventListener('keydown', onEsc);
    return () => window.removeEventListener('keydown', onEsc);
  }, [onClose, submittingAction]);

  const isBusy = submittingAction !== null;
  const pwdEval = getPasswordEvaluation(password);
  const passwordsMatch =
    confirmPassword.length > 0 && password.length >= 6 && confirmPassword === password;
  const liveConfirmMismatch =
    view === 'signup' && confirmPassword.length > 0 && confirmPassword !== password;

  const switchView = (next: ModalView) => {
    setView(next);
    setPassword('');
    setConfirmPassword('');
    setShowPassword(false);
    setShowConfirmPassword(false);
    setErrorCode('');
    setFieldErrors({});
    setResetSentEmail(null);
  };

  const validateFields = (): boolean => {
    const nextErrors: FieldErrors = {};

    if (view === 'signup' && fullName.trim().length < 2) {
      nextErrors.fullName = t.auth.nameRequiredError;
    }

    if (!isValidEmail(email)) {
      nextErrors.email = t.auth.emailInvalidError;
    }

    if (view === 'signin') {
      if (!password) {
        nextErrors.password = t.auth.passwordRequiredError;
      }
    } else if (view === 'signup') {
      if (password.length < 6) {
        nextErrors.password = t.auth.weakPasswordError;
      }
      if (!confirmPassword) {
        nextErrors.confirmPassword = t.auth.confirmPasswordError;
      } else if (confirmPassword !== password) {
        nextErrors.confirmPassword = t.auth.passwordsMismatchError;
      }
    }

    setFieldErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setErrorCode('');

    if (!validateFields()) return;

    if (view === 'reset') {
      setSubmittingAction('reset');
      try {
        await requestPasswordReset(email);
        setResetSentEmail(email.trim().toLowerCase());
      } catch (err) {
        const code = err instanceof Error ? err.message : 'AUTH_UNKNOWN';
        setErrorCode(code);
      } finally {
        setSubmittingAction(null);
      }
      return;
    }

    setSubmittingAction('email');
    try {
      if (view === 'signin') {
        const user = await signInWithEmail(email, password);
        setPassword('');
        onAuthenticated(user, { isNewRegistration: false });
      } else {
        const user = await registerWithEmail(email, password, fullName);
        setPassword('');
        setConfirmPassword('');
        onAuthenticated(user, { isNewRegistration: true });
      }
    } catch (err) {
      const code = err instanceof Error ? err.message : 'AUTH_UNKNOWN';
      setErrorCode(code);
    } finally {
      setSubmittingAction(null);
    }
  };

  const handleGoogle = async () => {
    setErrorCode('');
    setFieldErrors({});
    setSubmittingAction('google');
    try {
      const user = await signInWithGoogle();
      onAuthenticated(user, { isNewRegistration: false });
    } catch (err) {
      const code = err instanceof Error ? err.message : 'AUTH_UNKNOWN';
      setErrorCode(code);
    } finally {
      setSubmittingAction(null);
    }
  };

  const headerTitle =
    view === 'signin'
      ? t.auth.signInTitle
      : view === 'signup'
      ? t.auth.signUpTitle
      : t.auth.resetTitle;

  const headerSubtitle =
    view === 'signin'
      ? t.auth.signInSubtitle
      : view === 'signup'
      ? t.auth.signUpSubtitle
      : t.auth.resetSubtitle;

  const strengthText =
    pwdEval.level === 3
      ? t.auth.strengthStrong
      : pwdEval.level === 2
      ? t.auth.strengthFair
      : t.auth.strengthWeak;

  const strengthColor =
    pwdEval.level === 3
      ? 'var(--emerald)'
      : pwdEval.level === 2
      ? 'var(--brass-bright)'
      : 'var(--rose)';

  return (
    <div
      className="backdrop-modal"
      role="dialog"
      aria-modal="true"
      aria-label={headerTitle}
      onClick={() => {
        if (!isBusy) onClose();
      }}
    >
      <div
        className="modal-sheet"
        style={{ maxWidth: 460 }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'flex-start',
            gap: 12,
            marginBottom: 14,
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <BrandMark size={38} />
            <div>
              <h2 style={{ margin: 0, fontFamily: 'var(--font-display)', fontSize: '1.24rem' }}>
                {headerTitle}
              </h2>
              <span className="mono-kicker" style={{ fontSize: '0.68rem' }}>
                {lang === 'ta' ? 'முகில் சவுண்ட்ஸ்' : 'MUGIL SOUNDS'}
              </span>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            disabled={isBusy}
            aria-label={t.auth.closeBtn}
            style={{
              background: 'var(--bg-void)',
              border: '1px solid var(--hairline-strong)',
              borderRadius: 4,
              padding: 7,
              cursor: isBusy ? 'not-allowed' : 'pointer',
            }}
          >
            <X size={18} />
          </button>
        </div>

        <p style={{ margin: '0 0 18px', fontSize: '0.88rem', color: 'var(--ivory-muted)' }}>
          {headerSubtitle}
        </p>

        {!isFirebaseConfigured && (
          <div
            style={{
              padding: '10px 12px',
              borderRadius: 4,
              background: 'var(--brass-dim)',
              border: '1px solid var(--brass)',
              fontSize: '0.78rem',
              marginBottom: 16,
            }}
          >
            {t.auth.firebaseMissingNotice}
          </div>
        )}

        {view === 'reset' ? (
          <div>
            <button
              type="button"
              className="auth-link-btn"
              style={{ display: 'inline-flex', alignItems: 'center', gap: 6, marginBottom: 16 }}
              onClick={() => switchView('signin')}
              disabled={isBusy}
            >
              <ArrowLeft size={14} />
              <span>{t.auth.backToSignIn}</span>
            </button>

            {resetSentEmail ? (
              <div className="auth-alert-success">
                <CheckCircle2 size={36} color="#34d399" />
                <h3 style={{ margin: 0, fontFamily: 'var(--font-display)', fontSize: '1.1rem' }}>
                  {t.auth.resetSuccessTitle}
                </h3>
                <p style={{ margin: 0, fontSize: '0.86rem', color: 'var(--ivory-muted)' }}>
                  {t.auth.resetSuccessBody(resetSentEmail)}
                </p>
                <button
                  type="button"
                  className="btn-brass"
                  style={{ width: '100%', marginTop: 6 }}
                  onClick={() => switchView('signin')}
                >
                  {t.auth.backToSignIn}
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate>
                <div style={{ marginBottom: 16 }}>
                  <label htmlFor="auth-email-input" className="admin-label">
                    {t.auth.emailLabel}
                  </label>
                  <div className="auth-input-wrap">
                    <span className="auth-input-icon">
                      <Mail size={16} />
                    </span>
                    <input
                      id="auth-email-input"
                      type="email"
                      autoComplete="email"
                      className={`auth-field-input ${fieldErrors.email ? 'is-invalid' : ''}`}
                      value={email}
                      disabled={isBusy}
                      aria-invalid={Boolean(fieldErrors.email)}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        if (fieldErrors.email) {
                          setFieldErrors((prev) => ({ ...prev, email: undefined }));
                        }
                      }}
                      placeholder={t.auth.emailPlaceholder}
                      data-testid="auth-email-input"
                    />
                  </div>
                  {fieldErrors.email && (
                    <p className="auth-field-error">{fieldErrors.email}</p>
                  )}
                </div>

                {errorCode && (
                  <div className="auth-alert" role="alert">
                    <AlertCircle size={17} style={{ flexShrink: 0, marginTop: 1 }} />
                    <span>{resolveAuthErrorMessage(errorCode, t)}</span>
                  </div>
                )}

                <button
                  type="submit"
                  className="btn-brass"
                  style={{ width: '100%' }}
                  disabled={isBusy}
                  data-testid="auth-submit-btn"
                >
                  {submittingAction === 'reset' ? (
                    <Loader2 size={16} className="auth-spin" />
                  ) : (
                    <Mail size={16} />
                  )}
                  <span>
                    {submittingAction === 'reset' ? t.auth.resetSendingBtn : t.auth.sendResetBtn}
                  </span>
                </button>
              </form>
            )}
          </div>
        ) : (
          <>
            {isFirebaseConfigured && (
              <>
                <button
                  type="button"
                  className="auth-google-btn"
                  onClick={handleGoogle}
                  disabled={isBusy}
                  data-testid="auth-google-btn"
                >
                  {submittingAction === 'google' ? (
                    <Loader2 size={17} className="auth-spin" />
                  ) : (
                    <GoogleGlyph />
                  )}
                  <span>{t.auth.googleBtn}</span>
                </button>
                <div className="auth-divider">{t.auth.orDivider}</div>
              </>
            )}

            <div className="mode-switch-group" style={{ width: '100%', marginBottom: 18 }}>
              <button
                type="button"
                className={`mode-btn ${view === 'signin' ? 'active' : ''}`}
                style={{ flex: 1 }}
                disabled={isBusy}
                onClick={() => switchView('signin')}
                data-testid="auth-tab-signin"
              >
                {t.auth.signInTab}
              </button>
              <button
                type="button"
                className={`mode-btn ${view === 'signup' ? 'active' : ''}`}
                style={{ flex: 1 }}
                disabled={isBusy}
                onClick={() => switchView('signup')}
                data-testid="auth-tab-signup"
              >
                {t.auth.signUpTab}
              </button>
            </div>

            <form onSubmit={handleSubmit} noValidate>
              {view === 'signup' && (
                <div style={{ marginBottom: 13 }}>
                  <label htmlFor="auth-name-input" className="admin-label">
                    {t.auth.fullNameLabel}
                  </label>
                  <div className="auth-input-wrap">
                    <span className="auth-input-icon">
                      <User size={16} />
                    </span>
                    <input
                      id="auth-name-input"
                      type="text"
                      autoComplete="name"
                      className={`auth-field-input ${fieldErrors.fullName ? 'is-invalid' : ''}`}
                      value={fullName}
                      disabled={isBusy}
                      aria-invalid={Boolean(fieldErrors.fullName)}
                      onChange={(e) => {
                        setFullName(e.target.value);
                        if (fieldErrors.fullName) {
                          setFieldErrors((prev) => ({ ...prev, fullName: undefined }));
                        }
                      }}
                      placeholder={t.auth.fullNamePlaceholder}
                      data-testid="auth-name-input"
                    />
                  </div>
                  {fieldErrors.fullName && (
                    <p className="auth-field-error">{fieldErrors.fullName}</p>
                  )}
                </div>
              )}

              <div style={{ marginBottom: 13 }}>
                <label htmlFor="auth-email-input" className="admin-label">
                  {t.auth.emailLabel}
                </label>
                <div className="auth-input-wrap">
                  <span className="auth-input-icon">
                    <Mail size={16} />
                  </span>
                  <input
                    id="auth-email-input"
                    type="email"
                    autoComplete="email"
                    className={`auth-field-input ${fieldErrors.email ? 'is-invalid' : ''}`}
                    value={email}
                    disabled={isBusy}
                    aria-invalid={Boolean(fieldErrors.email)}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (fieldErrors.email) {
                        setFieldErrors((prev) => ({ ...prev, email: undefined }));
                      }
                    }}
                    placeholder={t.auth.emailPlaceholder}
                    data-testid="auth-email-input"
                  />
                </div>
                {fieldErrors.email && <p className="auth-field-error">{fieldErrors.email}</p>}
              </div>

              <div style={{ marginBottom: view === 'signup' ? 13 : 16 }}>
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    marginBottom: 5,
                  }}
                >
                  <label htmlFor="auth-password-input" className="admin-label" style={{ marginBottom: 0 }}>
                    {t.auth.passwordLabel}
                  </label>
                  {view === 'signin' && (
                    <button
                      type="button"
                      className="auth-link-btn"
                      onClick={() => switchView('reset')}
                      disabled={isBusy}
                      data-testid="auth-forgot-btn"
                    >
                      {t.auth.forgotPasswordLink}
                    </button>
                  )}
                </div>

                <div className="auth-input-wrap">
                  <span className="auth-input-icon">
                    <Lock size={16} />
                  </span>
                  <input
                    id="auth-password-input"
                    type={showPassword ? 'text' : 'password'}
                    autoComplete={view === 'signin' ? 'current-password' : 'new-password'}
                    className={`auth-field-input has-toggle ${fieldErrors.password ? 'is-invalid' : ''}`}
                    value={password}
                    disabled={isBusy}
                    aria-invalid={Boolean(fieldErrors.password)}
                    onChange={(e) => {
                      setPassword(e.target.value);
                      if (fieldErrors.password) {
                        setFieldErrors((prev) => ({ ...prev, password: undefined }));
                      }
                    }}
                    placeholder={t.auth.passwordPlaceholder}
                    data-testid="auth-password-input"
                  />
                  <button
                    type="button"
                    className="auth-eye-btn"
                    onClick={() => setShowPassword((prev) => !prev)}
                    aria-label={showPassword ? t.auth.hidePasswordLabel : t.auth.showPasswordLabel}
                    tabIndex={-1}
                  >
                    {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                  </button>
                </div>
                {fieldErrors.password && (
                  <p className="auth-field-error">{fieldErrors.password}</p>
                )}

                {view === 'signup' && password.length > 0 && (
                  <div className="auth-strength-box">
                    <div className="auth-strength-head">
                      <span>{t.auth.passwordStrengthLabel}</span>
                      <strong style={{ color: strengthColor }}>{strengthText}</strong>
                    </div>
                    <div className="auth-strength-bars" aria-hidden="true">
                      <span className={`auth-strength-bar level-${pwdEval.level}`} />
                      <span
                        className={`auth-strength-bar ${
                          pwdEval.level >= 2 ? `level-${pwdEval.level}` : ''
                        }`}
                      />
                      <span
                        className={`auth-strength-bar ${
                          pwdEval.level === 3 ? 'level-3' : ''
                        }`}
                      />
                    </div>
                    <div className="auth-rule-list">
                      <span className={`auth-rule-item ${pwdEval.hasMinChars ? 'met' : ''}`}>
                        <Check size={13} />
                        {t.auth.ruleMinChars}
                      </span>
                      <span
                        className={`auth-rule-item ${
                          pwdEval.isLong && pwdEval.hasMixedChars ? 'met' : ''
                        }`}
                      >
                        <Check size={13} />
                        {t.auth.ruleMixedChars}
                      </span>
                    </div>
                  </div>
                )}
              </div>

              {view === 'signup' && (
                <div style={{ marginBottom: 16 }}>
                  <label htmlFor="auth-confirm-password-input" className="admin-label">
                    {t.auth.confirmPasswordLabel}
                  </label>
                  <div className="auth-input-wrap">
                    <span className="auth-input-icon">
                      <Lock size={16} />
                    </span>
                    <input
                      id="auth-confirm-password-input"
                      type={showConfirmPassword ? 'text' : 'password'}
                      autoComplete="new-password"
                      className={`auth-field-input has-toggle ${
                        fieldErrors.confirmPassword || liveConfirmMismatch ? 'is-invalid' : ''
                      }`}
                      value={confirmPassword}
                      disabled={isBusy}
                      aria-invalid={Boolean(fieldErrors.confirmPassword || liveConfirmMismatch)}
                      onChange={(e) => {
                        setConfirmPassword(e.target.value);
                        if (fieldErrors.confirmPassword) {
                          setFieldErrors((prev) => ({ ...prev, confirmPassword: undefined }));
                        }
                      }}
                      placeholder={t.auth.confirmPasswordPlaceholder}
                      data-testid="auth-confirm-password-input"
                    />
                    <button
                      type="button"
                      className="auth-eye-btn"
                      onClick={() => setShowConfirmPassword((prev) => !prev)}
                      aria-label={
                        showConfirmPassword ? t.auth.hidePasswordLabel : t.auth.showPasswordLabel
                      }
                      tabIndex={-1}
                    >
                      {showConfirmPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                    </button>
                  </div>
                  {fieldErrors.confirmPassword ? (
                    <p className="auth-field-error">{fieldErrors.confirmPassword}</p>
                  ) : liveConfirmMismatch ? (
                    <p className="auth-field-error">{t.auth.passwordsMismatchError}</p>
                  ) : passwordsMatch ? (
                    <p className="auth-field-success">
                      <CheckCircle2 size={13} />
                      <span>{t.auth.passwordsMatchLabel}</span>
                    </p>
                  ) : null}
                </div>
              )}

              {errorCode && (
                <div className="auth-alert" role="alert">
                  <AlertCircle size={17} style={{ flexShrink: 0, marginTop: 1 }} />
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                    <span>{resolveAuthErrorMessage(errorCode, t)}</span>
                    {errorCode === 'AUTH_EMAIL_IN_USE' && view === 'signup' && (
                      <button
                        type="button"
                        className="auth-link-btn"
                        style={{ textAlign: 'left' }}
                        onClick={() => switchView('signin')}
                      >
                        {t.auth.useExistingAccountAction}
                      </button>
                    )}
                    {errorCode === 'AUTH_INVALID_CREDENTIALS' && view === 'signin' && (
                      <button
                        type="button"
                        className="auth-link-btn"
                        style={{ textAlign: 'left' }}
                        onClick={() => switchView('reset')}
                      >
                        {t.auth.resetInsteadAction}
                      </button>
                    )}
                  </div>
                </div>
              )}

              <button
                type="submit"
                className="btn-brass"
                style={{ width: '100%' }}
                disabled={isBusy}
                data-testid="auth-submit-btn"
              >
                {submittingAction === 'email' ? (
                  <Loader2 size={16} className="auth-spin" />
                ) : (
                  <Lock size={15} />
                )}
                <span>
                  {view === 'signin'
                    ? submittingAction === 'email'
                      ? t.auth.signingInBtn
                      : t.auth.signInSubmit
                    : submittingAction === 'email'
                    ? t.auth.signingUpBtn
                    : t.auth.signUpSubmit}
                </span>
              </button>

              {view === 'signup' && (
                <p
                  style={{
                    margin: '10px 0 0',
                    fontSize: '0.75rem',
                    color: 'var(--silver-muted)',
                    textAlign: 'center',
                  }}
                >
                  {t.auth.registerVerificationHint}
                </p>
              )}
            </form>

            <div className="auth-footer-switch">
              <span>
                {view === 'signin' ? t.auth.switchToSignUpPrompt : t.auth.switchToSignInPrompt}
              </span>
              <button
                type="button"
                className="auth-link-btn"
                disabled={isBusy}
                onClick={() => switchView(view === 'signin' ? 'signup' : 'signin')}
              >
                {view === 'signin' ? t.auth.switchToSignUpAction : t.auth.switchToSignInAction}
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
