import type {
  PhotoCategory,
  SacredPlaceSummary,
  VideoCategory,
} from '../utils/heritageLogic';

export interface TimelineMilestone {
  id: string;
  eraLabel: string;
  dateRange: string;
  title: string;
  subtitle: string;
  mahavamsaAccount: string;
  archaeologicalEvidence: string;
  keyFigures: string[];
  image: string;
  imageCaption: string;
}

export interface SacredPlace extends SacredPlaceSummary {
  order: number;
  sinhalaName: string;
  subtitle: string;
  image: string;
  location: string;
  coordinates: string;
  historicalBackground: string;
  architectureInfo: string;
  facts: string[];
  relatedVideoUrl: string;
  relatedVideoTitle: string;
  dimensions?: string;
}

export interface KingProfile {
  id: string;
  name: string;
  paliTitle: string;
  reignDates: string;
  dynasty: string;
  portraitImage: string | null;
  portraitLabel: string;
  crestSymbol: string;
  summary: string;
  achievements: string[];
  constructions: string[];
  historicalEvents: string;
}

export interface ReservoirItem {
  id: string;
  name: string;
  ancientName: string;
  builder: string;
  era: string;
  capacityNote: string;
  surfaceArea: string;
  image: string;
  engineeringSummary: string;
  waterManagementRole: string;
}

export interface MonasteryProfile {
  id: string;
  name: string;
  founded: string;
  tradition: string;
  patron: string;
  image: string;
  description: string;
  architecturalHighlights: string[];
  scholarlyLegacy: string;
}

export interface ArchaeologyArtifact {
  id: string;
  title: string;
  sinhalaTerm: string;
  period: string;
  siteFound: string;
  image: string;
  description: string;
  significance: string;
}

export interface VideoItem {
  id: string;
  title: string;
  category: Exclude<VideoCategory, 'All'>;
  duration: string;
  videoUrl: string;
  posterUrl: string;
  description: string;
  sourceAttribution: string;
}

export interface PhotoItem {
  id: string;
  title: string;
  category: Exclude<PhotoCategory, 'All'>;
  imageUrl: string;
  location: string;
  caption: string;
  aspectClass: 'tall' | 'wide' | 'square';
}

export const HERO_MEDIA = {
  videoMp4: '/media/videos/hero-anuradhapura.mp4',
  videoWebmFallback: '/media/videos/hero-anuradhapura.webm',
  poster: '/media/photos/hero-anuradhapura-poster.jpg',
};

export const TIMELINE_MILESTONES: TimelineMilestone[] = [
  {
    id: 'early-citadel',
    eraLabel: 'Pre-Urban & Proto-Historic Citadel',
    dateRange: 'c. 900 – 450 BCE',
    title: 'Earliest Settlements on the Malwathu Oya',
    subtitle: 'Iron Age foundations beneath the Anuradhapura Citadel',
    mahavamsaAccount:
      'The Mahavamsa and Dipavamsa record early Vijaya-era minister Anuradha establishing a village named Anuradhagama near the Kadamba River (Malwathu Oya), later chosen for its auspicious astrological alignment.',
    archaeologicalEvidence:
      'Radiocarbon excavations at the Anuradhapura Citadel (ASW2 trench, led by Siran Deraniyagala) confirm an Iron Age settlement by c. 900 BCE, expanding to ~50 hectares by c. 600 BCE with Black-and-Red Ware pottery, horse remains, and the earliest known Brahmi-script potsherds in South Asia dating to the 6th–4th centuries BCE.',
    keyFigures: ['Minister Anuradha', 'Early Dry-Zone Settlers'],
    image: '/media/photos/basawakkulama.jpg',
    imageCaption: 'Basawakkulama (Abhaya Wewa) near the ancient Citadel.',
  },
  {
    id: 'pandukabhaya',
    eraLabel: 'Foundation of the Royal Capital',
    dateRange: 'c. 437 – 367 BCE (Chronicle) / 4th c. BCE',
    title: 'King Pandukabhaya & Urban Planning',
    subtitle: 'First planned capital of Sri Lanka',
    mahavamsaAccount:
      'According to the Mahavamsa, King Pandukabhaya transformed Anuradhagama into a walled city with four cardinal gates, dedicated quarters for ascetics and guilds, public sanitation, a hospital, cemeteries, and the Abhaya Wewa (Basawakkulama) reservoir.',
    archaeologicalEvidence:
      'Stratified citadel excavations confirm fortified earthen ramparts, planned street grids, iron-smelting workshops, and major hydraulic embankment engineering dating to the 4th–3rd centuries BCE.',
    keyFigures: ['King Pandukabhaya'],
    image: '/src/assets/images/king_pandukabhaya_reconstruction_1796793023112.jpg',
    imageCaption: 'Artistic reconstruction of King Pandukabhaya with early city layout.',
  },
  {
    id: 'devanampiya-tissa',
    eraLabel: 'Arrival of Buddhism',
    dateRange: 'c. 250 – 210 BCE',
    title: 'King Devanampiya Tissa & Mahinda Thera',
    subtitle: 'Poson Full Moon transformation at Mihintale',
    mahavamsaAccount:
      'During the reign of Devanampiya Tissa (a contemporary and ally of Mauryan Emperor Ashoka), Arahant Mahinda Thera arrived at Missaka Pabbata (Mihintale) on Poson Poya day, preaching the Culahatthipadopama Sutta and initiating royal patronage of the Buddhist Sangha.',
    archaeologicalEvidence:
      'Early Brahmi cave inscriptions at Mihintale, Vessagiriya, and Ritigala record royal and lay donations of rock shelters to the Sangha from the 3rd–2nd centuries BCE, corroborated by Ashokan-period Northern Black Polished Ware imports in Anuradhapura.',
    keyFigures: ['King Devanampiya Tissa', 'Arahant Mahinda Thera', 'Emperor Ashoka'],
    image: '/media/photos/mihintale.jpg',
    imageCaption: 'Mihintale hill sanctuary where Mahinda Thera met King Devanampiya Tissa.',
  },
  {
    id: 'sanghamitta-bodhi',
    eraLabel: 'Sacred Living Lineage',
    dateRange: 'c. 249 / 288 BCE (Traditional)',
    title: 'Arrival of Sanghamitta Theri & Jaya Sri Maha Bodhi',
    subtitle: 'Oldest historically authenticated human-planted tree',
    mahavamsaAccount:
      'Theri Sanghamitta, daughter of Emperor Ashoka, brought the southern sapling of the Bodhi Tree from Bodh Gaya to Jambukolapattana and escorted it in royal procession to Anuradhapura, where it was planted in the Mahameghavana Gardens and established the Bhikkhuni (nuns) order.',
    archaeologicalEvidence:
      'Continuous epigraphic, literary, and architectural records trace the terraced enclosures and stone guard-walls surrounding the Mahameghavana Bodhi shrine across two millennia, alongside the adjacent Thuparamaya collar-bone relic stupa.',
    keyFigures: ['Sanghamitta Theri', 'King Devanampiya Tissa'],
    image: '/media/photos/sri-maha-bodhi.jpg',
    imageCaption: 'The sacred Jaya Sri Maha Bodhi terrace in Mahameghavana Gardens.',
  },
  {
    id: 'dutugemunu',
    eraLabel: 'Golden Age of Monumental Architecture',
    dateRange: '161 – 137 BCE',
    title: 'King Dutugemunu & the Great Mahastupa',
    subtitle: 'Unification of the island and rise of Ruwanwelisaya & Lovamahapaya',
    mahavamsaAccount:
      'Ascending from Ruhuna after reunifying the island against Elara, King Dutugemunu built Mirisawetiya Stupa, the nine-storey copper-roofed Lovamahapaya chapter house, and initiated the Great Thupa (Ruwanwelisaya), whose final spire was completed by his brother Saddhatissa.',
    archaeologicalEvidence:
      'Excavations reveal massive brick masonry foundations, 1,600 monolithic stone pillars at Lovamahapaya, lime-plaster engineering, and contemporary Brahmi inscriptions naming Dutugemunu (Gamani Abhaya) and his warriors.',
    keyFigures: ['King Dutugemunu', 'King Saddhatissa'],
    image: '/media/photos/ruwanwelisaya.jpg',
    imageCaption: 'Ruwanwelisaya Maha Seya rising above the Mahameghavana precinct.',
  },
  {
    id: 'valagamba',
    eraLabel: 'Scriptural Preservation & Pluralism',
    dateRange: '103 BCE & 89 – 77 BCE',
    title: 'King Valagamba, Abhayagiri & the Pali Canon',
    subtitle: 'Oral scripture committed to ola-leaf manuscripts',
    mahavamsaAccount:
      'After fourteen years in hiding following invasions, King Valagamba (Vattagamani Abhaya) reclaimed the throne, founded the Abhayagiri Vihara, and presided over the era when monks at Aluvihara committed the Pali Tripitaka to writing for the first time.',
    archaeologicalEvidence:
      'Rock-cave inscriptions across central and north-central Sri Lanka attest to Valagamba’s patronage, while the Abhayagiri complex grew into an international monastic university attracting Chinese scholar-monk Faxian in the early 5th century CE.',
    keyFigures: ['King Valagamba', 'Mahavihara & Abhayagiri Monks'],
    image: '/media/photos/abhayagiri.jpg',
    imageCaption: 'Abhayagiri Dagoba, heart of the international Abhayagiri monastic complex.',
  },
  {
    id: 'vasabha-mahasena',
    eraLabel: 'Hydraulic Empire & Colossal Brick Wonders',
    dateRange: '67 – 303 CE',
    title: 'Kings Vasabha & Mahasena: Tanks & Jetavanaramaya',
    subtitle: 'Monumental reservoirs and the tallest brick structure of the ancient world',
    mahavamsaAccount:
      'King Vasabha (67–111 CE) pioneered large-scale reservoir construction and subterranean terracotta conduit networks. Two centuries later, King Mahasena (276–303 CE) constructed Minneriya Wewa and 15 other major tanks alongside the colossal Jetavanaramaya Stupa.',
    archaeologicalEvidence:
      'Jetavanaramaya originally reached roughly 122 meters (400 ft)—the third tallest structure on Earth in antiquity after the Great Pyramids of Giza—built with ~93.3 million baked bricks. Surviving stone bisokotuwa (valve-pit) sluices confirm advanced hydraulic pressure engineering.',
    keyFigures: ['King Vasabha', 'King Mahasena'],
    image: '/media/photos/jetavanaramaya.jpg',
    imageCaption: 'Jetavanaramaya brick stupa, an engineering marvel of King Mahasena.',
  },
  {
    id: 'decline-unesco',
    eraLabel: 'Transition, Rediscovery & UNESCO Preservation',
    dateRange: '993 CE – Present',
    title: 'Shift to Polonnaruwa & Modern World Heritage',
    subtitle: 'From medieval forest canopy to living pilgrimage capital',
    mahavamsaAccount:
      'Following Chola invasions in 993 CE and the relocation of the royal seat to Polonnaruwa under Vijayabahu I, Anuradhapura’s temples were periodically restored by later kings such as Parakramabahu I, though dense jungle gradually reclaimed outer monasteries.',
    archaeologicalEvidence:
      'Systematic archaeological surveys beginning in the 1890s (H.C.P. Bell), decades of conservation by Sri Lanka’s Department of Archaeology and Central Cultural Fund, and UNESCO World Heritage inscription in 1982 have preserved the Sacred City as both a premier archaeological park and living Buddhist shrine.',
    keyFigures: ['H.C.P. Bell', 'Department of Archaeology', 'UNESCO (1982)'],
    image: '/media/photos/tissa-sunset.jpg',
    imageCaption: 'Tissa Wewa and Ruwanwelisaya glowing across the preserved Sacred City.',
  },
];

