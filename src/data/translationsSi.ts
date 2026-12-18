import type { LanguageCode } from '../utils/typewriterLogic';
import type {
  PhotoCategory,
  SacredCategory,
  VideoCategory,
} from '../utils/heritageLogic';

export interface BilingualUiCopy {
  nav: {
    brandTitle: string;
    heritageIndex: string;
    navigationAria: string;
    openIndexAria: string;
    closeIndexAria: string;
    sacredCityIndex: string;
    exhibitionTheme: string;
    darkMode: string;
    lightMode: string;
    languageLabel: string;
    typingSoundLabel: string;
    typingSoundOn: string;
    typingSoundOff: string;
    searchSectionsPlaceholder: string;
    sinhalaMotto: string;
    directoryFooter: string;
    dropdowns: {
      history: { id: string; label: string }[];
      'sacred-places': { id: string; label: string }[];
    };
  };
  loader: {
    subtitle: string;
    title: string;
    preparing: string;
  };
  hero: {
    welcomePrimary: string;
    welcomeSecondary: string;
    sinhalaLine: string;
    title: string;
    subtitle: string;
    subtitleSecondary: string;
    motto: string;
    exploreCta: string;
    discoverCta: string;
    scrollPrompt: string;
  };
  documentary: {
    kicker: string;
    heading: string;
    description: string;
    chapterPrefix: string;
    exploreRelatedSite: string;
    playSequence: string;
    pauseSequence: string;
  };
  history: {
    kicker: string;
    heading: string;
    description: string;
    metrics: { value: number; suffix: string; label: string; detail: string }[];
    filters: { id: 'both' | 'mahavamsa' | 'archaeology'; label: string }[];
    keyFiguresLabel: string;
    mahavamsaHeading: string;
    archaeologyHeading: string;
    figPrefix: string;
  };
  sacred: {
    kicker: string;
    heading: string;
    description: string;
    searchPlaceholder: string;
    noResults: string;
    showAllButton: string;
    showingAllToast: string;
    copiedCoordsToast: (name: string, coords: string) => string;
    exploreButton: string;
    categories: Record<SacredCategory, string>;
    stupasKicker: string;
    stupasHeading: string;
    stupasDescription: string;
    tableHeaders: {
      stupa: string;
      era: string;
      dimensions: string;
      location: string;
      dossier: string;
    };
    openDossier: string;
  };
  sacredModal: {
    siteLabel: (order: number) => string;
    atamasthanaLabel: string;
    locationLabel: string;
    coordinatesLabel: string;
    scaleLabel: string;
    historicalBg: string;
    architectureEng: string;
    notableFacts: string;
    relatedFilmPrefix: string;
    closeAria: string;
    copyAria: string;
  };
  kings: {
    kicker: string;
    heading: string;
    description: string;
    achievementsHeading: string;
    constructionsHeading: string;
    chronicleHeading: string;
  };
  irrigation: {
    kicker: string;
    heading: string;
    description: string;
    schematicKicker: string;
    schematicHeading: string;
    schematicNote: string;
    svgLabels: {
      reservoirWater: string;
      clayBund: string;
      bisokotuwa: string;
      outflowCanal: string;
    };
    parts: { id: string; buttonLabel: string; title: string; summary: string }[];
  };
  monasteries: {
    kicker: string;
    heading: string;
    description: string;
    highlightsHeading: string;
    legacyHeading: string;
    archKicker: string;
    archHeading: string;
    archDescription: string;
    archSignificanceHeading: string;
  };
  culture: {
    kicker: string;
    heading: string;
    description: string;
    etiquetteTitle: string;
    etiquetteBody: string;
    modernKicker: string;
    modernHeading: string;
    modernDescription: string;
    practical: {
      seasonsLabel: string;
      seasonsValue: string;
      aroundLabel: string;
      aroundValue: string;
      stayLabel: string;
      stayValue: string;
      excursionsLabel: string;
      excursionsValue: string;
    };
    faqHeading: string;
    pillars: { title: string; body: string; image: string }[];
    modernFacets: { title: string; detail: string; image: string }[];
    faqs: { id: string; question: string; answer: string }[];
  };
  videos: {
    kicker: string;
    heading: string;
    description: string;
    categories: Record<VideoCategory, string>;
  };
  photos: {
    kicker: string;
    heading: string;
    description: string;
    categories: Record<PhotoCategory, string>;
  };
  contact: {
    createdByLabel: string;
    creatorName: string;
    creatorQuote: string;
    connectWhatsApp: string;
    sendProjectInquiry: string;
    directContactKicker: string;
    inquiryHeading: string;
    inquiryDescription: string;
    chatVia: string;
    preparedTitle: string;
    preparedDesc: (name: string) => string;
    openWhatsApp: string;
    sendAnother: string;
    nameLabel: string;
    namePlaceholder: string;
    emailLabel: string;
    emailPlaceholder: string;
    messageLabel: string;
    messagePlaceholder: string;
    sendInquiryButton: string;
    validationMissing: string;
    validationEmail: string;
    notifyPrepared: (name: string) => string;
    footerCopyright: string;
    footerCreator: string;
    footerTagline: string;
    whatsAppButton: string;
  };
  toasts: {
    darkMode: string;
    lightMode: string;
    langSwitchedSi: string;
    langSwitchedEn: string;
    soundEnabled: string;
    soundDisabled: string;
  };
  music: {
    title: string;
    trackLabel: string;
    play: string;
    pause: string;
    mute: string;
    unmute: string;
    volume: string;
    enableButton: string;
    resumeButton: string;
    statusLoading: string;
    statusPlaying: string;
    statusPaused: string;
    statusMuted: string;
    statusBlocked: string;
    statusInterrupted: string;
    statusUnavailable: string;
    unavailableEmbedDisabled: string;
    unavailableNotFound: string;
    unavailableNetwork: string;
    unavailableGeneric: string;
    openOnYouTube: string;
    retry: string;
    toggleOnOff: string;
  };
}

