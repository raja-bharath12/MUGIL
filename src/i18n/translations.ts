import type { Lang } from '../types';

export interface Translations {
  metaTitle: string;
  gateway: {
    kickerEn: string;
    kickerTa: string;
    promptTa: string;
    promptEn: string;
    tamilTitle: string;
    tamilSub: string;
    tamilAction: string;
    englishTitle: string;
    englishSub: string;
    englishAction: string;
    footerNote: string;
  };
  nav: {
    home: string;
    catalog: string;
    trust: string;
    contact: string;
    loginBtn: string;
    logoutBtn: string;
    adminBtn: string;
    changeGateway: string;
    accountMenuLabel: string;
    verifiedBadge: string;
    unverifiedBadge: string;
    resendVerificationBtn: string;
    resendingVerificationBtn: string;
    checkVerificationBtn: string;
    checkingVerificationBtn: string;
    unlockAdminBtn: string;
    roleAdminBadge: string;
    roleCustomerBadge: string;
  };
  auth: {
    modalTitle: string;
    modalSubtitle: string;
    signInTitle: string;
    signUpTitle: string;
    resetTitle: string;
    signInSubtitle: string;
    signUpSubtitle: string;
    resetSubtitle: string;
    signInTab: string;
    signUpTab: string;
    googleBtn: string;
    orDivider: string;
    fullNameLabel: string;
    fullNamePlaceholder: string;
    emailLabel: string;
    emailPlaceholder: string;
    passwordLabel: string;
    passwordPlaceholder: string;
    confirmPasswordLabel: string;
    confirmPasswordPlaceholder: string;
    showPasswordLabel: string;
    hidePasswordLabel: string;
    forgotPasswordLink: string;
    backToSignIn: string;
    signInSubmit: string;
    signingInBtn: string;
    signUpSubmit: string;
    signingUpBtn: string;
    sendResetBtn: string;
    resetSendingBtn: string;
    resetSuccessTitle: string;
    resetSuccessBody: (email: string) => string;
    registerVerificationHint: string;
    passwordStrengthLabel: string;
    strengthWeak: string;
    strengthFair: string;
    strengthStrong: string;
    ruleMinChars: string;
    ruleMixedChars: string;
    passwordsMatchLabel: string;
    passwordsMismatchError: string;
    switchToSignUpPrompt: string;
    switchToSignUpAction: string;
    switchToSignInPrompt: string;
    switchToSignInAction: string;
    closeBtn: string;
    nameRequiredError: string;
    emailInvalidError: string;
    passwordRequiredError: string;
    confirmPasswordError: string;
    invalidError: string;
    weakPasswordError: string;
    errorEmailInUse: string;
    errorInvalidCredentials: string;
    errorTooManyRequests: string;
    errorNetwork: string;
    errorPopupClosed: string;
    errorPopupBlocked: string;
    errorProviderDisabled: string;
    errorUnauthorizedDomain: string;
    errorUserDisabled: string;
    errorGeneric: string;
    useExistingAccountAction: string;
    resetInsteadAction: string;
    firebaseMissingNotice: string;
    signedInToast: (name: string) => string;
    signedUpToast: (email: string) => string;
    verificationSentToast: (email: string) => string;
    verificationFailedToast: string;
    verificationUnlockedToast: string;
    verificationStillPendingToast: string;
    signedOutToast: string;
  };
  hero: {
    locationLabel: string;
    headline: string;
    subline: string;
    primaryCta: string;
    secondaryCta: string;
    trustPoints: Array<{ code: string; label: string }>;
    showcaseCaption: string;
  };
  catalog: {
    sectionCode: string;
    title: string;
    subtitle: string;
    exploreCategoryHint: string;
    versionsCountLabel: (count: number) => string;
    backToCategories: string;
    versionsPageCode: string;
    versionsPageSubtitle: string;
    viewUnitsHint: string;
    unitsCountLabel: (count: number) => string;
    backToVersions: (categoryName: string) => string;
    unitsPageCode: string;
    unitsPageSubtitle: string;
    unitNumberTag: string;
    viewUnitDetailHint: string;
    forSaleTag: string;
    forRentTag: string;
  };
  detailPage: {
    backToUnits: string;
    angleGalleryLabel: string;
    zoomIn: string;
    zoomReset: string;
    unitCodeLabel: string;
    specsHeading: string;
    contactShopHeading: string;
    contactShopSubtitle: string;
    callOwnerBtn: string;
    whatsappItemBtn: string;
    requestCallbackBtn: string;
    callOwnerNote: string;
    otherUnitsHeading: string;
  };
  trust: {
    sectionCode: string;
    title: string;
    subtitle: string;
    pillars: Array<{
      index: string;
      title: string;
      desc: string;
    }>;
    faqCode: string;
    faqHeading: string;
  };
  contact: {
    sectionCode: string;
    title: string;
    subtitle: string;
    directCallBtn: string;
    whatsappBtn: string;
    viewOnMapBtn: string;
    whatsappGroupsHeading: string;
    whatsappGroupBtn: string;
    groupNumberLabel: string;
    instagramHeading: string;
    instagramFollowBtn: string;
    contactPhonesHeading: string;
    whatsappNumbersHeading: string;
    emailLabel: string;
    addressLabel: string;
    hoursLabel: string;
    coverageLabel: string;
    formTitle: string;
    formNote: string;
    loginGateTitle: string;
    loginGateDesc: string;
    loginGateBtn: string;
    createAccountGateBtn: string;
    signedInAsNote: string;
    nameLabel: string;
    namePlaceholder: string;
    phoneInputLabel: string;
    phonePlaceholder: string;
    purposeLabel: string;
    purposeSale: string;
    purposeRent: string;
    purposeBoth: string;
    messageLabel: string;
    messagePlaceholder: string;
    submitBtn: string;
    submittingBtn: string;
    successTitle: string;
    successBody: string;
    successMailSentNote: (email: string) => string;
    successMailFallbackNote: (email: string) => string;
    openMailAppBtn: string;
    newMessageBtn: string;
    errorRequired: string;
    errorPhone: string;
  };
  admin: {
    exitToSite: string;
    unauthorizedBanner: string;
    signedInCustomerNotice: (email: string) => string;
    ownerNeedsVerifyNotice: string;
    adminGoogleBtn: string;
    switchGoogleAdminBtn: string;
    adminEmailSignInBtn: string;
    verifyRefreshBtn: string;
    verifyingRefreshBtn: string;
    resendVerifyBtn: string;
    resendingVerifyBtn: string;
    adminRoleError: (email: string) => string;
    dashboardTitle: string;
    logoutBtn: string;
    shortExitBtn: string;
    shortSaveBtn: string;
    shortTabBusiness: string;
    shortTabProducts: string;
    shortTabCallbacks: string;
    shortTabHero: string;
    saveAllBtn: string;
    savingText: string;
    savedToast: string;
    unsavedChangesBadge: string;
    discardChangesBtn: string;
    tabBusiness: string;
    tabProducts: string;
    tabHeroSecurity: string;
    tabCallbacks: string;
    signedInAs: string;
    shopIdentityHeading: string;
    emailField: string;
    mapUrlField: string;
    addressEn: string;
    addressTa: string;
    hoursEn: string;
    hoursTa: string;
    contactPhonesHeading: string;
    addPhoneBtn: string;
    whatsappNumbersHeading: string;
    addWhatsappBtn: string;
    whatsappGroupsHeading: string;
    addGroupBtn: string;
    instagramAccountsHeading: string;
    addInstagramBtn: string;
    instagramNameEn: string;
    instagramNameTa: string;
    instagramHandle: string;
    instagramUrl: string;
    instagramDescEn: string;
    instagramDescTa: string;
    noInstagramNotice: string;
    labelEn: string;
    labelTa: string;
    phoneValue: string;
    groupNameEn: string;
    groupNameTa: string;
    groupLink: string;
    groupNumber: string;
    groupDescEn: string;
    groupDescTa: string;
    removeBtn: string;
    productsHeading: string;
    addProductBtn: string;
    editBtn: string;
    editorTitleEdit: string;
    mainPhotoHeading: string;
    uploadPhotoBtn: string;
    uploadingText: string;
    photoUrlPlaceholder: string;
    anglePhotosHeading: string;
    addAngleBtn: string;
    angleLabelEn: string;
    angleLabelTa: string;
    setAsMainBtn: string;
    nameEnField: string;
    nameTaField: string;
    taglineEnField: string;
    taglineTaField: string;
    descEnField: string;
    descTaField: string;
    powerRatingField: string;
    skuField: string;
    categoryField: string;
    saleToggle: string;
    rentToggle: string;
    doneEditBtn: string;
    unitsHeading: string;
    addUnitBtn: string;
    editUnitBtn: string;
    unitNumberField: string;
    unitCodeField: string;
    unitLabelEn: string;
    unitLabelTa: string;
    unitNoteEn: string;
    unitNoteTa: string;
    backToVersionEdit: string;
    categoriesHeading: string;
    heroShowcaseHeading: string;
    securityHeading: string;
    securityAccountNote: string;
    resetDataBtn: string;
    resetConfirm: string;
    callbacksHeading: string;
    callbacksLoadError: string;
    callbackRemovedToast: string;
    noCallbacks: string;
    markDoneBtn: string;
  };
  toast: {
    langSwitched: string;
  };
  footer: {
    tagline: string;
    quickLinks: string;
    rights: string;
  };
}