export const SACRED_PLACES: SacredPlace[] = [
  {
    id: 'sri-maha-bodhi',
    order: 1,
    name: 'Jaya Sri Maha Bodhi',
    sinhalaName: 'ජය ශ්‍රී මහා බෝධිය',
    category: 'Atamasthana',
    isAtamasthana: true,
    isStupa: false,
    era: '288 BCE (Traditional) / 3rd c. BCE',
    subtitle: 'Sacred southern branch of the Enlightenment Tree',
    image: '/media/photos/sri-maha-bodhi.jpg',
    location: 'Mahameghavana Gardens, Sacred City',
    coordinates: '8.3448° N, 80.3972° E',
    historicalBackground:
      'Brought from Bodh Gaya by Arahant Sanghamitta Theri during the reign of King Devanampiya Tissa, this sacred fig tree (Ficus religiosa) is the oldest historically documented living tree planted by human hands, tended continuously by guardian clans and monks for over 2,300 years.',
    architectureInfo:
      'Elevated on multi-tiered granite and brick terraces enclosed by golden railings, ancient protective stone walls (Ranweta), and traditional Makara-torana gateways.',
    facts: [
      'Central living shrine of the Atamasthana (Eight Sacred Places).',
      'Protected by concentric terraces constructed by successive kings including Kirti Sri Rajasinha.',
      'Revered continuously through centuries even when the royal capital shifted south.',
    ],
    relatedVideoUrl: '/media/videos/sri-maha-bodhi.webm',
    relatedVideoTitle: 'Devotion at Jaya Sri Maha Bodhi Shrine',
    dimensions: 'Elevated 3-tier sacred maluwa terrace',
  },
  {
    id: 'ruwanwelisaya',
    order: 2,
    name: 'Ruwanwelisaya (Maha Thupa)',
    sinhalaName: 'රුවන්වැලි මහා සෑය',
    category: 'Stupas',
    isAtamasthana: true,
    isStupa: true,
    era: 'c. 140 BCE',
    subtitle: 'The Great Stupa of King Dutugemunu',
    image: '/media/photos/ruwanwelisaya.jpg',
    location: 'North of Jaya Sri Maha Bodhi, Mahavihara Precinct',
    coordinates: '8.3500° N, 80.3964° E',
    historicalBackground:
      'Envisioned by King Dutugemunu as the supreme reliquary of the Sinhalese kingdom and completed by King Saddhatissa, Ruwanwelisaya enshrines the largest collection of corporeal Buddha relics recorded in Theravada tradition.',
    architectureInfo:
      'Classic Bubbulakara (water-bubble) dome rising 103 meters (338 ft) today with a 290-meter circumference, resting on a square terrace supported by a sculpted frieze of hundreds of limestone elephants.',
    facts: [
      'Known in Pali chronicles as the Mahathupa and Swarnamali Maha Chetiya.',
      'Restored in the late 19th and early 20th centuries with its gleaming white lime-plaster dome and crystal pinnacle.',
      'Site of evening lamp offerings and Poson / Vesak pilgrimages.',
    ],
    relatedVideoUrl: '/media/videos/ruwanwelisaya.webm',
    relatedVideoTitle: 'Ruwanwelisaya Maha Seya Footage',
    dimensions: 'Height: ~103 m · Circumference: ~290 m',
  },
  {
    id: 'jetavanaramaya',
    order: 3,
    name: 'Jetavanaramaya Stupa',
    sinhalaName: 'ජේතවනාරාමය',
    category: 'Stupas',
    isAtamasthana: true,
    isStupa: true,
    era: '276 – 303 CE',
    subtitle: 'Tallest brick monument of the ancient world',
    image: '/media/photos/jetavanaramaya.jpg',
    location: 'Nandana Gardens, Eastern Sacred City',
    coordinates: '8.3516° N, 80.4036° E',
    historicalBackground:
      'Built by King Mahasena on the grounds of the Nandana Pleasure Garden as the center of the Jetavana monastic fraternity, enshrining a portion of the Buddha’s sash (patidhatu).',
    architectureInfo:
      'Originally soaring ~122 meters (400 ft) high—surpassed in antiquity only by the Great Pyramids of Khufu and Khafre at Giza—using ~93.3 million specially fired bricks bonded with lime-clay mortar over deep bedrock-anchored foundations.',
    facts: [
      'Remains the largest brick structure ever built in human history (~71 m today).',
      'Monolithic stone doorframes at its cardinal vahalkadas (frontispieces) stand over 8 meters tall.',
      'Conserved through a landmark UNESCO-backed archaeological stabilization effort.',
    ],
    relatedVideoUrl: '/media/videos/hero-anuradhapura.mp4',
    relatedVideoTitle: 'Monumental Stupas Aerial Showcase',
    dimensions: 'Original height: ~122 m · Current: ~71 m · Diameter: ~113 m',
  },
  {
    id: 'abhayagiri-dagoba',
    order: 4,
    name: 'Abhayagiri Dagoba',
    sinhalaName: 'අභයගිරි දාගැබ',
    category: 'Stupas',
    isAtamasthana: true,
    isStupa: true,
    era: '89 – 77 BCE (expanded 2nd c. CE)',
    subtitle: 'Seat of an international Buddhist university',
    image: '/media/photos/abhayagiri.jpg',
    location: 'Northern Monastic Quarter, Anuradhapura',
    coordinates: '8.3709° N, 80.3953° E',
    historicalBackground:
      'Founded by King Valagamba upon reclaiming his throne—reconciling the site where the Jain ascetic Giri once taunted him—and later expanded by Gajabahu I into the heart of a cosmopolitan monastery hosting Theravada, Mahayana, and Vajrayana scholars.',
    architectureInfo:
      'Massive brick dome rising ~75 meters today (originally ~107 m) adorned with finely carved vahalkada frontispieces featuring kalpalata floral motifs, mythical beasts, and elephant friezes.',
    facts: [
      'Visited in 410 CE by Chinese pilgrim-monk Faxian, who reported 5,000 resident monks.',
      'Surrounded by over 200 hectares of monastic ruins, refectories, and meditation pools.',
      'Features some of the finest surviving stone moonstones and Bodhisattva sculptures.',
    ],
    relatedVideoUrl: '/media/videos/hero-anuradhapura.mp4',
    relatedVideoTitle: 'Abhayagiri & Northern Sacred Precinct',
    dimensions: 'Original height: ~107 m · Current: ~75 m',
  },
  {
    id: 'thuparamaya',
    order: 5,
    name: 'Thuparamaya',
    sinhalaName: 'ථූපාරාමය',
    category: 'Stupas',
    isAtamasthana: true,
    isStupa: true,
    era: '3rd Century BCE',
    subtitle: 'The first historical stupa of Sri Lanka',
    image: '/media/photos/thuparamaya.jpg',
    location: 'North of Ruwanwelisaya, Mahameghavana',
    coordinates: '8.3553° N, 80.3965° E',
    historicalBackground:
      'Constructed by King Devanampiya Tissa immediately after the introduction of Buddhism to enshrine the right collarbone relic of Gautama Buddha, originally shaped like a heap of paddy (Dhanyakara).',
    architectureInfo:
      'Distinctive Vatadage (circular relic-house) plan featuring four concentric rings of slender monolithic octagonal stone pillars around a graceful bell-shaped stupa (~19 m tall) restored in 1842.',
    facts: [
      'Oldest stupa built in Sri Lanka following Buddhist arrival.',
      'Concentric stone pillars once supported a conical timber-and-tile roof sheltering the stupa.',
      'Pilgrims still walk clockwise between the outer granite colonnades.',
    ],
    relatedVideoUrl: '/media/videos/ruwanwelisaya.webm',
    relatedVideoTitle: 'Early Mahavihara Stupas',
    dimensions: 'Height: ~19 m · Pillars in 4 concentric rings',
  },
  {
    id: 'mirisawetiya',
    order: 6,
    name: 'Mirisawetiya Stupa',
    sinhalaName: 'මිරිසවැටිය',
    category: 'Stupas',
    isAtamasthana: true,
    isStupa: true,
    era: '161 BCE',
    subtitle: 'King Dutugemunu’s royal atonement monument',
    image: '/media/photos/mirisawetiya.jpg',
    location: 'East bank of Tissa Wewa, Sacred City',
    coordinates: '8.3450° N, 80.3889° E',
    historicalBackground:
      'According to chronicle tradition, King Dutugemunu planted his royal scepter (containing Buddha relics) at Tissa Wewa while bathing; unable to lift it afterward, he built Mirisawetiya around it as penance for eating a chili dish without first offering alms to the Sangha.',
    architectureInfo:
      'Set on a 50-acre monastic complex, featuring a crisp white bell-shaped dome (~59 m high after modern restoration) with ornate sculptural vahalkada gates.',
    facts: [
      'First monumental stupa erected by King Dutugemunu after uniting Lanka.',
      'Surrounded by ruins of ancient alms halls and monk residences overlooking Tissa Wewa.',
      'One of the revered Atamasthana sites.',
    ],
    relatedVideoUrl: '/media/videos/hero-anuradhapura.mp4',
    relatedVideoTitle: 'Tissa Wewa & Mirisawetiya Horizon',
    dimensions: 'Height: ~59 m · Precinct: 50 acres',
  },
  {
    id: 'lankarama',
    order: 7,
    name: 'Lankarama Stupa',
    sinhalaName: 'ලංකාරාමය',
    category: 'Stupas',
    isAtamasthana: true,
    isStupa: true,
    era: '1st Century BCE',
    subtitle: 'Vatadage sanctuary of the Northern Nunnery',
    image: '/media/photos/lankarama.jpg',
    location: 'North-west of Ruwanwelisaya, Abhayagiri Sector',
    coordinates: '8.3600° N, 80.3941° E',
    historicalBackground:
      'Constructed by King Valagamba (originally known as Silā Sobbhakhandaka Chetiya) near the Galhebakada shrine and traditionally associated with the Bhikkhuni (nun) community of Abhayagiri.',
    architectureInfo:
      'Intimate circular stupa surrounded by three concentric rings of 88 delicately carved granite pillars with ornamental capitals that once held a vaulted wooden vatadage roof.',
    facts: [
      'Shares the rare Vatadage circular pillar architectural typology with Thuparamaya.',
      'Inner courtyard still preserves carved stone flower altars and drainage outlets.',
      'Included among the sacred Atamasthana sites.',
    ],
    relatedVideoUrl: '/media/videos/temple-heritage.webm',
    relatedVideoTitle: 'Vatadage Architecture & Heritage',
    dimensions: 'Three concentric rings of 88 stone pillars',
  },
  {
    id: 'isurumuniya',
    order: 8,
    name: 'Isurumuniya Rock Temple',
    sinhalaName: 'ඉසුරුමුණිය',
    category: 'Rock & Royal',
    isAtamasthana: false,
    isStupa: false,
    era: '3rd Century BCE (carvings 5th–7th c. CE)',
    subtitle: 'Granite boulder monastery & Gupta-influenced masterworks',
    image: '/media/photos/isurumuniya.jpg',
    location: 'Beneath the eastern bund of Tissa Wewa',
    coordinates: '8.3346° N, 80.3903° E',
    historicalBackground:
      'Originally built by King Devanampiya Tissa for 500 high-caste novices who entered the monastic order (Issara-samana), and later adorned under King Kassapa I (5th c. CE).',
    architectureInfo:
      'Carved directly into natural gneiss boulders beside a lotus pond, housing rock-cut elephants bathing in water and an adjacent archaeological museum.',
    facts: [
      'Home to the famed "Isurumuniya Lovers" sandstone relief and "The Man and Horse Head" carving.',
      'Features playful rock-cut elephants sculpted just above the water line of the pond.',
      'Commands panoramic views over Tissa Wewa and Ranmasu Uyana.',
    ],
    relatedVideoUrl: '/media/videos/hero-anuradhapura.mp4',
    relatedVideoTitle: 'Isurumuniya & Tissa Wewa Boulders',
    dimensions: 'Twin granite outcrops & rock-cut pond sanctuary',
  },
  {
    id: 'samadhi-buddha',
    order: 9,
    name: 'Samadhi Buddha Statue',
    sinhalaName: 'සමාධි බුද්ධ ප්‍රතිමාව',
    category: 'Rock & Royal',
    isAtamasthana: false,
    isStupa: false,
    era: '4th – 5th Century CE',
    subtitle: 'Pinnacle of Anuradhapura sculptural serenity',
    image: '/media/photos/samadhi-buddha.jpg',
    location: 'Mahamewna Park, Abhayagiri Precinct',
    coordinates: '8.3665° N, 80.3991° E',
    historicalBackground:
      'Rediscovered in 1886 partially buried beneath jungle earth, this dolomite marble image captures the Buddha in deep Dhyana Mudra (meditation posture), likely once one of four cardinal statues around a Bodhi shrine.',
    architectureInfo:
      'Carved from crystalline dolomite limestone standing 2.2 meters tall, celebrated for its subtle half-closed gaze, cling-draped sanghati robe, and serene meditative equilibrium.',
    facts: [
      'Indian Prime Minister Jawaharlal Nehru famously wrote in his autobiography that a photograph of this statue brought him immense peace in prison.',
      'Features subtle surface traces of ancient mineral pigment and plaster.',
      'Sheltered beneath a modern open pavilion preserving natural ambient light.',
    ],
    relatedVideoUrl: '/media/videos/sri-maha-bodhi.webm',
    relatedVideoTitle: 'Sacred Buddhist Sculptural Heritage',
    dimensions: 'Height: 2.22 m (7 ft 3 in) in Dolomite Marble',
  },
  {
    id: 'kuttam-pokuna',
    order: 10,
    name: 'Kuttam Pokuna (Twin Ponds)',
    sinhalaName: 'කුට්ටම් පොකුණ',
    category: 'Monasteries & Baths',
    isAtamasthana: false,
    isStupa: false,
    era: '6th – 8th Century CE',
    subtitle: 'Masterpiece of monastic hydraulic bathing architecture',
    image: '/media/photos/kuttam-pokuna.jpg',
    location: 'Abhayagiri Monastic Complex',
    coordinates: '8.3712° N, 80.4024° E',
    historicalBackground:
      'Constructed for the monks of the Abhayagiri Vihara, these twin rectangular granite-lined bathing pools exemplify both aesthetic geometry and sophisticated water filtration.',
    architectureInfo:
      'Two asymmetrical rectangular stone pools (40 m and 28 m long) with stepped granite terraces, Punkalasa (pots of abundance) reliefs, a five-hooded Naga water spout, and subterranean silt-trap chambers.',
    facts: [
      'Water entered through an underground stone aqueduct, passed through a filtration chamber, and emerged via a makara/lion spout.',
      'Steps descend smoothly into multiple depth levels to remain usable even in dry seasons.',
      'Surrounded by quiet woodland paths inside Abhayagiri.',
    ],
    relatedVideoUrl: '/media/videos/polonnaruwa-quadrangle.webm',
    relatedVideoTitle: 'Ancient Stone Pools & Monastic Engineering',
    dimensions: 'North Pool: 28×16 m · South Pool: 40×16 m',
  },
  {
    id: 'lovamahapaya',
    order: 11,
    name: 'Lovamahapaya (Brazen Palace)',
    sinhalaName: 'ලෝවාමහාපාය',
    category: 'Monasteries & Baths',
    isAtamasthana: true,
    isStupa: false,
    era: '2nd Century BCE (rebuilt 12th c. CE)',
    subtitle: '1,600 monolithic pillars of the Mahavihara Chapter House',
    image: '/media/photos/lovamahapaya.jpg',
    location: 'Between Jaya Sri Maha Bodhi and Ruwanwelisaya',
    coordinates: '8.3461° N, 80.3976° E',
    historicalBackground:
      'Erected by King Dutugemunu as the Uposathaghara (confession and chapter hall) for the Mahavihara monks, originally rising nine storeys high and roofed in gleaming bronze/copper tiles.',
    architectureInfo:
      'A vast 40×40 grid of 1,600 dressed granite pillars that originally carried timber beams, upper residential storeys, and an ornate central preaching pavilion.',
    facts: [
      'Could accommodate over 1,000 monks during Uposatha ceremonies.',
      'Rebuilt multiple times in antiquity; the surviving pillar forest dates largely to King Parakramabahu I’s 12th-century restoration.',
      'One of the sacred Atamasthana sites.',
    ],
    relatedVideoUrl: '/media/videos/ruwanwelisaya.webm',
    relatedVideoTitle: 'Mahavihara Precinct Walk',
    dimensions: '40 × 40 grid (1,600 granite pillars)',
  },
  {
    id: 'bodhi-surroundings',
    order: 12,
    name: 'Jaya Sri Maha Bodhi Surroundings',
    sinhalaName: 'මහමෙව්නා උයන හා බෝධි ප්‍රාකාරය',
    category: 'Atamasthana',
    isAtamasthana: false,
    isStupa: false,
    era: '3rd Century BCE – 18th Century CE',
    subtitle: 'Mahameghavana sanctuaries, shrines & ancient perimeter walls',
    image: '/media/photos/bodhi-surroundings.jpg',
    location: 'Mahameghavana Gardens Core',
    coordinates: '8.3446° N, 80.3975° E',
    historicalBackground:
      'Dedicated to the Sangha by King Devanampiya Tissa in 249 BCE, Mahameghavana became the sacred nucleus of Anuradhapura, encompassing protective parivara Bodhi saplings, alms halls, bronze image houses, and guardian walls.',
    architectureInfo:
      'Includes the outer stone enclosure wall (constructed under King Kirti Sri Rajasinha to deter wild elephants), the golden Ranweta, the Sandakada Pahana entrances, and surrounding monastic terraces.',
    facts: [
      'Contains offshoot Parivara Bodhi trees planted directly beneath the outer terrace.',
      'Pilgrims in white attire offer jasmine flowers, incense, and milk-rice (Kiri Ahara) at dawn.',
      'Continuous ceremonial drumming (Hewisi) echoes daily at prescribed prayer hours.',
    ],
    relatedVideoUrl: '/media/videos/temple-drums.webm',
    relatedVideoTitle: 'Ceremonial Temple Drumming & Offering Traditions',
    dimensions: 'Multi-walled sacred courtyard & parivara shrines',
  },
  {
    id: 'vessagiriya',
    order: 13,
    name: 'Vessagiriya Rock Monastery',
    sinhalaName: 'වෙස්සගිරිය',
    category: 'Rock & Royal',
    isAtamasthana: false,
    isStupa: false,
    era: '3rd Century BCE',
    subtitle: 'Forest caves with the earliest Brahmi donor inscriptions',
    image: '/media/photos/vessagiriya.jpg',
    location: 'South of Isurumuniya, Anuradhapura',
    coordinates: '8.3272° N, 80.3886° E',
    historicalBackground:
      'Named after 500 Vaishya (merchant guild) converts ordained by Mahinda Thera during the reign of Devanampiya Tissa; later patronized by King Kassapa I as Bo-Upulvan-Kasubgiri Vihara.',
    architectureInfo:
      'Three clusters of natural granite boulders carved with kataram (drip-ledges) to deflect monsoon rain away from meditation caves, paired with brick walls, plastered ceilings, and Early Brahmi epigraphs.',
    facts: [
      'Features 23 caves bearing crisp Early Brahmi inscriptions from the 3rd–1st centuries BCE.',
      'Offers quiet, uncrowded exploration among ancient rock overhangs and brick stupa foundations.',
      'Connected historically to the nearby Ranmasu Uyana royal water gardens.',
    ],
    relatedVideoUrl: '/media/videos/polonnaruwa-quadrangle.webm',
    relatedVideoTitle: 'Ancient Rock Cave Monasteries',
    dimensions: '23 inscribed boulder caves across 3 rock outcrops',
  },
  {
    id: 'rathna-prasadaya',
    order: 14,
    name: 'Rathna Prasadaya (Jewel Palace)',
    sinhalaName: 'රත්න ප්‍රාසාදය',
    category: 'Monasteries & Baths',
    isAtamasthana: false,
    isStupa: false,
    era: '2nd Century CE (rebuilt 8th c. CE)',
    subtitle: 'Home of the finest Cobra-King Guard Stone in Sri Lanka',
    image: '/media/photos/rathna-prasadaya.jpg',
    location: 'Abhayagiri Monastic Complex',
    coordinates: '8.3679° N, 80.3928° E',
    historicalBackground:
      'Originally built by King Kanittha Tissa (164–192 CE) and dramatically enlarged into a towering multi-storey Uposathaghara by King Mahinda II (777–797 CE) for the Tapovana monks of Abhayagiri.',
    architectureInfo:
      'Elevated stone plinth supported by heavy dressed granite pillars, flanked by a ceremonial staircase featuring Sri Lanka’s most celebrated Muragala (Guard Stone) depicting a royal Naga-raja holding a Punkalasa pot of plenty.',
    facts: [
      'Its Cobra-King Guard Stone is widely regarded by art historians as the zenith of Anuradhapura stone sculpture.',
      'Once housed a life-sized golden Buddha image referenced in early medieval chronicles.',
      'Exemplifies Abhayagiri’s refined late-Anuradhapura architectural craftsmanship.',
    ],
    relatedVideoUrl: '/media/videos/temple-heritage.webm',
    relatedVideoTitle: 'Sculptural Masterworks of Anuradhapura',
    dimensions: 'Monumental stone plinth & sculpted Muragala portal',
  },
  {
    id: 'eth-pokuna',
    order: 15,
    name: 'Eth Pokuna (Elephant Pond)',
    sinhalaName: 'ඇත් පොකුණ',
    category: 'Monasteries & Baths',
    isAtamasthana: false,
    isStupa: false,
    era: '3rd – 6th Century CE',
    subtitle: 'Colossal man-made reservoir for 5,000 resident monks',
    image: '/media/photos/eth-pokuna.jpg',
    location: 'South-west of Abhayagiri Dagoba',
    coordinates: '8.3666° N, 80.3914° E',
    historicalBackground:
      'Built to supply daily bathing and domestic water for the vast monastic population of Abhayagiri Vihara—roughly six times larger than Kuttam Pokuna.',
    architectureInfo:
      'Gigantic rectangular stone-lined tank measuring 159 meters long, 52.7 meters wide, and 9.5 meters deep, capable of holding 75,000 cubic meters of water fed via underground stone conduits from Periyakulama tank.',
    facts: [
      'Largest ancient man-made stone pond inside the Anuradhapura monastic zone.',
      'Its subterranean hydraulic feeder channels remain visible in the masonry walls.',
      'Local folklore nicknamed it "Elephant Pond" simply for its monumental scale.',
    ],
    relatedVideoUrl: '/media/videos/hero-anuradhapura.mp4',
    relatedVideoTitle: 'Abhayagiri Water Engineering',
    dimensions: '159 m × 52.7 m × 9.5 m deep (75,000 m³)',
  },
  {
    id: 'dakkhina-stupa',
    order: 16,
    name: 'Dakkhina Stupa',
    sinhalaName: 'දක්ඛිණ ස්ථූපය',
    category: 'Stupas',
    isAtamasthana: false,
    isStupa: true,
    era: '1st Century BCE',
    subtitle: 'Southern brick stupa linked to Dutugemunu & Elara chronicles',
    image: '/media/photos/dakkhina-stupa.jpg',
    location: 'South of Jaya Sri Maha Bodhi, near Sri Maha Bodhi Road',
    coordinates: '8.3389° N, 80.3967° E',
    historicalBackground:
      'Built by Uttiya, a minister of King Valagamba, on the southern monastic precinct; later mid-20th-century excavations uncovered a cremation mound beneath its core, sparking famous archaeological debates linking it to King Dutugemunu (though historically long misidentified as Elara’s tomb).',
    architectureInfo:
      'Massive weathered red-brick stupa mound rising ~12 meters high from a square terraced platform with carved stone vahalkada remains and lengthy Brahmi slab inscriptions.',
    facts: [
      'Excavated by Dr. Senarath Paranavitana in 1948, revealing charcoal and ash deposits beneath the masonry.',
      'Features long 3rd-century CE rock inscriptions recording land grants to the Dakkhina Vihara.',
      'Offers an evocative glimpse of an unrestored brick stupa silhouette.',
    ],
    relatedVideoUrl: '/media/videos/ruwanwelisaya.webm',
    relatedVideoTitle: 'Archaeological Stupa Excavation Heritage',
    dimensions: 'Base diameter: ~56 m · Brick mound height: ~12 m',
  },
];