export const UI_COPY: Record<LanguageCode, BilingualUiCopy> = {
  en: {
    nav: {
      brandTitle: 'ANURADHAPURA',
      heritageIndex: 'Heritage Index',
      navigationAria: 'Primary heritage navigation',
      openIndexAria: 'Open full heritage index',
      closeIndexAria: 'Close navigation menu',
      sacredCityIndex: 'SACRED CITY INDEX',
      exhibitionTheme: 'Exhibition Theme',
      darkMode: 'Dark Mode',
      lightMode: 'Light Mode',
      languageLabel: 'Language',
      typingSoundLabel: 'Typing Sound',
      typingSoundOn: 'Sound On',
      typingSoundOff: 'Sound Off',
      searchSectionsPlaceholder: 'Jump to any section...',
      sinhalaMotto: 'ශ්‍රී ලංකාවේ පළමු මහා අගනුවර',
      directoryFooter: 'UNESCO World Heritage Sacred City · North Central Province, Sri Lanka',
      dropdowns: {
        history: [
          { id: 'history', label: 'Complete Timeline' },
          { id: 'ancient-kings', label: 'Ancient Kings' },
          { id: 'monasteries', label: 'Great Monasteries' },
          { id: 'archaeology', label: 'Stone Archaeology' },
        ],
        'sacred-places': [
          { id: 'sacred-places', label: 'All 16 Sacred Sites' },
          { id: 'stupas', label: 'Colossal Brick Stupas' },
          { id: 'culture', label: 'Buddhist Heritage' },
          { id: 'video-gallery', label: 'Video Archive' },
        ],
      },
    },
    loader: {
      subtitle: 'ශ්‍රී ලංකාවේ පළමු මහා අගනුවර',
      title: 'ANURADHAPURA',
      preparing: 'Preparing Heritage Archive',
    },
    hero: {
      welcomePrimary: 'Welcome to Anuradhapura',
      welcomeSecondary: 'අනුරාධපුරයට සාදරයෙන් පිළිගනිමු',
      sinhalaLine: 'ශ්‍රී ලංකාවේ පළමු මහා අගනුවර',
      title: 'ANURADHAPURA',
      subtitle: 'THE FIRST GREAT CAPITAL OF SRI LANKA',
      subtitleSecondary: 'ශ්‍රී ලංකාවේ පළමු මහා අගනුවර',
      motto: 'Discover the Glory of an Ancient Civilization',
      exploreCta: 'EXPLORE ANURADHAPURA',
      discoverCta: 'DISCOVER OUR HERITAGE',
      scrollPrompt: 'Scroll to Explore',
    },
    documentary: {
      kicker: 'Interactive Historical Documentary',
      heading: 'Living Chronicles in Motion & Stillness',
      description:
        'Follow an illustrated chapter-by-chapter narrative connecting Anuradhapura’s sacred shrines, royal builders, hydraulic marvels, and living Buddhist culture to archival photography.',
      chapterPrefix: 'Chapter',
      exploreRelatedSite: 'Jump to Section',
      playSequence: 'Auto-Advance Story',
      pauseSequence: 'Pause Story Sequence',
    },
    history: {
      kicker: 'Chronicle & Excavation Record',
      heading: 'Complete History of Ancient Anuradhapura',
      description:
        'From Iron Age settlements on the Malwathu Oya to UNESCO World Heritage preservation, explore how traditional Pali chronicles (the Mahavamsa) align with and differ from stratified radiocarbon and epigraphic archaeology.',
      metrics: [
        { value: 1400, suffix: '+', label: 'Years as Royal Capital', detail: '4th c. BCE – 10th c. CE' },
        { value: 2300, suffix: '+', label: 'Years of Sacred Bodhi', detail: 'Oldest documented tree' },
        { value: 93, suffix: 'M', label: 'Bricks in Jetavanaramaya', detail: 'Ancient world’s tallest brick stupa' },
        { value: 87, suffix: ' km', label: 'Yoda Ela Contour Canal', detail: '10–17 cm/km gradient' },
      ],
      filters: [
        { id: 'both', label: 'Dual Record' },
        { id: 'mahavamsa', label: 'Mahavamsa Tradition' },
        { id: 'archaeology', label: 'Archaeology' },
      ],
      keyFiguresLabel: 'Key Figures:',
      mahavamsaHeading: 'Mahavamsa Chronicle Tradition',
      archaeologyHeading: 'Archaeological & Epigraphic Evidence',
      figPrefix: 'Fig.',
    },
    sacred: {
      kicker: 'Sixteen Sacred Destinations',
      heading: 'Sacred Places & Monuments of Anuradhapura',
      description:
        'Explore all sixteen major shrines, monumental brick stupas, monastic baths, and rock sanctuaries—complete with architectural dossiers, historical context, and documentary video clips.',
      searchPlaceholder: 'Search by monument or era...',
      noResults: 'No sacred destinations match your filter',
      showAllButton: 'Show All 16 Sacred Sites',
      showingAllToast: 'Showing all 16 sacred sites in Anuradhapura.',
      copiedCoordsToast: (name, coords) => `Copied coordinates for ${name}: ${coords}`,
      exploreButton: 'Explore',
      categories: {
        All: 'All',
        Atamasthana: 'Atamasthana',
        Stupas: 'Stupas',
        'Monasteries & Baths': 'Monasteries & Baths',
        'Rock & Royal': 'Rock & Royal',
      },
      stupasKicker: 'Colossal Brick & Lime Engineering',
      stupasHeading: 'Great Stupas (Dagobas) of Anuradhapura',
      stupasDescription:
        'From the 3rd-century BCE paddy-heap Thuparamaya to the towering 122-meter brick mass of Jetavanaramaya, inspect the island’s monumental reliquary architecture.',
      tableHeaders: {
        stupa: 'Stupa',
        era: 'Era',
        dimensions: 'Dimensions',
        location: 'Location',
        dossier: 'Dossier',
      },
      openDossier: 'Open Dossier',
    },
    sacredModal: {
      siteLabel: (order) => `Site ${String(order).padStart(2, '0')} of 16`,
      atamasthanaLabel: 'Atamasthana Sacred Site',
      locationLabel: 'Location',
      coordinatesLabel: 'Coordinates',
      scaleLabel: 'Scale & Form',
      historicalBg: 'Historical Background',
      architectureEng: 'Architecture & Engineering',
      notableFacts: 'Notable Historical Facts',
      relatedFilmPrefix: 'Related Film:',
      closeAria: 'Close site details',
      copyAria: 'Copy GPS coordinates',
    },
    kings: {
      kicker: 'Sovereign Lineage · 4th Century BCE – 4th Century CE',
      heading: 'Ancient Kings of Anuradhapura',
      description:
        'Explore the visionary monarchs who founded the walled capital, welcomed the Dharma, unified the island, and engineered monumental stupas and hydraulic reservoirs. All royal portraits below are museum-grade artistic historical reconstructions, never presented as contemporary photographs.',
      achievementsHeading: 'Historical Achievements',
      constructionsHeading: 'Major Constructions',
      chronicleHeading: 'Chronicle Highlight',
    },
    irrigation: {
      kicker: 'Ancient Hydraulic Civilization',
      heading: 'Reservoirs, Canals & Water Engineering',
      description:
        'In Sri Lanka’s seasonal Dry Zone, Anuradhapura’s monarchs engineered interconnected man-made tanks (wewas), contour canals, and pressure-regulating stone sluices that sustained millions and continue irrigating fields two millennia later.',
      schematicKicker: 'Interactive Hydraulic Schematic',
      schematicHeading: 'Anatomy of an Ancient Wewa & Bisokotuwa Sluice',
      schematicNote:
        'British colonial irrigation engineers in the 19th century marveled at the Bisokotuwa’s pressure-dissipating geometry, adopting its principles directly into modern reservoir restoration across Sri Lanka.',
      svgLabels: {
        reservoirWater: 'Reservoir Water',
        clayBund: 'Clay Bund',
        bisokotuwa: 'Bisokotuwa',
        outflowCanal: 'Yoda Ela Outflow Canal',
      },
      parts: [
        {
          id: 'bund',
          buttonLabel: 'Bund & Ralapana',
          title: 'Compacted Clay Bund & Ralapana Riprap',
          summary:
            'Multi-kilometer earthen dams built with impervious clay cores and lined on the upstream slope with interlocking granite boulders (ralapana) to absorb monsoon wave energy.',
        },
        {
          id: 'bisokotuwa',
          buttonLabel: 'Bisokotuwa Sluice',
          title: 'Bisokotuwa (Stone Sluice Valve Pit)',
          summary:
            'Invented by Sri Lankan engineers by the 3rd century BCE: a stone-lined vertical chamber inside the embankment that neutralized destructive water pressure before discharge—forerunner of modern valve towers.',
        },
        {
          id: 'yoda-ela',
          buttonLabel: 'Yoda Ela Gradient',
          title: 'Yoda Ela / Jaya Ganga Contour Canal',
          summary:
            'An 87-kilometer engineered canal linking Kala Wewa to Tissa Wewa with a delicate gradient of 10–17 centimeters per kilometer, capturing natural hillside runoff while feeding dozens of village tanks.',
        },
      ],
    },
    monasteries: {
      kicker: 'Great Monastic Universities',
      heading: 'Monasteries & Meditation Precincts',
      description:
        'Three great monastic fraternities—Mahavihara, Abhayagiri, and Jetavana—anchored Anuradhapura’s intellectual life, housing thousands of resident scholar-monks, scriptoria, hospitals, and quiet forest meditation platforms.',
      highlightsHeading: 'Architectural Highlights',
      legacyHeading: 'Global Scholarly Legacy',
      archKicker: 'Epigraphy, Sculpture & Excavation',
      archHeading: 'Archaeology & Carved Stone Heritage',
      archDescription:
        'Examine the signature archaeological discoveries of Anuradhapura: semicircular Moonstones, Cobra-King Guard Stones, Early Brahmi rock inscriptions, monolithic granite pillars, and serene Padhanaghara meditation platforms.',
      archSignificanceHeading: 'Archaeological Significance',
    },
    culture: {
      kicker: 'Living Spiritual Heritage',
      heading: 'Culture & Buddhist Heritage',
      description:
        'Unlike abandoned ruins elsewhere in the ancient world, Anuradhapura remains a deeply revered living sanctuary—shaped by centuries of Theravada devotion, Poson traditions, and respectful monastic hospitality.',
      etiquetteTitle: 'Respectful Sanctuary Etiquette',
      etiquetteBody:
        'Visitors are welcomed across all sacred precincts: modest attire covering shoulders and knees, removing footwear before entering stone terraces, and never posing with one’s back to a Buddha statue preserve the quiet dignity of the site.',
      modernKicker: 'Living Rajarata Today',
      modernHeading: 'Modern Anuradhapura & Travel Experience',
      modernDescription:
        'Today’s Anuradhapura blends tranquil heritage parkland with welcoming eco-lodges, vibrant fresh-produce markets, dry-zone village hospitality, and extraordinary wildlife corridors.',
      practical: {
        seasonsLabel: 'Best Travel Seasons',
        seasonsValue: 'January – April & July – September (dry clear mornings); June for Poson Poya.',
        aroundLabel: 'Getting Around',
        aroundValue:
          'Dawn bicycle loops, electric tuk-tuks, or guided archaeological walks across the 40 km² park.',
        stayLabel: 'Accommodation',
        stayValue: 'Lakeside boutique villas near Nuwara Wewa, pilgrim rests, and New Town heritage hotels.',
        excursionsLabel: 'Regional Excursions',
        excursionsValue: 'Mihintale (13 km), Ritigala Forest Monastery (42 km), Kala Wewa & Wilpattu National Park.',
      },
      faqHeading: 'Essential Visitor & Historical Questions',
      pillars: [
        {
          title: 'Arrival of Buddhism (Poson Full Moon)',
          body: 'Each June, tens of thousands of white-clad devotees gather at Mihintale and Anuradhapura’s Atamasthana shrines to commemorate Arahant Mahinda Thera’s message of compassion, ahimsa, and ethical stewardship.',
          image: '/media/photos/poson-festival.jpg',
        },
        {
          title: 'Jaya Sri Maha Bodhi Veneration',
          body: 'Daily water-pouring rituals, morning milk-rice offerings, and quiet meditation beneath the 2,300-year-old Bodhi canopy embody an unbroken living link to early Buddhist civilization.',
          image: '/media/photos/bodhi-surroundings.jpg',
        },
        {
          title: 'Pilgrimage & Ata-Sil Observance',
          body: 'On full-moon Poya days, pilgrims observe the Eight Precepts across Ruwanwelisaya and Mahameghavana, lighting clay oil lamps and chanting Pali sutras in respectful stillness.',
          image: '/media/photos/ruwanwelisaya.jpg',
        },
      ],
      modernFacets: [
        {
          title: 'Sacred City & New Town Harmony',
          detail:
            'Preserved archaeological parkland sits gently beside the modern New Town—connected by tree-lined cycling lanes, heritage railway arrival, and tranquil guesthouses.',
          image: '/media/photos/railway-station.jpg',
        },
        {
          title: 'Dry-Zone Cuisine & Village Markets',
          detail:
            'Savor heirloom red-rice and curry with crisp lotus-root (nelum ala), tank-caught freshwater fish, curd with kithul treacle, and spice stalls at the bustling Pola market.',
          image: '/media/photos/rice-and-curry.jpg',
        },
        {
          title: 'Wildlife, Lakes & Surrounding Villages',
          detail:
            'Beyond the stupas, ancient reservoirs host painted storks, spotted deer, purple-faced langurs, and wild elephant corridors stretching toward Kala Wewa and Wilpattu.',
          image: '/media/photos/sri-lanka-wildlife.jpg',
        },
      ],
      faqs: [
        {
          id: 'faq-circuit',
          question: 'How long is needed to explore the Sacred City & Atamasthana?',
          answer:
            'Allow at least one full day—ideally starting at 6:00 AM near Jaya Sri Maha Bodhi and Ruwanwelisaya before midday heat, then continuing by bicycle or tuk-tuk through Thuparamaya, Abhayagiri, Kuttam Pokuna, Samadhi Buddha, and Isurumuniya at sunset.',
        },
        {
          id: 'faq-etiquette',
          question: 'What sanctuary dress code and etiquette apply at sacred monuments?',
          answer:
            'Shoulders and knees must remain covered across active Buddhist temples and terraces. Footwear and hats are removed before entering stone sand-courtyards (maluwa), and photography with one’s back turned to a Buddha statue is respectfully prohibited.',
        },
        {
          id: 'faq-chronicle',
          question: 'Why do dates sometimes differ between the Mahavamsa and archaeology?',
          answer:
            'Sri Lanka’s Pali chronicles (Dipavamsa and Mahavamsa) preserve traditional royal regnal dates anchored to the Buddha’s Parinirvana chronology, whereas radiocarbon excavations and Brahmi epigraphy date stratigraphic layers independently—both records are displayed transparently side-by-side here.',
        },
        {
          id: 'faq-transport',
          question: 'How do modern travelers reach Anuradhapura from Colombo or Kandy?',
          answer:
            'Direct northern railway express trains link Colombo Fort to Anuradhapura New Town in roughly 3.5–4.5 hours alongside scenic dry-zone highways via Kurunegala or Dambulla.',
        },
      ],
    },
    videos: {
      kicker: 'Cinema & Documentary Archive',
      heading: 'Cinematic Video Gallery',
      description:
        'Explore authentic heritage films spanning aerial views, sacred shrines, ceremonial drumming, stone architecture, and ancient hydraulic landscapes.',
      categories: {
        All: 'All',
        'Aerial Drone Films': 'Aerial Drone Films',
        'Sacred Places': 'Sacred Places',
        'Ancient Architecture': 'Ancient Architecture',
        'Ancient Kingdoms': 'Ancient Kingdoms',
        'Buddhist Heritage': 'Buddhist Heritage',
        'Ancient Irrigation': 'Ancient Irrigation',
        'Historical Documentary': 'Historical Documentary',
        'Modern Anuradhapura': 'Modern Anuradhapura',
      },
    },
    photos: {
      kicker: 'Visual Monograph',
      heading: 'Curated Photography Gallery',
      description:
        'Real archival and contemporary photographs spanning Anuradhapura’s stupas, shrines, carved archaeology, mirror lakes, sunsets, wildlife, and modern town life.',
      categories: {
        All: 'All',
        Stupas: 'Stupas',
        Temples: 'Temples',
        'Sacred Places': 'Sacred Places',
        'Ancient Ruins': 'Ancient Ruins',
        Lakes: 'Lakes',
        Sunsets: 'Sunsets',
        Wildlife: 'Wildlife',
        'Traditional Culture': 'Traditional Culture',
        'Archaeological Sites': 'Archaeological Sites',
        'Modern Anuradhapura': 'Modern Anuradhapura',
      },
    },
    contact: {
      createdByLabel: 'WEBSITE CREATED BY',
      creatorName: 'RUSIRU THANUJA',
      creatorQuote:
        'Designed and Developed with Passion to Showcase the Ancient Heritage of Sri Lanka.',
      connectWhatsApp: 'Connect on WhatsApp',
      sendProjectInquiry: 'Send Project Inquiry',
      directContactKicker: 'Direct Contact',
      inquiryHeading: 'Heritage & Development Inquiries',
      inquiryDescription:
        'Interested in custom tourism platforms, cultural digital museums, or heritage web engineering? Reach out directly via WhatsApp or the inquiry form.',
      chatVia: 'Chat via wa.me/94707380188',
      preparedTitle: 'Inquiry Prepared',
      preparedDesc: (name) =>
        `Thank you, ${name}. You can also send this message directly via WhatsApp for an immediate response from Rusiru Thanuja.`,
      openWhatsApp: 'Open in WhatsApp',
      sendAnother: 'Send Another Note',
      nameLabel: 'Your Name',
      namePlaceholder: 'Full name',
      emailLabel: 'Email Address',
      emailPlaceholder: 'you@example.com',
      messageLabel: 'Message',
      messagePlaceholder: 'Share your message or project inquiry...',
      sendInquiryButton: 'Send Inquiry',
      validationMissing: 'Please complete your name, email address, and inquiry message.',
      validationEmail: 'Please enter a valid email address.',
      notifyPrepared: (name) => `Thank you, ${name}. Your inquiry for Rusiru Thanuja is ready.`,
      footerCopyright: 'Anuradhapura Digital Heritage Archive · Created by',
      footerCreator: 'Rusiru Thanuja',
      footerTagline: 'ශ්‍රී ලංකාවේ පළමු මහා අගනුවර',
      whatsAppButton: 'WhatsApp',
    },
    toasts: {
      darkMode: 'Switched to Dark Exhibition Mode.',
      lightMode: 'Switched to Light Stone Mode.',
      langSwitchedSi: 'භාෂාව සිංහලට මාරු කරන ලදී.',
      langSwitchedEn: 'Language switched to English.',
      soundEnabled: 'Keyboard typing sound enabled.',
      soundDisabled: 'Keyboard typing sound muted.',
    },
    music: {
      title: 'Background Music',
      trackLabel: 'Gajaga Wannama · YouTube',
      play: 'Play Music',
      pause: 'Pause Music',
      mute: 'Mute',
      unmute: 'Unmute',
      volume: 'Volume',
      enableButton: 'Enable Background Music | පසුබිම් සංගීතය ක්‍රියාත්මක කරන්න',
      resumeButton: 'Resume Music',
      statusLoading: 'Connecting YouTube audio…',
      statusPlaying: 'Playing continuously',
      statusPaused: 'Paused',
      statusMuted: 'Muted',
      statusBlocked: 'Browser paused autoplay',
      statusInterrupted: 'Audio interrupted',
      statusUnavailable: 'YouTube track unavailable',
      unavailableEmbedDisabled:
        'Embedded playback is disabled by the owner for this YouTube track (no substitute music will be played).',
      unavailableNotFound:
        'The selected YouTube track is currently unavailable or private.',
      unavailableNetwork:
        'Unable to connect to the YouTube player right now.',
      unavailableGeneric:
        'YouTube playback failed for the selected track.',
      openOnYouTube: 'Open on YouTube',
      retry: 'Retry',
      toggleOnOff: 'Music ON / OFF',
    },
  },
  si: {
    nav: {
      brandTitle: 'අනුරාධපුරය',
      heritageIndex: 'උරුම සුචිය',
      navigationAria: 'ප්‍රධාන උරුම සංචාලනය',
      openIndexAria: 'සම්පූර්ණ උරුම සුචිය විවෘත කරන්න',
      closeIndexAria: 'සංචාලන මෙනුව වසන්න',
      sacredCityIndex: 'පූජා නගර සුචිය',
      exhibitionTheme: 'ප්‍රදර්ශන තේමාව',
      darkMode: 'අඳුරු මාදිලිය',
      lightMode: 'ආලෝක මාදිලිය',
      languageLabel: 'භාෂාව',
      typingSoundLabel: 'යතුරු ලියන හඬ',
      typingSoundOn: 'හඬ සක්‍රීයයි',
      typingSoundOff: 'හඬ නිහඬයි',
      searchSectionsPlaceholder: 'ඕනෑම අංශයකට යන්න...',
      sinhalaMotto: 'ශ්‍රී ලංකාවේ පළමු මහා අගනුවර',
      directoryFooter: 'යුනෙස්කෝ ලෝක උරුම පූජා නගරය · උතුරු මැද පළාත, ශ්‍රී ලංකාව',
      dropdowns: {
        history: [
          { id: 'history', label: 'සම්පූර්ණ ඉතිහාසය' },
          { id: 'ancient-kings', label: 'පුරාණ රජවරු' },
          { id: 'monasteries', label: 'මහා විහාර සංකීර්ණ' },
          { id: 'archaeology', label: 'ශිලා පුරාවිද්‍යාව' },
        ],
        'sacred-places': [
          { id: 'sacred-places', label: 'සිද්ධස්ථාන 16 ම' },
          { id: 'stupas', label: 'මහා දාගැබ්' },
          { id: 'culture', label: 'බෞද්ධ උරුමය' },
          { id: 'video-gallery', label: 'වීඩියෝ එකතුව' },
        ],
      },
    },
    loader: {
      subtitle: 'ශ්‍රී ලංකාවේ පළමු මහා අගනුවර',
      title: 'අනුරාධපුරය',
      preparing: 'පෞරාණික උරුම ලේඛනාගාරය සූදානම් වෙමින් පවතී',
    },
    hero: {
      welcomePrimary: 'අනුරාධපුරයට සාදරයෙන් පිළිගනිමු',
      welcomeSecondary: 'Welcome to Anuradhapura',
      sinhalaLine: 'THE FIRST GREAT CAPITAL OF SRI LANKA',
      title: 'අනුරාධපුරය',
      subtitle: 'ශ්‍රී ලංකාවේ පළමු මහා අගනුවර',
      subtitleSecondary: 'THE FIRST GREAT CAPITAL OF SRI LANKA',
      motto: 'පුරාණ ශිෂ්ටාචාරයක අසමසම මහිමය හඳුනාගන්න',
      exploreCta: 'අනුරාධපුරය ගවේෂණය කරන්න',
      discoverCta: 'අපේ උරුමය හඳුනාගන්න',
      scrollPrompt: 'ගවේෂණය සඳහා පහළට යන්න',
    },
    documentary: {
      kicker: 'අන්තර්ක්‍රියාකාරී ඓතිහාසික වාර්තා වැඩසටහන',
      heading: 'අකුරින් හා ඡායාරූපයෙන් දිගහැරෙන ජීවමාන වංශකතාව',
      description:
        'අනුරාධපුරයේ පූජනීය සිද්ධස්ථාන, ශ්‍රේෂ්ඨ නරපතියන්, වාරි කර්මාන්ත විශ්මය සහ බෞද්ධ සංස්කෘතිය සැබෑ ඓතිහාසික ඡායාරූප සමඟ සමමුහුර්තව අත්විඳින්න.',
      chapterPrefix: 'පරිච්ඡේදය',
      exploreRelatedSite: 'අදාළ අංශයට යන්න',
      playSequence: 'ස්වයංක්‍රීය කතා පෙළ',
      pauseSequence: 'කතා පෙළ නවතන්න',
    },
    history: {
      kicker: 'වංශකතා හා පුරාවිද්‍යා කැණීම් වාර්තා',
      heading: 'පුරාණ අනුරාධපුරයේ සම්පූර්ණ ඉතිහාසය',
      description:
        'මල්වතු ඔය අසබඩ යකඩ යුගයේ ජනාවාසවල සිට යුනෙස්කෝ ලෝක උරුම සංරක්ෂණය දක්වා මහාවංශ සාහිත්‍ය සාක්ෂි සහ විද්‍යාත්මක කාබන්-කාලනිර්ණ හා සෙල්ලිපි පුරාවිද්‍යා සාක්ෂි සංසන්දනාත්මකව ගවේෂණය කරන්න.',
      metrics: [
        { value: 1400, suffix: '+', label: 'රාජධානි අගනුවර වසර', detail: 'ක්‍රි.පූ. 4 – ක්‍රි.ව. 10 සියවස' },
        { value: 2300, suffix: '+', label: 'ශ්‍රී මහා බෝධි වංශය', detail: 'ලොව පැරණිතම ලිඛිත වෘක්ෂය' },
        { value: 93, suffix: 'M', label: 'ජේතවනාරාම ගඩොල් සංඛ්‍යාව', detail: 'පුරාණ ලෝකයේ උසම ගඩොල් ස්ථූපය' },
        { value: 87, suffix: ' km', label: 'යෝධ ඇළ (ජය ගඟ)', detail: 'කි.මී. කට සෙ.මී. 10–17 බැස්ම' },
      ],
      filters: [
        { id: 'both', label: 'ද්විත්ව වාර්තාව' },
        { id: 'mahavamsa', label: 'මහාවංශ සම්ප්‍රදාය' },
        { id: 'archaeology', label: 'පුරාවිද්‍යා සාක්ෂි' },
      ],
      keyFiguresLabel: 'ප්‍රධාන චරිත:',
      mahavamsaHeading: 'මහාවංශ ඓතිහාසික සම්ප්‍රදාය',
      archaeologyHeading: 'පුරාවිද්‍යා හා ශිලාලේඛන සාක්ෂි',
      figPrefix: 'රූපය',
    },
    sacred: {
      kicker: 'පූජනීය ස්ථාන දහසය',
      heading: 'අනුරාධපුරයේ පූජනීය සිද්ධස්ථාන හා ස්මාරක',
      description:
        'අටමස්ථානය ඇතුළු සියලුම ප්‍රධාන සිද්ධස්ථාන, මහා දාගැබ්, පොකුණු සහ ශෛලමය විහාර 16 පිළිබඳ ගෘහනිර්මාණ විස්තර, ඉතිහාසය සහ වාර්තා වීඩියෝ ගවේෂණය කරන්න.',
      searchPlaceholder: 'ස්මාරකය හෝ යුගය අනුව සොයන්න...',
      noResults: 'ඔබගේ සෙවුමට ගැළපෙන පූජනීය ස්ථාන හමු නොවීය',
      showAllButton: 'සිද්ධස්ථාන 16 ම පෙන්වන්න',
      showingAllToast: 'අනුරාධපුරයේ පූජනීය ස්ථාන 16 ම පෙන්වයි.',
      copiedCoordsToast: (name, coords) => `${name} ස්ථානයේ GPS ඛණ්ඩාංක පිටපත් විය: ${coords}`,
      exploreButton: 'ගවේෂණය',
      categories: {
        All: 'සියල්ල',
        Atamasthana: 'අටමස්ථානය',
        Stupas: 'දාගැබ්',
        'Monasteries & Baths': 'ආරාම හා පොකුණු',
        'Rock & Royal': 'ගල් විහාර හා ප්‍රතිමා',
      },
      stupasKicker: 'දැවැන්ත ගඩොල් හා හුණු බදාම තාක්ෂණය',
      stupasHeading: 'අනුරාධපුරයේ මහා දාගැබ්',
      stupasDescription:
        'ක්‍රි.පූ. 3 වැනි සියවසේ ධාන්‍යාකාර ථූපාරාමයේ සිට මීටර් 122 ක් උසට ඉදිවූ ජේතවනාරාමය දක්වා හෙළ ස්ථූප නිර්මාණ ශිල්පය පිරික්සන්න.',
      tableHeaders: {
        stupa: 'දාගැබ',
        era: 'යුගය',
        dimensions: 'මිනුම්',
        location: 'පිහිටීම',
        dossier: 'විස්තර',
      },
      openDossier: 'විස්තර බලන්න',
    },
    sacredModal: {
      siteLabel: (order) => `ස්ථාන 16 න් ${String(order).padStart(2, '0')}`,
      atamasthanaLabel: 'අටමස්ථාන පූජා භූමිය',
      locationLabel: 'පිහිටීම',
      coordinatesLabel: 'භූගෝලීය ඛණ්ඩාංක',
      scaleLabel: 'ප්‍රමාණය හා හැඩය',
      historicalBg: 'ඓතිහාසික පසුබිම',
      architectureEng: 'ගෘහනිර්මාණ ශිල්පය හා ඉංජිනේරු තාක්ෂණය',
      notableFacts: 'වැදගත් ඓතිහාසික තොරතුරු',
      relatedFilmPrefix: 'අදාළ වාර්තා දසුන:',
      closeAria: 'විස්තර කවුළුව වසන්න',
      copyAria: 'GPS ඛණ්ඩාංක පිටපත් කරන්න',
    },
    kings: {
      kicker: 'රාජ පරම්පරාව · ක්‍රි.පූ. 4 වැනි සියවස – ක්‍රි.ව. 4 වැනි සියවස',
      heading: 'අනුරාධපුරයේ පුරාණ රජවරු',
      description:
        'ප්‍රාකාරවත් අගනුවර පිහිටුවා, සම්බුද්ධ ශාසනය පිළිගෙන, ලක්දිව එක්සත් කොට දැවැන්ත වෙහෙර විහාර හා වැව් අමුණු තැනූ දූරදර්ශී මහරජවරුන් හඳුනාගන්න. පහත දැක්වෙන රාජ ප්‍රතිමා සියල්ල කලාත්මක ඓතිහාසික ප්‍රතිනිර්මාණ වේ.',
      achievementsHeading: 'ඓතිහාසික ජයග්‍රහණ',
      constructionsHeading: 'ප්‍රධාන ඉදිකිරීම්',
      chronicleHeading: 'වංශකතා සටහන',
    },
    irrigation: {
      kicker: 'පුරාණ හෙළ වාරි ශිෂ්ටාචාරය',
      heading: 'වැව්, ඇළ මාර්ග හා ජල ඉංජිනේරු විද්‍යාව',
      description:
        'ශ්‍රී ලංකාවේ වියළි කලාපයේ සෘතුමය වර්ෂාව උපරිමයෙන් සුරැකීම සඳහා පුරාණ නරපතියෝ එකිනෙකට සම්බන්ධ වැව් පද්ධති, සියුම් බැස්මක් සහිත ඇළ මාර්ග සහ බිසෝකොටු සොරොව් ඉදි කළහ.',
      schematicKicker: 'අන්තර්ක්‍රියාකාරී වාරි තාක්ෂණ සැලැස්ම',
      schematicHeading: 'පුරාණ වැවක හා බිසෝකොටුවක ව්‍යුහය',
      schematicNote:
        '19 වැනි සියවසේ බ්‍රිතාන්‍ය වාරි ඉංජිනේරුවන් පවා බිසෝකොටුවේ ජල පීඩන පාලන ක්‍රමවේදය ගැන මවිතයට පත් වූ අතර එම මූලධර්ම නවීන ජලාශ ප්‍රතිසංස්කරණ සඳහා යොදා ගත්හ.',
      svgLabels: {
        reservoirWater: 'වැව් දිය කඳ',
        clayBund: 'මැටි වැව් බැම්ම',
        bisokotuwa: 'බිසෝකොටුව',
        outflowCanal: 'යෝධ ඇළ පිටවාන',
      },
      parts: [
        {
          id: 'bund',
          buttonLabel: 'වැව් බැම්ම හා රළපනාව',
          title: 'තද මැටි වැව් බැම්ම හා රළපනාව',
          summary:
            'මෝසම් සුළඟින් හටගන්නා ජල රළ පහරින් වැව් බැම්ම ආරක්ෂා කිරීම සඳහා දිය ගිලෙන පැත්ත කළුගල් කුට්ටිවලින් (රළපනාව) ශක්තිමත් කොට තනන ලද කිලෝමීටර් ගණනාවක් දිග පස් බැමි වේ.',
        },
        {
          id: 'bisokotuwa',
          buttonLabel: 'බිසෝකොටුව',
          title: 'බිසෝකොටුව (ශෛලමය ජල පීඩන පාලන කුටීරය)',
          summary:
            'ක්‍රි.පූ. 3 වැනි සියවස වන විට හෙළ ඉංජිනේරුවන් විසින් නිපදවන ලද මෙම ශෛලමය සිරස් කුටීරය මඟින් වැව් බැම්ම හරහා පිටවන අධික ජල පීඩනය සමනය කරයි—එය නවීන සොරොව් කුළුණුවල පූර්වගාමියා වේ.',
        },
        {
          id: 'yoda-ela',
          buttonLabel: 'යෝධ ඇළ බැස්ම',
          title: 'යෝධ ඇළ / ජය ගඟ සමෝච්ච ඇළ මාර්ගය',
          summary:
            'කලා වැව සිට තිසා වැව දක්වා කිලෝමීටර 87 ක් දුරට කිලෝමීටරයකට සෙන්ටිමීටර 10–17 ක අතිශය සියුම් බැස්මකින් යුතුව ඉදි කළ මෙම ඇළ ගම්මාන වැව් දුසිම් ගණනක් පෝෂණය කරයි.',
        },
      ],
    },
    monasteries: {
      kicker: 'මහා බෞද්ධ විශ්වවිද්‍යාල',
      heading: 'මහා විහාර හා භාවනා ආරණ්‍ය පරිශ්‍ර',
      description:
        'මහාවිහාරය, අභයගිරිය සහ ජේතවනාරාමය යන මහා නිකාය ත්‍රය දහස් ගණනක් වූ භික්ෂූන් වහන්සේලාට ධර්ම ශාස්ත්‍රීය අධ්‍යාපනය, පුස්තකාල සහ ආරෝග්‍යශාලා පහසුකම් සැපයීය.',
      highlightsHeading: 'ගෘහනිර්මාණ විශේෂතා',
      legacyHeading: 'ජාත්‍යන්තර ශාස්ත්‍රීය උරුමය',
      archKicker: 'ශිලාලේඛන, මූර්ති හා කැණීම්',
      archHeading: 'පුරාවිද්‍යාව හා ශෛලමය කලා නිර්මාණ',
      archDescription:
        'අනුරාධපුර යුගයේ අසමසම ගල් කැටයම් කලාව විදහාපාන සඳකඩ පහණ, මුරගල, බ්‍රාහ්මී සෙල්ලිපි, ගල් කණු සහ පධානඝර භාවනා වේදිකා පිරික්සන්න.',
      archSignificanceHeading: 'පුරාවිද්‍යාත්මක වැදගත්කම',
    },
    culture: {
      kicker: 'ජීවමාන ආධ්‍යාත්මික උරුමය',
      heading: 'සංස්කෘතිය හා බෞද්ධ උරුමය',
      description:
        'ලොව බොහෝ පුරාණ නගර නටබුන් බවට පත්ව අතහැර දමා තිබුණද, අනුරාධපුරය සියවස් ගණනාවක් පුරා ථෙරවාදී බෞද්ධ වන්දනාමාන හා පොසොන් සම්ප්‍රදායන්ගෙන් පණ ලබන ජීවමාන පූජා භූමියකි.',
      etiquetteTitle: 'පූජා භූමි ආචාර ධර්ම',
      etiquetteBody:
        'සියලුම සිද්ධස්ථාන වෙත පැමිණෙන සැදැහැවතුන් හා සංචාරකයන් උරහිස් හා දණහිස් ආවරණය වන සුදුසු සංවර ඇඳුමින් සැරසීම, වැලිමළුවට පිවිසීමේදී පාවහන් ගැලවීම සහ බුදු පිළිම වහන්සේලාට පිටුපා ඡායාරූප ගැනීමෙන් වැළකීම ගෞරවනීය සම්ප්‍රදායයි.',
      modernKicker: 'වර්තමාන රජරට',
      modernHeading: 'නූතන අනුරාධපුරය හා සංචාරක අත්දැකීම්',
      modernDescription:
        'අද අනුරාධපුරය නිස්කලංක පුරාවිද්‍යා උද්‍යාන, සුවපහසු නවාතැන්, ගැමි ආහාර සංස්කෘතිය සහ වනජීවී පරිසර පද්ධති සමඟ මනාව බැඳී පවතී.',
      practical: {
        seasonsLabel: 'සංචාරයට හොඳම කාලය',
        seasonsValue: 'ජනවාරි – අප්‍රේල් සහ ජූලි – සැප්තැම්බර් (පැහැදිලි වියළි උදෑසන); ජූනි පොසොන් පොහොය.',
        aroundLabel: 'ගමනාගමනය',
        aroundValue: 'වර්ග කි.මී. 40 ක පූජා නගරය පුරා උදෑසන බයිසිකල් සංචාර, ත්‍රිරෝද රථ හෝ මඟපෙන්වන ඇවිදීම්.',
        stayLabel: 'නවාතැන් පහසුකම්',
        stayValue: 'නුවර වැව අසබඩ නිස්කලංක නවාතැන්, විශ්‍රාම ශාලා සහ නව නගරයේ හෝටල්.',
        excursionsLabel: 'ආසන්න සංචාරක ස්ථාන',
        excursionsValue: 'මිහින්තලය (කි.මී. 13), රිටිගල ආරණ්‍යය (කි.මී. 42), කලා වැව සහ විල්පත්තු ජාතික උද්‍යානය.',
      },
      faqHeading: 'සංචාරක හා ඓතිහාසික ප්‍රශ්නාවලිය',
      pillars: [
        {
          title: 'මහින්දාගමනය (පොසොන් පුන් පොහොය)',
          body: 'සෑම ජූනි මාසයකම සුදු වතින් සැරසුණු සැදැහැවතුන් දසදහස් ගණනක් මිහින්තලාවට සහ අටමස්ථානයට රැස්වී අරහත් මිහිඳු හිමියන් දෙසූ අවිහිංසාව හා මෛත්‍රී ධර්මය සමරති.',
          image: '/media/photos/poson-festival.jpg',
        },
        {
          title: 'ජය ශ්‍රී මහා බෝධි තේවා චාරිත්‍ර',
          body: 'දිනපතා සිදු කෙරෙන පැන් පූජා, උදෑසන කිරි ආහාර පූජා සහ 2,300 වසරක් පැරණි බෝධි සෙවණේ භාවනා කිරීම ලක්දිව අඛණ්ඩ බෞද්ධ සංස්කෘතිය කියාපායි.',
          image: '/media/photos/bodhi-surroundings.jpg',
        },
        {
          title: 'පෝය දින අටසිල් සමාදන් වීම',
          body: 'පුර පසළොස්වක පොහෝ දිනවල රුවන්වැලි මහා සෑය සහ මහමෙව්නා උයනේ මැටි පහන් දල්වමින් පාලි ගාථා සජ්ඣායනා කරන උවැසි උවැසියෝ නිහඬ ශාන්තිය අත්විඳිති.',
          image: '/media/photos/ruwanwelisaya.jpg',
        },
      ],
      modernFacets: [
        {
          title: 'පූජා නගරය හා නව නගරයේ සමතුලිතතාව',
          detail:
            'තුරුලතා සෙවණැති මාවත්, ඓතිහාසික දුම්රිය පිවිසුම සහ සාමකාමී නිවාඩු නිකේතන මඟින් පුරාණ උරුම භූමිය නව නගරය සමඟ සම්බන්ධ වේ.',
          image: '/media/photos/railway-station.jpg',
        },
        {
          title: 'රජරට ගැමි ආහාර හා පොළ සංස්කෘතිය',
          detail:
            'නෙළුම් අල ව්‍යංජන, රතු කැකුළු බත්, වැව් මාළු, කිතුල් පැණි සහිත මී කිරි සහ ගැමි කුළුබඩු රසවිඳීමට අනුරාධපුරය කදිම තැනකි.',
          image: '/media/photos/rice-and-curry.jpg',
        },
        {
          title: 'වනජීවීන්, වැව් සහ ගැමි පරිසරය',
          detail:
            'දාගැබ්වලින් ඔබ්බට විහිදෙන පුරාණ වැව් පිටි ආශ්‍රිතව මුවන්, දියකාවන්, රිළවුන් සහ කලා වැව – විල්පත්තු වන අලි මංකඩ දැකගත හැකිය.',
          image: '/media/photos/sri-lanka-wildlife.jpg',
        },
      ],
      faqs: [
        {
          id: 'faq-circuit',
          question: 'පූජා නගරය හා අටමස්ථානය නැරඹීමට කොපමණ කාලයක් අවශ්‍යද?',
          answer:
            'අවම වශයෙන් සම්පූර්ණ දිනයක් වෙන් කරන්න — උදෑසන 6:00 ට පමණ ජය ශ්‍රී මහා බෝධිය සහ රුවන්වැලි මහා සෑයෙන් ආරම්භ කර ථූපාරාමය, අභයගිරිය, කුට්ටම් පොකුණ, සමාධි බුදු පිළිමය සහ ඉසුරුමුණිය හරහා සවස් වරුවේ සංචාරය නිම කිරීම වඩාත් සුදුසුය.',
        },
        {
          id: 'faq-etiquette',
          question: 'පූජනීය ස්ථානවලදී අනුගමනය කළ යුතු ඇඳුම් හා ආචාර ධර්ම මොනවාද?',
          answer:
            'උරහිස් සහ දණහිස් ආවරණය වන සංවර ඇඳුමින් සැරසී සිටිය යුතුය. වැලිමළුවට හා ගල් පියගැටපෙළට පිවිසීමේදී පාවහන් සහ හිස්වැසුම් ඉවත් කළ යුතු අතර බුදු පිළිම වහන්සේලාට පිටුපා ඡායාරූප ගැනීම සුදුසු නොවේ.',
        },
        {
          id: 'faq-chronicle',
          question: 'මහාවංශයේ දින වකවානු සහ පුරාවිද්‍යාත්මක දින වකවානු අතර ඇතැම් විට වෙනස්කම් පවතින්නේ ඇයි?',
          answer:
            'දීපවංශය සහ මහාවංශය බුද්ධ පරිනිර්වාණ වර්ෂ ක්‍රමය මත පදනම්ව රාජ වංශාවලිය සටහන් කරන අතර, පුරාවිද්‍යාව රේඩියෝ-කාබන් හා බ්‍රාහ්මී සෙල්ලිපි කාලනිර්ණ මත පදනම් වේ. මෙම වෙබ් අඩවියේ දෙපාර්ශවයේම තොරතුරු විනිවිදභාවයෙන් යුතුව ඉදිරිපත් කර ඇත.',
        },
        {
          id: 'faq-transport',
          question: 'කොළඹ හෝ මහනුවර සිට අනුරාධපුරයට ළඟා වන්නේ කෙසේද?',
          answer:
            'කොළඹ කොටුව සිට උතුරු දුම්රිය මාර්ගයේ සීඝ්‍රගාමී දුම්රිය මඟින් පැය 3.5 – 4.5 කින් අනුරාධපුර නව නගරයට පැමිණිය හැකි අතර කුරුණෑගල හෝ දඹුල්ල හරහා බස් රථ සේවාද නිරන්තරයෙන් ක්‍රියාත්මක වේ.',
        },
      ],
    },
    videos: {
      kicker: 'සිනමා හා වාර්තා චිත්‍රපට එකතුව',
      heading: 'සිනමාත්මක වීඩියෝ ගැලරිය',
      description:
        'ගුවන් දසුන්, පූජා භූමි, සාම්ප්‍රදායික හේවිසි නාද, පුරාණ ගල් කැටයම් සහ වැව් පරිසර පද්ධති රැගත් වාර්තා වීඩියෝ නරඹන්න.',
      categories: {
        All: 'සියල්ල',
        'Aerial Drone Films': 'ගුවන් දසුන්',
        'Sacred Places': 'පූජනීය ස්ථාන',
        'Ancient Architecture': 'පුරාණ ගෘහනිර්මාණ',
        'Ancient Kingdoms': 'පුරාණ රාජධානි',
        'Buddhist Heritage': 'බෞද්ධ උරුමය',
        'Ancient Irrigation': 'පුරාණ වාරි කර්මාන්ත',
        'Historical Documentary': 'ඓතිහාසික වාර්තා',
        'Modern Anuradhapura': 'නූතන අනුරාධපුරය',
      },
    },
    photos: {
      kicker: 'දෘශ්‍ය ඡායාරූප එකතුව',
      heading: 'තෝරාගත් ඡායාරූප ගැලරිය',
      description:
        'අනුරාධපුරයේ දාගැබ්, විහාර, සඳකඩ පහණ, වැව්, ඉර බැස යන දසුන්, වනජීවීන් සහ නූතන නගර ජීවිතය රැගත් සැබෑ ඡායාරූප.',
      categories: {
        All: 'සියල්ල',
        Stupas: 'දාගැබ්',
        Temples: 'විහාරස්ථාන',
        'Sacred Places': 'පූජනීය ස්ථාන',
        'Ancient Ruins': 'පුරාණ නටබුන්',
        Lakes: 'වැව් හා ජලාශ',
        Sunsets: 'හිරු බැස යන දසුන්',
        Wildlife: 'වනජීවීන්',
        'Traditional Culture': 'සාම්ප්‍රදායික සංස්කෘතිය',
        'Archaeological Sites': 'පුරාවිද්‍යා ස්ථාන',
        'Modern Anuradhapura': 'නූතන අනුරාධපුරය',
      },
    },
    contact: {
      createdByLabel: 'වෙබ් අඩවි නිර්මාණය',
      creatorName: 'රුසිරු තනුජ',
      creatorQuote:
        'ශ්‍රී ලංකාවේ පුරාණ උරුමය ලොවට ගෙන යාමේ උදාර අරමුණින් නිර්මාණය කර සංවර්ධනය කරන ලදී.',
      connectWhatsApp: 'WhatsApp හරහා සම්බන්ධ වන්න',
      sendProjectInquiry: 'ව්‍යාපෘති පණිවිඩයක් යවන්න',
      directContactKicker: 'සෘජු සම්බන්ධතා',
      inquiryHeading: 'උරුම හා වෙබ් සංවර්ධන විමසීම්',
      inquiryDescription:
        'සංචාරක වෙබ් අඩවි, සංස්කෘතික ඩිජිටල් කෞතුකාගාර හෝ නවීන වෙබ් නිර්මාණ සේවා සඳහා WhatsApp හෝ පහත පෝරමය මඟින් සෘජුව අමතන්න.',
      chatVia: 'wa.me/94707380188 හරහා කතා කරන්න',
      preparedTitle: 'පණිවිඩය සූදානම්',
      preparedDesc: (name) =>
        `ස්තුතියි ${name}. ක්ෂණික ප්‍රතිචාරයක් සඳහා ඔබට මෙම පණිවිඩය WhatsApp හරහා රුසිරු තනුජ වෙත සෘජුවම යැවිය හැකිය.`,
      openWhatsApp: 'WhatsApp වෙතින් යවන්න',
      sendAnother: 'තවත් පණිවිඩයක් යවන්න',
      nameLabel: 'ඔබගේ නම',
      namePlaceholder: 'සම්පූර්ණ නම',
      emailLabel: 'විද්‍යුත් තැපෑල',
      emailPlaceholder: 'you@example.com',
      messageLabel: 'පණිවිඩය',
      messagePlaceholder: 'ඔබගේ අදහස හෝ ව්‍යාපෘති විමසීම ලියන්න...',
      sendInquiryButton: 'පණිවිඩය යවන්න',
      validationMissing: 'කරුණාකර ඔබගේ නම, විද්‍යුත් තැපෑල සහ පණිවිඩය ඇතුළත් කරන්න.',
      validationEmail: 'කරුණාකර වලංගු විද්‍යුත් තැපැල් ලිපිනයක් ඇතුළත් කරන්න.',
      notifyPrepared: (name) => `ස්තුතියි ${name}. රුසිරු තනුජ වෙත ඔබගේ පණිවිඩය සූදානම් කර ඇත.`,
      footerCopyright: 'අනුරාධපුර ඩිජිටල් උරුම ලේඛනාගාරය · නිර්මාණය',
      footerCreator: 'රුසිරු තනුජ',
      footerTagline: 'ශ්‍රී ලංකාවේ පළමු මහා අගනුවර',
      whatsAppButton: 'WhatsApp',
    },
    toasts: {
      darkMode: 'අඳුරු ප්‍රදර්ශන මාදිලියට මාරු විය.',
      lightMode: 'ආලෝක ශෛලමය මාදිලියට මාරු විය.',
      langSwitchedSi: 'භාෂාව සිංහලට මාරු කරන ලදී.',
      langSwitchedEn: 'Language switched to English.',
      soundEnabled: 'යතුරු ලියන හඬ සක්‍රීය කරන ලදී.',
      soundDisabled: 'යතුරු ලියන හඬ නිහඬ කරන ලදී.',
    },
    music: {
      title: 'පසුබිම් සංගීතය',
      trackLabel: 'ගජගා වන්නම · YouTube',
      play: 'සංගීතය ක්‍රියාත්මක කරන්න',
      pause: 'විරාම කරන්න',
      mute: 'ශබ්දය නිහඬ කරන්න',
      unmute: 'ශබ්දය සක්‍රීය කරන්න',
      volume: 'ශබ්ද මට්ටම',
      enableButton: 'Enable Background Music | පසුබිම් සංගීතය ක්‍රියාත්මක කරන්න',
      resumeButton: 'නැවත වාදනය කරන්න',
      statusLoading: 'YouTube සංගීතය සම්බන්ධ වෙමින්…',
      statusPlaying: 'අඛණ්ඩව වාදනය වේ',
      statusPaused: 'විරාම කර ඇත',
      statusMuted: 'නිහඬ කර ඇත',
      statusBlocked: 'බ්‍රවුසරය ස්වයංක්‍රීය වාදනය අවහිර කළේය',
      statusInterrupted: 'ශ්‍රව්‍ය වාදනය බාධා විය',
      statusUnavailable: 'YouTube ගීතය වාදනය කළ නොහැක',
      unavailableEmbedDisabled:
        'හිමිකරු විසින් මෙම YouTube ගීතය වෙනත් අඩවිවල වාදනය කිරීම අක්‍රිය කර ඇත (වෙනත් ගීතයක් ආදේශ නොකෙරේ).',
      unavailableNotFound:
        'තෝරාගත් YouTube ගීතය දැනට ලබාගත නොහැක හෝ පෞද්ගලික කර ඇත.',
      unavailableNetwork:
        'දැනට YouTube ධාවකය සමඟ සම්බන්ධ විය නොහැක.',
      unavailableGeneric:
        'තෝරාගත් YouTube ගීතයේ වාදනය අසාර්ථක විය.',
      openOnYouTube: 'YouTube හි විවෘත කරන්න',
      retry: 'නැවත උත්සාහ කරන්න',
      toggleOnOff: 'සංගීතය ON / OFF',
    },
  },
};

