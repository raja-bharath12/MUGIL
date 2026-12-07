import type {
  EquipmentSpec,
  EquipmentUnit,
  ProductAnglePhoto,
  SiteData,
} from '../types';

function createDefaultUnits(
  sku: string,
  image: string,
  gallery: ProductAnglePhoto[],
  specs: EquipmentSpec[]
): EquipmentUnit[] {
  const unitMeta = [
    {
      num: '01',
      labelEn: 'Unit #01 • Primary Showroom / Stage Set',
      labelTa: 'எண் #01 • முதன்மைக் கடை / மேடை செட்',
      noteEn: 'Tested & Ready • Available for Sale or Event Rental',
      noteTa: 'சோதனை செய்யப்பட்டு தயாராக உள்ளது • விற்பனை & வாடகைக்கு',
    },
    {
      num: '02',
      labelEn: 'Unit #02 • Matched Touring / Event Set',
      labelTa: 'எண் #02 • நிகழ்ச்சி & டூரிங் செட்',
      noteEn: 'Includes Heavy-Duty Cables & Mounting Hardware',
      noteTa: 'தரமான கேபிள்கள் & பொருத்தும் கிளாம்புகளுடன்',
    },
    {
      num: '03',
      labelEn: 'Unit #03 • Extended Rig / Bulk Set',
      labelTa: 'எண் #03 • பெரிய விழா & கூடுதல் செட்',
      noteEn: 'Ideal for Pairing in Large Weddings & Festivals',
      noteTa: 'பெரிய திருமண விழா & திருவிழாக்களுக்கு இணைக்கச் சிறந்தது',
    },
  ];

  return unitMeta.map((u) => ({
    id: `${sku.toLowerCase()}-u${u.num}`,
    unitNumber: u.num,
    code: `${sku}-${u.num}`,
    label: { en: u.labelEn, ta: u.labelTa },
    note: { en: u.noteEn, ta: u.noteTa },
    image,
    gallery: gallery.map((g) => ({ ...g })),
    specs: specs.map((s) => ({ ...s })),
  }));
}