export const ANCIENT_KINGS: KingProfile[] = [
  {
    id: 'pandukabhaya',
    name: 'King Pandukabhaya',
    paliTitle: 'Founder Sovereign of Anuradhapura',
    reignDates: 'c. 437 – 367 BCE (Mahavamsa Tradition)',
    dynasty: 'Vijaya Dynasty',
    portraitImage: '/src/assets/images/king_pandukabhaya_reconstruction_1796793023112.jpg',
    portraitLabel: 'Artistic Historical Reconstruction — Not a Contemporary Portrait',
    crestSymbol: 'Planned City Mandala & Abhaya Wewa',
    summary:
      'The visionary urban planner who elevated Anuradhagama into a fortified royal metropolis, demarcating civic quarters, hospitals, sanitation guilds, religious shrines, and Anuradhapura’s earliest major reservoir.',
    achievements: [
      'Established fixed municipal boundaries and four fortified cardinal gates.',
      'Constructed Abhaya Wewa (modern Basawakkulama), pioneering urban hydraulic engineering.',
      'Created dedicated quarters for diverse religious ascetics, merchants, and civic maintenance guilds.',
    ],
    constructions: ['Anuradhapura Walled Citadel', 'Abhaya Wewa (Basawakkulama)', 'Royal Gardens'],
    historicalEvents:
      'According to chronicle tradition, Pandukabhaya unified rival regional chieftains after years of strategic campaigns and reigned 70 years in stability, laying the territorial foundation for Sri Lanka’s classical civilization.',
  },
  {
    id: 'devanampiya-tissa',
    name: 'King Devanampiya Tissa',
    paliTitle: 'Beloved of the Gods · Patron of the Dharma',
    reignDates: 'c. 250 – 210 BCE',
    dynasty: 'Vijaya Dynasty',
    portraitImage: '/src/assets/images/king_devanampiya_tissa_1796793024878.jpg',
    portraitLabel: 'Artistic Historical Reconstruction — Not a Contemporary Portrait',
    crestSymbol: 'Sacred Bodhi Sapling & Dharmachakra',
    summary:
      'A diplomatic contemporary of Mauryan Emperor Ashoka whose conversion at Mihintale transformed Sri Lankan art, architecture, literacy, and governance for over two millennia.',
    achievements: [
      'Welcomed Arahant Mahinda Thera and established Buddhism as the spiritual pillar of the realm.',
      'Received Sanghamitta Theri and enshrined the Jaya Sri Maha Bodhi sapling in Mahameghavana.',
      'Constructed Sri Lanka’s first historical stupa (Thuparamaya) and donated Tissa Wewa for irrigation.',
    ],
    constructions: ['Thuparamaya Stupa', 'Mahavihara Monastery', 'Tissa Wewa', 'Isurumuniya & Vessagiriya'],
    historicalEvents:
      'On Poson Full Moon day, while hunting near Mihintale, the King encountered Mahinda Thera; his royal consecration using Ashokan regalia forged enduring cultural ties between Lanka and India.',
  },
  {
    id: 'dutugemunu',
    name: 'King Dutugemunu (Dutthagamani)',
    paliTitle: 'Unifier of Lanka · Builder of the Great Thupa',
    reignDates: '161 – 137 BCE',
    dynasty: 'Ruhuna Royal House',
    portraitImage: '/src/assets/images/king_dutugemunu_warrior_1796793025399.jpg',
    portraitLabel: 'Artistic Historical Reconstruction — Not a Contemporary Portrait',
    crestSymbol: 'Royal Lion Banner & Mahastupa Dome',
    summary:
      'Remembered as the heroic unifier of the island and supreme architectural patron who launched Anuradhapura’s monumental building age with Ruwanwelisaya and the nine-storey Lovamahapaya.',
    achievements: [
      'Reunified the island under a single sovereign throne after campaigns from Magama (Ruhuna).',
      'Built Mirisawetiya, the nine-storey Brazen Palace (Lovamahapaya), and laid the foundations of Ruwanwelisaya.',
      'Established 18 hospitals and widespread welfare charities across the kingdom.',
    ],
    constructions: ['Ruwanwelisaya Maha Seya', 'Lovamahapaya (Brazen Palace)', 'Mirisawetiya Stupa'],
    historicalEvents:
      'Revered in the Mahavamsa for paying all builders fair wages in gold rather than forced corvée labor during the construction of Ruwanwelisaya.',
  },
  {
    id: 'saddhatissa',
    name: 'King Saddhatissa',
    paliTitle: 'The Pious Builder · Brother of Dutugemunu',
    reignDates: '137 – 119 BCE',
    dynasty: 'Ruhuna Royal House',
    portraitImage: null,
    portraitLabel: 'Symbolic Royal Emblem — Artistic Historical Tribute',
    crestSymbol: 'Chhatra Spire & Golden Paddy Sheaf',
    summary:
      'Brother and chief agricultural organizer to King Dutugemunu, Saddhatissa oversaw the completion of Ruwanwelisaya’s superstructure and expanded Digavapi’s rice-bowl irrigation.',
    achievements: [
      'Completed the plastering, square harmika, and pinnacle of Ruwanwelisaya after Dutugemunu’s passing.',
      'Constructed Dakkhinagiri Vihara and numerous rural reservoirs to guarantee food security.',
      'Governed peacefully for 18 years, consolidating monastic and agrarian institutions.',
    ],
    constructions: ['Completion of Ruwanwelisaya', 'Dighavapi Stupa', 'Padaviya-region tanks'],
    historicalEvents:
      'Before Dutugemunu died, Saddhatissa famously draped the unfinished brick dome of Ruwanwelisaya in white cloth and bamboo so his dying brother could behold the Great Stupa in full splendor.',
  },
  {
    id: 'valagamba',
    name: 'King Valagamba (Vattagamani Abhaya)',
    paliTitle: 'Restorer of Sovereignty & Patron of Written Scripture',
    reignDates: '103 BCE & 89 – 77 BCE',
    dynasty: 'Anuradhapura Royal Line',
    portraitImage: '/src/assets/images/king_valagamba_chronicle_1796793026079.jpg',
    portraitLabel: 'Artistic Historical Reconstruction — Not a Contemporary Portrait',
    crestSymbol: 'Ola-Leaf Tripitaka Manuscript',
    summary:
      'Endured fourteen years of exile after foreign invasion and famine before reclaiming Anuradhapura, founding Abhayagiri Vihara, and witnessing the historic transcription of the Pali Canon onto palm leaves.',
    achievements: [
      'Reclaimed Anuradhapura from Pandyan occupation and restored political stability.',
      'Founded Abhayagiri Vihara, which grew into one of Asia’s foremost Buddhist centers of learning.',
      'Presided over the era when the Pali Tripitaka was first committed to written ola-leaf manuscripts at Aluvihara.',
    ],
    constructions: ['Abhayagiri Dagoba & Vihara', 'Lankarama', 'Dambulla Rock Temple patronage'],
    historicalEvents:
      'Fearing that war and the devastating Baminitiya Saya famine could break the oral transmission of Buddhist scriptures, 500 elders assembled at Aluvihara to record the Canon in writing.',
  },
  {
    id: 'vasabha',
    name: 'King Vasabha',
    paliTitle: 'Founder of the Lambakanna Dynasty & Master Hydraulic King',
    reignDates: '67 – 111 CE',
    dynasty: 'First Lambakanna Dynasty',
    portraitImage: null,
    portraitLabel: 'Symbolic Royal Emblem — Artistic Historical Tribute',
    crestSymbol: 'Subterranean Conduit & Twelve Reservoirs',
    summary:
      'The visionary founder of the Lambakanna dynasty who reigned 44 years, built 11 major reservoirs and 12 canals, and strengthened Anuradhapura’s city walls and subterranean urban waterworks.',
    achievements: [
      'Constructed 11 large irrigation tanks and 12 interlinked canals across northern Sri Lanka.',
      'Raised the city fortification walls of Anuradhapura and built four ornate bathing pools.',
      'Installed underground terracotta water conduits supplying the capital.',
    ],
    constructions: ['Elahera Canal system', 'Maha Vilachchiya Wewa', 'Anuradhapura City Walls'],
    historicalEvents:
      'Inscriptions of Vasabha across the island confirm systematic state-sponsored irrigation revenue and unprecedented 1st-century civic prosperity.',
  },
  {
    id: 'gajabahu-1',
    name: 'King Gajabahu I',
    paliTitle: 'Sovereign of Diplomacy & Expansion',
    reignDates: '114 – 136 CE',
    dynasty: 'First Lambakanna Dynasty',
    portraitImage: null,
    portraitLabel: 'Symbolic Royal Emblem — Artistic Historical Tribute',
    crestSymbol: 'Royal Conch & Abhayagiri Vahalkada',
    summary:
      'Grandson of King Vasabha celebrated for bold regional diplomacy with South India, enlarging Abhayagiri Dagoba, and building the Mirisawetiya monastic enhancements.',
    achievements: [
      'Significantly enlarged the Abhayagiri Stupa and erected its grand carved stone vahalkadas.',
      'Constructed the Gamini Tissa tank and strengthened maritime diplomacy.',
      'Commemorated in both Sinhalese chronicles and the Tamil epic Silappatikaram.',
    ],
    constructions: ['Abhayagiri Stupa Enlargement', 'Gamini Tissa Reservoir', 'Ratnamali enhancements'],
    historicalEvents:
      'Traditional chronicles recount his expedition to the Chola kingdom to rescue captive Sinhalese workers and recover the sacred Bowl Relic.',
  },
  {
    id: 'mahasena',
    name: 'King Mahasena',
    paliTitle: 'The Tank Builder & Architect of Jetavanaramaya',
    reignDates: '276 – 303 CE',
    dynasty: 'First Lambakanna Dynasty',
    portraitImage: '/src/assets/images/king_mahasena_reservoirs_1796793026148.jpg',
    portraitLabel: 'Artistic Historical Reconstruction — Not a Contemporary Portrait',
    crestSymbol: 'Jetavanaramaya Spire & Minneriya Tank',
    summary:
      'One of Sri Lanka’s greatest hydraulic engineers and monument builders—constructed sixteen massive reservoirs including Minneriya and erected Jetavanaramaya, the tallest brick structure in the ancient world.',
    achievements: [
      'Constructed Jetavanaramaya Stupa (~122 m originally), a marvel of ancient structural engineering.',
      'Built 16 major reservoirs—including Minneriya Wewa (4,670 acres)—transforming dry-zone agriculture.',
      'Later revered as "Minneriya Deviyo" by grateful agrarian communities.',
    ],
    constructions: ['Jetavanaramaya Stupa', 'Minneriya Wewa', 'Kaudulla & Hurulu Wewa systems'],
    historicalEvents:
      'His reign witnessed pivotal doctrinal debates between the Mahavihara and Abhayagiri schools, culminating in the establishment of the third major fraternity at Jetavana.',
  },
];