export const NAV_LABELS_SI: Record<string, string> = {
  home: 'මුල් පිටුව',
  history: 'ඉතිහාසය',
  'ancient-kings': 'පුරාණ රජවරු',
  'sacred-places': 'පූජනීය ස්ථාන',
  stupas: 'දාගැබ්',
  monasteries: 'ආරාම',
  'ancient-irrigation': 'වාරි කර්මාන්ත',
  archaeology: 'පුරාවිද්‍යාව',
  culture: 'සංස්කෘතිය',
  'video-gallery': 'වීඩියෝ එකතුව',
  'photo-gallery': 'ඡායාරූප එකතුව',
  'modern-anuradhapura': 'නූතන අනුරාධපුරය',
  'about-developer': 'නිර්මාතෘ ගැන',
  contact: 'අමතන්න',
};

export interface TimelineSi {
  eraLabel: string;
  dateRange: string;
  title: string;
  subtitle: string;
  mahavamsaAccount: string;
  archaeologicalEvidence: string;
  keyFigures: string[];
  imageCaption: string;
}

export const TIMELINE_SI: Record<string, TimelineSi> = {
  'early-citadel': {
    eraLabel: 'පූර්ව නාගරික යුගය',
    dateRange: 'ක්‍රි.පූ. 900 – 450 පමණ',
    title: 'මල්වතු ඔය අසබඩ මුල්ම ජනාවාස',
    subtitle: 'අනුරාධපුර ඇතුළු නුවර යට ඇති යකඩ යුගයේ පදනම',
    mahavamsaAccount:
      'විජය කුමරුගේ ඇමතිවරයෙකු වූ අනුරාධ විසින් කදම්බ නදිය (මල්වතු ඔය) අසබඩ අනුරාධග්‍රාමය පිහිටුවූ බව මහාවංශය හා දීපවංශය සඳහන් කරයි.',
    archaeologicalEvidence:
      'ආචාර්ය සිරාන් දැරණියගල මහතාගේ මූලිකත්වයෙන් සිදු කළ ඇතුළු නුවර කැණීම්වලින් ක්‍රි.පූ. 900 දක්වා දිවෙන යකඩ යුගයේ ජනාවාස, කළු-රතු මැටි බඳුන් සහ දකුණු ආසියාවේ පැරණිතම බ්‍රාහ්මී අක්ෂර සහිත මැටි බඳුන් කැබලි සොයාගෙන ඇත.',
    keyFigures: ['අනුරාධ ඇමතිවරයා', 'මුල් වියළි කලාපීය ජනාවාසිකයන්'],
    imageCaption: 'පුරාණ ඇතුළු නුවර අසල පිහිටි බසවක්කුලම (අභය වැව).',
  },
  pandukabhaya: {
    eraLabel: 'රාජකීය අගනුවර පිහිටුවීම',
    dateRange: 'ක්‍රි.පූ. 437 – 367 (වංශකතා)',
    title: 'පණ්ඩුකාභය රජතුමා හා නගර නිර්මාණය',
    subtitle: 'ශ්‍රී ලංකාවේ ප්‍රථම සැලසුම්ගත අගනුවර',
    mahavamsaAccount:
      'පණ්ඩුකාභය රජතුමා අනුරාධග්‍රාමය ප්‍රධාන දොරටු හතරක්, ආරෝග්‍යශාලා, සනීපාරක්ෂක පද්ධති, වෙළඳ කලාප සහ අභය වැව (බසවක්කුලම) සහිත සැලසුම්ගත අගනුවරක් බවට පත් කළේය.',
    archaeologicalEvidence:
      'ඇතුළු නුවර කැණීම්වලින් ක්‍රි.පූ. 4–3 සියවස්වලට අයත් ප්‍රාකාර බැමි, සැලසුම් කළ මාර්ග පද්ධති, යකඩ උණුකරන වැඩපළවල් සහ පැරණි වැව් බැමි තාක්ෂණය තහවුරු වී ඇත.',
    keyFigures: ['පණ්ඩුකාභය මහරජතුමා'],
    imageCaption: 'මුල් නගර සැලැස්ම සමඟ පණ්ඩුකාභය රජතුමාගේ කලාත්මක ප්‍රතිනිර්මාණය.',
  },
  'devanampiya-tissa': {
    eraLabel: 'මහින්දාගමනය',
    dateRange: 'ක්‍රි.පූ. 250 – 210 පමණ',
    title: 'දෙවනපෑතිස් රජතුමා හා අරහත් මිහිඳු හිමි',
    subtitle: 'මිහින්තලයේදී පොසොන් පෝදා ඇතිවූ ආධ්‍යාත්මික පරිවර්තනය',
    mahavamsaAccount:
      'මෞර්ය අධිරාජ්‍යයා වූ අශෝක රජුගේ සමකාලීනයෙකු වූ දෙවනපෑතිස් රජතුමාට පොසොන් පුන් පොහෝ දින මිහින්තලයේදී මිහිඳු මහරහතන් වහන්සේ චුල්ලහත්ථිපදෝපම සූත්‍රය දේශනා කර බුදු දහම ලක්දිව ස්ථාපිත කළහ.',
    archaeologicalEvidence:
      'මිහින්තලය, වෙස්සගිරිය හා රිටිගල පිහිටි ක්‍රි.පූ. 3–2 සියවස්වල බ්‍රාහ්මී ලෙන් ලිපි මඟින් සංඝයා වහන්සේට ලෙන් පූජා කළ බවට පුරාවිද්‍යාත්මක සාක්ෂි සපයයි.',
    keyFigures: ['දෙවනපෑතිස් රජතුමා', 'මිහිඳු මහරහතන් වහන්සේ', 'ධර්මාශෝක අධිරාජ්‍යයා'],
    imageCaption: 'දෙවනපෑතිස් රජුට මිහිඳු හිමියන් මුණගැසුණු මිහින්තලා පූජා භූමිය.',
  },
  'sanghamitta-bodhi': {
    eraLabel: 'ජීවමාන පූජනීය පරම්පරාව',
    dateRange: 'ක්‍රි.පූ. 249 / 288 පමණ',
    title: 'සංඝමිත්තා තෙරණිය හා ජය ශ්‍රී මහා බෝධිය',
    subtitle: 'මිනිස් අතින් රෝපණය කළ ලොව පැරණිතම ජීවමාන වෘක්ෂය',
    mahavamsaAccount:
      'සංඝමිත්තා මහරහත් තෙරණිය බුද්ධගයාවෙන් දක්ෂිණ ශාඛාව රැගෙන දඹකොළ පටුන හරහා අනුරාධපුරයට වැඩම කරවා මහමෙව්නා උයනේ රෝපණය කිරීමත් සමඟ මෙරට භික්ෂුණී ශාසනයද ආරම්භ විය.',
    archaeologicalEvidence:
      'වසර දෙදහසක් පුරා රජවරුන් විසින් ඉදිකළ බෝධි ප්‍රාකාර සහ ථූපාරාමය ආශ්‍රිත ස්මාරක මඟින් අඛණ්ඩ රැකවරණය තහවුරු වේ.',
    keyFigures: ['සංඝමිත්තා තෙරණියන් වහන්සේ', 'දෙවනපෑතිස් රජතුමා'],
    imageCaption: 'මහමෙව්නා උයනේ පිහිටි ජය ශ්‍රී මහා බෝධි මළුව.',
  },
  dutugemunu: {
    eraLabel: 'මහා ගෘහනිර්මාණ ස්වර්ණමය යුගය',
    dateRange: 'ක්‍රි.පූ. 161 – 137',
    title: 'දුටුගැමුණු මහරජතුමා හා රුවන්වැලි මහා සෑය',
    subtitle: 'ලක්දිව එක්සේසත් කිරීම හා ලෝවාමහාපාය ගොඩනැඟීම',
    mahavamsaAccount:
      'රුහුණෙන් පැමිණ දිවයින එක්සත් කළ දුටුගැමුණු මහරජතුමා මිරිසවැටිය, මහල් නවයකින් යුත් ලෝවාමහාපාය සහ මහා ථූපය (රුවන්වැලි මහා සෑය) ඉදි කළ අතර සද්ධාතිස්ස රජතුමා එහි කොත් පැළඳවීම නිම කළේය.',
    archaeologicalEvidence:
      'ගල් කණු 1,600 කින් යුත් ලෝවාමහාපාය, විශාල ගඩොල් පදනම් සහ "ගමණි අභය" නම සඳහන් බ්‍රාහ්මී සෙල්ලිපි මේ යුගය තහවුරු කරයි.',
    keyFigures: ['දුටුගැමුණු මහරජතුමා', 'සද්ධාතිස්ස රජතුමා'],
    imageCaption: 'මහමෙව්නා පරිශ්‍රය අබිබවා නැඟී සිටින රුවන්වැලි මහා සෑය.',
  },
  valagamba: {
    eraLabel: 'ත්‍රිපිටක ග්‍රන්ථාරූඪ කිරීම',
    dateRange: 'ක්‍රි.පූ. 103 සහ ක්‍රි.පූ. 89 – 77',
    title: 'වළගම්බා රජතුමා, අභයගිරිය හා පාලි ත්‍රිපිටකය',
    subtitle: 'මුඛ පරම්පරාගත ධර්මය පුස්කොළ පොත්වල ලියා තැබීම',
    mahavamsaAccount:
      'සොළී ආක්‍රමණ හේතුවෙන් වසර 14 ක් සැඟව සිට නැවත රාජ්‍යත්වය ලබාගත් වළගම්බා රජතුමා අභයගිරි විහාරය පිහිටුවූ අතර එතුමාගේ කාලයේ අලුවිහාරයේදී ත්‍රිපිටකය ග්‍රන්ථාරූඪ කෙරිණි.',
    archaeologicalEvidence:
      'අභයගිරි විහාර සංකීර්ණය ක්‍රි.ව. 5 වැනි සියවස වන විට චීන ජාතික ෆාහියන් හිමියන් පවා වැඩ විසූ ජාත්‍යන්තර බෞද්ධ විශ්වවිද්‍යාලයක් බවට පත්ව තිබුණි.',
    keyFigures: ['වළගම්බා රජතුමා', 'මහාවිහාර හා අභයගිරි මහ සඟරුවන'],
    imageCaption: 'ජාත්‍යන්තර අභයගිරි විහාර සංකීර්ණයේ හදවත බඳු අභයගිරි දාගැබ.',
  },
  'vasabha-mahasena': {
    eraLabel: 'වාරි අධිරාජ්‍යය හා ගඩොල් නිර්මාණ',
    dateRange: 'ක්‍රි.ව. 67 – 303',
    title: 'වසභ හා මහසෙන් රජවරු: මහා වැව් හා ජේතවනාරාමය',
    subtitle: 'දැවැන්ත ජලාශ සහ පුරාණ ලෝකයේ උසම ගඩොල් ඉදිකිරීම',
    mahavamsaAccount:
      'වසභ රජතුමා වැව් 11 ක් හා ඇළ මාර්ග 12 ක් ඉදි කළ අතර, මහසෙන් රජතුමා මින්නේරිය වැව ඇතුළු වැව් 16 ක් සහ ජේතවනාරාම මහා ස්ථූපය ඉදි කළේය.',
    archaeologicalEvidence:
      'මුලින් මීටර් 122 ක් උසැති ජේතවනාරාමය ගඩොල් මිලියන 93.3 කින් ඉදි කර ඇති අතර පැරණි බිසෝකොටු සොරොව් මඟින් අධිතාක්ෂණික ජල පීඩන පාලනය තහවුරු වේ.',
    keyFigures: ['වසභ රජතුමා', 'මහසෙන් රජතුමා'],
    imageCaption: 'මහසෙන් රජතුමාගේ අසමසම ඉදිකිරීමක් වන ජේතවනාරාම ස්ථූපය.',
  },
  'decline-unesco': {
    eraLabel: 'පොළොන්නරු සංක්‍රාන්තිය හා ලෝක උරුමය',
    dateRange: 'ක්‍රි.ව. 993 – වර්තමානය',
    title: 'පොළොන්නරුවට සංක්‍රමණය හා නූතන යුනෙස්කෝ සංරක්ෂණය',
    subtitle: 'වනගත නටබුන් යුගයේ සිට ජීවමාන ලෝක උරුම පූජා නගරය දක්වා',
    mahavamsaAccount:
      'ක්‍රි.ව. 993 චෝල ආක්‍රමණවලින් පසු රාජධානිය පොළොන්නරුවට ගෙන ගියද පරාක්‍රමබාහු වැනි රජවරු අනුරාධපුර ස්මාරක ප්‍රතිසංස්කරණය කළහ.',
    archaeologicalEvidence:
      '1890 දශකයේ එච්.සී.පී. බෙල් මහතාගේ කැණීම්වලින් ඇරඹුණු සංරක්ෂණ කටයුතු හා 1982 යුනෙස්කෝ ලෝක උරුම නාමකරණය මඟින් අනුරාධපුරය අද සුරක්ෂිතව පවතී.',
    keyFigures: ['එච්.සී.පී. බෙල්', 'පුරාවිද්‍යා දෙපාර්තමේන්තුව', 'යුනෙස්කෝ (1982)'],
    imageCaption: 'සංරක්ෂිත පූජා නගරයේ තිසා වැව හා රුවන්වැලි මහා සෑය.',
  },
};