export const translations: Record<Lang, Translations> = {
  en: {
    metaTitle: 'MUGIL SOUNDS — Pro Speakers, Amplifiers & Stage Lighting | Sales & Rentals',
    gateway: {
      kickerEn: 'SPEAKERS • AMPLIFIERS • STAGE LIGHTING',
      kickerTa: 'ஒலிபெருக்கிகள் • ஆம்ப்ளிஃபையர்கள் • மேடை விளக்குகள்',
      promptTa: 'தொடர உங்கள் மொழியைத் தேர்ந்தெடுக்கவும்',
      promptEn: 'Select your language to enter the experience',
      tamilTitle: 'தமிழ்',
      tamilSub: 'முகில் சவுண்ட்ஸ் — முழு தளமும் தமிழில்',
      tamilAction: 'தமிழில் நுழைய →',
      englishTitle: 'English',
      englishSub: 'MUGIL SOUNDS — Full Catalog & Owner Contact in English',
      englishAction: 'Enter in English →',
      footerNote: 'Trusted Sales & Event Rentals • Direct Owner Contact & Live Showroom Demo',
    },
    nav: {
      home: 'Overview',
      catalog: 'Equipment',
      trust: 'Our Standards',
      contact: 'Contact Owner',
      loginBtn: 'Sign In',
      logoutBtn: 'Sign Out',
      adminBtn: 'Admin Panel',
      changeGateway: 'Language Screen',
      accountMenuLabel: 'Account menu',
      verifiedBadge: 'Verified Email',
      unverifiedBadge: 'Email Not Verified',
      resendVerificationBtn: 'Resend verification email',
      resendingVerificationBtn: 'Sending verification...',
      checkVerificationBtn: "I've verified — Check status",
      checkingVerificationBtn: 'Checking status...',
      unlockAdminBtn: 'Unlock Admin Panel',
      roleAdminBadge: 'Owner Admin',
      roleCustomerBadge: 'Customer Account',
    },
    auth: {
      modalTitle: 'Sign In to MUGIL SOUNDS',
      modalSubtitle:
        'Sign in or create an account to request an owner callback and manage your inquiries.',
      signInTitle: 'Welcome Back',
      signUpTitle: 'Create Your Account',
      resetTitle: 'Reset Your Password',
      signInSubtitle: 'Sign in with your MUGIL SOUNDS account to request owner callbacks.',
      signUpSubtitle: 'Register in seconds to send direct callback inquiries to the owner.',
      resetSubtitle:
        'Enter your account email and we will send you a password reset link.',
      signInTab: 'Sign In',
      signUpTab: 'Create Account',
      googleBtn: 'Continue with Google',
      orDivider: 'OR',
      fullNameLabel: 'Full Name',
      fullNamePlaceholder: 'e.g., Karthik Raja',
      emailLabel: 'Email Address',
      emailPlaceholder: 'you@example.com',
      passwordLabel: 'Password',
      passwordPlaceholder: 'Enter your password',
      confirmPasswordLabel: 'Confirm Password',
      confirmPasswordPlaceholder: 'Re-enter your password',
      showPasswordLabel: 'Show password',
      hidePasswordLabel: 'Hide password',
      forgotPasswordLink: 'Forgot password?',
      backToSignIn: 'Back to Sign In',
      signInSubmit: 'Sign In',
      signingInBtn: 'Signing in...',
      signUpSubmit: 'Create Account',
      signingUpBtn: 'Creating account...',
      sendResetBtn: 'Send Reset Link',
      resetSendingBtn: 'Sending reset link...',
      resetSuccessTitle: 'Check Your Inbox',
      resetSuccessBody: (email) =>
        `If an account exists for ${email}, we sent a password reset link. Check your inbox and spam folder.`,
      registerVerificationHint:
        'We will send a verification link to your email after creating your account.',
      passwordStrengthLabel: 'Password strength',
      strengthWeak: 'Weak',
      strengthFair: 'Fair',
      strengthStrong: 'Strong',
      ruleMinChars: 'At least 6 characters',
      ruleMixedChars: 'Letters and numbers or symbols (8+ chars recommended)',
      passwordsMatchLabel: 'Passwords match',
      passwordsMismatchError: 'Passwords do not match.',
      switchToSignUpPrompt: 'New to MUGIL SOUNDS?',
      switchToSignUpAction: 'Create an account',
      switchToSignInPrompt: 'Already have an account?',
      switchToSignInAction: 'Sign in',
      closeBtn: 'Close',
      nameRequiredError: 'Please enter your full name (at least 2 characters).',
      emailInvalidError: 'Please enter a valid email address.',
      passwordRequiredError: 'Please enter your password.',
      confirmPasswordError: 'Please confirm your password.',
      invalidError: 'Invalid email or password. Please try again.',
      weakPasswordError: 'Password must be at least 6 characters long.',
      errorEmailInUse: 'An account with this email already exists.',
      errorInvalidCredentials: 'Incorrect email or password. Please check and try again.',
      errorTooManyRequests:
        'Too many attempts. Please wait a few minutes or reset your password.',
      errorNetwork: 'Network error. Please check your internet connection and try again.',
      errorPopupClosed: 'Google sign-in window was closed before completing.',
      errorPopupBlocked:
        'Your browser blocked the Google sign-in popup. Please allow popups and try again.',
      errorProviderDisabled:
        'This sign-in method is not enabled in Firebase Authentication yet.',
      errorUnauthorizedDomain:
        'This website domain is not listed under Firebase Authorized Domains.',
      errorUserDisabled: 'This account has been disabled. Please contact the owner.',
      errorGeneric: 'Authentication failed. Please try again.',
      useExistingAccountAction: 'Sign in with this email instead →',
      resetInsteadAction: 'Reset password?',
      firebaseMissingNotice:
        'Firebase keys are not set in .env.local / Vercel yet. Preview login is active for testing.',
      signedInToast: (name) => `Welcome back, ${name}`,
      signedUpToast: (email) => `Account created! Verification link sent to ${email}`,
      verificationSentToast: (email) => `Verification email sent to ${email}`,
      verificationFailedToast: 'Could not send verification email right now. Please try again shortly.',
      verificationUnlockedToast: 'Email verified! Admin Dashboard unlocked.',
      verificationStillPendingToast: 'Email is still not verified yet. Open the link in your Gmail inbox or use Continue with Google.',
      signedOutToast: 'Signed out successfully',
    },
    hero: {
      locationLabel: 'TAMIL NADU • SALES & RENTALS',
      headline: 'Built for Crystal Vocals, Heavy Bass & Precision Lighting.',
      subline:
        'At MUGIL SOUNDS, every speaker cabinet, touring amplifier, and DMX fixture is soundchecked in person before sale or dispatch. Speak directly with the owner for honest guidance and tailored pricing.',
      primaryCta: 'Contact Owner Directly',
      secondaryCta: 'Explore Equipment',
      trustPoints: [
        { code: '01', label: 'In-Store Live Soundcheck Before Purchase' },
        { code: '02', label: 'Verified RMS Ratings — Zero Inflated Numbers' },
        { code: '03', label: 'Direct Owner Pricing — Call or WhatsApp Anytime' },
      ],
      showcaseCaption: 'HARDWARE SHOWCASE • TAP TO INSPECT',
    },
    catalog: {
      sectionCode: 'EQUIPMENT CATEGORIES',
      title: 'Choose Equipment Category to Explore Versions & Units',
      subtitle:
        'Select Speakers, Amplifiers, Stage Lighting, or Mixers & Mics to inspect every available version, individual numbered units, side photos, and technical features.',
      exploreCategoryHint: 'View Versions →',
      versionsCountLabel: (count) => `${count} Versions`,
      backToCategories: 'Back to Equipment Categories',
      versionsPageCode: 'AVAILABLE VERSIONS',
      versionsPageSubtitle: 'Select a version below to view its available numbered units.',
      viewUnitsHint: 'View Unit Numbers →',
      unitsCountLabel: (count) => `${count} Units`,
      backToVersions: (categoryName) => `Back to ${categoryName} Versions`,
      unitsPageCode: 'INDIVIDUAL UNITS BY NUMBER',
      unitsPageSubtitle: 'Select any numbered unit card below to view all side photos and features.',
      unitNumberTag: 'UNIT NO.',
      viewUnitDetailHint: 'View Side Photos & Features →',
      forSaleTag: 'SALE',
      forRentTag: 'RENT',
    },
    detailPage: {
      backToUnits: 'Back to Unit Numbers',
      angleGalleryLabel: 'ALL SIDES & PHOTO GALLERY',
      zoomIn: 'Inspect Detail',
      zoomReset: 'Normal View',
      unitCodeLabel: 'UNIT CODE',
      specsHeading: 'Features & Technical Specifications',
      contactShopHeading: 'Contact Owner, Shop Location & WhatsApp Groups',
      contactShopSubtitle:
        'Contact the owner directly on any phone or WhatsApp number below, open our showroom map link, or join our official WhatsApp group.',
      callOwnerBtn: 'Call Owner',
      whatsappItemBtn: 'Ask About This Unit on WhatsApp',
      requestCallbackBtn: 'Request Owner Callback',
      callOwnerNote: 'Live showroom demo available 7 days a week.',
      otherUnitsHeading: 'Other Numbered Units in This Version',
    },
    trust: {
      sectionCode: 'WHY CLIENTS TRUST US',
      title: 'Standards Built on Real Sound, Not Paper Claims',
      subtitle:
        'When you invest in speakers or trust someone with your wedding or festival sound, reliability matters more than flashy discounts.',
      pillars: [
        {
          index: '01',
          title: 'Hear Before You Commit',
          desc: 'Step into MUGIL SOUNDS and audition speakers, subwoofers, amplifiers, and DMX lights side-by-side at real volume before buying or booking.',
        },
        {
          index: '02',
          title: 'Honest Hardware Matching',
          desc: 'We pair speaker impedance and RMS wattage to the right amplifier headroom—preventing blown voice coils and mid-event distortion.',
        },
        {
          index: '03',
          title: 'Direct Owner Accountability',
          desc: 'No middlemen or scripted call centers. Speak directly with the shop owner about your venue, dates, warranty support, and custom pricing.',
        },
        {
          index: '04',
          title: 'Zero-Surprise Event Dispatch',
          desc: 'Every rental unit is bench-tested before dispatch with clean Speakon/XLR/DMX cabling, heavy stands, and standby backup microphones.',
        },
      ],
      faqCode: 'TRANSPARENCY',
      faqHeading: 'Frequently Asked Questions',
    },
    contact: {
      sectionCode: 'OWNER DESK & COMMUNITY',
      title: 'Speak Directly With the Owner, Visit Our Shop & Join WhatsApp Groups',
      subtitle:
        'Reach any of our direct contact numbers or WhatsApp lines, open our live shop location on Google Maps, or join our WhatsApp groups for stock & event updates.',
      directCallBtn: 'Call Primary Line',
      whatsappBtn: 'Message on WhatsApp',
      viewOnMapBtn: 'Open Shop Location on Google Maps',
      whatsappGroupsHeading: 'Official WhatsApp Groups',
      whatsappGroupBtn: 'Join WhatsApp Group',
      groupNumberLabel: 'Group Contact',
      instagramHeading: 'Official Instagram',
      instagramFollowBtn: 'Follow on Instagram',
      contactPhonesHeading: 'Direct Phone Numbers',
      whatsappNumbersHeading: 'WhatsApp Numbers',
      emailLabel: 'Direct Email',
      addressLabel: 'Showroom Address',
      hoursLabel: 'Showroom Hours',
      coverageLabel: 'Coverage',
      formTitle: 'Request Owner Callback',
      formNote: 'Share what you need — the owner will reply personally with pricing & options.',
      loginGateTitle: 'Login Required for Callback Request',
      loginGateDesc:
        'To prevent spam and verify your contact, please sign in before sending a Request Owner Callback. Browsing, calling, and WhatsApp links are open to everyone.',
      loginGateBtn: 'Sign In to Request Callback',
      createAccountGateBtn: 'Create New Account',
      signedInAsNote: 'Signed in as',
      nameLabel: 'Your Name',
      namePlaceholder: 'e.g., Karthik Raja',
      phoneInputLabel: 'Mobile / WhatsApp Number',
      phonePlaceholder: '+91 98765 43210',
      purposeLabel: 'Inquiry Type',
      purposeSale: 'Buying Gear',
      purposeRent: 'Event Rental',
      purposeBoth: 'Purchase + Rental / Install',
      messageLabel: 'Event Date, Venue or Models Needed',
      messagePlaceholder: 'Share your event date, city, or the speaker/amp/lighting models...',
      submitBtn: 'Send Request to Owner',
      submittingBtn: 'Sending...',
      successTitle: 'Callback Request Sent',
      successBody:
        'Thank you for reaching out to MUGIL SOUNDS. Your request has been delivered to the owner, who will contact you shortly.',
      successMailSentNote: (email) => `Email copy dispatched to ${email}.`,
      successMailFallbackNote: (email) =>
        `Saved in the owner dashboard. You can also send a direct email copy to ${email} below.`,
      openMailAppBtn: 'Send via Email App',
      newMessageBtn: 'Send Another Message',
      errorRequired: 'Please enter your name and details.',
      errorPhone: 'Please enter a valid 10-digit mobile number.',
    },
    admin: {
      exitToSite: 'Back to Public Website',
      unauthorizedBanner:
        'Only the authorized shop owner account can access this section. All other accounts are standard user accounts.',
      signedInCustomerNotice: (email) =>
        `Currently signed in as ${email}. This account does not have administrator permissions.`,
      ownerNeedsVerifyNotice:
        'Your email session is not verified yet. Continue with your verified Google account below, or verify the link sent to your inbox and refresh.',
      adminGoogleBtn: 'Continue with Google',
      switchGoogleAdminBtn: 'Switch Google Account',
      adminEmailSignInBtn: 'Sign In with Another Account',
      verifyRefreshBtn: "I've Verified — Check Status",
      verifyingRefreshBtn: 'Checking verification...',
      resendVerifyBtn: 'Resend Verification Email',
      resendingVerifyBtn: 'Sending verification...',
      adminRoleError: (email) =>
        `${email} does not have administrator permissions.`,
      dashboardTitle: 'Admin Control Center',
      logoutBtn: 'Sign Out',
      shortExitBtn: 'Website',
      shortSaveBtn: 'Save Live',
      shortTabBusiness: 'Contacts',
      shortTabProducts: 'Products',
      shortTabCallbacks: 'Callbacks',
      shortTabHero: 'Hero',
      saveAllBtn: 'Save All Changes Live',
      savingText: 'Saving...',
      savedToast: 'All website changes saved and published!',
      unsavedChangesBadge: 'Unsaved changes',
      discardChangesBtn: 'Discard',
      tabBusiness: 'Contacts, WhatsApp & Location',
      tabProducts: 'Equipment & Multi-Angle Photos',
      tabHeroSecurity: 'Hero Showcase & Security',
      tabCallbacks: 'Callback Requests',
      signedInAs: 'Signed in as',
      shopIdentityHeading: 'Shop Email, Address & Google Maps Location',
      emailField: 'Shop Email Address',
      mapUrlField: 'Shop Google Maps Location Link',
      addressEn: 'Address (English)',
      addressTa: 'Address (Tamil)',
      hoursEn: 'Working Hours (English)',
      hoursTa: 'Working Hours (Tamil)',
      contactPhonesHeading: 'Contact Phone Numbers',
      addPhoneBtn: '+ Add Contact Number',
      whatsappNumbersHeading: 'WhatsApp Numbers',
      addWhatsappBtn: '+ Add WhatsApp Number',
      whatsappGroupsHeading: 'WhatsApp Groups',
      addGroupBtn: '+ Add WhatsApp Group',
      instagramAccountsHeading: 'Instagram Accounts',
      addInstagramBtn: '+ Add Instagram Account',
      instagramNameEn: 'Account Title (English)',
      instagramNameTa: 'Account Title (Tamil)',
      instagramHandle: 'Instagram Handle (e.g. @mugilsounds)',
      instagramUrl: 'Instagram Profile Link (URL)',
      instagramDescEn: 'Description (English)',
      instagramDescTa: 'Description (Tamil)',
      noInstagramNotice:
        'No Instagram account added yet. Click "Add Instagram Account" above to display your profile.',
      labelEn: 'Label (English)',
      labelTa: 'Label (Tamil)',
      phoneValue: 'Phone / Number',
      groupNameEn: 'Group Name (English)',
      groupNameTa: 'Group Name (Tamil)',
      groupLink: 'WhatsApp Group Invite Link (URL)',
      groupNumber: 'Group Contact / Number',
      groupDescEn: 'Description (English)',
      groupDescTa: 'Description (Tamil)',
      removeBtn: 'Remove',
      productsHeading: 'Manage Equipment & Side Photos',
      addProductBtn: '+ Add New Equipment',
      editBtn: 'Edit & Photos',
      editorTitleEdit: 'Edit Equipment & Upload Multi-Angle Photos',
      mainPhotoHeading: 'Main Card Photo',
      uploadPhotoBtn: 'Upload Photo',
      uploadingText: 'Uploading...',
      photoUrlPlaceholder: 'Paste image URL or upload photo',
      anglePhotosHeading: 'Multi-Angle Product Photos (All Sides)',
      addAngleBtn: '+ Upload / Add Angle Photo',
      angleLabelEn: 'Angle Title (English)',
      angleLabelTa: 'Angle Title (Tamil)',
      setAsMainBtn: 'Use as Main',
      nameEnField: 'Product Name (English)',
      nameTaField: 'Product Name (Tamil)',
      taglineEnField: 'Card Short Detail (English)',
      taglineTaField: 'Card Short Detail (Tamil)',
      descEnField: 'Full Description (English)',
      descTaField: 'Full Description (Tamil)',
      powerRatingField: 'Power / Key Rating',
      skuField: 'Model Code (SKU)',
      categoryField: 'Category',
      saleToggle: 'Available for Sale',
      rentToggle: 'Available for Rental',
      doneEditBtn: 'Apply Item Changes',
      unitsHeading: 'Numbered Units Inside This Version',
      addUnitBtn: '+ Add Unit Number',
      editUnitBtn: 'Edit Unit Photos & Features',
      unitNumberField: 'Unit Number (e.g. 01, 02)',
      unitCodeField: 'Unit Code',
      unitLabelEn: 'Unit Title (English)',
      unitLabelTa: 'Unit Title (Tamil)',
      unitNoteEn: 'Unit Note (English)',
      unitNoteTa: 'Unit Note (Tamil)',
      backToVersionEdit: 'Done Editing Unit',
      categoriesHeading: 'Main Equipment Category Cards',
      heroShowcaseHeading: 'Hero Stage Showcase Slides',
      securityHeading: 'Firebase Auth Account & Data Reset',
      securityAccountNote:
        'Admin access and image uploads are secured strictly for the authorized shop owner account via Firebase Authentication and Firestore Rules (zero Storage billing needed).',
      resetDataBtn: 'Reset All Data to Default',
      resetConfirm: 'Reset all products, photos, and settings back to factory defaults?',
      callbacksHeading: 'Customer Callback Requests',
      callbacksLoadError:
        'Could not load callback requests from Firestore. Verify your Firestore rules and owner permissions.',
      callbackRemovedToast: 'Callback request marked as handled',
      noCallbacks: 'No callback requests submitted yet.',
      markDoneBtn: 'Mark Handled',
    },
    toast: {
      langSwitched: 'Switched to English',
    },
    footer: {
      tagline:
        'MUGIL SOUNDS — Precision speakers, touring power amplifiers, and DMX stage lighting backed by live showroom testing and direct owner trust.',
      quickLinks: 'Navigation',
      rights: 'MUGIL SOUNDS. All rights reserved.',
    },
  },
  ta: {
    metaTitle: 'முகில் சவுண்ட்ஸ் (MUGIL SOUNDS) — ஸ்பீக்கர், ஆம்ப்ளிஃபையர் & லைட்டிங் விற்பனை & வாடகை',
    gateway: {
      kickerEn: 'SPEAKERS • AMPLIFIERS • STAGE LIGHTING',
      kickerTa: 'ஒலிபெருக்கிகள் • ஆம்ப்ளிஃபையர்கள் • மேடை விளக்குகள்',
      promptTa: 'தொடர உங்கள் மொழியைத் தேர்ந்தெடுக்கவும்',
      promptEn: 'Select your language to enter the experience',
      tamilTitle: 'தமிழ்',
      tamilSub: 'முகில் சவுண்ட்ஸ் — முழு தளமும் தமிழில்',
      tamilAction: 'தமிழில் நுழைய →',
      englishTitle: 'English',
      englishSub: 'MUGIL SOUNDS — Full Catalog & Owner Contact in English',
      englishAction: 'Enter in English →',
      footerNote: 'நம்பகமான விற்பனை & வாடகை • நேரடி உரிமையாளர் தொடர்பு & கடை சோதனை',
    },
    nav: {
      home: 'முகப்பு',
      catalog: 'சாதனங்கள்',
      trust: 'நம்பகத்தன்மை',
      contact: 'உரிமையாளர்',
      loginBtn: 'உள்நுழைக',
      logoutBtn: 'வெளியேறு',
      adminBtn: 'நிர்வாகம்',
      changeGateway: 'மொழி திரை',
      accountMenuLabel: 'கணக்கு மெனு',
      verifiedBadge: 'மின்னஞ்சல் உறுதிசெய்யப்பட்டது',
      unverifiedBadge: 'மின்னஞ்சல் உறுதிப்படுத்தப்படவில்லை',
      resendVerificationBtn: 'உறுதிப்படுத்தல் இணைப்பை மீண்டும் அனுப்பு',
      resendingVerificationBtn: 'அனுப்பப்படுகிறது...',
      checkVerificationBtn: 'உறுதிப்படுத்திவிட்டேன் — சரிபார்க்கவும்',
      checkingVerificationBtn: 'சரிபார்க்கப்படுகிறது...',
      unlockAdminBtn: 'நிர்வாகப் பலகையைத் திற',
      roleAdminBadge: 'உரிமையாளர் நிர்வாகி',
      roleCustomerBadge: 'வாடிக்கையாளர் கணக்கு',
    },
    auth: {
      modalTitle: 'முகில் சவுண்ட்ஸ் — உள்நுழைவு',
      modalSubtitle:
        'உரிமையாளரிடமிருந்து அழைப்பு கோர உங்கள் கணக்கில் உள்நுழையவும் அல்லது புதிய கணக்கு உருவாக்கவும்.',
      signInTitle: 'நல்வரவு — உள்நுழைக',
      signUpTitle: 'புதிய கணக்கு உருவாக்குங்கள்',
      resetTitle: 'கடவுச்சொல் மீட்டமைப்பு',
      signInSubtitle: 'உரிமையாளரிடம் அழைப்பு கோர உங்கள் கணக்கில் உள்நுழையவும்.',
      signUpSubtitle: 'நொடியில் பதிவுசெய்து உரிமையாளருக்கு நேரடி கோரிக்கை அனுப்புங்கள்.',
      resetSubtitle:
        'உங்கள் மின்னஞ்சல் முகவரியை உள்ளிடவும்; கடவுச்சொல் மீட்டமைப்பு இணைப்பை அனுப்புவோம்.',
      signInTab: 'உள்நுழைக',
      signUpTab: 'புதிய கணக்கு',
      googleBtn: 'Google மூலம் தொடரவும்',
      orDivider: 'அல்லது',
      fullNameLabel: 'முழுப் பெயர்',
      fullNamePlaceholder: 'எ.கா: கார்த்திக் ராஜா',
      emailLabel: 'மின்னஞ்சல் முகவரி',
      emailPlaceholder: 'you@example.com',
      passwordLabel: 'கடவுச்சொல்',
      passwordPlaceholder: 'கடவுச்சொல்லை உள்ளிடவும்',
      confirmPasswordLabel: 'கடவுச்சொல்லை உறுதிப்படுத்தவும்',
      confirmPasswordPlaceholder: 'மீண்டும் கடவுச்சொல்லை உள்ளிடவும்',
      showPasswordLabel: 'கடவுச்சொல்லைக் காட்டு',
      hidePasswordLabel: 'கடவுச்சொல்லை மறை',
      forgotPasswordLink: 'கடவுச்சொல் மறந்துவிட்டதா?',
      backToSignIn: 'உள்நுழைவுக்குத் திரும்பு',
      signInSubmit: 'உள்நுழைக',
      signingInBtn: 'உள்நுழைகிறது...',
      signUpSubmit: 'கணக்கு உருவாக்குக',
      signingUpBtn: 'கணக்கு உருவாக்கப்படுகிறது...',
      sendResetBtn: 'மீட்டமைப்பு இணைப்பை அனுப்பு',
      resetSendingBtn: 'அனுப்பப்படுகிறது...',
      resetSuccessTitle: 'மின்னஞ்சலைப் பார்க்கவும்',
      resetSuccessBody: (email) =>
        `${email} முகவரிக்கு கணக்கு இருந்தால் கடவுச்சொல் மீட்டமைப்பு இணைப்பு அனுப்பப்பட்டுள்ளது. Inbox மற்றும் Spam-ஐச் சரிபார்க்கவும்.`,
      registerVerificationHint:
        'கணக்கு உருவாக்கியதும் உங்கள் மின்னஞ்சலுக்கு உறுதிப்படுத்தல் இணைப்பு அனுப்பப்படும்.',
      passwordStrengthLabel: 'கடவுச்சொல் வலிமை',
      strengthWeak: 'பலவீனம்',
      strengthFair: 'நடுத்தரம்',
      strengthStrong: 'வலிமையானது',
      ruleMinChars: 'குறைந்தது 6 எழுத்துகள்',
      ruleMixedChars: 'எழுத்துகள் & எண்கள்/குறியீடுகள் (8+ எழுத்து பரிந்துரை)',
      passwordsMatchLabel: 'கடவுச்சொற்கள் பொருந்துகின்றன',
      passwordsMismatchError: 'கடவுச்சொற்கள் பொருந்தவில்லை.',
      switchToSignUpPrompt: 'புதிய பயனரா?',
      switchToSignUpAction: 'புதிய கணக்கு தொடங்குங்கள்',
      switchToSignInPrompt: 'ஏற்கனவே கணக்கு உள்ளதா?',
      switchToSignInAction: 'உள்நுழையவும்',
      closeBtn: 'மூடுக',
      nameRequiredError: 'உங்கள் முழுப் பெயரை (குறைந்தது 2 எழுத்துகள்) உள்ளிடவும்.',
      emailInvalidError: 'சரியான மின்னஞ்சல் முகவரியை உள்ளிடவும்.',
      passwordRequiredError: 'உங்கள் கடவுச்சொல்லை உள்ளிடவும்.',
      confirmPasswordError: 'கடவுச்சொல்லை மீண்டும் உள்ளிட்டு உறுதிப்படுத்தவும்.',
      invalidError: 'தவறான மின்னஞ்சல் அல்லது கடவுச்சொல். மீண்டும் முயற்சிக்கவும்.',
      weakPasswordError: 'கடவுச்சொல் குறைந்தது 6 எழுத்துகள் கொண்டதாக இருக்க வேண்டும்.',
      errorEmailInUse: 'இந்த மின்னஞ்சலில் ஏற்கனவே ஒரு கணக்கு உள்ளது.',
      errorInvalidCredentials: 'மின்னஞ்சல் அல்லது கடவுச்சொல் தவறானது. சரிபார்த்து மீண்டும் முயற்சிக்கவும்.',
      errorTooManyRequests:
        'பல முறை தவறான முயற்சி. சற்று நேரம் கழித்து முயற்சிக்கவும் அல்லது கடவுச்சொல்லை மாற்றவும்.',
      errorNetwork: 'இணைய இணைப்புப் பிழை. உங்கள் நெட்வொர்க்கைச் சரிபார்த்து மீண்டும் முயற்சிக்கவும்.',
      errorPopupClosed: 'Google உள்நுழைவு முழுமையடையும் முன் சாளரம் மூடப்பட்டது.',
      errorPopupBlocked:
        'உங்கள் உலாவி Google pop-up சாளரத்தைத் தடுத்தது. Pop-up அனுமதித்து மீண்டும் முயற்சிக்கவும்.',
      errorProviderDisabled: 'இந்த உள்நுழைவு முறை Firebase-ல் இன்னும் இயக்கப்படவில்லை.',
      errorUnauthorizedDomain: 'இந்த இணையதள முகவரி Firebase Authorized Domains-ல் சேர்க்கப்படவில்லை.',
      errorUserDisabled: 'இந்தக் கணக்கு முடக்கப்பட்டுள்ளது. உரிமையாளரைத் தொடர்பு கொள்ளவும்.',
      errorGeneric: 'உள்நுழைவு தோல்வியடைந்தது. மீண்டும் முயற்சிக்கவும்.',
      useExistingAccountAction: 'இந்த மின்னஞ்சலில் உள்நுழைய →',
      resetInsteadAction: 'கடவுச்சொல்லை மாற்றவா?',
      firebaseMissingNotice:
        'Firebase விசைகள் (.env.local / Vercel) இன்னும் அமைக்கப்படவில்லை. தற்போது மாதிரி உள்நுழைவு செயல்படுகிறது.',
      signedInToast: (name) => `நல்வரவு, ${name}`,
      signedUpToast: (email) => `கணக்கு உருவாக்கப்பட்டது! ${email} க்கு உறுதிப்படுத்தல் இணைப்பு அனுப்பப்பட்டது`,
      verificationSentToast: (email) => `${email} க்கு உறுதிப்படுத்தல் மின்னஞ்சல் அனுப்பப்பட்டது`,
      verificationFailedToast: 'இப்போது உறுதிப்படுத்தல் மின்னஞ்சல் அனுப்ப முடியவில்லை. சற்று கழித்து முயற்சிக்கவும்.',
      verificationUnlockedToast: 'மின்னஞ்சல் உறுதிசெய்யப்பட்டது! நிர்வாகப் பலகை திறக்கப்பட்டது.',
      verificationStillPendingToast: 'மின்னஞ்சல் இன்னும் உறுதிப்படுத்தப்படவில்லை. Gmail இணைப்பைத் திறக்கவும் அல்லது Google மூலம் உள்நுழையவும்.',
      signedOutToast: 'வெற்றிகரமாக வெளியேறிவிட்டீர்கள்',
    },
    hero: {
      locationLabel: 'தமிழ்நாடு • விற்பனை & வாடகை',
      headline: 'தெளிவான குரல், அதிரும் பேஸ் & பிரம்மாண்ட ஒளி அமைப்பு.',
      subline:
        'முகில் சவுண்ட்ஸில் ஒவ்வொரு ஸ்பீக்கர், ஆம்ப்ளிஃபையர் மற்றும் மேடை விளக்கும் நேரில் சோதனை செய்யப்பட்ட பின்னரே வழங்கப்படுகிறது. சரியான விலை மற்றும் ஆலோசனைக்கு உரிமையாளரை நேரடியாகத் தொடர்பு கொள்ளுங்கள்.',
      primaryCta: 'உரிமையாளரைத் தொடர்பு கொள்ள',
      secondaryCta: 'சாதனங்களைப் பார்க்க',
      trustPoints: [
        { code: '01', label: 'வாங்கும் முன் கடையில் நேரடி ஒலி சோதனை' },
        { code: '02', label: 'மிகைப்படுத்தாத உண்மையான RMS சக்தி அளவு' },
        { code: '03', label: 'உரிமையாளரிடம் நேரடிப் பேச்சு — போன் & வாட்ஸ்அப்' },
      ],
      showcaseCaption: 'சாதனக் காட்சி • தேர்ந்தெடுத்துப் பார்க்க',
    },
    catalog: {
      sectionCode: 'சாதனப் பிரிவுகள்',
      title: 'சாதனப் பிரிவைத் தேர்ந்தெடுத்து மாடல்களையும் எண்களையும் பார்க்க',
      subtitle:
        'ஒலிபெருக்கிகள், ஆம்ப்ளிஃபையர்கள், மேடை விளக்குகள் அல்லது மிக்சர்களைத் தேர்ந்தெடுத்து அவற்றின் அனைத்து வகைகள், எண் வாரியான யூனிட்கள் மற்றும் பக்கவாட்டுப் புகைப்படங்களைப் பார்க்கலாம்.',
      exploreCategoryHint: 'வகைகளைப் பார்க்க →',
      versionsCountLabel: (count) => `${count} வகைகள்`,
      backToCategories: 'சாதனப் பிரிவுகளுக்குத் திரும்பு',
      versionsPageCode: 'கிடைக்கும் மாடல் வகைகள்',
      versionsPageSubtitle: 'உங்களுக்குத் தேவையான மாடல் வகையைத் தொட்டு அதன் எண் வாரியான யூனிட்களைப் பார்க்கவும்.',
      viewUnitsHint: 'எண் வாரியாகப் பார்க்க →',
      unitsCountLabel: (count) => `${count} எண்கள்`,
      backToVersions: (categoryName) => `${categoryName} வகைகளுக்குத் திரும்பு`,
      unitsPageCode: 'எண் வாரியான சாதனங்கள்',
      unitsPageSubtitle: 'எந்தவொரு எண்ணையும் தொட்டு அதன் அனைத்துப் பக்கப் புகைப்படங்கள் மற்றும் சிறப்பம்சங்களைப் பார்க்கவும்.',
      unitNumberTag: 'எண்',
      viewUnitDetailHint: 'பக்கப் படங்கள் & விவரங்கள் →',
      forSaleTag: 'விற்பனை',
      forRentTag: 'வாடகை',
    },
    detailPage: {
      backToUnits: 'எண் வாரியான பட்டியலுக்குத் திரும்பு',
      angleGalleryLabel: 'அனைத்துப் பக்கப் புகைப்படங்கள்',
      zoomIn: 'பெரிதாக்கிப் பார்க்க',
      zoomReset: 'இயல்பு அளவு',
      unitCodeLabel: 'யூனிட் குறியீடு',
      specsHeading: 'சிறப்பம்சங்கள் & தொழில்நுட்ப விவரங்கள்',
      contactShopHeading: 'உரிமையாளர் தொடர்பு, கடை இருப்பிடம் & வாட்ஸ்அப் குழு',
      contactShopSubtitle:
        'கீழே உள்ள தொலைபேசி, வாட்ஸ்அப் எண்கள் மூலம் உரிமையாளரைத் தொடர்பு கொள்ளவும், கடை மேப்பைப் பார்க்கவும் அல்லது வாட்ஸ்அப் குழுவில் இணையவும்.',
      callOwnerBtn: 'உரிமையாளரை அழைக்க',
      whatsappItemBtn: 'இந்த எண் குறித்து வாட்ஸ்அப்பில் கேளுங்கள்',
      requestCallbackBtn: 'அழைப்பு கோர',
      callOwnerNote: 'வாரத்தின் 7 நாட்களும் கடையில் நேரடி சோதனை வசதி உண்டு.',
      otherUnitsHeading: 'இதே வகையிலுள்ள மற்ற எண்கள்',
    },
    trust: {
      sectionCode: 'எங்கள் நம்பகத்தன்மை',
      title: 'வார்த்தைகளில் அல்ல — தரமான ஒலியில் உருவான நம்பிக்கை',
      subtitle:
        'புதிய சாதனங்கள் வாங்கினாலும் சரி, உங்கள் வீட்டு விழாவிற்கு ஒலி-ஒளி அமைப்பை ஒப்படைத்தாலும் சரி — நம்பகத்தன்மையே எங்கள் முதல் உறுதி.',
      pillars: [
        {
          index: '01',
          title: 'நேரில் கேட்டு உறுதி செய்யுங்கள்',
          desc: 'வாங்குவதற்கு அல்லது முன்பதிவு செய்வதற்கு முன் முகில் சவுண்ட்ஸ் கடைக்கு வந்து முழு ஒலி அளவில் ஸ்பீக்கர் மற்றும் லைட்டுகளை நேரில் சோதனை செய்யலாம்.',
        },
        {
          index: '02',
          title: 'துல்லியமான மின் பொருத்தம்',
          desc: 'ஸ்பீக்கர் ஓம்ஸ் மற்றும் RMS திறனுக்கேற்ப சரியான ஆம்ப்ளிஃபையர்களை இணைத்துக் கொடுப்பதால் காயில் பழுதோ ஒலி சிதைவோ ஏற்படாது.',
        },
        {
          index: '03',
          title: 'உரிமையாளரிடம் நேரடிப் பொறுப்பு',
          desc: 'இடைத்தரகர்கள் இன்றி கடை உரிமையாளரிடமே நேரடியாக உங்கள் தேதி, இடம், வாரண்டி மற்றும் சிறப்பு விலை குறித்துப் பேசலாம்.',
        },
        {
          index: '04',
          title: 'நிகழ்ச்சிக்கு முன்பே முழு பரிசோதனை',
          desc: 'வாடகைக்குச் செல்லும் ஒவ்வொரு சாதனமும் அனுப்பும் முன்பே சரிபார்க்கப்பட்டு, மாற்று மைக்குகள் மற்றும் பாதுகாப்பான கேபிள்களுடன் அனுப்பப்படும்.',
        },
      ],
      faqCode: 'தெளிவான விவரம்',
      faqHeading: 'அடிக்கடி கேட்கப்படும் கேள்விகள்',
    },
    contact: {
      sectionCode: 'உரிமையாளர் தொடர்பு, இருப்பிடம் & வாட்ஸ்அப் குழு',
      title: 'உரிமையாளருடன் நேரடியாகப் பேசுங்கள், கடை முகவரியைப் பாருங்கள் & வாட்ஸ்அப் குழுவில் இணையுங்கள்',
      subtitle:
        'கீழே உள்ள அனைத்து தொலைபேசி மற்றும் வாட்ஸ்அப் எண்களில் தொடர்பு கொள்ளலாம், கூகுள் மேப்பில் கடை இருப்பிடத்தைப் பார்க்கலாம், மேலும் வாட்ஸ்அப் குழுக்களில் இணையலாம்.',
      directCallBtn: 'முதன்மை எண்ணை அழைக்க',
      whatsappBtn: 'வாட்ஸ்அப்பில் பேச',
      viewOnMapBtn: 'கடை இருப்பிடத்தை கூகுள் மேப்பில் பார்க்க',
      whatsappGroupsHeading: 'அதிகாரப்பூர்வ வாட்ஸ்அப் குழுக்கள்',
      whatsappGroupBtn: 'வாட்ஸ்அப் குழுவில் இணையுங்கள்',
      groupNumberLabel: 'குழு தொடர்பு எண்',
      instagramHeading: 'அதிகாரப்பூர்வ Instagram',
      instagramFollowBtn: 'Instagram-ல் பின்தொடரவும்',
      contactPhonesHeading: 'தொலைபேசி எண்கள்',
      whatsappNumbersHeading: 'வாட்ஸ்அப் எண்கள்',
      emailLabel: 'மின்னஞ்சல்',
      addressLabel: 'கடை முகவரி',
      hoursLabel: 'செயல்பாட்டு நேரம்',
      coverageLabel: 'சேவைப் பகுதி',
      formTitle: 'உரிமையாளரிடமிருந்து அழைப்பு கோர',
      formNote: 'உங்கள் தேவையைப் பகிருங்கள் — உரிமையாளர் நேரில் அழைத்து சிறந்த விலையைத் தெரிவிப்பார்.',
      loginGateTitle: 'அழைப்பு கோர உள்நுழைவு அவசியம்',
      loginGateDesc:
        'உரிமையாளரிடமிருந்து அழைப்பு கோரிக்கை அனுப்ப மட்டும் உங்கள் கணக்கில் உள்நுழையவும். பொருட்களைப் பார்க்கவும், நேரடி அழைப்பு மற்றும் வாட்ஸ்அப்பிற்கும் உள்நுழைவு தேவையில்லை.',
      loginGateBtn: 'அழைப்பு கோர உள்நுழைக',
      createAccountGateBtn: 'புதிய கணக்கு உருவாக்க',
      signedInAsNote: 'உள்நுழைந்த கணக்கு',
      nameLabel: 'உங்கள் பெயர்',
      namePlaceholder: 'எ.கா: கார்த்திக் ராஜா',
      phoneInputLabel: 'கைபேசி / வாட்ஸ்அப் எண்',
      phonePlaceholder: '+91 98765 43210',
      purposeLabel: 'தேவை வகை',
      purposeSale: 'சாதனம் வாங்க',
      purposeRent: 'நிகழ்ச்சி வாடகை',
      purposeBoth: 'இரண்டும் / நிரந்தர அமைப்பு',
      messageLabel: 'நிகழ்ச்சி தேதி, ஊர் அல்லது மாடல் விவரம்',
      messagePlaceholder: 'நிகழ்ச்சி தேதி, ஊர், அல்லது தேவையான ஸ்பீக்கர்/லைட் விவரங்களை எழுதவும்...',
      submitBtn: 'உரிமையாளருக்கு அனுப்பவும்',
      submittingBtn: 'அனுப்பப்படுகிறது...',
      successTitle: 'உங்கள் தகவல் உரிமையாளருக்குச் சென்றது',
      successBody:
        'முகில் சவுண்ட்ஸை தொடர்பு கொண்டமைக்கு நன்றி. எங்கள் உரிமையாளர் விரைவில் உங்களைத் தொடர்பு கொண்டு விலையும் இருப்பையும் தெரிவிப்பார்.',
      successMailSentNote: (email) => `${email} முகவரிக்கு மின்னஞ்சல் நகலும் அனுப்பப்பட்டது.`,
      successMailFallbackNote: (email) =>
        `உரிமையாளர் பலகையில் சேமிக்கப்பட்டது. கீழே ${email} முகவரிக்கு நேரடி மின்னஞ்சலும் அனுப்பலாம்.`,
      openMailAppBtn: 'மின்னஞ்சல் ஆப் மூலம் அனுப்ப',
      newMessageBtn: 'மற்றொரு தகவல் அனுப்ப',
      errorRequired: 'தயவுசெய்து உங்கள் பெயரையும் விவரங்களையும் உள்ளிடவும்.',
      errorPhone: 'சரியான 10 இலக்க கைபேசி எண்ணை உள்ளிடவும்.',
    },
    admin: {
      exitToSite: 'பொது இணையதளத்திற்குத் திரும்பு',
      unauthorizedBanner:
        'அங்கீகரிக்கப்பட்ட உரிமையாளர் கணக்கு மட்டுமே இந்தப் பகுதியைப் பயன்படுத்த முடியும். மற்ற அனைத்து கணக்குகளும் சாதாரண பயனர் கணக்குகளாகும்.',
      signedInCustomerNotice: (email) =>
        `தற்போது ${email} மூலம் உள்நுழைந்துள்ளீர்கள். இந்தக் கணக்கிற்கு நிர்வாக அனுமதி இல்லை.`,
      ownerNeedsVerifyNotice:
        'உங்கள் மின்னஞ்சல் இன்னும் உறுதிப்படுத்தப்படவில்லை. கீழே Google மூலம் தொடரவும், அல்லது உங்கள் மின்னஞ்சலுக்கு வந்த இணைப்பைத் திறந்து சரிபார்க்கவும்.',
      adminGoogleBtn: 'Google மூலம் தொடரவும்',
      switchGoogleAdminBtn: 'Google கணக்கை மாற்றவும்',
      adminEmailSignInBtn: 'வேறு கணக்கில் உள்நுழைய',
      verifyRefreshBtn: 'உறுதிப்படுத்திவிட்டேன் — சரிபார்க்கவும்',
      verifyingRefreshBtn: 'சரிபார்க்கப்படுகிறது...',
      resendVerifyBtn: 'உறுதிப்படுத்தல் இணைப்பை மீண்டும் அனுப்பு',
      resendingVerifyBtn: 'அனுப்பப்படுகிறது...',
      adminRoleError: (email) =>
        `${email} கணக்கிற்கு நிர்வாக அனுமதி இல்லை.`,
      dashboardTitle: 'நிர்வாகக் கட்டுப்பாட்டுப் பலகை',
      logoutBtn: 'வெளியேறு',
      shortExitBtn: 'தளம்',
      shortSaveBtn: 'சேமி',
      shortTabBusiness: 'தொடர்பு',
      shortTabProducts: 'சாதனம்',
      shortTabCallbacks: 'அழைப்பு',
      shortTabHero: 'முகப்பு',
      saveAllBtn: 'அனைத்து மாற்றங்களையும் சேமி',
      savingText: 'சேமிக்கப்படுகிறது...',
      savedToast: 'அனைத்து மாற்றங்களும் இணையதளத்தில் சேமிக்கப்பட்டன!',
      unsavedChangesBadge: 'சேமிக்காத மாற்றங்கள்',
      discardChangesBtn: 'நிராகரி',
      tabBusiness: 'எண்கள், வாட்ஸ்அப் & இருப்பிடம்',
      tabProducts: 'சாதனங்கள் & புகைப்படங்கள்',
      tabHeroSecurity: 'முகப்பு படங்கள் & பாதுகாப்பு',
      tabCallbacks: 'அழைப்பு கோரிக்கைகள்',
      signedInAs: 'உள்நுழைந்த கணக்கு',
      shopIdentityHeading: 'மின்னஞ்சல், முகவரி & கூகுள் மேப் இணைப்பு',
      emailField: 'கடை மின்னஞ்சல்',
      mapUrlField: 'கடை கூகுள் மேப் இணைப்பு (Location Link)',
      addressEn: 'முகவரி (English)',
      addressTa: 'முகவரி (தமிழ்)',
      hoursEn: 'செயல்பாட்டு நேரம் (English)',
      hoursTa: 'செயல்பாட்டு நேரம் (தமிழ்)',
      contactPhonesHeading: 'தொலைபேசி எண்கள்',
      addPhoneBtn: '+ புதிய தொலைபேசி எண் சேர்',
      whatsappNumbersHeading: 'வாட்ஸ்அப் எண்கள்',
      addWhatsappBtn: '+ புதிய வாட்ஸ்அப் எண் சேர்',
      whatsappGroupsHeading: 'வாட்ஸ்அப் குழுக்கள்',
      addGroupBtn: '+ புதிய வாட்ஸ்அப் குழு சேர்',
      instagramAccountsHeading: 'Instagram கணக்குகள்',
      addInstagramBtn: '+ புதிய Instagram கணக்கு சேர்',
      instagramNameEn: 'கணக்கு தலைப்பு (English)',
      instagramNameTa: 'கணக்கு தலைப்பு (தமிழ்)',
      instagramHandle: 'Instagram ஐடி (எ.கா. @mugilsounds)',
      instagramUrl: 'Instagram இணைப்பு (URL)',
      instagramDescEn: 'விளக்கம் (English)',
      instagramDescTa: 'விளக்கம் (தமிழ்)',
      noInstagramNotice:
        'இன்னும் Instagram கணக்கு எதுவும் சேர்க்கப்படவில்லை. சேர்க்க மேலே உள்ள பொத்தானை அழுத்தவும்.',
      labelEn: 'பெயர் (English)',
      labelTa: 'பெயர் (தமிழ்)',
      phoneValue: 'தொலைபேசி / எண்',
      groupNameEn: 'குழு பெயர் (English)',
      groupNameTa: 'குழு பெயர் (தமிழ்)',
      groupLink: 'வாட்ஸ்அப் குழு இணைப்பு (URL)',
      groupNumber: 'குழு தொடர்பு எண்',
      groupDescEn: 'விளக்கம் (English)',
      groupDescTa: 'விளக்கம் (தமிழ்)',
      removeBtn: 'நீக்கு',
      productsHeading: 'சாதனங்கள் & பக்கவாட்டுப் புகைப்படங்கள்',
      addProductBtn: '+ புதிய சாதனம் சேர்',
      editBtn: 'திருத்து & புகைப்படம்',
      editorTitleEdit: 'சாதன விவரம் & புகைப்படங்கள் திருத்துதல்',
      mainPhotoHeading: 'முதன்மை புகைப்படம்',
      uploadPhotoBtn: 'புகைப்படம் பதிவேற்று',
      uploadingText: 'பதிவேற்றப்படுகிறது...',
      photoUrlPlaceholder: 'படத்தின் இணைப்பு (URL) அல்லது பதிவேற்றம்',
      anglePhotosHeading: 'அனைத்து கோணப் புகைப்படங்கள் (All Sides)',
      addAngleBtn: '+ புதிய கோணப் புகைப்படம் சேர்',
      angleLabelEn: 'கோணம் தலைப்பு (English)',
      angleLabelTa: 'கோணம் தலைப்பு (தமிழ்)',
      setAsMainBtn: 'முதன்மையாக்கு',
      nameEnField: 'சாதனப் பெயர் (English)',
      nameTaField: 'சாதனப் பெயர் (தமிழ்)',
      taglineEnField: 'சுருக்கமான விவரம் (English)',
      taglineTaField: 'சுருக்கமான விவரம் (தமிழ்)',
      descEnField: 'முழு விளக்கம் (English)',
      descTaField: 'முழு விளக்கம் (தமிழ்)',
      powerRatingField: 'சக்தி அளவு (Watts/Rating)',
      skuField: 'மாடல் குறியீடு (SKU)',
      categoryField: 'பிரிவு',
      saleToggle: 'விற்பனைக்கு உள்ளது',
      rentToggle: 'வாடகைக்கு உள்ளது',
      doneEditBtn: 'மாற்றங்களை உறுதி செய்',
      unitsHeading: 'இந்த வகையிலுள்ள எண் வாரியான யூனிட்கள்',
      addUnitBtn: '+ புதிய எண் சேர்',
      editUnitBtn: 'யூனிட் படங்கள் & விவரம்',
      unitNumberField: 'யூனிட் எண் (எ.கா. 01, 02)',
      unitCodeField: 'யூனிட் குறியீடு',
      unitLabelEn: 'யூனிட் தலைப்பு (English)',
      unitLabelTa: 'யூனிட் தலைப்பு (தமிழ்)',
      unitNoteEn: 'குறிப்பு (English)',
      unitNoteTa: 'குறிப்பு (தமிழ்)',
      backToVersionEdit: 'யூனிட் மாற்றத்தை முடி',
      categoriesHeading: 'முதன்மை சாதனப் பிரிவு அட்டைகள்',
      heroShowcaseHeading: 'முகப்பு மேடைக் காட்சிப் படங்கள்',
      securityHeading: 'Firebase கணக்கு பாதுகாப்பு & தரவு மீட்டமைப்பு',
      securityAccountNote:
        'Firebase Authentication மற்றும் Firestore Rules மூலம் அங்கீகரிக்கப்பட்ட உரிமையாளர் கணக்கு மட்டுமே மாற்றங்கள் செய்யவும் புகைப்படங்களைச் சேமிக்கவும் அனுமதிக்கப்பட்டுள்ளது.',
      resetDataBtn: 'அனைத்தையும் ஆரம்ப நிலைக்கு மாற்று',
      resetConfirm: 'அனைத்து புகைப்படங்கள் மற்றும் மாற்றங்களையும் ஆரம்ப நிலைக்கு மாற்றவா?',
      callbacksHeading: 'வாடிக்கையாளர் அழைப்பு கோரிக்கைகள்',
      callbacksLoadError:
        'Firestore-ல் இருந்து அழைப்பு கோரிக்கைகளை ஏற்ற முடியவில்லை. Firestore விதிகள் மற்றும் உரிமையாளர் அனுமதியைச் சரிபார்க்கவும்.',
      callbackRemovedToast: 'அழைப்பு கோரிக்கை முடிக்கப்பட்டது',
      noCallbacks: 'இதுவரை அழைப்பு கோரிக்கைகள் எதுவும் இல்லை.',
      markDoneBtn: 'முடிந்தது என நீக்கு',
    },
    toast: {
      langSwitched: 'மொழி தமிழாக மாற்றப்பட்டது',
    },
    footer: {
      tagline:
        'முகில் சவுண்ட்ஸ் — நேரடி கடை சோதனை மற்றும் உரிமையாளர் நம்பிக்கையுடன் கூடிய துல்லிய ஸ்பீக்கர்கள், ஆம்ப்ளிஃபையர்கள் & மேடை விளக்குகள்.',
      quickLinks: 'பிரிவுகள்',
      rights: 'முகில் சவுண்ட்ஸ் (MUGIL SOUNDS). அனைத்து உரிமைகளும் பாதுகாக்கப்பட்டவை.',
    },
  },
};