export const RESERVOIRS: ReservoirItem[] = [
  {
    id: 'basawakkulama',
    name: 'Basawakkulama (Abhaya Wewa)',
    ancientName: 'Abhaya Wewa',
    builder: 'King Pandukabhaya',
    era: '4th Century BCE',
    capacityNote: 'Oldest datable surviving large-scale reservoir in Sri Lanka',
    surfaceArea: '~103 hectares (255 acres)',
    image: '/media/photos/basawakkulama.jpg',
    engineeringSummary:
      'Constructed across a shallow natural valley west of the Citadel using a compacted earthen bund reinforced with stone riprap (ralapana) to absorb wave erosion.',
    waterManagementRole:
      'Supplied potable water, urban moat pressure, and garden irrigation directly to the early royal citadel and northern monastic quarters.',
  },
  {
    id: 'tissa-wewa',
    name: 'Tissa Wewa',
    ancientName: 'Tissavapi',
    builder: 'King Devanampiya Tissa',
    era: '3rd Century BCE',
    capacityNote: 'Linked via canal to Kala Wewa (54 miles away)',
    surfaceArea: '~160 hectares (395 acres)',
    image: '/media/photos/tissa-wewa.jpg',
    engineeringSummary:
      'Features a 3.2-kilometer earthen embankment and a masterwork stone bisokotuwa (valve pit) controlling outflow under intense hydrostatic pressure without eroding the dam wall.',
    waterManagementRole:
      'Irrigated the royal gardens of Ranmasu Uyana, the Isurumuniya precinct, and vast paddy tracts south of Mahavihara.',
  },
  {
    id: 'nuwara-wewa',
    name: 'Nuwara Wewa',
    ancientName: 'Nagara Vapi',
    builder: 'King Vattagamani / Gajabahu I era',
    era: '1st Century BCE – 2nd Century CE',
    capacityNote: 'Largest of the city-ringing tanks (~1,196 hectares)',
    surfaceArea: '~1,196 hectares (2,955 acres)',
    image: '/media/photos/nuwara-wewa.jpg',
    engineeringSummary:
      'A massive 4.8-kilometer eastern embankment harnessing seasonal Malwathu Oya floodwaters via a stone-faced intake channel and twin sluice gates.',
    waterManagementRole:
      'Provided flood-buffer storage and dry-season irrigation across eastern Anuradhapura, remaining vital to modern town agriculture today.',
  },
  {
    id: 'kala-wewa',
    name: 'Kala Wewa & Yoda Ela (Jaya Ganga)',
    ancientName: 'Kalavapi',
    builder: 'King Dhatusena',
    era: '459 – 477 CE',
    capacityNote: '54-mile Yoda Ela canal drops only 10–17 cm per kilometer',
    surfaceArea: '~2,580 hectares (6,380 acres)',
    image: '/media/photos/kala-wewa.jpg',
    engineeringSummary:
      'Impounded the Kala Oya behind a 6.9-kilometer dam with an iconic stone spill and dispatched the 87-kilometer Yoda Ela (Jaya Ganga) trans-basin contour canal across undulating terrain to Tissa Wewa.',
    waterManagementRole:
      'Acted as the regional mega-reservoir feeding dozens of cascading village tanks along its gentle 1:10,000 gradient before replenishing Anuradhapura.',
  },
];