export interface SacredSi {
  name: string;
  subtitle: string;
  era: string;
  location: string;
  historicalBackground: string;
  architectureInfo: string;
  facts: string[];
  relatedVideoTitle: string;
  dimensions?: string;
}

export const SACRED_SI: Record<string, SacredSi> = {
  'sri-maha-bodhi': {
    name: 'ජය ශ්‍රී මහා බෝධිය',
    subtitle: 'ගෞතම බුදුරජාණන් වහන්සේ බුද්ධත්වය ලැබූ බෝධියේ දක්ෂිණ ශාඛාව',
    era: 'ක්‍රි.පූ. 288 (සාම්ප්‍රදායික)',
    location: 'මහමෙව්නා උයන, පූජා නගරය',
    historicalBackground:
      'දෙවනපෑතිස් රජුගේ සමයේදී සංඝමිත්තා මහරහත් තෙරණිය විසින් බුද්ධගයාවෙන් වැඩමවන ලද මෙම පූජනීය බෝධි රාජයාණන් වහන්සේ වසර 2,300 කට අධික කාලයක් අඛණ්ඩව පූජෝපහාර ලබන ලොව පැරණිතම වාර්තාගත වෘක්ෂයයි.',
    architectureInfo:
      'මහල් තුනකින් යුත් ශෛලමය මළු මත රන්වැට, ගල් ප්‍රාකාර සහ මකර තොරණින් සමන්විතව ආරක්ෂා කර ඇත.',
    facts: [
      'අටමස්ථානයේ ප්‍රධානතම ජීවමාන පූජනීය ස්ථානයයි.',
      'කීර්ති ශ්‍රී රාජසිංහ වැනි පසුකාලීන රජවරුන් විසින්ද ආරක්ෂක ප්‍රාකාර ඉදි කරන ලදී.',
      'රාජධානිය දකුණට සංක්‍රමණය වූ පසුවද අඛණ්ඩව වන්දනාවට පාත්‍ර විය.',
    ],
    relatedVideoTitle: 'ජය ශ්‍රී මහා බෝධි පූජා භූමියේ දසුන්',
    dimensions: 'උස් වූ තෙමහල් පූජනීය බෝධි මළුව',
  },
  ruwanwelisaya: {
    name: 'රුවන්වැලි මහා සෑය',
    subtitle: 'දුටුගැමුණු මහරජතුමාගේ මහා ථූපය',
    era: 'ක්‍රි.පූ. 140 පමණ',
    location: 'ජය ශ්‍රී මහා බෝධියට උතුරින්, මහාවිහාර පරිශ්‍රය',
    historicalBackground:
      'දුටුගැමුණු මහරජතුමා විසින් ආරම්භ කර සද්ධාතිස්ස රජතුමා විසින් නිම කරවන ලද රුවන්වැලි මහා සෑයේ වැඩිම සර්වඥ ධාතු ප්‍රමාණයක් නිදන් කර ඇතැයි සැලකේ.',
    architectureInfo:
      'අඩි 338 (මීටර් 103) ක් උසැති බුබ්බුලාකාර දාගැබක් වන අතර ඇත් රූප සිය ගණනකින් සැදුම්ලත් ඇත් පවුර මත ඉදි කර ඇත.',
    facts: [
      'පාලි වංශකතාවල "මහා ථූපය" සහ "ස්වර්ණමාලී මහා චෛත්‍යය" ලෙස හැඳින්වේ.',
      '19-20 සියවස්වලදී සුදු හුණු පිරියම් කර චූඩාමාණික්‍යය සහිතව ප්‍රතිසංස්කරණය කෙරිණි.',
      'පොසොන් හා වෙසක් පෝය දිනවල ලක්ෂ සංඛ්‍යාත බැතිමතුන්ගේ වන්දනාවට පාත්‍ර වේ.',
    ],
    relatedVideoTitle: 'රුවන්වැලි මහා සෑයේ දසුන්',
    dimensions: 'උස: මීටර් ~103 · වටප්‍රමාණය: මීටර් ~290',
  },
  jetavanaramaya: {
    name: 'ජේතවනාරාමය',
    subtitle: 'පුරාණ ලෝකයේ උසම ගඩොල් ස්මාරකය',
    era: 'ක්‍රි.ව. 276 – 303',
    location: 'නන්දන උයන, නැගෙනහිර පූජා නගරය',
    historicalBackground:
      'මහසෙන් රජතුමා විසින් බුදුරජාණන් වහන්සේගේ පටී ධාතූන් වහන්සේ නිදන් කරමින් නන්දන උයනේදී ඉදි කරන ලදී.',
    architectureInfo:
      'මුලින් මීටර් 122 ක් උසින් යුතුව පිළිස්සූ ගඩොල් මිලියන 93.3 කින් ඉදි කළ අතර මීටර් 8 කට වඩා උස කළුගල් වාහල්කඩ උළුවහු සහිතය.',
    facts: [
      'මිනිස් ඉතිහාසයේ ගඩොලින් ඉදි කළ විශාලතම ස්ථූපයයි (වර්තමාන උස මීටර් ~71).',
      'පුරාණ ලෝකයේ උසම ඉදිකිරීම් අතර ගීසා මහා පිරමීඩවලට පමණක් දෙවැනි විය.',
      'යුනෙස්කෝ සහ මධ්‍යම සංස්කෘතික අරමුදල මඟින් සාර්ථකව සංරක්ෂණය කර ඇත.',
    ],
    relatedVideoTitle: 'මහා දාගැබ් ගුවන් දසුන්',
    dimensions: 'මුල් උස: ~122m · වත්මන් උස: ~71m · විෂ්කම්භය: ~113m',
  },
  'abhayagiri-dagoba': {
    name: 'අභයගිරි දාගැබ',
    subtitle: 'ජාත්‍යන්තර බෞද්ධ විශ්වවිද්‍යාලයේ කේන්ද්‍රස්ථානය',
    era: 'ක්‍රි.පූ. 89 – 77',
    location: 'උතුරු ආරාම කලාපය, අනුරාධපුරය',
    historicalBackground:
      'වළගම්බා රජතුමා විසින් පිහිටුවා පළමුවන ගජබාහු රජු විසින් විශාල කරන ලද අභයගිරිය ථෙරවාදී හා මහායාන විද්වතුන් හමුවූ ජාත්‍යන්තර අධ්‍යාපන මධ්‍යස්ථානයක් විය.',
    architectureInfo:
      'මීටර් 75 ක් පමණ උස ගඩොල් දාගැබක් වන අතර කල්පලතා හා ඇත් රූප කැටයම් කළ වාහල්කඩවලින් සමන්විතය.',
    facts: [
      'ක්‍රි.ව. 410 දී චීන භික්ෂු ෆාහියන් හිමියන් මෙහි භික්ෂූන් 5,000 ක් වැඩ සිටි බව වාර්තා කළහ.',
      'හෙක්ටයාර 200 කට අධික පුරාණ ආරාම නටබුන් වලින් වටවී ඇත.',
      'විශිෂ්ට සඳකඩ පහණ හා බෝධිසත්ව ප්‍රතිමා රැසක් මෙම කලාපයෙන් හමුවී ඇත.',
    ],
    relatedVideoTitle: 'අභයගිරිය හා උතුරු පූජා භූමිය',
    dimensions: 'මුල් උස: ~107m · වත්මන් උස: ~75m',
  },
  thuparamaya: {
    name: 'ථූපාරාමය',
    subtitle: 'ශ්‍රී ලංකාවේ ප්‍රථම ඓතිහාසික දාගැබ',
    era: 'ක්‍රි.පූ. 3 වැනි සියවස',
    location: 'රුවන්වැලි සෑයට උතුරින්, මහමෙව්නා උයන',
    historicalBackground:
      'මහින්දාගමනයෙන් පසු දෙවනපෑතිස් රජතුමා විසින් බුදුරජාණන් වහන්සේගේ දකුණු අකු ධාතුව නිදන් කොට ඉදි කළ ප්‍රථම දාගැබයි.',
    architectureInfo:
      'ඒකකේන්ද්‍රීය ගල් කණු පේළි හතරකින් වටවූ සුවිශේෂී වටදාගෙය සැලැස්මකින් යුත් ඝණ්ටාකාර දාගැබකි.',
    facts: [
      'බුදු දහම ලැබීමෙන් පසු ලක්දිව ඉදි කළ පැරණිතම ස්ථූපයයි.',
      'ගල් කණු මත පැරණි කාලයේදී දැවමය වහලක් ඉදිකර තිබුණි.',
      'අදටත් සැදැහැවත්හු ගල් කණු මැදින් පැදකුණු කර වන්දනා කරති.',
    ],
    relatedVideoTitle: 'මුල් මහාවිහාර ස්ථූප',
    dimensions: 'උස: ~19m · ගල් කණු වළලු 4 ක්',
  },
  mirisawetiya: {
    name: 'මිරිසවැටිය දාගැබ',
    subtitle: 'දුටුගැමුණු මහරජතුමාගේ ප්‍රථම මහා දාගැබ',
    era: 'ක්‍රි.පූ. 161',
    location: 'තිසා වැවේ නැගෙනහිර ඉවුර, පූජා නගරය',
    historicalBackground:
      'සංඝයා වහන්සේට නොපිළිගන්වා මිරිස් ව්‍යංජනයක් වැළඳීමේ අත්වැරැද්දට වන්දියක් ලෙස, තිසා වැව අසල තැන්පත් කළ සර්වඥ ධාතු සහිත කුන්තායුධය මත දුටුගැමුණු රජු විසින් ඉදි කරවන ලදී.',
    architectureInfo:
      'අක්කර 50 ක ආරාම සංකීර්ණයක් මැද මීටර් 59 ක් පමණ උස සුදු පැහැති දාගැබකි.',
    facts: [
      'දුටුගැමුණු රජු රට එක්සේසත් කිරීමෙන් පසු ඉදි කළ පළමු මහා ස්ථූපයයි.',
      'තිසා වැව දෙසට මුහුණලා පිහිටි භික්ෂු ආවාස නටබුන් වලින් වටවී ඇත.',
      'අටමස්ථාන පූජා භූමියට අයත්ය.',
    ],
    relatedVideoTitle: 'තිසා වැව හා මිරිසවැටිය දසුන්',
    dimensions: 'උස: ~59m · පරිශ්‍රය: අක්කර 50',
  },
  lankarama: {
    name: 'ලංකාරාමය',
    subtitle: 'උතුරු භික්ෂුණී ආරාමය හා බැඳුණු වටදාගෙය',
    era: 'ක්‍රි.පූ. 1 වැනි සියවස',
    location: 'රුවන්වැලි සෑයට වයඹ දෙසින්, අභයගිරි කලාපය',
    historicalBackground:
      'වළගම්බා රජතුමා විසින් ඉදි කරවන ලද අතර අභයගිරියේ භික්ෂුණී ආරාමය හා සම්බන්ධ පූජා භූමියක් ලෙස සැලකේ.',
    architectureInfo:
      'ගල් කණු 88 කින් යුත් ඒකකේන්ද්‍රීය වළලු තුනකින් වටවූ සුන්දර වටදාගෙය නිර්මාණයකි.',
    facts: [
      'ථූපාරාමය මෙන් වටදාගෙය ගෘහනිර්මාණ ශිල්පය පෙන්වයි.',
      'මළුව තුළ පැරණි මල් ආසන හා ජල බැස්ම පද්ධති අදටත් දැකිය හැකිය.',
      'අටමස්ථානයේ සත්වැනි පූජනීය ස්ථානයයි.',
    ],
    relatedVideoTitle: 'වටදාගෙය ගෘහනිර්මාණ උරුමය',
    dimensions: 'ගල් කණු 88 ක ඒකකේන්ද්‍රීය වළලු 3 ක්',
  },
  isurumuniya: {
    name: 'ඉසුරුමුණිය රජමහා විහාරය',
    subtitle: 'කළුගල් පර්වත විහාරය හා අග්‍රගණ්‍ය ගල් කැටයම්',
    era: 'ක්‍රි.පූ. 3 සියවස (කැටයම් ක්‍රි.ව. 5–7 සියවස)',
    location: 'තිසා වැව් බැම්ම පාමුල',
    historicalBackground:
      'ඉසුරුමත් පවුල් 500 ක කුමරුන් පැවිදි වීම නිමිත්තෙන් දෙවනපෑතිස් රජු විසින් කරවා පසුව කාශ්‍යප රජු විසින් අලංකාර කරවන ලදී.',
    architectureInfo:
      'ස්වභාවික කළුගල් පර්වත හා නෙළුම් පොකුණක් ආශ්‍රිතව නෙළා ඇති අතර පර්වත බිත්තියේ දිය කෙළින ඇත් රූප කැටයම් දැකිය හැකිය.',
    facts: [
      'සුප්‍රකට "ඉසුරුමුණි පෙම් යුවළ" හා "මිනිසා සහ අශ්ව හිස" ගල් කැටයම් මෙහි කෞතුකාගාරයේ ඇත.',
      'පොකුණ මතුපිට ජල තලයට ඉහළින් ඇත් රූප කැටයම් කර ඇත.',
      'තිසා වැව හා රන්මසු උයන මනරම්ව දිස්වේ.',
    ],
    relatedVideoTitle: 'ඉසුරුමුණිය හා තිසා වැව',
    dimensions: 'කළුගල් පර්වත යුගල හා පොකුණු විහාරය',
  },
  'samadhi-buddha': {
    name: 'සමාධි බුද්ධ ප්‍රතිමාව',
    subtitle: 'අනුරාධපුර මූර්ති කලාවේ ශාන්තිමත් අග්‍රඵලය',
    era: 'ක්‍රි.ව. 4 – 5 වැනි සියවස',
    location: 'මහමෙව්නා උයන, අභයගිරි කලාපය',
    historicalBackground:
      '1886 දී කැලෑවෙන් සොයාගන්නා ලද මෙම ඩොලමයිට් කිරිගරුඬ ප්‍රතිමාව ධ්‍යාන මුද්‍රාවෙන් වැඩ සිටින බුදුරජාණන් වහන්සේගේ උත්තරීතර ශාන්තිය විදහා දක්වයි.',
    architectureInfo:
      'මීටර් 2.22 ක් උසැති ක්‍රිස්ටලීන් හුණුගලින් නෙළා ඇති අතර සියුම් රැළි රහිත චීවරය සහ අඩවන් නෙත් සඟලින් සමන්විතය.',
    facts: [
      'ඉන්දීය අග්‍රාමාත්‍ය ජවහර්ලාල් නේරු මහතා සිරගතව සිටියදී මෙහි ඡායාරූපයකින් මහත් මානසික සුවයක් ලැබූ බව ලියා ඇත.',
      'පැරණි වර්ණාලේප හා බදාම සලකුණු තවමත් සියුම්ව හඳුනාගත හැකිය.',
      'ස්වභාවික ආලෝකය වැටෙන ආවරණයක් යට සුරක්ෂිතව පවතී.',
    ],
    relatedVideoTitle: 'බෞද්ධ මූර්ති කලා උරුමය',
    dimensions: 'උස: මීටර් 2.22 (ඩොලමයිට් කිරිගරුඬ)',
  },
  'kuttam-pokuna': {
    name: 'කුට්ටම් පොකුණ',
    subtitle: 'භික්ෂු ජල ස්නාන ගෘහනිර්මාණ විශ්මය',
    era: 'ක්‍රි.ව. 6 – 8 වැනි සියවස',
    location: 'අභයගිරි ආරාම සංකීර්ණය',
    historicalBackground:
      'අභයගිරි විහාරවාසී භික්ෂූන් වහන්සේලාගේ පරිභෝජනය සඳහා විශිෂ්ට ජල පෙරහන් තාක්ෂණයකින් යුතුව ඉදි කරන ලද යුගල පොකුණයි.',
    architectureInfo:
      'මීටර් 40 සහ 28 දිගැති කළුගල් ඇතිරූ පොකුණු දෙකකින් යුක්ත වන අතර පුන්කලස්, පෙණ පහේ නාග රූප හා භූගත පෙරහන් කුටි සහිතය.',
    facts: [
      'භූගත ගල් නළ මඟින් ජලය පෙරී මකර මුඛයකින් පොකුණට වැටුණි.',
      'නියං කාලයේදී පවා බැසීමට හැකි වන පරිදි පියවර රැසකින් ගල් පඩි නෙළා ඇත.',
      'අභයගිරියේ නිහඬ වන පියසක පිහිටා ඇත.',
    ],
    relatedVideoTitle: 'පුරාණ ගල් පොකුණු තාක්ෂණය',
    dimensions: 'උතුරු පොකුණ: 28×16m · දකුණු පොකුණ: 40×16m',
  },
  lovamahapaya: {
    name: 'ලෝවාමහාපාය (ලෝහ ප්‍රාසාදය)',
    subtitle: 'මහාවිහාර උපෝසථාගාරයේ ගල් කණු 1,600',
    era: 'ක්‍රි.පූ. 2 වැනි සියවස',
    location: 'ශ්‍රී මහා බෝධිය හා රුවන්වැලි සෑය අතර',
    historicalBackground:
      'දුටුගැමුණු මහරජතුමා විසින් මහාවිහාර භික්ෂූන්ගේ පොහොය විනය කර්ම සඳහා තඹ උළු සෙවිලි කළ මහල් නවයක ප්‍රාසාදයක් ලෙස ඉදි කරන ලදී.',
    architectureInfo:
      '40×40 පේළි වශයෙන් සිටුවා ඇති කළුගල් කණු 1,600 ක් මත පුරාණ දැවමය උඩුමහල් රඳවා තිබුණි.',
    facts: [
      'පොහොය විනය කර්ම සඳහා භික්ෂූන් 1,000 කට අධික පිරිසකට එකවර රැස්විය හැකි විය.',
      'වර්තමානයේ දක්නට ලැබෙන ගල් කණු ක්‍රි.ව. 12 වැනි සියවසේ මහා පරාක්‍රමබාහු රජුගේ ප්‍රතිසංස්කරණයට අයත්ය.',
      'අටමස්ථාන පූජා භූමියට අයත් වේ.',
    ],
    relatedVideoTitle: 'මහාවිහාර පරිශ්‍ර සංචාරය',
    dimensions: '40 × 40 ජාලය (ගල් කණු 1,600)',
  },
  'bodhi-surroundings': {
    name: 'මහමෙව්නා උයන හා බෝධි ප්‍රාකාරය',
    subtitle: 'මහමෙව්නා පූජනීය පරිශ්‍රය, පරිවාර බෝධි හා ප්‍රාකාර',
    era: 'ක්‍රි.පූ. 3 – ක්‍රි.ව. 18 සියවස',
    location: 'මහමෙව්නා උයන කේන්ද්‍රය',
    historicalBackground:
      'ක්‍රි.පූ. 249 දී දෙවනපෑතිස් රජු විසින් සංඝයාට පූජා කළ මහමෙව්නා උයන සියවස් ගණනාවක් පුරා අනුරාධපුරයේ අධ්‍යාත්මික හදවත ලෙස පවතී.',
    architectureInfo:
      'වන අලින්ගෙන් බෝධිය රැකීමට කීර්ති ශ්‍රී රාජසිංහ රජු ඉදි කළ පිටත ගල් ප්‍රාකාරය, රන්වැට සහ සඳකඩ පහණ පිවිසුම් වලින් සමන්විතය.',
    facts: [
      'ප්‍රධාන බෝධියෙන් පැන නැඟුණු පරිවාර බෝධීන් වහන්සේලා පහළ මළුවේ රෝපණය කර ඇත.',
      'දිනපතා උදෑසන කිරි ආහාර හා පිච්ච මල් පූජාවන් පැවැත්වේ.',
      'නියමිත තේවා වේලාවන්හිදී සාම්ප්‍රදායික හේවිසි ශබ්ද පූජා පැවැත්වේ.',
    ],
    relatedVideoTitle: 'සාම්ප්‍රදායික හේවිසි පූජා හා වන්දනාව',
    dimensions: 'බහු-ප්‍රාකාර පූජා මළුව හා පරිවාර විහාර',
  },
  vessagiriya: {
    name: 'වෙස්සගිරිය ගල් විහාරය',
    subtitle: 'පැරණිතම බ්‍රාහ්මී සෙල්ලිපි සහිත වනගත ගල් ලෙන්',
    era: 'ක්‍රි.පූ. 3 වැනි සියවස',
    location: 'ඉසුරුමුණියට දකුණින්, අනුරාධපුරය',
    historicalBackground:
      'මිහිඳු හිමියන් හමුවේ පැවිදි වූ වෛශ්‍ය කුලයේ 500 දෙනෙකු උදෙසා දෙවනපෑතිස් රජු විසින් කරවා පසුව කාශ්‍යප රජු විසින් බෝ-උපුල්වන්-කසුප්ගිරි වෙහෙර ලෙස පෝෂණය කරන ලදී.',
    architectureInfo:
      'වැසි ජලය ඇතුළට ගලා ඒම වැළැක්වීම සඳහා කටාරම් කෙටූ ස්වභාවික ගල් පර්වත පොකුරු තුනකින් හා ගල් ලෙන් 23 කින් සමන්විතය.',
    facts: [
      'ක්‍රි.පූ. 3–1 සියවස්වල පැහැදිලි බ්‍රාහ්මී සෙල්ලිපි සහිත ගල් ලෙන් 23 ක් පවතී.',
      'නිස්කලංක පරිසරයක පුරාණ ගල් ලෙන් ගවේෂණයට කදිම ස්ථානයකි.',
      'ආසන්නයේ පිහිටි රන්මසු උයන සමඟ ඓතිහාසිකව සම්බන්ධව පැවතුණි.',
    ],
    relatedVideoTitle: 'පුරාණ ගල් ලෙන් ආරාම',
    dimensions: 'සෙල්ලිපි සහිත ලෙන් 23 ක්',
  },
  'rathna-prasadaya': {
    name: 'රත්න ප්‍රාසාදය',
    subtitle: 'ලක්දිව විශිෂ්ටතම නාගරාජ මුරගල පිහිටි ස්ථානය',
    era: 'ක්‍රි.ව. 2 සියවස (ප්‍රතිසංස්කරණය ක්‍රි.ව. 8 සියවස)',
    location: 'අභයගිරි ආරාම සංකීර්ණය',
    historicalBackground:
      'කණිට්ඨ තිස්ස රජතුමා විසින් ආරම්භ කර දෙවන මහින්ද රජතුමා විසින් අභයගිරියේ තපෝවන භික්ෂූන් සඳහා මහල් කිහිපයක උපෝසථාගාරයක් ලෙස විශාල කරවන ලදී.',
    architectureInfo:
      'විශාල ගල් පාදමක් හා කළුගල් කණු සහිත වන අතර පුන්කලසක් අතින් ගත් නාගරාජ මුරගල මෙරට ශෛලමය මූර්ති කලාවේ මුදුන් මල්කඩ ලෙස සැලකේ.',
    facts: [
      'මෙහි පිහිටි නාගරාජ මුරගල ශ්‍රී ලංකාවේ විශිෂ්ටතම මුරගල ලෙස කලා විචාරකයෝ හඳුන්වති.',
      'මෙහි පෙර කල රන්මුවා බුදු පිළිමයක් තැන්පත් කර තිබූ බව වංශකතා පවසයි.',
      'අභයගිරි යුගයේ උසස් ගෘහනිර්මාණ කෞශල්‍යය විදහා දක්වයි.',
    ],
    relatedVideoTitle: 'අනුරාධපුර ශෛලමය මූර්ති නිර්මාණ',
    dimensions: 'දැවැන්ත ගල් පාදම හා මුරගල ද්වාරය',
  },
  'eth-pokuna': {
    name: 'ඇත් පොකුණ',
    subtitle: 'භික්ෂූන් 5,000 කගේ ජල අවශ්‍යතා සපිරූ දැවැන්ත පොකුණ',
    era: 'ක්‍රි.ව. 3 – 6 වැනි සියවස',
    location: 'අභයගිරි දාගැබට නිරිත දෙසින්',
    historicalBackground:
      'අභයගිරි විහාරයේ වැඩ සිටි දහස් ගණනක් භික්ෂූන් වහන්සේලාගේ දෛනික ජල අවශ්‍යතා සඳහා ඉදි කළ අතර කුට්ටම් පොකුණ මෙන් හය ගුණයක් විශාලය.',
    architectureInfo:
      'මීටර් 159 ක් දිග, මීටර් 52.7 ක් පළල සහ මීටර් 9.5 ක් ගැඹුරු ඝන මීටර් 75,000 ක ජල ධාරිතාවකින් යුත් භූගත නළ මඟින් පිරෙන පොකුණකි.',
    facts: [
      'අනුරාධපුර ආරාම කලාපයේ පිහිටි විශාලතම මිනිස් නිර්මිත පොකුණයි.',
      'පෙරියකුලම වැවෙන් ජලය රැගෙන ආ භූගත ගල් බිංගෙවල් අදටත් දිස්වේ.',
      'එහි අතිවිශාල ප්‍රමාණය නිසා ජනවහරේ "ඇත් පොකුණ" යන නම පටබැඳුණි.',
    ],
    relatedVideoTitle: 'අභයගිරි ජල ඉංජිනේරු තාක්ෂණය',
    dimensions: '159 m × 52.7 m × ගැඹුර 9.5 m (75,000 m³)',
  },
  'dakkhina-stupa': {
    name: 'දක්ඛිණ ස්ථූපය',
    subtitle: 'දුටුගැමුණු – එළාර වංශකතා හා බැඳුණු දකුණු දාගැබ',
    era: 'ක්‍රි.පූ. 1 වැනි සියවස',
    location: 'ශ්‍රී මහා බෝධියට දකුණින්, ශ්‍රී මහා බෝධි මාවත',
    historicalBackground:
      'වළගම්බා රජුගේ උත්තිය නම් ඇමතිවරයා විසින් ඉදි කරවන ලද අතර 1948 කැණීම්වලින් එහි මධ්‍යයෙන් ආදාහන අළු හමුවීමත් සමඟ දුටුගැමුණු රජුගේ ආදාහන ස්ථානය බවට පුරාවිද්‍යාත්මක මත පළ විය.',
    architectureInfo:
      'සමචතුරස්‍ර වේදිකාවක් මත මීටර් 12 ක් පමණ උසට නැඟුණු පැරණි රතු ගඩොල් ගොඩැල්ලකින් හා දිගු බ්‍රාහ්මී ශිලාලේඛනවලින් සමන්විතය.',
    facts: [
      '1948 දී මහාචාර්ය සෙනරත් පරණවිතාන මහතා විසින් කැණීම් සිදු කරන ලදී.',
      'දක්ඛිණ විහාරයට කළ ඉඩම් පූජා දැක්වෙන දීර්ඝ ශිලාලේඛන මෙහි ඇත.',
      'ප්‍රතිසංස්කරණය නොකළ පැරණි ගඩොල් දාගැබක සැබෑ ස්වරූපය දැකිය හැකිය.',
    ],
    relatedVideoTitle: 'පුරාවිද්‍යාත්මක ස්ථූප කැණීම් උරුමය',
    dimensions: 'පාදමේ විෂ්කම්භය: ~56m · උස: ~12m',
  },
};