export const DEFAULT_SITE_DATA: SiteData = {
  business: {
    brandName: {
      en: 'MUGIL SOUNDS',
      ta: 'முகில் சவுண்ட்ஸ்',
    },
    ownerTitle: {
      en: 'Direct Owner Desk • Sales & Event Rentals',
      ta: 'உரிமையாளர் நேரடித் தொடர்பு • விற்பனை & வாடகை',
    },
    email: 'owner@mugilsounds.in',
    locationMapUrl: 'https://maps.google.com/?q=42+Anna+Salai+Chennai+Tamil+Nadu',
    address: {
      en: '42 Anna Salai, Sound & Light Plaza, Tamil Nadu 600002',
      ta: '42 அண்ணா சாலை, சவுண்ட் & லைட் பிளாசா, தமிழ்நாடு 600002',
    },
    hours: {
      en: 'Open All 7 Days: 9:00 AM – 9:30 PM',
      ta: 'வாரத்தின் 7 நாட்களும்: காலை 9:00 – இரவு 9:30',
    },
    serviceArea: {
      en: 'Hardware sales shipped across Tamil Nadu • Crewed stage rentals across Chennai, Coimbatore, Madurai, Trichy & surrounding districts',
      ta: 'தமிழ்நாடு முழுவதும் விற்பனை டெலிவரி • சென்னை, கோவை, மதுரை, திருச்சி மற்றும் சுற்றியுள்ள மாவட்டங்களில் வாடகை சேவை',
    },
    contactPhones: [
      {
        id: 'ph-1',
        label: { en: 'Owner Direct Line', ta: 'உரிமையாளர் நேரடி எண்' },
        phone: '+91 98765 43210',
      },
      {
        id: 'ph-2',
        label: { en: 'Showroom Booking Desk', ta: 'கடை முன்பதிவு எண்' },
        phone: '+91 98765 43211',
      },
    ],
    whatsappNumbers: [
      {
        id: 'wa-1',
        label: { en: 'Owner WhatsApp (Sales & Dates)', ta: 'உரிமையாளர் வாட்ஸ்அப் (விற்பனை & தேதி)' },
        number: '919876543210',
      },
    ],
    whatsappGroups: [
      {
        id: 'wg-1',
        name: {
          en: 'MUGIL SOUNDS Official Stock & Event Updates',
          ta: 'முகில் சவுண்ட்ஸ் அதிகாரப்பூர்வ வாட்ஸ்அப் குழு',
        },
        link: 'https://chat.whatsapp.com/MugilSoundsOfficialUpdates',
        groupNumber: '+91 98765 43210',
        description: {
          en: 'Join for new speaker & amplifier stock arrivals, live event lighting reels, and available booking dates.',
          ta: 'புதிய ஸ்பீக்கர் & ஆம்ப்ளிஃபையர் வரவுகள், நேரடி மேடை விளக்கு வீடியோக்கள் மற்றும் காலியான முகூர்த்த தேதி விவரங்களை அறிய இணையுங்கள்.',
        },
      },
    ],
    instagramAccounts: [],
  },
  categories: [
    {
      id: 'speakers',
      name: { en: 'Speakers', ta: 'ஒலிபெருக்கிகள் (ஸ்பீக்கர்கள்)' },
      tagline: {
        en: 'Line Arrays, 18" Subwoofers, Active PA & Stage Monitors — 4 Versions',
        ta: 'லைன் அரே, 18" சப்வூஃபர், ஆக்டிவ் PA & மேடை மானிட்டர்கள் — 4 வகைகள்',
      },
      image: '/images/pa-speakers.jpg',
    },
    {
      id: 'amplifiers',
      name: { en: 'Amplifiers', ta: 'ஆம்ப்ளிஃபையர்கள்' },
      tagline: {
        en: 'Class-TD Power Amps, 4-Channel Touring Racks & PA Mixers — 3 Versions',
        ta: 'Class-TD பவர் ஆம்ப், 4-சேனல் டூரிங் ரேக் & PA ஆம்ப் — 3 வகைகள்',
      },
      image: '/images/amps-mixer.jpg',
    },
    {
      id: 'lighting',
      name: { en: 'Stage Lighting', ta: 'மேடை விளக்குகள்' },
      tagline: {
        en: '7R Sharpy Beams, LED Par Sets, Truss, Fogger & DMX Control — 5 Versions',
        ta: '7R ஷார்பி பீம், LED பார் செட், டிரஸ், புகை இயந்திரம் & DMX — 5 வகைகள்',
      },
      image: '/images/stage-lighting.jpg',
    },
    {
      id: 'mixers',
      name: { en: 'Mixers & Wireless Mics', ta: 'மிக்சர் & வயர்லெஸ் மைக்குகள்' },
      tagline: {
        en: '16-Channel 24-Bit FX Consoles & True-Diversity UHF Mics — 2 Versions',
        ta: '16-சேனல் 24-Bit FX மிக்சர்கள் & UHF வயர்லெஸ் மைக்குகள் — 2 வகைகள்',
      },
      image: '/images/mics-dmx.jpg',
    },
  ],
  showcaseTabs: [
    {
      id: 'speakers',
      code: '01',
      title: { en: 'Line Array & Subwoofers', ta: 'லைன் அரே & சப்வூஃபர்கள்' },
      subtitle: {
        en: '18" Heavy Bass & Dual 15" Touring Arrays',
        ta: '18" ஹெவி பேஸ் & டூயல் 15" டூரிங் ஸ்பீக்கர்கள்',
      },
      specLine: {
        en: '138 dB SPL • 18mm Birch Ply • Weather-Sealed Finish',
        ta: '138 dB SPL • 18mm பிர்ச் பிளைவுட் • மழை பாதுகாப்பு பூச்சு',
      },
      image: '/images/pa-speakers.jpg',
    },
    {
      id: 'amplifiers',
      code: '02',
      title: { en: 'Class-TD Power & Mixing', ta: 'Class-TD ஆம்ப் & மிக்சர்கள்' },
      subtitle: {
        en: 'High-Damping Rack Amps & 24-Bit Consoles',
        ta: 'உயர் திறன் பவர் ஆம்ப் & 24-Bit கன்சோல்கள்',
      },
      specLine: {
        en: '170V–260V Stable SMPS • Thermal & DC Protection',
        ta: '170V–260V வோல்டேஜ் நிலைத்தன்மை • வெப்பப் பாதுகாப்பு',
      },
      image: '/images/amps-mixer.jpg',
    },
    {
      id: 'lighting',
      code: '03',
      title: { en: 'DMX Beams & Truss Wash', ta: 'DMX பீம் & டிரஸ் விளக்குகள்' },
      subtitle: {
        en: '7R Sharpy Moving Heads & Flicker-Free Pars',
        ta: '7R ஷார்பி மூவிங் ஹெட் & ஃபிளிக்கர் இல்லா பார் லைட்',
      },
      specLine: {
        en: 'DMX512 Control • Zero Camera Banding • Aluminum Truss',
        ta: 'DMX512 கட்டுப்பாடு • வீடியோ தர ஒளி • அலுமினிய டிரஸ்',
      },
      image: '/images/stage-lighting.jpg',
    },
  ],
  catalog: [
    {
      id: 'spk-line-array-215',
      sku: 'MGL-LA215',
      category: 'speakers',
      name: {
        en: 'Dual 15" Line Array Touring Top',
        ta: 'டூயல் 15" லைன் அரே ஸ்பீக்கர்',
      },
      tagline: {
        en: '2000W RMS • 138 dB SPL • Long-throw concert & festival clarity',
        ta: '2000W RMS • 138 dB SPL • திறந்தவெளி மற்றும் பெரிய கூட்டங்களுக்குத் துல்லிய ஒலி',
      },
      description: {
        en: 'High-SPL dual 15-inch neodymium line array cabinet engineered for weddings, temple festivals, and live stage concerts with certified rigging hardware.',
        ta: 'திருமண விழாக்கள், கோவில் திருவிழாக்கள் மற்றும் இசைக் கச்சேரிகளுக்காக வடிவமைக்கப்பட்ட உயர் சக்தி டூயல் 15-இன்ச் லைன் அரே ஸ்பீக்கர்.',
      },
      image: '/images/line-array.jpg',
      gallery: [
        { src: '/images/line-array.jpg', angleLabel: { en: 'Front & Wedge Profile', ta: 'முன்புறத் தோற்றம்' } },
        { src: '/images/pa-speakers.jpg', angleLabel: { en: 'Cabinet & Sub Stack View', ta: 'கேபினெட் & சப் அமைப்பு' } },
        { src: '/images/hero-stage.jpg', angleLabel: { en: 'Rigged Stage Array View', ta: 'மேடைத் தொங்கல் காட்சி' } },
        { src: '/images/amps-mixer.jpg', angleLabel: { en: 'Matched Amp & Console Drive', ta: 'இணை ஆம்ப்ளிஃபையர் அமைப்பு' } },
      ],
      powerRating: '2000W RMS',
      availableForSale: true,
      availableForRent: true,
      featured: true,
      badge: { en: 'Touring Flagship', ta: 'முதன்மைத் தேர்வு' },
      specs: [
        { label: { en: 'Power Handling', ta: 'சக்தி திறன்' }, value: { en: '2000W RMS / 4000W Peak', ta: '2000W RMS / 4000W Peak' } },
        { label: { en: 'Drivers', ta: 'ஸ்பீக்கர் யூனிட்' }, value: { en: '2x 15" LF + 2x 3" Titanium HF', ta: '2x 15" LF + 2x 3" டைட்டானியம் HF' } },
        { label: { en: 'Max SPL', ta: 'ஒலி அளவு (SPL)' }, value: { en: '138 dB Peak', ta: '138 dB உச்சம்' } },
        { label: { en: 'Cabinet', ta: 'பெட்டி அமைப்பு' }, value: { en: '18mm Birch Ply Weather Coat', ta: '18mm பிர்ச் பிளைவுட் & மழை பாதுகாப்பு பூச்சு' } },
      ],
      units: createDefaultUnits(
        'MGL-LA215',
        '/images/line-array.jpg',
        [
          { src: '/images/line-array.jpg', angleLabel: { en: 'Front & Wedge Profile', ta: 'முன்புறத் தோற்றம்' } },
          { src: '/images/pa-speakers.jpg', angleLabel: { en: 'Cabinet & Sub Stack View', ta: 'கேபினெட் & சப் அமைப்பு' } },
          { src: '/images/hero-stage.jpg', angleLabel: { en: 'Rigged Stage Array View', ta: 'மேடைத் தொங்கல் காட்சி' } },
          { src: '/images/amps-mixer.jpg', angleLabel: { en: 'Matched Amp & Console Drive', ta: 'இணை ஆம்ப்ளிஃபையர் அமைப்பு' } },
        ],
        [
          { label: { en: 'Power Handling', ta: 'சக்தி திறன்' }, value: { en: '2000W RMS / 4000W Peak', ta: '2000W RMS / 4000W Peak' } },
          { label: { en: 'Drivers', ta: 'ஸ்பீக்கர் யூனிட்' }, value: { en: '2x 15" LF + 2x 3" Titanium HF', ta: '2x 15" LF + 2x 3" டைட்டானியம் HF' } },
          { label: { en: 'Max SPL', ta: 'ஒலி அளவு (SPL)' }, value: { en: '138 dB Peak', ta: '138 dB உச்சம்' } },
          { label: { en: 'Cabinet', ta: 'பெட்டி அமைப்பு' }, value: { en: '18mm Birch Ply Weather Coat', ta: '18mm பிர்ச் பிளைவுட் & மழை பாதுகாப்பு பூச்சு' } },
        ]
      ),
    },
    {
      id: 'spk-sub-18',
      sku: 'MGL-SUB18',
      category: 'speakers',
      name: {
        en: '18" Heavy Bass Subwoofer Cabinet',
        ta: '18" ஹெவி பேஸ் சப்வூஃபர்',
      },
      tagline: {
        en: '1600W RMS • 32 Hz Deep Sub-Bass • Heavy perforated steel grille',
        ta: '1600W RMS • 32 Hz ஆழமான பேஸ் • வலிமையான ஸ்டீல் கிரில் அமைப்பு',
      },
      description: {
        en: 'Deep horn-loaded 18-inch subwoofer delivering clean, punchy sub-bass for DJ nights, reception entries, and live percussion.',
        ta: 'DJ நிகழ்ச்சிகள், வரவேற்பு மற்றும் நேரடி இசைக்கு ஆழமான மற்றும் தெளிவான பேஸ் தரும் 18-இன்ச் சப்வூஃபர்.',
      },
      image: '/images/pa-speakers.jpg',
      gallery: [
        { src: '/images/pa-speakers.jpg', angleLabel: { en: 'Front Center Stack', ta: 'முன்புறக் காட்சி' } },
        { src: '/images/line-array.jpg', angleLabel: { en: 'Side & Handle Geometry', ta: 'பக்கவாட்டு அமைப்பு' } },
        { src: '/images/hero-stage.jpg', angleLabel: { en: 'Ground-Stacked Live Rig', ta: 'நேரடி மேடை அமைப்பு' } },
        { src: '/images/amps-mixer.jpg', angleLabel: { en: 'Class-TD Drive Rack', ta: 'பவர் ஆம்ப் இணைப்பு' } },
      ],
      powerRating: '1600W RMS',
      availableForSale: true,
      availableForRent: true,
      featured: true,
      badge: { en: 'Deep Sub-Bass', ta: 'அதிரடி பேஸ்' },
      specs: [
        { label: { en: 'Power Handling', ta: 'சக்தி திறன்' }, value: { en: '1600W RMS / 3200W Program', ta: '1600W RMS / 3200W Program' } },
        { label: { en: 'Voice Coil', ta: 'வாய்ஸ் காயில்' }, value: { en: '4.5" Dual Layer Copper', ta: '4.5" டூயல் லேயர் காப்பர்' } },
        { label: { en: 'Frequency Range', ta: 'அதிர்வெண் வரம்பு' }, value: { en: '32 Hz – 180 Hz', ta: '32 Hz – 180 Hz' } },
        { label: { en: 'Impedance', ta: 'மின் எதிர்ப்பு' }, value: { en: '8 Ohms', ta: '8 ஓம்ஸ்' } },
      ],
      units: createDefaultUnits(
        'MGL-SUB18',
        '/images/pa-speakers.jpg',
        [
          { src: '/images/pa-speakers.jpg', angleLabel: { en: 'Front Center Stack', ta: 'முன்புறக் காட்சி' } },
          { src: '/images/line-array.jpg', angleLabel: { en: 'Side & Handle Geometry', ta: 'பக்கவாட்டு அமைப்பு' } },
          { src: '/images/hero-stage.jpg', angleLabel: { en: 'Ground-Stacked Live Rig', ta: 'நேரடி மேடை அமைப்பு' } },
          { src: '/images/amps-mixer.jpg', angleLabel: { en: 'Class-TD Drive Rack', ta: 'பவர் ஆம்ப் இணைப்பு' } },
        ],
        [
          { label: { en: 'Power Handling', ta: 'சக்தி திறன்' }, value: { en: '1600W RMS / 3200W Program', ta: '1600W RMS / 3200W Program' } },
          { label: { en: 'Voice Coil', ta: 'வாய்ஸ் காயில்' }, value: { en: '4.5" Dual Layer Copper', ta: '4.5" டூயல் லேயர் காப்பர்' } },
          { label: { en: 'Frequency Range', ta: 'அதிர்வெண் வரம்பு' }, value: { en: '32 Hz – 180 Hz', ta: '32 Hz – 180 Hz' } },
          { label: { en: 'Impedance', ta: 'மின் எதிர்ப்பு' }, value: { en: '8 Ohms', ta: '8 ஓம்ஸ்' } },
        ]
      ),
    },
    {
      id: 'spk-active-15',
      sku: 'MGL-PA15A',
      category: 'speakers',
      name: {
        en: '15" Powered Active PA Speaker',
        ta: '15" ஆக்டிவ் பவர்டு PA ஸ்பீக்கர்',
      },
      tagline: {
        en: '1000W Bi-Amp DSP • Bluetooth & Dual XLR • Mandapam & Showroom Ready',
        ta: '1000W DSP ஆம்ப் • ப்ளூடூத் & மைக் இணைப்பு • மண்டபம் & கடைக்கு ஏற்றது',
      },
      description: {
        en: 'Plug-and-play active 15-inch speaker with DSP voicing presets, ideal for instant speech clarity, mandapams, and commercial showrooms.',
        ta: 'தனி ஆம்ப்ளிஃபையர் தேவையில்லாத ப்ளக்-அண்ட்-ப்ளே 15-இன்ச் ஆக்டிவ் ஸ்பீக்கர். வரவேற்பு, மேடைப் பேச்சு மற்றும் கடைகளுக்கு ஏற்றது.',
      },
      image: '/images/pa-speakers.jpg',
      gallery: [
        { src: '/images/pa-speakers.jpg', angleLabel: { en: 'Front Pair & Sub', ta: 'முன்புற ஜோடி தோற்றம்' } },
        { src: '/images/line-array.jpg', angleLabel: { en: 'Angled Side Handles', ta: 'பக்கவாட்டு கைப்பிடி' } },
        { src: '/images/mixer-rear.jpg', angleLabel: { en: 'XLR & Input Routing', ta: 'இணைப்பு முனைகள்' } },
        { src: '/images/hero-stage.jpg', angleLabel: { en: 'Event Deployment', ta: 'நிகழ்ச்சி அமைப்பு' } },
      ],
      powerRating: '1000W Peak',
      availableForSale: true,
      availableForRent: true,
      featured: true,
      specs: [
        { label: { en: 'Amplifier Type', ta: 'ஆம்ப் வகை' }, value: { en: 'Class-D Bi-Amp with DSP Presets', ta: 'Class-D Bi-Amp & DSP அமைப்பு' } },
        { label: { en: 'Inputs', ta: 'இணைப்புகள்' }, value: { en: '2x Combo XLR/TRS + Bluetooth 5.0', ta: '2x XLR/TRS + ப்ளூடூத் 5.0' } },
        { label: { en: 'Weight', ta: 'எடை' }, value: { en: '18.5 kg Portable Body', ta: '18.5 கிலோ எளிதில் தூக்கக்கூடிய அமைப்பு' } },
        { label: { en: 'Mounting', ta: 'பொருத்தும் வசதி' }, value: { en: '35mm Pole Socket + Tilt Angle', ta: '35mm ஸ்டாண்ட் & சாய்வு வசதி' } },
      ],
      units: createDefaultUnits(
        'MGL-PA15A',
        '/images/pa-speakers.jpg',
        [
          { src: '/images/pa-speakers.jpg', angleLabel: { en: 'Front Pair & Sub', ta: 'முன்புற ஜோடி தோற்றம்' } },
          { src: '/images/line-array.jpg', angleLabel: { en: 'Angled Side Handles', ta: 'பக்கவாட்டு கைப்பிடி' } },
          { src: '/images/mixer-rear.jpg', angleLabel: { en: 'XLR & Input Routing', ta: 'இணைப்பு முனைகள்' } },
          { src: '/images/hero-stage.jpg', angleLabel: { en: 'Event Deployment', ta: 'நிகழ்ச்சி அமைப்பு' } },
        ],
        [
          { label: { en: 'Amplifier Type', ta: 'ஆம்ப் வகை' }, value: { en: 'Class-D Bi-Amp with DSP Presets', ta: 'Class-D Bi-Amp & DSP அமைப்பு' } },
          { label: { en: 'Inputs', ta: 'இணைப்புகள்' }, value: { en: '2x Combo XLR/TRS + Bluetooth 5.0', ta: '2x XLR/TRS + ப்ளூடூத் 5.0' } },
          { label: { en: 'Weight', ta: 'எடை' }, value: { en: '18.5 kg Portable Body', ta: '18.5 கிலோ எளிதில் தூக்கக்கூடிய அமைப்பு' } },
          { label: { en: 'Mounting', ta: 'பொருத்தும் வசதி' }, value: { en: '35mm Pole Socket + Tilt Angle', ta: '35mm ஸ்டாண்ட் & சாய்வு வசதி' } },
        ]
      ),
    },
    {
      id: 'spk-wedge-12',
      sku: 'MGL-MON12',
      category: 'speakers',
      name: {
        en: '12" Stage Floor Monitor Wedge',
        ta: '12" மேடை மானிட்டர் வெட்ஜ் ஸ்பீக்கர்',
      },
      tagline: {
        en: '600W RMS • 45° Feedback-resistant floor projection for live singers',
        ta: '600W RMS • மைக் விசில் சத்தமின்றி பாடகர்களுக்குத் துல்லிய ஒலி',
      },
      description: {
        en: 'Low-profile 45-degree stage wedge engineered to project clear vocals and instruments directly to performers without mic feedback.',
        ta: 'மைக் விசில் சத்தம் இல்லாமல் பாடகர்களுக்கும் வாத்தியக் கலைஞர்களுக்கும் துல்லிய ஒலி வழங்கும் 45-டிகிரி மேடை மானிட்டர்.',
      },
      image: '/images/line-array.jpg',
      gallery: [
        { src: '/images/line-array.jpg', angleLabel: { en: '45° Angled Wedge View', ta: 'சாய்வுக் கோணத் தோற்றம்' } },
        { src: '/images/pa-speakers.jpg', angleLabel: { en: 'Front Acoustic Grille', ta: 'முன்புற கிரில்' } },
        { src: '/images/hero-stage.jpg', angleLabel: { en: 'Stage Lip Placement', ta: 'மேடை முன்னணி அமைப்பு' } },
        { src: '/images/mixer-rear.jpg', angleLabel: { en: 'AUX Monitor Routing', ta: 'மிக்சர் இணைப்பு' } },
      ],
      powerRating: '600W RMS',
      availableForSale: true,
      availableForRent: true,
      specs: [
        { label: { en: 'Power Handling', ta: 'சக்தி திறன்' }, value: { en: '600W RMS @ 8 Ohms', ta: '600W RMS @ 8 ஓம்ஸ்' } },
        { label: { en: 'Dispersion', ta: 'ஒலி பரவல்' }, value: { en: '90° x 50° Coaxial Horn', ta: '90° x 50° ஹார்ன்' } },
        { label: { en: 'Connectors', ta: 'இணைப்பிகள்' }, value: { en: 'Dual NL4 Speakon Pass-Thru', ta: 'டூயல் NL4 ஸ்பீக்கான்' } },
        { label: { en: 'Finish', ta: 'வெளிப்புறம்' }, value: { en: 'Anti-Scratch Polyurea Coating', ta: 'கீறல் தடுப்பு பாலியூரியா பூச்சு' } },
      ],
      units: createDefaultUnits(
        'MGL-MON12',
        '/images/line-array.jpg',
        [
          { src: '/images/line-array.jpg', angleLabel: { en: '45° Angled Wedge View', ta: 'சாய்வுக் கோணத் தோற்றம்' } },
          { src: '/images/pa-speakers.jpg', angleLabel: { en: 'Front Acoustic Grille', ta: 'முன்புற கிரில்' } },
          { src: '/images/hero-stage.jpg', angleLabel: { en: 'Stage Lip Placement', ta: 'மேடை முன்னணி அமைப்பு' } },
          { src: '/images/mixer-rear.jpg', angleLabel: { en: 'AUX Monitor Routing', ta: 'மிக்சர் இணைப்பு' } },
        ],
        [
          { label: { en: 'Power Handling', ta: 'சக்தி திறன்' }, value: { en: '600W RMS @ 8 Ohms', ta: '600W RMS @ 8 ஓம்ஸ்' } },
          { label: { en: 'Dispersion', ta: 'ஒலி பரவல்' }, value: { en: '90° x 50° Coaxial Horn', ta: '90° x 50° ஹார்ன்' } },
          { label: { en: 'Connectors', ta: 'இணைப்பிகள்' }, value: { en: 'Dual NL4 Speakon Pass-Thru', ta: 'டூயல் NL4 ஸ்பீக்கான்' } },
          { label: { en: 'Finish', ta: 'வெளிப்புறம்' }, value: { en: 'Anti-Scratch Polyurea Coating', ta: 'கீறல் தடுப்பு பாலியூரியா பூச்சு' } },
        ]
      ),
    },
    {
      id: 'amp-class-td-4800',
      sku: 'MGL-TD4800',
      category: 'amplifiers',
      name: {
        en: 'Dual-Channel Class-TD Power Amplifier',
        ta: 'டூயல் சேனல் Class-TD பவர் ஆம்ப்ளிஃபையர்',
      },
      tagline: {
        en: '2x 2400W @ 4Ω • High-damping touring rack power for heavy subs',
        ta: '2x 2400W @ 4Ω • சப்வூஃபர் & டாப் ஸ்பீக்கர்களைத் தொடர்ந்து இயக்க',
      },
      description: {
        en: 'Touring-grade Class-TD power amplifier with high-efficiency cooling, voltage-drop resilience, and tight bass damping for long events.',
        ta: 'சப்வூஃபர் மற்றும் பெரிய டாப் ஸ்பீக்கர்களைத் தொடர்ந்து மணிநேரம் இயக்கக்கூடிய Class-TD பவர் ஆம்ப்ளிஃபையர்.',
      },
      image: '/images/amps-mixer.jpg',
      gallery: [
        { src: '/images/amps-mixer.jpg', angleLabel: { en: 'Front Gain & LED Metering', ta: 'முன்புற மீட்டர் காட்சி' } },
        { src: '/images/mixer-rear.jpg', angleLabel: { en: 'Balanced XLR Signal Path', ta: 'பின்புற இணைப்பு அமைப்பு' } },
        { src: '/images/pa-speakers.jpg', angleLabel: { en: 'Sub & Top Load Pairing', ta: 'ஸ்பீக்கர் இணைப்பு' } },
        { src: '/images/hero-stage.jpg', angleLabel: { en: 'Full Stage Deployment', ta: 'நிகழ்ச்சி மேடை பயன்பாடு' } },
      ],
      powerRating: '4800W Total',
      availableForSale: true,
      availableForRent: true,
      featured: true,
      badge: { en: 'High Headroom', ta: 'உயர் திறன்' },
      specs: [
        { label: { en: 'Stereo Output', ta: 'ஸ்டீரியோ வெளியீடு' }, value: { en: '2x 1600W (8Ω) / 2x 2400W (4Ω)', ta: '2x 1600W (8Ω) / 2x 2400W (4Ω)' } },
        { label: { en: 'Bridge Mode', ta: 'பிரிட்ஜ் மோடு' }, value: { en: '4800W @ 8 Ohms', ta: '4800W @ 8 ஓம்ஸ்' } },
        { label: { en: 'Damping Factor', ta: 'டேம்பிங் திறன்' }, value: { en: '> 800 @ 100 Hz', ta: '> 800 @ 100 Hz' } },
        { label: { en: 'Protection', ta: 'பாதுகாப்பு' }, value: { en: 'Thermal, DC, Overload & Soft Start', ta: 'வெப்பம், ஷார்ட் சர்க்யூட் & ஓவர்லோடு பாதுகாப்பு' } },
      ],
      units: createDefaultUnits(
        'MGL-TD4800',
        '/images/amps-mixer.jpg',
        [
          { src: '/images/amps-mixer.jpg', angleLabel: { en: 'Front Gain & LED Metering', ta: 'முன்புற மீட்டர் காட்சி' } },
          { src: '/images/mixer-rear.jpg', angleLabel: { en: 'Balanced XLR Signal Path', ta: 'பின்புற இணைப்பு அமைப்பு' } },
          { src: '/images/pa-speakers.jpg', angleLabel: { en: 'Sub & Top Load Pairing', ta: 'ஸ்பீக்கர் இணைப்பு' } },
          { src: '/images/hero-stage.jpg', angleLabel: { en: 'Full Stage Deployment', ta: 'நிகழ்ச்சி மேடை பயன்பாடு' } },
        ],
        [
          { label: { en: 'Stereo Output', ta: 'ஸ்டீரியோ வெளியீடு' }, value: { en: '2x 1600W (8Ω) / 2x 2400W (4Ω)', ta: '2x 1600W (8Ω) / 2x 2400W (4Ω)' } },
          { label: { en: 'Bridge Mode', ta: 'பிரிட்ஜ் மோடு' }, value: { en: '4800W @ 8 Ohms', ta: '4800W @ 8 ஓம்ஸ்' } },
          { label: { en: 'Damping Factor', ta: 'டேம்பிங் திறன்' }, value: { en: '> 800 @ 100 Hz', ta: '> 800 @ 100 Hz' } },
          { label: { en: 'Protection', ta: 'பாதுகாப்பு' }, value: { en: 'Thermal, DC, Overload & Soft Start', ta: 'வெப்பம், ஷார்ட் சர்க்யூட் & ஓவர்லோடு பாதுகாப்பு' } },
        ]
      ),
    },
    {
      id: 'amp-4ch-tour',
      sku: 'MGL-Q5200',
      category: 'amplifiers',
      name: {
        en: '4-Channel Pro Touring Rack Amplifier',
        ta: '4-சேனல் டூரிங் ரேக் பவர் ஆம்ப்ளிஃபையர்',
      },
      tagline: {
        en: '4x 1300W in 2U Chassis • Stable across 170V–260V outdoor power',
        ta: '4x 1300W திறன் • 170V–260V குறைந்த வோல்டேஜிலும் சீராக இயங்கும்',
      },
      description: {
        en: 'Drive an entire stereo top + subwoofer stack or four independent monitor mixes from a single ultra-reliable 2U rack unit.',
        ta: 'ஒரே யூனிட்டில் டாப், சப்வூஃபர் அல்லது 4 மேடை மானிட்டர்களை தனித்தனியாக இயக்கக்கூடிய 4-சேனல் ஆம்ப்ளிஃபையர்.',
      },
      image: '/images/amps-mixer.jpg',
      gallery: [
        { src: '/images/amps-mixer.jpg', angleLabel: { en: '2U Rack Front Stack', ta: 'முன்புற ரேக் தோற்றம்' } },
        { src: '/images/mixer-rear.jpg', angleLabel: { en: 'Input Matrix & Patching', ta: 'இன்புட் இணைப்புப் பகுதி' } },
        { src: '/images/line-array.jpg', angleLabel: { en: 'Line Array Amplification', ta: 'லைன் அரே இணைப்பு' } },
        { src: '/images/hero-stage.jpg', angleLabel: { en: 'Live Touring Stack', ta: 'நேரடி கச்சேரி அமைப்பு' } },
      ],
      powerRating: '5200W (4x1300W)',
      availableForSale: true,
      availableForRent: true,
      specs: [
        { label: { en: 'Channels', ta: 'சேனல்கள்' }, value: { en: '4 Independent Channels (4x 1300W @ 4Ω)', ta: '4 தனித்தனி சேனல்கள் (4x 1300W @ 4Ω)' } },
        { label: { en: 'Rack Size', ta: 'ரேக் அளவு' }, value: { en: '2U Steel Touring Chassis', ta: '2U வலிமையான ஸ்டீல் ரேக்' } },
        { label: { en: 'Crossover', ta: 'கிராஸ்ஓவர்' }, value: { en: 'Built-in Sub / Top Frequency Switch', ta: 'சப் / டாப் சுவிட்ச் வசதி' } },
        { label: { en: 'Voltage Range', ta: 'மின்சார வரம்பு' }, value: { en: '170V – 260V Wide SMPS', ta: '170V – 260V குறைந்த வோல்டேஜிலும் இயங்கும்' } },
      ],
      units: createDefaultUnits(
        'MGL-Q5200',
        '/images/amps-mixer.jpg',
        [
          { src: '/images/amps-mixer.jpg', angleLabel: { en: '2U Rack Front Stack', ta: 'முன்புற ரேக் தோற்றம்' } },
          { src: '/images/mixer-rear.jpg', angleLabel: { en: 'Input Matrix & Patching', ta: 'இன்புட் இணைப்புப் பகுதி' } },
          { src: '/images/line-array.jpg', angleLabel: { en: 'Line Array Amplification', ta: 'லைன் அரே இணைப்பு' } },
          { src: '/images/hero-stage.jpg', angleLabel: { en: 'Live Touring Stack', ta: 'நேரடி கச்சேரி அமைப்பு' } },
        ],
        [
          { label: { en: 'Channels', ta: 'சேனல்கள்' }, value: { en: '4 Independent Channels (4x 1300W @ 4Ω)', ta: '4 தனித்தனி சேனல்கள் (4x 1300W @ 4Ω)' } },
          { label: { en: 'Rack Size', ta: 'ரேக் அளவு' }, value: { en: '2U Steel Touring Chassis', ta: '2U வலிமையான ஸ்டீல் ரேக்' } },
          { label: { en: 'Crossover', ta: 'கிராஸ்ஓவர்' }, value: { en: 'Built-in Sub / Top Frequency Switch', ta: 'சப் / டாப் சுவிட்ச் வசதி' } },
          { label: { en: 'Voltage Range', ta: 'மின்சார வரம்பு' }, value: { en: '170V – 260V Wide SMPS', ta: '170V – 260V குறைந்த வோல்டேஜிலும் இயங்கும்' } },
        ]
      ),
    },
    {
      id: 'amp-pa-500',
      sku: 'MGL-PA500Z',
      category: 'amplifiers',
      name: {
        en: '500W Multi-Zone PA Mixing Amplifier',
        ta: '500W மல்டி-சோன் PA மிக்சிங் ஆம்ப்ளிஃபையர்',
      },
      tagline: {
        en: '500W RMS • 6 Mic Inputs, USB/BT & 100V Line for Temples & Halls',
        ta: '500W RMS • 6 மைக், USB/BT & 100V லைன் — கோவில் & மண்டபங்களுக்கு',
      },
      description: {
        en: 'All-in-one PA amplifier supporting 100V line horn/column speakers and low-impedance boxes with 6 mic inputs, USB, and Bluetooth.',
        ta: '6 மைக் இணைப்பு, USB மற்றும் ப்ளூடூத் வசதியுடன் ஹார்ன் ஸ்பீக்கர்கள் மற்றும் பாக்ஸ் ஸ்பீக்கர்களை இயக்கக்கூடிய PA ஆம்ப்ளிஃபையர்.',
      },
      image: '/images/amps-mixer.jpg',
      gallery: [
        { src: '/images/amps-mixer.jpg', angleLabel: { en: 'Front Mixing Controls', ta: 'முன்புறக் கட்டுப்பாடுகள்' } },
        { src: '/images/mixer-rear.jpg', angleLabel: { en: 'Rear Mic & Line Inputs', ta: 'பின்புற இணைப்புகள்' } },
        { src: '/images/mics-dmx.jpg', angleLabel: { en: 'Wireless Mic Pairing', ta: 'வயர்லெஸ் மைக் இணைப்பு' } },
        { src: '/images/pa-speakers.jpg', angleLabel: { en: 'Hall Speaker Integration', ta: 'மண்டப ஸ்பீக்கர் அமைப்பு' } },
      ],
      powerRating: '500W RMS',
      availableForSale: true,
      availableForRent: true,
      specs: [
        { label: { en: 'Speaker Outputs', ta: 'ஸ்பீக்கர் வெளியீடு' }, value: { en: '4Ω / 8Ω & 70V / 100V Line', ta: '4Ω / 8Ω & 70V / 100V லைன்' } },
        { label: { en: 'Mic Inputs', ta: 'மைக் இணைப்பு' }, value: { en: '6x Mic + 2x Aux + USB / BT', ta: '6x மைக் + 2x ஆக்ஸ் + USB / BT' } },
        { label: { en: 'Zone Control', ta: 'சோன் கட்டுப்பாடு' }, value: { en: '3 Independent Zone Switches', ta: '3 தனிப்பகுதி கட்டுப்பாடு' } },
        { label: { en: 'Warranty', ta: 'வாரண்டி' }, value: { en: 'Showroom Service Assurance', ta: 'கடை சர்வீஸ் உத்தரவாதம்' } },
      ],
      units: createDefaultUnits(
        'MGL-PA500Z',
        '/images/amps-mixer.jpg',
        [
          { src: '/images/amps-mixer.jpg', angleLabel: { en: 'Front Mixing Controls', ta: 'முன்புறக் கட்டுப்பாடுகள்' } },
          { src: '/images/mixer-rear.jpg', angleLabel: { en: 'Rear Mic & Line Inputs', ta: 'பின்புற இணைப்புகள்' } },
          { src: '/images/mics-dmx.jpg', angleLabel: { en: 'Wireless Mic Pairing', ta: 'வயர்லெஸ் மைக் இணைப்பு' } },
          { src: '/images/pa-speakers.jpg', angleLabel: { en: 'Hall Speaker Integration', ta: 'மண்டப ஸ்பீக்கர் அமைப்பு' } },
        ],
        [
          { label: { en: 'Speaker Outputs', ta: 'ஸ்பீக்கர் வெளியீடு' }, value: { en: '4Ω / 8Ω & 70V / 100V Line', ta: '4Ω / 8Ω & 70V / 100V லைன்' } },
          { label: { en: 'Mic Inputs', ta: 'மைக் இணைப்பு' }, value: { en: '6x Mic + 2x Aux + USB / BT', ta: '6x மைக் + 2x ஆக்ஸ் + USB / BT' } },
          { label: { en: 'Zone Control', ta: 'சோன் கட்டுப்பாடு' }, value: { en: '3 Independent Zone Switches', ta: '3 தனிப்பகுதி கட்டுப்பாடு' } },
          { label: { en: 'Warranty', ta: 'வாரண்டி' }, value: { en: 'Showroom Service Assurance', ta: 'கடை சர்வீஸ் உத்தரவாதம்' } },
        ]
      ),
    },
    {
      id: 'lgt-sharpy-7r',
      sku: 'MGL-SH7R',
      category: 'lighting',
      name: {
        en: '230W 7R Sharpy Beam Moving Head',
        ta: '230W 7R ஷார்பி மூவிங் ஹெட் லைட்',
      },
      tagline: {
        en: '230W Sky Beam • 14 Colors, 17 Gobos & 8-Facet Rotating Prism',
        ta: '230W பீம் • 14 வண்ணங்கள், 17 கோபோ & பிரிசம் எஃபெக்ட்',
      },
      description: {
        en: 'High-intensity 230W beam moving heads available with flight cases, omega truss clamps, and synced DMX cabling.',
        ta: 'அதிக பிரகாசம் கொண்ட 230W ஷார்பி மூவிங் ஹெட் லைட்கள் ஃபிளைட் கேஸ் மற்றும் கிளாம்ப்களுடன் கிடைக்கும்.',
      },
      image: '/images/stage-lighting.jpg',
      gallery: [
        { src: '/images/stage-lighting.jpg', angleLabel: { en: 'Truss-Mounted Pair View', ta: 'டிரஸ் பொருத்தப்பட்ட காட்சி' } },
        { src: '/images/fog-machine.jpg', angleLabel: { en: 'Beam Through Stage Haze', ta: 'புகையில் ஒளிக்கற்றை காட்சி' } },
        { src: '/images/mics-dmx.jpg', angleLabel: { en: 'DMX512 Live Controller', ta: 'DMX கட்டுப்பாட்டுப் பலகை' } },
        { src: '/images/hero-stage.jpg', angleLabel: { en: 'Aerial Concert Beams', ta: 'பிரம்மாண்ட மேடைக் காட்சி' } },
      ],
      powerRating: '230W 7R Beam',
      availableForSale: true,
      availableForRent: true,
      featured: true,
      badge: { en: 'Stage Signature', ta: 'மேடை ஸ்பெஷல்' },
      specs: [
        { label: { en: 'Lamp Source', ta: 'விளக்கு திறன்' }, value: { en: '230W 7R High-Luminance Beam', ta: '230W 7R ஹை-பீம் லாம்ப்' } },
        { label: { en: 'Effects', ta: 'எஃபெக்ட்கள்' }, value: { en: '14 Colors + 17 Gobos + Rotating Prism', ta: '14 வண்ணங்கள் + 17 டிசைன் கோபோ + பிரிசம்' } },
        { label: { en: 'Pan / Tilt', ta: 'சுழற்சி கோணம்' }, value: { en: '540° Pan / 270° Tilt Smooth Motor', ta: '540° பான் / 270° டில்ட் வேக இயக்கம்' } },
        { label: { en: 'Control Modes', ta: 'கட்டுப்பாடு' }, value: { en: 'DMX512 (16/20ch), Auto, Sound-Active', ta: 'DMX512, ஆட்டோ & இசைக்கு ஏற்ப இயங்கும்' } },
      ],
      units: createDefaultUnits(
        'MGL-SH7R',
        '/images/stage-lighting.jpg',
        [
          { src: '/images/stage-lighting.jpg', angleLabel: { en: 'Truss-Mounted Pair View', ta: 'டிரஸ் பொருத்தப்பட்ட காட்சி' } },
          { src: '/images/fog-machine.jpg', angleLabel: { en: 'Beam Through Stage Haze', ta: 'புகையில் ஒளிக்கற்றை காட்சி' } },
          { src: '/images/mics-dmx.jpg', angleLabel: { en: 'DMX512 Live Controller', ta: 'DMX கட்டுப்பாட்டுப் பலகை' } },
          { src: '/images/hero-stage.jpg', angleLabel: { en: 'Aerial Concert Beams', ta: 'பிரம்மாண்ட மேடைக் காட்சி' } },
        ],
        [
          { label: { en: 'Lamp Source', ta: 'விளக்கு திறன்' }, value: { en: '230W 7R High-Luminance Beam', ta: '230W 7R ஹை-பீம் லாம்ப்' } },
          { label: { en: 'Effects', ta: 'எஃபெக்ட்கள்' }, value: { en: '14 Colors + 17 Gobos + Rotating Prism', ta: '14 வண்ணங்கள் + 17 டிசைன் கோபோ + பிரிசம்' } },
          { label: { en: 'Pan / Tilt', ta: 'சுழற்சி கோணம்' }, value: { en: '540° Pan / 270° Tilt Smooth Motor', ta: '540° பான் / 270° டில்ட் வேக இயக்கம்' } },
          { label: { en: 'Control Modes', ta: 'கட்டுப்பாடு' }, value: { en: 'DMX512 (16/20ch), Auto, Sound-Active', ta: 'DMX512, ஆட்டோ & இசைக்கு ஏற்ப இயங்கும்' } },
        ]
      ),
    },
    {
      id: 'lgt-par-18',
      sku: 'MGL-PAR4X',
      category: 'lighting',
      name: {
        en: 'RGBWA+UV 18x18W LED Par Can Set',
        ta: 'RGBWA+UV 18x18W LED பார் லைட் செட்',
      },
      tagline: {
        en: '6-in-1 Color Wash • Flicker-free >4000Hz for wedding photography & video',
        ta: '6-வண்ண ஒளி • புகைப்படம் & வீடியோவில் ஃபிளிக்கர் இல்லாத தரம்',
      },
      description: {
        en: 'Die-cast aluminum 6-in-1 LED par cans delivering rich warm amber, cool daylight white, UV glow, and smooth color washes with zero camera flicker.',
        ta: 'புகைப்படம் மற்றும் வீடியோ பதிவிற்கு ஃபிளிக்கர் இல்லாமல் அழகான வண்ண ஒளியைத் தரும் LED பார் லைட்கள்.',
      },
      image: '/images/stage-lighting.jpg',
      gallery: [
        { src: '/images/stage-lighting.jpg', angleLabel: { en: 'LED Array & Truss Rig', ta: 'LED முகப்பு & டிரஸ் காட்சி' } },
        { src: '/images/hero-stage.jpg', angleLabel: { en: 'Warm Amber Stage Wash', ta: 'மேடை ஒளிப் பரவல்' } },
        { src: '/images/mics-dmx.jpg', angleLabel: { en: 'DMX Color Console', ta: 'வண்ணக் கட்டுப்பாடு' } },
        { src: '/images/fog-machine.jpg', angleLabel: { en: 'Atmospheric Color Glow', ta: 'நிற ஒளிச் சூழல்' } },
      ],
      powerRating: '18x18W LED',
      availableForSale: true,
      availableForRent: true,
      featured: true,
      specs: [
        { label: { en: 'LED Array', ta: 'LED திறன்' }, value: { en: '18x 18W 6-in-1 RGBWA+UV', ta: 'ஒரு லைட்டில் 18x 18W (6-வண்ண LED)' } },
        { label: { en: 'Camera Safe', ta: 'கேமரா பாதுகாப்பு' }, value: { en: 'Flicker-Free Refresh (> 4000 Hz)', ta: 'வீடியோவில் கோடு விழாத ஃபிளிக்கர்-ஃப்ரீ' } },
        { label: { en: 'Housing', ta: 'உடல் அமைப்பு' }, value: { en: 'Heavy Die-Cast Aluminum Silent Fan', ta: 'வலுவான அலுமினிய பாடி' } },
        { label: { en: 'Accessories', ta: 'கூடுதல் வசதி' }, value: { en: 'Dual Bracket + DMX Loop Cables', ta: 'டூயல் பிராக்கெட் + DMX கேபிள்கள்' } },
      ],
      units: createDefaultUnits(
        'MGL-PAR4X',
        '/images/stage-lighting.jpg',
        [
          { src: '/images/stage-lighting.jpg', angleLabel: { en: 'LED Array & Truss Rig', ta: 'LED முகப்பு & டிரஸ் காட்சி' } },
          { src: '/images/hero-stage.jpg', angleLabel: { en: 'Warm Amber Stage Wash', ta: 'மேடை ஒளிப் பரவல்' } },
          { src: '/images/mics-dmx.jpg', angleLabel: { en: 'DMX Color Console', ta: 'வண்ணக் கட்டுப்பாடு' } },
          { src: '/images/fog-machine.jpg', angleLabel: { en: 'Atmospheric Color Glow', ta: 'நிற ஒளிச் சூழல்' } },
        ],
        [
          { label: { en: 'LED Array', ta: 'LED திறன்' }, value: { en: '18x 18W 6-in-1 RGBWA+UV', ta: 'ஒரு லைட்டில் 18x 18W (6-வண்ண LED)' } },
          { label: { en: 'Camera Safe', ta: 'கேமரா பாதுகாப்பு' }, value: { en: 'Flicker-Free Refresh (> 4000 Hz)', ta: 'வீடியோவில் கோடு விழாத ஃபிளிக்கர்-ஃப்ரீ' } },
          { label: { en: 'Housing', ta: 'உடல் அமைப்பு' }, value: { en: 'Heavy Die-Cast Aluminum Silent Fan', ta: 'வலுவான அலுமினிய பாடி' } },
          { label: { en: 'Accessories', ta: 'கூடுதல் வசதி' }, value: { en: 'Dual Bracket + DMX Loop Cables', ta: 'டூயல் பிராக்கெட் + DMX கேபிள்கள்' } },
        ]
      ),
    },
    {
      id: 'lgt-fog-1500',
      sku: 'MGL-HZ1500',
      category: 'lighting',
      name: {
        en: '1500W DMX Smoke & Haze Effect Machine',
        ta: '1500W DMX புகை & ஹேஸ் எஃபெக்ட் இயந்திரம்',
      },
      tagline: {
        en: '1500W Rapid Heat • Wireless remote + DMX512 for reception & DJ cues',
        ta: '1500W விரைவு வெப்பம் • வயர்லெஸ் ரிமோட் & DMX கட்டுப்பாடு',
      },
      description: {
        en: 'Fast-heating 1500W stage fogger with wired timer remote, wireless fob, and DMX512 control using clean scent-free stage fluid.',
        ta: 'வயர்லெஸ் ரிமோட் மற்றும் DMX கட்டுப்பாட்டுடன் கூடிய 1500W புகை இயந்திரம். மணமக்கள் வரவேற்பு மற்றும் DJ மேடைக்கு சிறந்தது.',
      },
      image: '/images/fog-machine.jpg',
      gallery: [
        { src: '/images/fog-machine.jpg', angleLabel: { en: 'Side Output & Plume', ta: 'பக்கவாட்டு & புகை காட்சி' } },
        { src: '/images/stage-lighting.jpg', angleLabel: { en: 'With Truss Wash Lights', ta: 'லைட்டிங் இணைப்பு' } },
        { src: '/images/hero-stage.jpg', angleLabel: { en: 'Stage Mist & Beams', ta: 'மேடைப் புகை அமைப்பு' } },
        { src: '/images/mics-dmx.jpg', angleLabel: { en: 'DMX Trigger Desk', ta: 'DMX ரிமோட் கட்டுப்பாடு' } },
      ],
      powerRating: '1500W Heater',
      availableForSale: true,
      availableForRent: true,
      specs: [
        { label: { en: 'Heater Output', ta: 'சக்தி' }, value: { en: '1500W Rapid Heat (3.5 min warm-up)', ta: '1500W (3.5 நிமிடத்தில் தயார்)' } },
        { label: { en: 'Throw Distance', ta: 'புகை பரவல்' }, value: { en: 'Up to 10 meters continuous burst', ta: '10 மீட்டர் வரை தொடர் புகை' } },
        { label: { en: 'Control', ta: 'கட்டுப்பாடு' }, value: { en: 'Wireless Remote + Wired Timer + DMX', ta: 'வயர்லெஸ் ரிமோட் + டைமர் + DMX' } },
        { label: { en: 'Tank Capacity', ta: 'திரவ கொள்ளளவு' }, value: { en: '2.5 Litre Non-Toxic Fluid Tank', ta: '2.5 லிட்டர் பாதுகாப்பான திரவ டேங்க்' } },
      ],
      units: createDefaultUnits(
        'MGL-HZ1500',
        '/images/fog-machine.jpg',
        [
          { src: '/images/fog-machine.jpg', angleLabel: { en: 'Side Output & Plume', ta: 'பக்கவாட்டு & புகை காட்சி' } },
          { src: '/images/stage-lighting.jpg', angleLabel: { en: 'With Truss Wash Lights', ta: 'லைட்டிங் இணைப்பு' } },
          { src: '/images/hero-stage.jpg', angleLabel: { en: 'Stage Mist & Beams', ta: 'மேடைப் புகை அமைப்பு' } },
          { src: '/images/mics-dmx.jpg', angleLabel: { en: 'DMX Trigger Desk', ta: 'DMX ரிமோட் கட்டுப்பாடு' } },
        ],
        [
          { label: { en: 'Heater Output', ta: 'சக்தி' }, value: { en: '1500W Rapid Heat (3.5 min warm-up)', ta: '1500W (3.5 நிமிடத்தில் தயார்)' } },
          { label: { en: 'Throw Distance', ta: 'புகை பரவல்' }, value: { en: 'Up to 10 meters continuous burst', ta: '10 மீட்டர் வரை தொடர் புகை' } },
          { label: { en: 'Control', ta: 'கட்டுப்பாடு' }, value: { en: 'Wireless Remote + Wired Timer + DMX', ta: 'வயர்லெஸ் ரிமோட் + டைமர் + DMX' } },
          { label: { en: 'Tank Capacity', ta: 'திரவ கொள்ளளவு' }, value: { en: '2.5 Litre Non-Toxic Fluid Tank', ta: '2.5 லிட்டர் பாதுகாப்பான திரவ டேங்க்' } },
        ]
      ),
    },
    {
      id: 'lgt-truss-goalpost',
      sku: 'MGL-TRS10',
      category: 'lighting',
      name: {
        en: 'Aluminum Box Truss Goalpost Rigging',
        ta: 'அலுமினிய பாக்ஸ் டிரஸ் ஸ்டாண்ட் அமைப்பு',
      },
      tagline: {
        en: '6082-T6 Alloy • 10ft–20ft modular overhead span for stage lights',
        ta: 'உயர்தர அலுமினியம் • 10–20 அடி மேடை விளக்குத் தொங்கல் அமைப்பு',
      },
      description: {
        en: 'Heavy-duty crank-up aluminum lighting truss spanning 10ft–20ft wide with stabilized base plates for indoor halls and outdoor stages.',
        ta: 'உள்ளரங்கம் மற்றும் திறந்தவெளி மேடைகளில் விளக்குகளை நேர்த்தியாக அமைக்கக்கூடிய உறுதியான அலுமினிய லைட்டிங் டிரஸ்.',
      },
      image: '/images/stage-lighting.jpg',
      gallery: [
        { src: '/images/stage-lighting.jpg', angleLabel: { en: 'Aluminum Box Bar Detail', ta: 'அலுமினிய டிரஸ் அமைப்பு' } },
        { src: '/images/hero-stage.jpg', angleLabel: { en: 'Full Goalpost Span', ta: 'முழு மேடை டிரஸ் காட்சி' } },
        { src: '/images/fog-machine.jpg', angleLabel: { en: 'Haze & Rig Effect', ta: 'லைட் & புகை அமைப்பு' } },
        { src: '/images/mics-dmx.jpg', angleLabel: { en: 'DMX Fixture Control', ta: 'DMX இணைப்பு' } },
      ],
      powerRating: '150 kg Rated',
      availableForSale: true,
      availableForRent: true,
      specs: [
        { label: { en: 'Load Rating', ta: 'எடை தாங்கும் திறன்' }, value: { en: '150 kg+ Evenly Distributed', ta: '150 கிலோ வரை பாதுகாப்பாக' } },
        { label: { en: 'Span Options', ta: 'அளவு' }, value: { en: '10ft to 20ft Modular Spans', ta: '10 முதல் 20 அடி வரை விரிவாக்கலாம்' } },
        { label: { en: 'Material', ta: 'பொருள்' }, value: { en: '6082-T6 Brushed Aluminum Alloy', ta: 'உயர் தர 6082-T6 அலுமினியம்' } },
        { label: { en: 'Assembly', ta: 'அமைப்பு' }, value: { en: 'Precision Spigot & Safety Wire Clips', ta: 'உறுதியான பாதுகாப்பு பூட்டு வசதி' } },
      ],
      units: createDefaultUnits(
        'MGL-TRS10',
        '/images/stage-lighting.jpg',
        [
          { src: '/images/stage-lighting.jpg', angleLabel: { en: 'Aluminum Box Bar Detail', ta: 'அலுமினிய டிரஸ் அமைப்பு' } },
          { src: '/images/hero-stage.jpg', angleLabel: { en: 'Full Goalpost Span', ta: 'முழு மேடை டிரஸ் காட்சி' } },
          { src: '/images/fog-machine.jpg', angleLabel: { en: 'Haze & Rig Effect', ta: 'லைட் & புகை அமைப்பு' } },
          { src: '/images/mics-dmx.jpg', angleLabel: { en: 'DMX Fixture Control', ta: 'DMX இணைப்பு' } },
        ],
        [
          { label: { en: 'Load Rating', ta: 'எடை தாங்கும் திறன்' }, value: { en: '150 kg+ Evenly Distributed', ta: '150 கிலோ வரை பாதுகாப்பாக' } },
          { label: { en: 'Span Options', ta: 'அளவு' }, value: { en: '10ft to 20ft Modular Spans', ta: '10 முதல் 20 அடி வரை விரிவாக்கலாம்' } },
          { label: { en: 'Material', ta: 'பொருள்' }, value: { en: '6082-T6 Brushed Aluminum Alloy', ta: 'உயர் தர 6082-T6 அலுமினியம்' } },
          { label: { en: 'Assembly', ta: 'அமைப்பு' }, value: { en: 'Precision Spigot & Safety Wire Clips', ta: 'உறுதியான பாதுகாப்பு பூட்டு வசதி' } },
        ]
      ),
    },
    {
      id: 'mix-dmx-240',
      sku: 'MGL-DMX240',
      category: 'lighting',
      name: {
        en: 'DMX512 240-Channel Lighting Controller',
        ta: 'DMX512 240-சேனல் லைட்டிங் கன்ட்ரோலர்',
      },
      tagline: {
        en: '240 DMX Channels • Controls 12 fixtures with live scene faders',
        ta: '240 DMX சேனல் • 12 மேடை லைட் குழுக்களை நேரடியாக இயக்க',
      },
      description: {
        en: 'Programmable DMX512 lighting console with precision channel faders, joystick pan/tilt control, and live scene recall.',
        ta: 'திருமண மேடை, DJ மற்றும் கச்சேரி லைட்டுகளை இசைக்கேற்ப உடனுக்குடன் மாற்றும் 240-சேனல் DMX கட்டுப்பாட்டுப் பலகை.',
      },
      image: '/images/mics-dmx.jpg',
      gallery: [
        { src: '/images/mics-dmx.jpg', angleLabel: { en: 'Controller Fader Deck', ta: 'கன்ட்ரோலர் ஃபேடர் காட்சி' } },
        { src: '/images/stage-lighting.jpg', angleLabel: { en: 'Connected Moving Heads', ta: 'இணைக்கப்பட்ட லைட்டுகள்' } },
        { src: '/images/fog-machine.jpg', angleLabel: { en: 'Fog & Cue Triggering', ta: 'புகை & ஒளி கட்டுப்பாடு' } },
        { src: '/images/hero-stage.jpg', angleLabel: { en: 'Full Stage Light Control', ta: 'முழு மேடை ஒளிக் காட்சி' } },
      ],
      powerRating: '240 DMX Ch',
      availableForSale: true,
      availableForRent: true,
      specs: [
        { label: { en: 'Fixtures', ta: 'இணைப்பு திறன்' }, value: { en: 'Controls up to 12 Intelligent Fixtures', ta: '12 லைட் குழுக்கள் வரை இயக்கலாம்' } },
        { label: { en: 'Memory', ta: 'நினைவகம்' }, value: { en: '30 Banks / 240 Scenes + 6 Chases', ta: '240 காட்சிகள் சேமிக்கும் திறன்' } },
        { label: { en: 'Connection', ta: 'இணைப்பு' }, value: { en: '3-Pin XLR DMX Out + Audio Sync', ta: '3-Pin XLR DMX + இசை இணைப்பு' } },
        { label: { en: 'Form Factor', ta: 'அமைப்பு' }, value: { en: '19" Rack Mountable Compact Desk', ta: 'ரேக்கில் பொருத்தக்கூடிய எளிய வடிவமைப்பு' } },
      ],
      units: createDefaultUnits(
        'MGL-DMX240',
        '/images/mics-dmx.jpg',
        [
          { src: '/images/mics-dmx.jpg', angleLabel: { en: 'Controller Fader Deck', ta: 'கன்ட்ரோலர் ஃபேடர் காட்சி' } },
          { src: '/images/stage-lighting.jpg', angleLabel: { en: 'Connected Moving Heads', ta: 'இணைக்கப்பட்ட லைட்டுகள்' } },
          { src: '/images/fog-machine.jpg', angleLabel: { en: 'Fog & Cue Triggering', ta: 'புகை & ஒளி கட்டுப்பாடு' } },
          { src: '/images/hero-stage.jpg', angleLabel: { en: 'Full Stage Light Control', ta: 'முழு மேடை ஒளிக் காட்சி' } },
        ],
        [
          { label: { en: 'Fixtures', ta: 'இணைப்பு திறன்' }, value: { en: 'Controls up to 12 Intelligent Fixtures', ta: '12 லைட் குழுக்கள் வரை இயக்கலாம்' } },
          { label: { en: 'Memory', ta: 'நினைவகம்' }, value: { en: '30 Banks / 240 Scenes + 6 Chases', ta: '240 காட்சிகள் சேமிக்கும் திறன்' } },
          { label: { en: 'Connection', ta: 'இணைப்பு' }, value: { en: '3-Pin XLR DMX Out + Audio Sync', ta: '3-Pin XLR DMX + இசை இணைப்பு' } },
          { label: { en: 'Form Factor', ta: 'அமைப்பு' }, value: { en: '19" Rack Mountable Compact Desk', ta: 'ரேக்கில் பொருத்தக்கூடிய எளிய வடிவமைப்பு' } },
        ]
      ),
    },
    {
      id: 'mix-16ch-fx',
      sku: 'MGL-MX16',
      category: 'mixers',
      name: {
        en: '16-Channel Live Sound Mixer with 24-Bit FX',
        ta: '16-சேனல் லைவ் சவுண்ட் மிக்சர் (24-Bit எஃபெக்ட்)',
      },
      tagline: {
        en: '16 Channels • 99 reverb/echo presets, +48V phantom & USB audio',
        ta: '16 சேனல் • 99 எக்கோ எஃபெக்ட், +48V & USB ரெக்கார்டிங் வசதி',
      },
      description: {
        en: 'Versatile 16-input live console featuring musical 3-band swept mid EQ, dual AUX sends for stage monitors, and warm built-in reverb/delay.',
        ta: 'கச்சேரி, வரவேற்பு மற்றும் மேடைப் பேச்சுகளுக்குத் தேவையான 99 எக்கோ எஃபெக்ட்கள் மற்றும் 16 இன்புட்களுடன் கூடிய சவுண்ட் மிக்சர்.',
      },
      image: '/images/amps-mixer.jpg',
      gallery: [
        { src: '/images/amps-mixer.jpg', angleLabel: { en: 'Top Fader & EQ Surface', ta: 'மேல்புற ஃபேடர் காட்சி' } },
        { src: '/images/mixer-rear.jpg', angleLabel: { en: 'Rear XLR & Jack Matrix', ta: 'பின்புற XLR இணைப்புகள்' } },
        { src: '/images/mics-dmx.jpg', angleLabel: { en: 'Paired Wireless Mics', ta: 'வயர்லெஸ் மைக் இணைப்பு' } },
        { src: '/images/hero-stage.jpg', angleLabel: { en: 'Live FOH Control', ta: 'நிகழ்ச்சி ஒலி கட்டுப்பாடு' } },
      ],
      powerRating: '16-Channel Pro',
      availableForSale: true,
      availableForRent: true,
      featured: true,
      specs: [
        { label: { en: 'Channels', ta: 'சேனல்கள்' }, value: { en: '12 Mono XLR/Line + 2 Stereo Inputs', ta: '12 மோனோ XLR + 2 ஸ்டீரியோ' } },
        { label: { en: 'Effects Engine', ta: 'டிஜிட்டல் எஃபெக்ட்' }, value: { en: '24-Bit 99 Presets (Hall, Plate, Delay)', ta: '99 எக்கோ & ரெவர்ப் வகைகள்' } },
        { label: { en: 'Phantom Power', ta: 'ஃபாண்டம் பவர்' }, value: { en: '+48V for Condenser Mics', ta: '+48V கண்டென்சர் மைக் வசதி' } },
        { label: { en: 'USB Audio', ta: 'USB வசதி' }, value: { en: 'Direct PC Recording & Playback', ta: 'நேரடி ரெக்கார்டிங் & ப்ளேபேக்' } },
      ],
      units: createDefaultUnits(
        'MGL-MX16',
        '/images/amps-mixer.jpg',
        [
          { src: '/images/amps-mixer.jpg', angleLabel: { en: 'Top Fader & EQ Surface', ta: 'மேல்புற ஃபேடர் காட்சி' } },
          { src: '/images/mixer-rear.jpg', angleLabel: { en: 'Rear XLR & Jack Matrix', ta: 'பின்புற XLR இணைப்புகள்' } },
          { src: '/images/mics-dmx.jpg', angleLabel: { en: 'Paired Wireless Mics', ta: 'வயர்லெஸ் மைக் இணைப்பு' } },
          { src: '/images/hero-stage.jpg', angleLabel: { en: 'Live FOH Control', ta: 'நிகழ்ச்சி ஒலி கட்டுப்பாடு' } },
        ],
        [
          { label: { en: 'Channels', ta: 'சேனல்கள்' }, value: { en: '12 Mono XLR/Line + 2 Stereo Inputs', ta: '12 மோனோ XLR + 2 ஸ்டீரியோ' } },
          { label: { en: 'Effects Engine', ta: 'டிஜிட்டல் எஃபெக்ட்' }, value: { en: '24-Bit 99 Presets (Hall, Plate, Delay)', ta: '99 எக்கோ & ரெவர்ப் வகைகள்' } },
          { label: { en: 'Phantom Power', ta: 'ஃபாண்டம் பவர்' }, value: { en: '+48V for Condenser Mics', ta: '+48V கண்டென்சர் மைக் வசதி' } },
          { label: { en: 'USB Audio', ta: 'USB வசதி' }, value: { en: 'Direct PC Recording & Playback', ta: 'நேரடி ரெக்கார்டிங் & ப்ளேபேக்' } },
        ]
      ),
    },
    {
      id: 'mix-uhf-mics',
      sku: 'MGL-UHF2',
      category: 'mixers',
      name: {
        en: 'Dual UHF Pro Wireless Microphone Set',
        ta: 'டூயல் UHF வயர்லெஸ் மைக் செட் (2 மைக்குகள்)',
      },
      tagline: {
        en: '80m Range • True-diversity metal receiver & 2 handheld capsules',
        ta: '80 மீட்டர் தூரம் • சிக்னல் கட் ஆகாத 2 உலோக வயர்லெஸ் மைக்குகள்',
      },
      description: {
        en: 'True-diversity metal receiver with 2 metal handheld microphones, anti-interference frequency scan, and balanced XLR outputs.',
        ta: 'தொழில்முறை மேடை மற்றும் திருமண விழாக்களில் சிக்னல் கட் ஆகாமல் தெளிவாகப் பேசவும் பாடவும் உகந்த 2 உலோக வயர்லெஸ் மைக்குகள்.',
      },
      image: '/images/mics-dmx.jpg',
      gallery: [
        { src: '/images/mics-dmx.jpg', angleLabel: { en: 'Front Receiver & Mics', ta: 'முன்புற ரிசீவர் & மைக்' } },
        { src: '/images/mixer-rear.jpg', angleLabel: { en: 'Rear Antennas & XLR Out', ta: 'பின்புற ஆன்டெனா & XLR' } },
        { src: '/images/amps-mixer.jpg', angleLabel: { en: 'Console Input Pairing', ta: 'மிக்சர் இணைப்பு' } },
        { src: '/images/pa-speakers.jpg', angleLabel: { en: 'Active PA Vocal Setup', ta: 'ஸ்பீக்கர் குரல் அமைப்பு' } },
      ],
      powerRating: '80m UHF Range',
      availableForSale: true,
      availableForRent: true,
      specs: [
        { label: { en: 'Frequency Band', ta: 'அலைவரிசை' }, value: { en: 'True Diversity UHF 610–690 MHz', ta: 'True Diversity UHF 610–690 MHz' } },
        { label: { en: 'Working Range', ta: 'தூரம்' }, value: { en: 'Up to 80 Meters Line-of-Sight', ta: '80 மீட்டர் தூரம் வரை' } },
        { label: { en: 'Build', ta: 'உருவாக்கம்' }, value: { en: 'Heavy Metal Body + Battery Meter', ta: 'உறுதியான மெட்டல் பாடி + பேட்டரி காட்டி' } },
        { label: { en: 'Outputs', ta: 'வெளியீடு' }, value: { en: '2x Balanced XLR + 1x Mixed 1/4"', ta: '2x தனி XLR + 1x மிக்ஸ்டு அவுட்' } },
      ],
      units: createDefaultUnits(
        'MGL-UHF2',
        '/images/mics-dmx.jpg',
        [
          { src: '/images/mics-dmx.jpg', angleLabel: { en: 'Front Receiver & Mics', ta: 'முன்புற ரிசீவர் & மைக்' } },
          { src: '/images/mixer-rear.jpg', angleLabel: { en: 'Rear Antennas & XLR Out', ta: 'பின்புற ஆன்டெனா & XLR' } },
          { src: '/images/amps-mixer.jpg', angleLabel: { en: 'Console Input Pairing', ta: 'மிக்சர் இணைப்பு' } },
          { src: '/images/pa-speakers.jpg', angleLabel: { en: 'Active PA Vocal Setup', ta: 'ஸ்பீக்கர் குரல் அமைப்பு' } },
        ],
        [
          { label: { en: 'Frequency Band', ta: 'அலைவரிசை' }, value: { en: 'True Diversity UHF 610–690 MHz', ta: 'True Diversity UHF 610–690 MHz' } },
          { label: { en: 'Working Range', ta: 'தூரம்' }, value: { en: 'Up to 80 Meters Line-of-Sight', ta: '80 மீட்டர் தூரம் வரை' } },
          { label: { en: 'Build', ta: 'உருவாக்கம்' }, value: { en: 'Heavy Metal Body + Battery Meter', ta: 'உறுதியான மெட்டல் பாடி + பேட்டரி காட்டி' } },
          { label: { en: 'Outputs', ta: 'வெளியீடு' }, value: { en: '2x Balanced XLR + 1x Mixed 1/4"', ta: '2x தனி XLR + 1x மிக்ஸ்டு அவுட்' } },
        ]
      ),
    },
  ],
  faqs: [
    {
      id: 'faq-1',
      question: {
        en: 'Why are prices not listed directly on the website?',
        ta: 'இணையதளத்தில் ஏன் நேரடி விலைகள் குறிப்பிடப்படவில்லை?',
      },
      answer: {
        en: 'Purchase offers vary with bulk quantities and custom speaker-amplifier pairings, while event rental quotes depend on venue distance, duration, and technician requirements. Contacting the owner directly guarantees you the sharpest fair rate tailored to your exact need.',
        ta: 'வாங்கும் எண்ணிக்கை, ஆம்ப்-ஸ்பீக்கர் கூட்டணி மற்றும் வாடகைக்கான இடம், நாட்கள், ஆபரேட்டர் தேவையைப் பொறுத்து சிறந்த சலுகை விலை மாறுபடும். உரிமையாளரை நேரடியாகத் தொடர்பு கொள்வதால் உங்களுக்கு மிகச் சரியான நியாயமான விலை கிடைக்கும்.',
      },
    },
    {
      id: 'faq-2',
      question: {
        en: 'Can I hear and inspect speakers, amps, and lights before buying or booking?',
        ta: 'வாங்குவதற்கு அல்லது முன்பதிவு செய்வதற்கு முன் கடையில் நேரில் சோதனை செய்து பார்க்க முடியுமா?',
      },
      answer: {
        en: 'Absolutely. Visit MUGIL SOUNDS any day for a live volume soundcheck, amplifier load demonstration, and DMX lighting brightness test—zero guesswork before you commit.',
        ta: 'நிச்சயமாக! எந்த நாளிலும் முகில் சவுண்ட்ஸ் கடைக்கு நேரில் வந்து ஸ்பீக்கர் ஒலித் தரம், ஆம்ப்ளிஃபையர் திறன் மற்றும் மேடை விளக்குகளின் பிரகாசத்தை நேரடியாகச் சரிபார்த்து முடிவு செய்யலாம்.',
      },
    },
    {
      id: 'faq-3',
      question: {
        en: 'Do event rentals come with cables, stands, and backup assurance?',
        ta: 'நிகழ்ச்சி வாடகைக்கு கேபிள்கள், ஸ்டாண்டுகள் மற்றும் மாற்றுப் பாதுகாப்பு ஏற்பாடுகள் உண்டா?',
      },
      answer: {
        en: 'Yes. Every rental dispatch is pre-tested before loading, includes heavy-duty Speakon/XLR/DMX cables and stands, and multi-unit setups include standby microphones and power protection.',
        ta: 'ஆம். ஒவ்வொரு வாடகைப் பொருளும் அனுப்பும் முன் பரிசோதிக்கப்பட்டு, தரமான கேபிள்கள் & ஸ்டாண்டுகளுடன் வழங்கப்படும். பெரிய நிகழ்ச்சிகளுக்கு மாற்று மைக் மற்றும் பாதுகாப்பு ஏற்பாடுகள் எப்போதும் தயாராக இருக்கும்.',
      },
    },
    {
      id: 'faq-4',
      question: {
        en: 'How quickly can I confirm availability for my wedding or festival date?',
        ta: 'திருமணம் அல்லது திருவிழா தேதிக்கான இருப்பை எவ்வளவு விரைவில் உறுதி செய்யலாம்?',
      },
      answer: {
        en: 'Browse any equipment category, pick a version, choose a unit number to inspect its features and side photos, and immediately contact the owner or join our WhatsApp Group.',
        ta: 'எந்தவொரு சாதனப் பிரிவையும் தேர்ந்தெடுத்து, மாடல் வகை மற்றும் எண்ணைத் தொட்டு அதன் பக்கவாட்டுப் புகைப்படங்கள் மற்றும் சிறப்பம்சங்களைப் பார்த்து, அங்கிருந்தே உரிமையாளரைத் தொடர்பு கொள்ளலாம்.',
      },
    },
  ],
};