export const MONASTERIES: MonasteryProfile[] = [
  {
    id: 'mahavihara',
    name: 'Mahavihara Fraternity',
    founded: '249 BCE by King Devanampiya Tissa',
    tradition: 'Orthodox Theravada Center',
    patron: 'Devanampiya Tissa, Dutugemunu, Buddhaghosa (5th c. CE)',
    image: '/media/photos/mahavihara-library.jpg',
    description:
      'Established around the Jaya Sri Maha Bodhi in Mahameghavana, the Mahavihara served as the global custodian of Theravada Vinaya, Pali commentaries, and Sri Lankan chronicle historiography.',
    architecturalHighlights: [
      'Centered on Jaya Sri Maha Bodhi, Ruwanwelisaya, Thuparamaya, and the 1,600-pillar Lovamahapaya.',
      'Included formal alms-halls (Mahapali), libraries, and stone bathing ponds.',
    ],
    scholarlyLegacy:
      'In the 5th century CE, the great Indian scholar Acharya Buddhaghosa resided at Mahavihara to translate and compile the Sinhala commentaries into Pali, authoring the monumental Visuddhimagga.',
  },
  {
    id: 'abhayagiri-monastery',
    name: 'Abhayagiri Vihara',
    founded: '89 BCE by King Valagamba',
    tradition: 'Cosmopolitan Theravada & Mahayana Scholarship',
    patron: 'Valagamba, Gajabahu I, Sena II',
    image: '/media/photos/abhayagiri-railing.jpg',
    description:
      'Covering over 200 hectares north of the Citadel, Abhayagiri evolved into an open, internationally connected monastic university welcoming visiting monks from China, India, and Southeast Asia.',
    architecturalHighlights: [
      'Home to Abhayagiri Dagoba, Kuttam Pokuna Twin Ponds, Eth Pokuna, Rathna Prasadaya, and Samadhi Buddha.',
      'Distinctive Western Monasteries (Tapovana) with Padhanaghara double-platform meditation pavilions.',
    ],
    scholarlyLegacy:
      'Chinese pilgrim Faxian stayed here for two years (410–412 CE), documenting vibrant debates, processions of the Tooth Relic, and 5,000 resident monks.',
  },
  {
    id: 'jetavana-monastery',
    name: 'Jetavana Monastery',
    founded: 'c. 300 CE by King Mahasena',
    tradition: 'Sagalika Nikaya · Monumental Architecture',
    patron: 'King Mahasena & Sirimeghavanna',
    image: '/media/photos/jetavanaramaya.jpg',
    description:
      'Carved out of the Nandana Pleasure Gardens between Mahavihara and Abhayagiri, Jetavana formed the third major monastic complex of Anuradhapura, balancing meditation cells with urban grandeur.',
    architecturalHighlights: [
      'Anchored by Jetavanaramaya brick stupa and its towering monolithic granite vahalkada portals.',
      'Carefully planned grid of Bodhighara shrines, image houses (Patimaghara), and paved walkways.',
    ],
    scholarlyLegacy:
      'Excavations at Jetavana yielded gold-foil Sanskrit-Pali Prajnaparamita fragments, Roman/Persian trade coins, and delicate glazed ceramics proving Anuradhapura’s Indian Ocean trade links.',
  },
];