export interface KingSi {
  name: string;
  paliTitle: string;
  reignDates: string;
  dynasty: string;
  portraitLabel: string;
  crestSymbol: string;
  summary: string;
  achievements: string[];
  constructions: string[];
  historicalEvents: string;
}

export const KINGS_SI: Record<string, KingSi> = {
  pandukabhaya: {
    name: 'පණ්ඩුකාභය රජතුමා',
    paliTitle: 'අනුරාධපුර අගනුවර නිර්මාතෘ',
    reignDates: 'ක්‍රි.පූ. 437 – 367 පමණ (මහාවංශය)',
    dynasty: 'විජය රාජ වංශය',
    portraitLabel: 'කලාත්මක ඓතිහාසික ප්‍රතිනිර්මාණය — සමකාලීන ඡායාරූපයක් නොවේ',
    crestSymbol: 'නගර මණ්ඩලය හා අභය වැව',
    summary:
      'අනුරාධග්‍රාමය ආරක්ෂක ප්‍රාකාර, ආරෝග්‍යශාලා, සනීපාරක්ෂක සේවා සහ ප්‍රථම මහා ජලාශය සහිත සැලසුම්ගත රාජකීය අගනුවරක් බවට පත් කළ දූරදර්ශී පාලකයාය.',
    achievements: [
      'නගර සීමා ලකුණු කර ප්‍රධාන දොරටු හතරක් සහිත ආරක්ෂිත නගරය පිහිටුවීම.',
      'අභය වැව (බසවක්කුලම) ඉදි කරමින් නාගරික වාරි ඉංජිනේරු කලාව ඇරඹීම.',
      'විවිධ ආගමික හා වෘත්තීය කණ්ඩායම් සඳහා වෙනම නගර කලාප වෙන් කිරීම.',
    ],
    constructions: ['අනුරාධපුර ඇතුළු නුවර', 'අභය වැව (බසවක්කුලම)', 'රාජකීය උයන්'],
    historicalEvents:
      'වසර ගණනාවක උපායමාර්ගික සටන්වලින් පසු ප්‍රාදේශීය පාලකයන් එක්සත් කර වසර 70 ක් ස්ථාවර රාජ්‍ය පාලනයක් ගෙන ගියේය.',
  },
  'devanampiya-tissa': {
    name: 'දෙවනපෑතිස් රජතුමා',
    paliTitle: 'දේවානම්පිය තිස්ස · ශාසන දායකයාණෝ',
    reignDates: 'ක්‍රි.පූ. 250 – 210 පමණ',
    dynasty: 'විජය රාජ වංශය',
    portraitLabel: 'කලාත්මක ඓතිහාසික ප්‍රතිනිර්මාණය — සමකාලීන ඡායාරූපයක් නොවේ',
    crestSymbol: 'ජය ශ්‍රී මහා බෝධිය හා ධර්මචක්‍රය',
    summary:
      'මෞර්ය අධිරාජ්‍ය අශෝක රජුගේ මිත්‍රයෙකු වූ එතුමා මිහින්තලයේදී බුදු දහම වැළඳගැනීමෙන් ලක්දිව කලාව, සාහිත්‍යය හා රාජ්‍ය පාලනය නව මඟකට යොමු කළේය.',
    achievements: [
      'අරහත් මිහිඳු හිමියන් පිළිගෙන ලක්දිව සම්බුද්ධ ශාසනය පිහිටුවීම.',
      'සංඝමිත්තා තෙරණිය වැඩමවා ජය ශ්‍රී මහා බෝධිය මහමෙව්නා උයනේ රෝපණය කිරීම.',
      'ශ්‍රී ලංකාවේ ප්‍රථම දාගැබ වන ථූපාරාමය හා තිසා වැව ඉදි කිරීම.',
    ],
    constructions: ['ථූපාරාම දාගැබ', 'මහාවිහාරය', 'තිසා වැව', 'ඉසුරුමුණිය හා වෙස්සගිරිය'],
    historicalEvents:
      'පොසොන් පුන් පොහෝ දින මිහින්තලා පර්වතයේදී මිහිඳු මහරහතන් වහන්සේ හමුවීමෙන් අශෝක අධිරාජ්‍යය සමඟ සදාතනික සංස්කෘතික බැඳීමක් ගොඩනැඟුණි.',
  },
  dutugemunu: {
    name: 'දුටුගැමුණු මහරජතුමා',
    paliTitle: 'ලක්දිව එක්සේසත් කළ මහා ථූප නිර්මාපකයාණෝ',
    reignDates: 'ක්‍රි.පූ. 161 – 137',
    dynasty: 'රුහුණු රාජ වංශය',
    portraitLabel: 'කලාත්මක ඓතිහාසික ප්‍රතිනිර්මාණය — සමකාලීන ඡායාරූපයක් නොවේ',
    crestSymbol: 'රාජකීය සිංහ ධජය හා මහා ථූපය',
    summary:
      'දිවයින එක්සත් කොට රුවන්වැලි මහා සෑය, ලෝවාමහාපාය සහ මිරිසවැටිය ඉදි කරමින් අනුරාධපුරයේ මහා ගෘහනිර්මාණ යුගය උදා කළ වීර නරපතියාය.',
    achievements: [
      'මාගමින් (රුහුණින්) පිටත්ව මුළු ලක්දිවම එක් ධජයක් යටතට ගෙන ඒම.',
      'මිරිසවැටිය, මහල් නවයේ ලෝවාමහාපාය සහ රුවන්වැලි මහා සෑය ඉදි කිරීම.',
      'රට පුරා ආරෝග්‍යශාලා 18 ක් සහ පුණ්‍යායතන පිහිටුවීම.',
    ],
    constructions: ['රුවන්වැලි මහා සෑය', 'ලෝවාමහාපාය', 'මිරිසවැටිය දාගැබ'],
    historicalEvents:
      'රුවන්වැලි මහා සෑය ඉදි කිරීමේදී රාජකාරි බලහත්කාරකමකින් තොරව සියලු සේවකයන්ට රනින් සාධාරණ වැටුප් ගෙවූ බව මහාවංශයේ ගෞරවයෙන් සඳහන් වේ.',
  },
  saddhatissa: {
    name: 'සද්ධාතිස්ස රජතුමා',
    paliTitle: 'ශ්‍රද්ධාවන්ත ගොවිජන හා ස්ථූප නිර්මාපකයාණෝ',
    reignDates: 'ක්‍රි.පූ. 137 – 119',
    dynasty: 'රුහුණු රාජ වංශය',
    portraitLabel: 'සංකේතාත්මක රාජකීය ලාංඡනය — ඓතිහාසික උපහාරය',
    crestSymbol: 'චෛත්‍ය කොත හා ගොයම් කරල',
    summary:
      'දුටුගැමුණු රජුගේ සොහොයුරා මෙන්ම කෘෂිකාර්මික සංවිධායකවරයා වූ එතුමා රුවන්වැලි මහා සෑයේ වැඩ කටයුතු අවසන් කර දීඝවාපී ගොවි බිම් සශ්‍රීක කළේය.',
    achievements: [
      'රුවන්වැලි මහා සෑයේ හුණු පිරියම, හතරැස් කොටුව හා කොත් කැරැල්ල නිම කිරීම.',
      'දීඝවාපී වෙහෙර හා ආහාර සුරක්ෂිතතාව සඳහා වැව් රැසක් ඉදි කිරීම.',
      'වසර 18 ක් පුරා සාමකාමී හා ධාර්මික රාජ්‍ය පාලනයක් ගෙන යෑම.',
    ],
    constructions: ['රුවන්වැලි මහා සෑය සම්පූර්ණ කිරීම', 'දීඝවාපී දාගැබ', 'පදවිය ප්‍රදේශයේ වැව්'],
    historicalEvents:
      'දුටුගැමුණු රජුගේ අවසන් මොහොතේදී එතුමාට සතුටු වීම පිණිස නිම නොවූ සෑය සුදු රෙද්දකින් හා උණබටවලින් ආවරණය කර දැක්වීය.',
  },
  valagamba: {
    name: 'වළගම්බා රජතුමා',
    paliTitle: 'නිදහස හා ත්‍රිපිටක ග්‍රන්ථාරූඪ කළ රජතුමා',
    reignDates: 'ක්‍රි.පූ. 103 සහ ක්‍රි.පූ. 89 – 77',
    dynasty: 'අනුරාධපුර රාජ පරම්පරාව',
    portraitLabel: 'කලාත්මක ඓතිහාසික ප්‍රතිනිර්මාණය — සමකාලීන ඡායාරූපයක් නොවේ',
    crestSymbol: 'පුස්කොළ ත්‍රිපිටක ග්‍රන්ථය',
    summary:
      'විදේශ ආක්‍රමණ හා බැමිණිටියාසායෙන් පසු වසර 14 ක් සැඟවී සිට නැවත රජවී අභයගිරිය තැනූ අතර පාලි ත්‍රිපිටකය පුස්කොළ පොත්වල ලිවීමට අනුග්‍රහය දැක්වීය.',
    achievements: [
      'පාණ්ඩ්‍ය ආක්‍රමණිකයන්ගෙන් අනුරාධපුරය නැවත මුදා ගැනීම.',
      'ආසියාවේ ප්‍රමුඛ බෞද්ධ අධ්‍යාපන කේන්ද්‍රයක් වූ අභයගිරි විහාරය පිහිටුවීම.',
      'මාතලේ අලුවිහාරයේදී ත්‍රිපිටක ධර්මය ප්‍රථම වරට ග්‍රන්ථාරූඪ කිරීමට අනුග්‍රහය දැක්වීම.',
    ],
    constructions: ['අභයගිරි දාගැබ', 'ලංකාරාමය', 'දඹුලු රජමහා විහාර අනුග්‍රහය'],
    historicalEvents:
      'යුද්ධ හා දුර්භික්ෂ මැද මුඛ පරම්පරාවෙන් පැවත ආ ත්‍රිපිටක ධර්මය විනාශ වෙතැයි බියෙන් මහරහතුන් 500 නමක් අලුවිහාරයේදී ධර්මය ග්‍රන්ථාරූඪ කළහ.',
  },
  vasabha: {
    name: 'වසභ රජතුමා',
    paliTitle: 'ලම්බකර්ණ වංශයේ ආරම්භක හා මහා වාරි රජතුමා',
    reignDates: 'ක්‍රි.ව. 67 – 111',
    dynasty: 'පළමු ලම්බකර්ණ වංශය',
    portraitLabel: 'සංකේතාත්මක රාජකීය ලාංඡනය — ඓතිහාසික උපහාරය',
    crestSymbol: 'භූගත ජල නළ හා වැව් දොළස',
    summary:
      'වසර 44 ක් රාජ්‍ය පාලනය කරමින් මහා වැව් 11 ක්, ඇළ මාර්ග 12 ක් සහ අනුරාධපුර නගරයට භූගත මැටි ජල නළ පද්ධති ඉදි කළ ප්‍රායෝගික ඉංජිනේරු රජතුමාය.',
    achievements: [
      'උතුරු ලංකාව පුරා මහා වැව් 11 ක් සහ ඇළ මාර්ග 12 ක් ඉදි කිරීම.',
      'අනුරාධපුර නගර ප්‍රාකාරය උස් කොට ස්නාන පොකුණු හතරක් තැනීම.',
      'නගරයට ජලය සැපයීමට භූගත මැටි ජල නළ පද්ධති සවි කිරීම.',
    ],
    constructions: ['ඇළහැර ඇළ පද්ධතිය', 'මහවිලච්චිය වැව', 'අනුරාධපුර නගර ප්‍රාකාරය'],
    historicalEvents:
      'දිවයින පුරා හමුවන වසභ රජුගේ සෙල්ලිපි මඟින් ක්‍රි.ව. 1 වැනි සියවසේ සංවිධානාත්මක වාරි බදු හා ආර්ථික සමෘද්ධිය තහවුරු වේ.',
  },
  'gajabahu-1': {
    name: 'පළමුවන ගජබාහු රජතුමා',
    paliTitle: 'රාජ්‍යතාන්ත්‍රික හා ප්‍රසාරණ නරපතියාණෝ',
    reignDates: 'ක්‍රි.ව. 114 – 136',
    dynasty: 'පළමු ලම්බකර්ණ වංශය',
    portraitLabel: 'සංකේතාත්මක රාජකීය ලාංඡනය — ඓතිහාසික උපහාරය',
    crestSymbol: 'රාජකීය හක්ගෙඩිය හා අභයගිරි වාහල්කඩ',
    summary:
      'දකුණු ඉන්දියාව සමඟ එඩිතර රාජ්‍යතාන්ත්‍රික සබඳතා පවත්වමින් අභයගිරි දාගැබ විශාල කළ වසභ රජුගේ මුණුබුරාය.',
    achievements: [
      'අභයගිරි ස්ථූපය විශාල කොට එහි කැටයම් කළ වාහල්කඩ ඉදි කිරීම.',
      'ගාමිණී තිස්ස වැව තැනවීම හා සමුද්‍රීය සබඳතා ශක්තිමත් කිරීම.',
      'සිංහල වංශකතාවල මෙන්ම දෙමළ "සිලප්පදිකාරම්" කාව්‍යයේද සඳහන් වීම.',
    ],
    constructions: ['අභයගිරි ස්ථූප විශාලනය', 'ගාමිණී තිස්ස වැව', 'මිරිසවැටි වැඩිදියුණු කිරීම්'],
    historicalEvents:
      'සොළී දේශයේ රඳවාගෙන සිටි සිංහල සේවකයන් බේරාගෙන පාත්‍රා ධාතුව ආපසු රැගෙන ඒමට එතුමා සිදු කළ අභීත සංචාරය ජනප්‍රවාදයේ ප්‍රකටය.',
  },
  mahasena: {
    name: 'මහසෙන් මහරජතුමා',
    paliTitle: 'මින්නේරි දෙවියෝ · ජේතවනාරාම නිර්මාපකයාණෝ',
    reignDates: 'ක්‍රි.ව. 276 – 303',
    dynasty: 'පළමු ලම්බකර්ණ වංශය',
    portraitLabel: 'කලාත්මක ඓතිහාසික ප්‍රතිනිර්මාණය — සමකාලීන ඡායාරූපයක් නොවේ',
    crestSymbol: 'ජේතවනාරාම කොත හා මින්නේරිය වැව',
    summary:
      'මින්නේරිය ඇතුළු දැවැන්ත වැව් 16 ක් සහ පුරාණ ලෝකයේ උසම ගඩොල් ඉදිකිරීම වන ජේතවනාරාමය ඉදි කළ ශ්‍රේෂ්ඨතම වාරි ඉංජිනේරු රජතුමාය.',
    achievements: [
      'මුලින් මීටර් 122 ක් උස ජේතවනාරාම මහා ස්ථූපය ඉදි කිරීම.',
      'අක්කර 4,670 ක් වසා පැතිරෙන මින්නේරිය වැව ඇතුළු වැව් 16 ක් තැනීම.',
      'කෘතගුණ දැක්වූ ගොවි ජනතාව විසින් "මින්නේරි දෙවියෝ" ලෙස දේවත්වයෙන් පිදීම.',
    ],
    constructions: ['ජේතවනාරාම දාගැබ', 'මින්නේරිය වැව', 'කවුඩුල්ල හා හුරුළු වැව් පද්ධති'],
    historicalEvents:
      'මහාවිහාරය හා අභයගිරිය අතර පැවති දාර්ශනික සංවාද මධ්‍යයේ තුන්වැනි ප්‍රධාන නිකාය ලෙස ජේතවන නිකාය බිහි විය.',
  },
};