export const ARCHAEOLOGY_ARTIFACTS: ArchaeologyArtifact[] = [
  {
    id: 'moonstone',
    title: 'Sandakada Pahana (Moonstone)',
    sinhalaTerm: 'සඳකඩ පහණ',
    period: '4th – 9th Century CE',
    siteFound: 'Queen’s Pavilion & Abhayagiri Entrances',
    image: '/media/photos/moonstone.jpg',
    description:
      'A semicircular carved granite threshold stone placed at the foot of monastic staircases, displaying concentric rings of flames, four beasts (elephant, horse, lion, bull), liyawela foliage, hamsa geese, and an inner lotus.',
    significance:
      'Interpreted by Paranavitana as a visual sermon in stone depicting the cycle of Samsara and spiritual purification leading to Nirvana at the threshold of the shrine.',
  },
  {
    id: 'guard-stone',
    title: 'Muragala (Guard Stones)',
    sinhalaTerm: 'මුරගල',
    period: '6th – 9th Century CE',
    siteFound: 'Rathna Prasadaya & Monastic Stairways',
    image: '/media/photos/rathna-prasadaya.jpg',
    description:
      'Paired arched granite stelae flanking temple balustrades (Korawakgala). Mature Anuradhapura examples depict a graceful Nagaraja (serpent king) beneath a seven-hooded cobra canopy holding a Punkalasa pot of abundance.',
    significance:
      'Symbols of fertility, prosperity, and spiritual protection marking the transition from worldly space into sacred ground.',
  },
  {
    id: 'stone-inscriptions',
    title: 'Brahmi & Pillar Inscriptions',
    sinhalaTerm: 'සෙල්ලිපි හා ටැම් ලිපි',
    period: '3rd Century BCE – 10th Century CE',
    siteFound: 'Vessagiriya, Mihintale & Citadel',
    image: '/media/photos/pillar-inscription.jpg',
    description:
      'Hundreds of rock-ledge Brahmi donor inscriptions and later medieval Attani pillar edicts recording royal tax immunities, monastic rules, hospital endowments, and guild donations.',
    significance:
      'Provide primary epigraphic verification independent of later chronicles for royal genealogies, Sinhalese linguistic evolution, and civic administration.',
  },
  {
    id: 'meditation-pillars',
    title: 'Padhanaghara Meditation Spaces & Pillars',
    sinhalaTerm: 'පධානඝර හා ගල් කණු',
    period: '7th – 9th Century CE',
    siteFound: 'Western Monasteries & Lovamahapaya',
    image: '/media/photos/lovamahapaya.jpg',
    description:
      'Austerely unadorned twin stone platforms connected by a monolithic slab bridge over a shallow moat, paired with forest-monastery granite pillars and unadorned urinals carved as philosophical statements of ascetic detachment.',
    significance:
      'Reflects the rise of strict forest-dwelling meditation lineages (Pamsukulika monks) in contrast to ornate urban monasteries.',
  },
];