export interface ReservoirSi {
  name: string;
  ancientName: string;
  builder: string;
  era: string;
  capacityNote: string;
  surfaceArea: string;
  engineeringSummary: string;
  waterManagementRole: string;
}

export const RESERVOIRS_SI: Record<string, ReservoirSi> = {
  basawakkulama: {
    name: 'බසවක්කුලම (අභය වැව)',
    ancientName: 'අභය වැව',
    builder: 'පණ්ඩුකාභය රජතුමා',
    era: 'ක්‍රි.පූ. 4 වැනි සියවස',
    capacityNote: 'ශ්‍රී ලංකාවේ දින නිර්ණය කළ හැකි පැරණිතම මහා වැව',
    surfaceArea: 'හෙක්ටයාර ~103 (අක්කර 255)',
    engineeringSummary:
      'රළ පහරින් බැම්ම රැකගැනීම සඳහා ගල් රළපනාවකින් සමන්විතව ඇතුළු නුවර බටහිර දෙසින් මැටි හරයක් සහිතව ඉදි කළ වැවකි.',
    waterManagementRole:
      'මුල් රාජකීය ඇතුළු නුවරට හා උතුරු ආරාම කලාපයට පානීය ජලය සහ උයන් ජල සම්පාදනය සැපයීය.',
  },
  'tissa-wewa': {
    name: 'තිසා වැව',
    ancientName: 'තිස්සවාපි',
    builder: 'දෙවනපෑතිස් රජතුමා',
    era: 'ක්‍රි.පූ. 3 වැනි සියවස',
    capacityNote: 'සැතපුම් 54 ක් දුරින් පිහිටි කලා වැව සමඟ ඇළකින් සම්බන්ධිතය',
    surfaceArea: 'හෙක්ටයාර ~160 (අක්කර 395)',
    engineeringSummary:
      'කිලෝමීටර 3.2 ක වැව් බැම්මකින් සහ ජල පීඩනය පාලනය කරන ශෛලමය බිසෝකොටු සොරොව්වකින් සමන්විත විශිෂ්ට ඉදිකිරීමකි.',
    waterManagementRole:
      'රන්මසු උයන, ඉසුරුමුණිය සහ මහාවිහාරයට දකුණින් පිහිටි සරුසාර කෙත්වතු පෝෂණය කළේය.',
  },
  'nuwara-wewa': {
    name: 'නුවර වැව',
    ancientName: 'නගර වාපි',
    builder: 'වළගම්බා / ගජබාහු යුගය',
    era: 'ක්‍රි.පූ. 1 – ක්‍රි.ව. 2 සියවස',
    capacityNote: 'නගරය වටකර පිහිටි විශාලතම ජලාශය (හෙක්ටයාර ~1,196)',
    surfaceArea: 'හෙක්ටයාර ~1,196 (අක්කර 2,955)',
    engineeringSummary:
      'මල්වතු ඔයේ මෝසම් ජලය රැස්කරන කිලෝමීටර 4.8 ක දැවැන්ත නැගෙනහිර බැම්මක් හා නිවුන් සොරොව් සහිතය.',
    waterManagementRole:
      'ගංවතුර පාලනයට සහ නැගෙනහිර අනුරාධපුරයේ කෘෂිකර්මාන්තයට අදටත් නැතිවම බැරි ජල සම්පතකි.',
  },
  'kala-wewa': {
    name: 'කලා වැව හා යෝධ ඇළ (ජය ගඟ)',
    ancientName: 'කලා වාපි',
    builder: 'ධාතුසේන රජතුමා',
    era: 'ක්‍රි.ව. 459 – 477',
    capacityNote: 'සැතපුම් 54 ක යෝධ ඇළ කි.මී. ට සෙ.මී. 10–17 ක් පමණක් බසී',
    surfaceArea: 'හෙක්ටයාර ~2,580 (අක්කර 6,380)',
    engineeringSummary:
      'කිලෝමීටර 6.9 ක බැම්මකින් කලා ඔය හරස් කර කිලෝමීටර 87 ක් දුරැති යෝධ ඇළ ඔස්සේ තිසා වැවට ජලය ගෙන යයි.',
    waterManagementRole:
      '1:10,000 ක සියුම් බැස්ම ඔස්සේ ගමන් කරමින් ගම්මාන වැව් රැසක් පුරවා අනුරාධපුරයට ජලය සපයන මහා ජල ගබඩාව විය.',
  },
};

export interface MonasterySi {
  name: string;
  founded: string;
  tradition: string;
  patron: string;
  description: string;
  architecturalHighlights: string[];
  scholarlyLegacy: string;
}

export const MONASTERIES_SI: Record<string, MonasterySi> = {
  mahavihara: {
    name: 'මහාවිහාර නිකාය',
    founded: 'ක්‍රි.පූ. 249 – දෙවනපෑතිස් රජතුමා',
    tradition: 'සම්ප්‍රදායික ථෙරවාදී කේන්ද්‍රස්ථානය',
    patron: 'දෙවනපෑතිස්, දුටුගැමුණු, බුද්ධඝෝෂ හිමි',
    description:
      'මහමෙව්නා උයනේ ජය ශ්‍රී මහා බෝධිය කේන්ද්‍ර කර ගෙන පිහිටුවූ මහාවිහාරය ලොව ථෙරවාදී විනය, අටුවා සහ වංශකතා සාහිත්‍යයේ මූලස්ථානය විය.',
    architecturalHighlights: [
      'ජය ශ්‍රී මහා බෝධිය, රුවන්වැලි සෑය, ථූපාරාමය සහ ගල් කණු 1,600 ක ලෝවාමහාපාය මෙයට අයත්ය.',
      'මහාපාලි දාන ශාලාව, පුස්තකාල සහ පොකුණු වලින් සමන්විත විය.',
    ],
    scholarlyLegacy:
      'ක්‍රි.ව. 5 වැනි සියවසේදී මහාචාර්ය බුද්ධඝෝෂ හිමියන් මෙහි වැඩ වසමින් සිංහල අටුවා පාලි භාෂාවට පරිවර්තනය කර "විසුද්ධිමග්ගය" රචනා කළහ.',
  },
  'abhayagiri-monastery': {
    name: 'අභයගිරි විහාරය',
    founded: 'ක්‍රි.පූ. 89 – වළගම්බා රජතුමා',
    tradition: 'ථෙරවාදී හා මහායාන ජාත්‍යන්තර විශ්වවිද්‍යාලය',
    patron: 'වළගම්බා, පළමුවන ගජබාහු, දෙවන සේන',
    description:
      'හෙක්ටයාර 200 ක් පුරා පැතිරුණු අභයගිරිය චීනය, ඉන්දියාව හා අග්නිදිග ආසියාවේ විද්වත් භික්ෂූන්ට විවෘත වූ ජාත්‍යන්තර බෞද්ධ විශ්වවිද්‍යාලයක් විය.',
    architecturalHighlights: [
      'අභයගිරි දාගැබ, කුට්ටම් පොකුණ, ඇත් පොකුණ, රත්න ප්‍රාසාදය සහ සමාධි පිළිමය මෙහි පිහිටා ඇත.',
      'බටහිර ආරාමවල පධානඝර භාවනා වේදිකා විශේෂිතය.',
    ],
    scholarlyLegacy:
      'චීන ජාතික ෆාහියන් හිමියන් ක්‍රි.ව. 410–412 දක්වා වසර දෙකක් මෙහි රැඳී සිටිමින් දළදා පෙරහැර හා භික්ෂූන් 5,000 කගේ ශාස්ත්‍රීය කටයුතු වාර්තා කළහ.',
  },
  'jetavana-monastery': {
    name: 'ජේතවනාරාම විහාරය',
    founded: 'ක්‍රි.ව. 300 පමණ – මහසෙන් රජතුමා',
    tradition: 'සාගලික නිකාය · දැවැන්ත ගෘහනිර්මාණ',
    patron: 'මහසෙන් හා කිත්සිරිමෙවන් රජවරු',
    description:
      'මහාවිහාරය හා අභයගිරිය අතර නන්දන උයනේ පිහිටුවූ තුන්වැනි ප්‍රධාන විහාර සංකීර්ණයයි.',
    architecturalHighlights: [
      'ජේතවනාරාම මහා ගඩොල් දාගැබ සහ විශාල ගල් වාහල්කඩ ද්වාර.',
      'බෝධිඝර, පිළිමගෙවල් හා ක්‍රමවත් ශිලාමය මාවත් ජාලයක් පැවතුණි.',
    ],
    scholarlyLegacy:
      'ජේතවනාරාම කැණීම්වලින් රන් තහඩුවල ලියූ ප්‍රඥාපාරමිතා ධර්ම පත්‍ර, රෝම හා පර්සියානු කාසි හමුවීමෙන් පුරාණ සමුද්‍ර වෙළෙඳ සබඳතා තහවුරු වී ඇත.',
  },
};