export const VIDEO_ITEMS: VideoItem[] = [
  {
    id: 'vid-aerial-dawn',
    title: 'Sacred City Dawn — Aerial Horizon Reel',
    category: 'Aerial Drone Films',
    duration: '0:37',
    videoUrl: '/media/videos/hero-anuradhapura.mp4',
    posterUrl: '/media/photos/hero-anuradhapura-poster.jpg',
    description:
      'Sweeping sunrise panorama over Ruwanwelisaya, Mihintale highlands, Jetavanaramaya, Abhayagiriya, Jaya Sri Maha Bodhi, and Tissa Wewa reservoir.',
    sourceAttribution: 'Anuradhapura aerial showcase & CC0 Mihintale panoramic footage',
  },
  {
    id: 'vid-ruwanwelisaya',
    title: 'Ruwanwelisaya Maha Seya Pilgrimage',
    category: 'Sacred Places',
    duration: '0:06',
    videoUrl: '/media/videos/ruwanwelisaya.webm',
    posterUrl: '/media/photos/ruwanwelisaya.jpg',
    description:
      'Scenic view capturing the gleaming white Bubbulakara dome, sculpted elephant terrace wall, and sacred courtyard of Ruwanwelisaya.',
    sourceAttribution: 'Wikimedia Commons · CC-licensed Anuradhapura photography reel',
  },
  {
    id: 'vid-bodhi',
    title: 'Jaya Sri Maha Bodhi Sanctuary',
    category: 'Buddhist Heritage',
    duration: '0:06',
    videoUrl: '/media/videos/sri-maha-bodhi.webm',
    posterUrl: '/media/photos/sri-maha-bodhi.jpg',
    description:
      'Serene view rising across the stone Makara staircase to the sacred canopy of the Jaya Sri Maha Bodhi inside Mahameghavana Gardens.',
    sourceAttribution: 'Wikimedia Commons · CC-licensed Anuradhapura heritage sequence',
  },
  {
    id: 'vid-vatadage',
    title: 'Ancient Stone Quadrangle & Pillars',
    category: 'Ancient Architecture',
    duration: '0:31',
    videoUrl: '/media/videos/polonnaruwa-quadrangle.webm',
    posterUrl: '/media/photos/thuparamaya.jpg',
    description:
      'Exploration of classical Rajarata stone colonnades, moonstones, and Vatadage shrine architecture descended from Anuradhapura prototypes.',
    sourceAttribution: 'Wikimedia Commons · CC-licensed architectural video',
  },
  {
    id: 'vid-drums',
    title: 'Hewisi Ceremonial Temple Drumming',
    category: 'Historical Documentary',
    duration: '0:16',
    videoUrl: '/media/videos/temple-drums.webm',
    posterUrl: '/media/photos/bodhi-surroundings.jpg',
    description:
      'Traditional Sri Lankan Buddhist temple Hewisi percussion and conch offerings that accompany daily shrine worship across the Cultural Triangle.',
    sourceAttribution: 'Wikimedia Commons · CC-licensed cultural recording',
  },
  {
    id: 'vid-temple-heritage',
    title: 'Mihintale Sacred Ridge & Plains Panorama',
    category: 'Ancient Kingdoms',
    duration: '0:10',
    videoUrl: '/media/videos/temple-heritage.webm',
    posterUrl: '/media/photos/mihintale.jpg',
    description:
      'Live panoramic footage from the sacred peak of Mihintale looking across Anuradhapura’s emerald forest canopy and ancient reservoirs.',
    sourceAttribution: 'Archive.org CC0 · Public domain Sri Lanka heritage footage',
  },
  {
    id: 'vid-irrigation',
    title: 'Reservoir Horizons & Hydraulic Valleys',
    category: 'Ancient Irrigation',
    duration: '0:37',
    videoUrl: '/media/videos/hero-anuradhapura.mp4',
    posterUrl: '/media/photos/tissa-wewa.jpg',
    description:
      'Visual survey of Tissa Wewa, Mihintale tank vistas, and the lush dry-zone tank cascade encircling Anuradhapura’s ancient brick monuments.',
    sourceAttribution: 'Heritage aerial & irrigation visual chronicle',
  },
  {
    id: 'vid-modern',
    title: 'Mahavihara Sacred Zone Vista',
    category: 'Modern Anuradhapura',
    duration: '0:06',
    videoUrl: '/media/videos/ruwanwelisaya.webm',
    posterUrl: '/media/photos/railway-station.jpg',
    description:
      'Present-day Sacred City tranquility connecting open parkland to the preserved UNESCO World Heritage stupa terraces.',
    sourceAttribution: 'Wikimedia Commons · CC-licensed Anuradhapura reel',
  },
];