export interface ArtifactSi {
  title: string;
  sinhalaTerm: string;
  period: string;
  siteFound: string;
  description: string;
  significance: string;
}

export const ARTIFACTS_SI: Record<string, ArtifactSi> = {
  moonstone: {
    title: 'සඳකඩ පහණ (Moonstone)',
    sinhalaTerm: 'සඳකඩ පහණ',
    period: 'ක්‍රි.ව. 4 – 9 වැනි සියවස',
    siteFound: 'බිසෝ මාලිගය හා අභයගිරි පිවිසුම්',
    description:
      'විහාර පියගැටපෙළ පාමුල තැන්පත් කළ අර්ධ වෘත්තාකාර කළුගල් කැටයමකි. ගිනිසිළු, සිව්පා සතුන් (ඇතා, අශ්වයා, සිංහයා, ගවයා), ලියවැල, හංස පේළිය සහ ඇතුළත නෙළුම් මල නිරූපණය කරයි.',
    significance:
      'මහාචාර්ය පරණවිතාන මහතාට අනුව මෙය සංසාර චක්‍රයෙන් මිදී නිවන කරා යන ගමන පෙන්වන ශෛලමය දෘශ්‍ය ධර්ම දේශනාවකි.',
  },
  'guard-stone': {
    title: 'මුරගල (Guard Stones)',
    sinhalaTerm: 'මුරගල',
    period: 'ක්‍රි.ව. 6 – 9 වැනි සියවස',
    siteFound: 'රත්න ප්‍රාසාදය හා විහාර පියගැටපෙළ',
    description:
      'කොරවක්ගල් දෙපස සිටුවා ඇති ආරුක්කු හැඩැති ගල් පුවරු වේ. පරිණත යුගයේ මුරගල්වල නාග පෙණ සතක් යට පුන්කලසක් දරා සිටින නාග රාජයෙකු දැක්වේ.',
    significance:
      'සෞභාග්‍යය, සරුබව සහ පූජනීය භූමියේ ආරක්ෂාව සංකේතවත් කරයි.',
  },
  'stone-inscriptions': {
    title: 'බ්‍රාහ්මී සෙල්ලිපි හා ටැම් ලිපි',
    sinhalaTerm: 'සෙල්ලිපි හා ටැම් ලිපි',
    period: 'ක්‍රි.පූ. 3 – ක්‍රි.ව. 10 සියවස',
    siteFound: 'වෙස්සගිරිය, මිහින්තලය හා ඇතුළු නුවර',
    description:
      'ලෙන් පූජා, රාජකීය බදු නිදහස් කිරීම් (අත්තාණි කණු), රෝහල් ආධාර සහ වෙළඳ සංගම් පරිත්‍යාග සටහන් කළ සෙල්ලිපි සිය ගණනකි.',
    significance:
      'වංශකතාවලින් පරිබාහිරව රාජ පරම්පරා හා සිංහල භාෂාවේ විකාශනය තහවුරු කරන ප්‍රාථමික ලිඛිත සාක්ෂි වේ.',
  },
  'meditation-pillars': {
    title: 'පධානඝර භාවනා වේදිකා හා ගල් කණු',
    sinhalaTerm: 'පධානඝර හා ගල් කණු',
    period: 'ක්‍රි.ව. 7 – 9 වැනි සියවස',
    siteFound: 'බටහිර ආරාම හා ලෝවාමහාපාය',
    description:
      'දිය අගලක් මතින් වූ තනි ගල් පාලමකින් සම්බන්ධ වන අලංකරණයෙන් තොර ද්විත්ව ශෛලමය වේදිකා සහ භාවනානුයෝගී පාංශුකූලික භික්ෂූන්ගේ නිහඬ ගෘහනිර්මාණයි.',
    significance:
      'නාගරික අලංකාරයෙන් බැහැරව අල්පේච්ඡ භාවනා ජීවිතය අගය කළ භික්ෂු පරපුරක දැක්ම පිළිබිඹු කරයි.',
  },
};

export interface MediaSi {
  title: string;
  descriptionOrCaption: string;
  locationOrAttribution?: string;
}

export const VIDEOS_SI: Record<string, MediaSi> = {
  'vid-aerial-dawn': {
    title: 'පූජා නගරයේ හිමිදිරිය — ගුවන් දසුන් පෙළ',
    descriptionOrCaption:
      'රුවන්වැලි සෑය, තිසා වැව, ජේතවනාරාමය, අභයගිරිය හා ඉසුරුමුණිය ඉහළින් දිවෙන හිමිදිරි ගුවන් සිනමා දසුන්.',
    locationOrAttribution: 'සමෝධානිත උරුම ගුවන් දසුන් හා Wikimedia Commons වීඩියෝ',
  },
  'vid-ruwanwelisaya': {
    title: 'රුවන්වැලි මහා සෑ වන්දනාව',
    descriptionOrCaption:
      'සුදු බුබ්බුලාකාර චෛත්‍යය, ඇත් පවුර සහ වැලිමළුවේ වන්දනා කරන බැතිමතුන්ගේ සජීවී වාර්තා දසුන්.',
    locationOrAttribution: 'Wikimedia Commons · CC-බලපත්‍රලාභී උරුම දසුන්',
  },
  'vid-bodhi': {
    title: 'ජය ශ්‍රී මහා බෝධි පූජා භූමිය',
    descriptionOrCaption:
      'මහමෙව්නා උයනේ පූජනීය බෝධි ශාඛා සෙවණේ ශාන්ත වාතාවරණය දැක්වෙන දසුන්.',
    locationOrAttribution: 'Wikimedia Commons · CC-බලපත්‍රලාභී උරුම දසුන්',
  },
  'vid-vatadage': {
    title: 'පුරාණ ශෛලමය වටදාගෙය හා ගල් කණු',
    descriptionOrCaption:
      'අනුරාධපුර ආකෘති මත බිහිවූ පැරණි රජරට ගල් කණු, සඳකඩ පහණ සහ වටදාගෙය ගෘහනිර්මාණ ශිල්පය.',
    locationOrAttribution: 'Wikimedia Commons · CC-බලපත්‍රලාභී ගෘහනිර්මාණ දසුන්',
  },
  'vid-drums': {
    title: 'සාම්ප්‍රදායික හේවිසි ශබ්ද පූජාව',
    descriptionOrCaption:
      'සංස්කෘතික ත්‍රිකෝණයේ විහාරස්ථානවල දෛනික තේවාවන් සඳහා වාදනය කරන සාම්ප්‍රදායික හේවිසි හා හක්ගෙඩි නාදය.',
    locationOrAttribution: 'Wikimedia Commons · සංස්කෘතික පටිගත කිරීම',
  },
  'vid-temple-heritage': {
    title: 'ජීවමාන බෞද්ධ පෙරහැර හා උරුමය',
    descriptionOrCaption:
      'අනුරාධපුර රාජධානි සමයේ සිට පැවත එන විහාර චාරිත්‍ර, පහන් පූජා සහ පෙරහැර සම්ප්‍රදායන්.',
    locationOrAttribution: 'Wikimedia Commons · වාර්තා දර්ශනය',
  },
  'vid-irrigation': {
    title: 'වැව් තලය හා වාරි නිම්නය',
    descriptionOrCaption:
      'පුරාණ ගඩොල් දාගැබ් වටකර පිහිටි තිසා වැව හා වියළි කලාපීය වැව් පද්ධතියේ සමස්ත දැක්ම.',
    locationOrAttribution: 'උරුම දෘශ්‍ය වාර්තාව',
  },
  'vid-modern': {
    title: 'නූතන අනුරාධපුරය හා පූජා උද්‍යානය',
    descriptionOrCaption:
      'නව නගරය සහ යුනෙස්කෝ පූජා නගරය යා කරන බයිසිකල් මාවත් සහ සන්ධ්‍යා සාමකාමී දසුන්.',
    locationOrAttribution: 'Wikimedia Commons · CC-බලපත්‍රලාභී දසුන්',
  },
};

export const PHOTOS_SI: Record<string, MediaSi> = {
  'ph-1': {
    title: 'රුවන්වැලි මහා සෑයේ උදෑසන සිරිය',
    descriptionOrCaption: 'කැටයම් කළ ඇත් පවුරට ඉහළින් නැඟෙන සුදු හුණු පිරියම් කළ බුබ්බුලාකාර සෑය.',
    locationOrAttribution: 'මහාවිහාර පූජා කලාපය',
  },
  'ph-2': {
    title: 'ජේතවනාරාම ගඩොල් මහා සෑය',
    descriptionOrCaption: 'පිළිස්සූ ගඩොල් මිලියන 93 කට අධික ප්‍රමාණයකින් තැනූ පුරාණ ලෝකයේ උසම ගඩොල් ස්මාරකය.',
    locationOrAttribution: 'නන්දන උයන',
  },
  'ph-3': {
    title: 'ජය ශ්‍රී මහා බෝධි මළුව',
    descriptionOrCaption: 'ක්‍රි.පූ. 3 වැනි සියවසේ රෝපණය කළ ශ්‍රී මහා බෝධීන් වහන්සේ වැඳපුදා ගන්නා සැදැහැවතුන්.',
    locationOrAttribution: 'මහමෙව්නා උයන',
  },
  'ph-4': {
    title: 'අභයගිරි විහාර දාගැබ',
    descriptionOrCaption: 'ජාත්‍යන්තර අභයගිරි බෞද්ධ විශ්වවිද්‍යාලයේ මහා ස්ථූපය.',
    locationOrAttribution: 'උතුරු ආරාම කලාපය',
  },
  'ph-5': {
    title: 'ඉසුරුමුණිය පර්වත විහාරය',
    descriptionOrCaption: 'නෙළුම් පොකුණ මත පිළිබිඹු වන කළුගල් පර්වත විහාරය.',
    locationOrAttribution: 'තිසා වැව් බැම්ම පාමුල',
  },
  'ph-6': {
    title: 'සඳකඩ පහණ කලාත්මක විස්තර',
    descriptionOrCaption: 'සියුම්ව කැටයම් කළ කළුගල් අර්ධ වෘත්තාකාර සඳකඩ පහණ.',
    locationOrAttribution: 'අභයගිරි පරිශ්‍රය',
  },
  'ph-7': {
    title: 'කුට්ටම් පොකුණ නිවුන් තටාක',
    descriptionOrCaption: 'භූගත ගල් නළ ඔස්සේ ජලය පිරෙන පියගැටපෙළ සහිත භික්ෂු ස්නාන පොකුණු.',
    locationOrAttribution: 'අභයගිරි උද්‍යානය',
  },
  'ph-8': {
    title: 'තිසා වැව හා රුවන්වැලි සෑ සන්ධ්‍යාව',
    descriptionOrCaption: 'ක්‍රි.පූ. 3 වැනි සියවසේ වැව් දිය මත පිළිබිඹු වන මහා සෑයේ සන්ධ්‍යා දසුන.',
    locationOrAttribution: 'තිසා වැව් බැම්ම',
  },
  'ph-9': {
    title: 'නුවර වැවේ නිසසල දසුන',
    descriptionOrCaption: 'වියළි කලාපීය කෘෂිකර්මාන්තය හා පරිසරය රකින පුළුල් පුරාණ වැව.',
    locationOrAttribution: 'නැගෙනහිර වැව් බැම්ම',
  },
  'ph-10': {
    title: 'වැව් පිටි ආශ්‍රිත වන අලි',
    descriptionOrCaption: 'පුරාණ වැව් පිටි තණබිම් අසල සැරිසරන ශ්‍රී ලංකා වන අලි.',
    locationOrAttribution: 'කලා වැව – මින්නේරිය කලාපය',
  },
  'ph-11': {
    title: 'ඩොලමයිට් සමාධි බුද්ධ ප්‍රතිමාව',
    descriptionOrCaption: 'ක්‍රි.ව. 4–5 සියවස්වල ධ්‍යාන මුද්‍රාව නිරූපිත ශාන්තිමත් බුද්ධ ප්‍රතිමාව.',
    locationOrAttribution: 'මහමෙව්නා උයන',
  },
  'ph-12': {
    title: 'පොසොන් ආලෝක උත්සවය',
    descriptionOrCaption: 'මහින්දාගමනය සමරමින් ඉදි කළ සාම්ප්‍රදායික පොසොන් පහන් කූඩු හා ආලෝක තොරණ.',
    locationOrAttribution: 'පොසොන් පුන් පොහොය',
  },
  'ph-13': {
    title: 'ලෝවාමහාපාය ගල් කණු වනපෙත',
    descriptionOrCaption: 'මහල් නවයකින් යුත් ලෝහ ප්‍රාසාදයේ ගල් කණු 1,600.',
    locationOrAttribution: 'මහාවිහාර මධ්‍යය',
  },
  'ph-14': {
    title: 'ථූපාරාම වටදාගෙය',
    descriptionOrCaption: 'ලක්දිව ප්‍රථම ඓතිහාසික දාගැබ වටා පිහිටි ඒකකේන්ද්‍රීය ගල් කණු.',
    locationOrAttribution: 'උතුරු මහමෙව්නාව',
  },
  'ph-15': {
    title: 'අනුරාධපුර දුම්රිය ස්ථානය',
    descriptionOrCaption: 'වන්දනාකරුවන් හා සංචාරකයන් පිළිගන්නා උතුරු දුම්රිය පිවිසුම.',
    locationOrAttribution: 'අනුරාධපුර නව නගරය',
  },
  'ph-16': {
    title: 'රජරට බත් සහ ව්‍යංජන සම්ප්‍රදාය',
    descriptionOrCaption: 'රතු කැකුළු බත්, නෙළුම් අල සහ ගැමි කුළුබඩු මුසු සාම්ප්‍රදායික ආහාර වේල.',
    locationOrAttribution: 'අනුරාධපුර නගරය',
  },
  'ph-17': {
    title: 'වැව් දියේ පිපි නෙළුම් මල්',
    descriptionOrCaption: 'දිනපතා විහාර පූජාවන් සඳහා නෙළනු ලබන පිවිතුරු නෙළුම් මල්.',
    locationOrAttribution: 'අභය වැව',
  },
  'ph-18': {
    title: 'මිහින්තලේ පූජනීය ගිරි ශිඛරය',
    descriptionOrCaption: 'ලක්දිවට ප්‍රථම වරට බුදු දහම රැගෙන ආ පූජනීය පර්වත භූමිය.',
    locationOrAttribution: 'අනුරාධපුරයේ සිට කි.මී. 13 නැගෙනහිරින්',
  },
};