export const PHOTO_GALLERY: PhotoItem[] = [
  {
    id: 'ph-1',
    title: 'Ruwanwelisaya Morning Splendor',
    category: 'Stupas',
    imageUrl: '/media/photos/ruwanwelisaya.jpg',
    location: 'Mahavihara Sacred Zone',
    caption: 'The white-plastered Bubbulakara dome rising above its carved elephant terrace.',
    aspectClass: 'tall',
  },
  {
    id: 'ph-2',
    title: 'Jetavanaramaya Brick Colossal',
    category: 'Stupas',
    imageUrl: '/media/photos/jetavanaramaya.jpg',
    location: 'Nandana Gardens',
    caption: 'Over 93 million ancient baked bricks forming the tallest brick monument of antiquity.',
    aspectClass: 'wide',
  },
  {
    id: 'ph-3',
    title: 'Jaya Sri Maha Bodhi Courtyard',
    category: 'Sacred Places',
    imageUrl: '/media/photos/sri-maha-bodhi.jpg',
    location: 'Mahameghavana Gardens',
    caption: 'Pilgrims beneath the sacred fig tree planted in the 3rd century BCE.',
    aspectClass: 'square',
  },
  {
    id: 'ph-4',
    title: 'Abhayagiri Vihara Dagoba',
    category: 'Stupas',
    imageUrl: '/media/photos/abhayagiri.jpg',
    location: 'Northern Monastic Quarter',
    caption: 'Monumental stupa of the cosmopolitan Abhayagiri monastic university.',
    aspectClass: 'wide',
  },
  {
    id: 'ph-5',
    title: 'Isurumuniya Rock Sanctuary',
    category: 'Temples',
    imageUrl: '/media/photos/isurumuniya.jpg',
    location: 'Below Tissa Wewa Bund',
    caption: 'Granite boulder temple reflected in its lotus pond.',
    aspectClass: 'square',
  },
  {
    id: 'ph-6',
    title: 'Sandakada Pahana Detail',
    category: 'Archaeological Sites',
    imageUrl: '/media/photos/moonstone.jpg',
    location: 'Abhayagiri Precinct',
    caption: 'Intricately carved semicircular moonstone threshold in granite.',
    aspectClass: 'square',
  },
  {
    id: 'ph-7',
    title: 'Kuttam Pokuna Twin Baths',
    category: 'Ancient Ruins',
    imageUrl: '/media/photos/kuttam-pokuna.jpg',
    location: 'Abhayagiri Parkland',
    caption: 'Stepped monastic bathing pools fed by subterranean stone conduits.',
    aspectClass: 'wide',
  },
  {
    id: 'ph-8',
    title: 'Tissa Wewa & Ruwanwelisaya Sunset',
    category: 'Sunsets',
    imageUrl: '/media/photos/tissa-sunset.jpg',
    location: 'Tissa Wewa Embankment',
    caption: 'Evening reflection of the Great Stupa across 3rd-century BCE waters.',
    aspectClass: 'wide',
  },
  {
    id: 'ph-9',
    title: 'Nuwara Wewa Horizon',
    category: 'Lakes',
    imageUrl: '/media/photos/nuwara-wewa.jpg',
    location: 'Eastern Reservoir Bund',
    caption: 'Expansive ancient tank sustaining dry-zone ecosystems and agriculture.',
    aspectClass: 'square',
  },
  {
    id: 'ph-10',
    title: 'Wild Elephants of the Tank Cascade',
    category: 'Wildlife',
    imageUrl: '/media/photos/sri-lanka-wildlife.jpg',
    location: 'North Central Dry Zone / Kala Wewa–Minneriya Corridor',
    caption: 'Asian elephants gathering along ancient reservoir grasslands.',
    aspectClass: 'tall',
  },
  {
    id: 'ph-11',
    title: 'Samadhi Buddha in Dolomite',
    category: 'Temples',
    imageUrl: '/media/photos/samadhi-buddha.jpg',
    location: 'Mahamewna Park',
    caption: '4th–5th century masterwork in serene Dhyana meditation posture.',
    aspectClass: 'tall',
  },
  {
    id: 'ph-12',
    title: 'Poson Illuminated Heritage',
    category: 'Traditional Culture',
    imageUrl: '/media/photos/poson-festival.jpg',
    location: 'Poson Poya Celebrations',
    caption: 'Traditional illuminated pandols and lanterns honoring the arrival of Buddhism.',
    aspectClass: 'wide',
  },
  {
    id: 'ph-13',
    title: 'Lovamahapaya Pillar Forest',
    category: 'Ancient Ruins',
    imageUrl: '/media/photos/lovamahapaya.jpg',
    location: 'Mahavihara Core',
    caption: '1,600 dressed granite pillars of the historic nine-storey Brazen Palace.',
    aspectClass: 'square',
  },
  {
    id: 'ph-14',
    title: 'Thuparamaya Vatadage',
    category: 'Sacred Places',
    imageUrl: '/media/photos/thuparamaya.jpg',
    location: 'Northern Mahameghavana',
    caption: 'Concentric stone pillars encircling Sri Lanka’s earliest historical stupa.',
    aspectClass: 'square',
  },
  {
    id: 'ph-15',
    title: 'Anuradhapura Railway Gateway',
    category: 'Modern Anuradhapura',
    imageUrl: '/media/photos/railway-station.jpg',
    location: 'Anuradhapura New Town',
    caption: 'Historic northern railway arrival hub welcoming modern travelers and pilgrims.',
    aspectClass: 'wide',
  },
  {
    id: 'ph-16',
    title: 'Dry-Zone Rice & Curry Tradition',
    category: 'Modern Anuradhapura',
    imageUrl: '/media/photos/rice-and-curry.jpg',
    location: 'Anuradhapura Town',
    caption: 'Red-rice, lotus-root, and village spice curries served across local kitchens.',
    aspectClass: 'square',
  },
  {
    id: 'ph-17',
    title: 'Sacred Lotus in Reservoir Waters',
    category: 'Lakes',
    imageUrl: '/media/photos/lotus-pond.jpg',
    location: 'Abhaya Wewa Shallows',
    caption: 'Nelumbo nucifera blooms harvested daily as temple offerings.',
    aspectClass: 'square',
  },
  {
    id: 'ph-18',
    title: 'Mihintale Rock Sanctuary',
    category: 'Archaeological Sites',
    imageUrl: '/media/photos/mihintale.jpg',
    location: '13 km East of Anuradhapura',
    caption: 'The sacred crag where Buddhism was first proclaimed on the island.',
    aspectClass: 'wide',
  },
];

export const NAVIGATION_ITEMS: { id: string; label: string; group: 'primary' | 'directory' }[] = [
  { id: 'home', label: 'Home', group: 'primary' },
  { id: 'history', label: 'History', group: 'primary' },
  { id: 'ancient-kings', label: 'Ancient Kings', group: 'primary' },
  { id: 'sacred-places', label: 'Sacred Places', group: 'primary' },
  { id: 'stupas', label: 'Stupas', group: 'directory' },
  { id: 'monasteries', label: 'Monasteries', group: 'directory' },
  { id: 'ancient-irrigation', label: 'Ancient Irrigation', group: 'primary' },
  { id: 'archaeology', label: 'Archaeology', group: 'directory' },
  { id: 'culture', label: 'Culture', group: 'directory' },
  { id: 'video-gallery', label: 'Video Gallery', group: 'directory' },
  { id: 'photo-gallery', label: 'Photo Gallery', group: 'directory' },
  { id: 'modern-anuradhapura', label: 'Modern Anuradhapura', group: 'directory' },
  { id: 'about-developer', label: 'About Developer', group: 'directory' },
  { id: 'contact', label: 'Contact', group: 'directory' },
];
