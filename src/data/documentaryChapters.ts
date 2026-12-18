import type { LanguageCode } from '../utils/typewriterLogic';

export interface DocumentaryChapter {
  id: string;
  order: string;
  anchorSectionId: string;
  image: string;
  imageAlt: string;
  title: Record<LanguageCode, string>;
  subtitle: Record<LanguageCode, string>;
  narration: Record<LanguageCode, string>;
  caption: Record<LanguageCode, string>;
  eraBadge: Record<LanguageCode, string>;
}

export const DOCUMENTARY_CHAPTERS: DocumentaryChapter[] = [
  {
    id: 'doc-bodhi',
    order: '01',
    anchorSectionId: 'sacred-places',
    image: '/media/photos/sri-maha-bodhi.jpg',
    imageAlt: 'Jaya Sri Maha Bodhi sacred terrace in Mahameghavana Gardens',
    eraBadge: {
      en: '288 BCE · Living Sanctuary',
      si: 'ක්‍රි.පූ. 288 · ජීවමාන පූජනීය උරුමය',
    },
    title: {
      en: 'Jaya Sri Maha Bodhi',
      si: 'ශ්‍රී මහා බෝධිය',
    },
    subtitle: {
      en: 'The Oldest Historically Documented Tree on Earth',
      si: 'ලොව පැරණිතම ඓතිහාසික වාර්තාගත ජීවමාන වෘක්ෂය',
    },
    narration: {
      en: 'Carried across the sea from Bodh Gaya by Arahant Sanghamitta Theri, this sacred southern branch of the Enlightenment Tree was planted in Mahameghavana Gardens under King Devanampiya Tissa—tended without interruption for over 2,300 years.',
      si: 'අරහත් සංඝමිත්තා තෙරණියන් වහන්සේ විසින් දඹදිව බුද්ධගයාවෙන් වැඩමවන ලද ජය ශ්‍රී මහා බෝධියේ දක්ෂිණ ශාඛාව, දෙවනපෑතිස් රජතුමාගේ අනුග්‍රහයෙන් මහමෙව්නා උයනේ රෝපණය කෙරුණු අතර වසර 2,300 කට අධික කාලයක් අඛණ්ඩව රැකබලා ගෙන ඇත.',
    },
    caption: {
      en: 'Golden protective Ranweta railings and ancient granite terraces surrounding Jaya Sri Maha Bodhi.',
      si: 'මහමෙව්නා උයනේ රන්වැටෙන් හා පුරාණ ශිලා ප්‍රාකාරයෙන් සුරක්ෂිත ජය ශ්‍රී මහා බෝධීන් වහන්සේ.',
    },
  },
  {
    id: 'doc-ruwanwelisaya',
    order: '02',
    anchorSectionId: 'sacred-places',
    image: '/media/photos/ruwanwelisaya.jpg',
    imageAlt: 'Ruwanwelisaya Maha Seya rising at sunrise in Anuradhapura',
    eraBadge: {
      en: 'c. 140 BCE · Mahathupa',
      si: 'ක්‍රි.පූ. 140 පමණ · මහා ථූපය',
    },
    title: {
      en: 'Ruwanwelisaya',
      si: 'රුවන්වැලි මහා සෑය',
    },
    subtitle: {
      en: 'The Gleaming Bubble-Dome Monument of King Dutugemunu',
      si: 'දුටුගැමුණු මහරජතුමාගේ අසමසම ගෘහනිර්මාණ නිර්මාණය',
    },
    narration: {
      en: 'Built above the Mahavihara precinct with fair wages paid in gold to every artisan, Ruwanwelisaya crowns the horizon at 103 meters—anchored on its famous elephant wall frieze and revered across generations.',
      si: 'සෑම ශිල්පියෙකුටම රන් කහවණුවලින් සාධාරණ වැටුප් ගෙවමින් ඉදි කළ රුවන්වැලි මහා සෑය, ඇත් පවුර මත නැඟී මීටර් 103 ක උසින් අනුරාධපුර අහස සිඹින මහා පූජනීය ස්මාරකයකි.',
    },
    caption: {
      en: 'Ruwanwelisaya Maha Seya white lime-plaster dome shining beside the Mahameghavana courtyard.',
      si: 'සුදු හුණු පිරියමින් දිදුලන රුවන්වැලි මහා සෑයේ බුබ්බුලාකාර ගර්භය සහ කොත් කැරැල්ල.',
    },
  },
  {
    id: 'doc-jetavanaramaya',
    order: '03',
    anchorSectionId: 'sacred-places',
    image: '/media/photos/jetavanaramaya.jpg',
    imageAlt: 'Jetavanaramaya brick stupa in Anuradhapura',
    eraBadge: {
      en: '276 – 303 CE · Brick Marvel',
      si: 'ක්‍රි.ව. 276 – 303 · ගඩොල් නිර්මාණ විශ්මය',
    },
    title: {
      en: 'Jetavanaramaya',
      si: 'ජේතවනාරාමය',
    },
    subtitle: {
      en: 'Tallest Brick Monument of the Ancient World',
      si: 'පුරාණ ලෝකයේ උසම ගඩොල් නිර්මාණය',
    },
    narration: {
      en: 'Erected by King Mahasena using roughly 93.3 million specially fired clay bricks, Jetavanaramaya originally towered 122 meters skyward—surpassed in antiquity only by the Great Pyramids of Giza.',
      si: 'මහසෙන් රජතුමා විසින් පිළිස්සූ ගඩොල් මිලියන 93.3 කට ආසන්න ප්‍රමාණයකින් ඉදි කරන ලද ජේතවනාරාමය මුල් කාලයේදී මීටර් 122 ක් උසට නැඟුණු අතර පුරාණ ලෝකයේ ගීසා පිරමීඩවලට පමණක් දෙවැනි වූ උසම ඉදිකිරීම විය.',
    },
    caption: {
      en: 'Monumental exposed brickwork and soaring monolithic vahalkada stone gates of Jetavanaramaya.',
      si: 'ජේතවනාරාමයේ දැවැන්ත ගඩොල් සැකැස්ම සහ ශෛලමය වාහල්කඩ නටබුන්.',
    },
  },
  {
    id: 'doc-kings',
    order: '04',
    anchorSectionId: 'ancient-kings',
    image: '/src/assets/images/king_dutugemunu_warrior_1796793025399.jpg',
    imageAlt: 'Artistic historical reconstruction honoring Ancient Kings of Anuradhapura',
    eraBadge: {
      en: '4th c. BCE – 4th c. CE · Sovereign Lineage',
      si: 'ක්‍රි.පූ. 4 – ක්‍රි.ව. 4 සියවස · රාජ වංශය',
    },
    title: {
      en: 'Ancient Kings of Anuradhapura',
      si: 'අනුරාධපුරයේ පුරාණ රජවරු',
    },
    subtitle: {
      en: 'City Planners, Unifiers & Defenders of the Dharma',
      si: 'නගර නිර්මාපකයන්, එක්සත්කරුවන් හා ධර්ම පෝෂකයන්',
    },
    narration: {
      en: 'From Pandukabhaya’s walled capital and Devanampiya Tissa’s embrace of the Dharma, to Dutugemunu’s monumental patronage and Vasabha’s irrigation network, royal vision turned the dry plains into an enduring civilization.',
      si: 'පණ්ඩුකාභය රජුගේ සැලසුම්ගත නගරයේ සිට දෙවනපෑතිස්, දුටුගැමුණු, වළගම්බා, වසභ සහ මහසෙන් දක්වා වූ ශ්‍රේෂ්ඨ රජවරු වියළි කලාපය සශ්‍රීක ශිෂ්ටාචාරයක් බවට පත් කළහ.',
    },
    caption: {
      en: 'Artistic historical tribute celebrating the sovereign builders of the Rajarata Kingdom.',
      si: 'රජරට රාජධානිය ගොඩනැගූ ශ්‍රේෂ්ඨ නරපතියන් සිහිගන්වන ඓතිහාසික කලාත්මක ප්‍රතිනිර්මාණයකි.',
    },
  },
  {
    id: 'doc-irrigation',
    order: '05',
    anchorSectionId: 'ancient-irrigation',
    image: '/media/photos/tissa-wewa.jpg',
    imageAlt: 'Tissa Wewa ancient reservoir and stone embankment in Anuradhapura',
    eraBadge: {
      en: 'Hydraulic Civilization · Wewa & Bisokotuwa',
      si: 'වාරි ශිෂ්ටාචාරය · වැව් හා බිසෝකොටුව',
    },
    title: {
      en: 'Ancient Irrigation & Twin Tanks',
      si: 'පුරාණ වැව් හා වාරි කර්මාන්තය',
    },
    subtitle: {
      en: 'Engineering Water Cascades That Still Nourish the Plains',
      si: 'සියවස් ගණනාවක් පුරා ගොවිබිම් පෝෂණය කළ විශ්මිත ජල කළමනාකරණය',
    },
    narration: {
      en: 'Master engineers invented the stone Bisokotuwa valve pit and carved the 87-kilometer Yoda Ela contour canal at a barely perceptible gradient of 10–17 centimeters per kilometer—taming monsoon floods across Basawakkulama, Tissa Wewa, and Kala Wewa.',
      si: 'කිලෝමීටරයකට සෙන්ටිමීටර 10–17 ක සියුම් බැස්මක් ඔස්සේ යෝධ ඇළ නිර්මාණය කරමින්ද, ජල පීඩනය පාලනය කරන බිසෝකොටුව නිපදවමින්ද පැරණි හෙළ වාරි ශිල්පීහු මුළු ලොවම මවිත කළහ.',
    },
    caption: {
      en: 'Tissa Wewa glistening below sacred stupas—part of an unbroken 2,200-year reservoir network.',
      si: 'වසර 2,200 කට අධික කාලයක් අඛණ්ඩව ජලය රැස්කරන තිසා වැවේ මනරම් දසුන.',
    },
  },
  {
    id: 'doc-poson',
    order: '06',
    anchorSectionId: 'culture',
    image: '/media/photos/poson-festival.jpg',
    imageAlt: 'Poson Full Moon Buddhist heritage illuminations in Sri Lanka',
    eraBadge: {
      en: 'Living Culture · Poson Full Moon',
      si: 'ජීවමාන සංස්කෘතිය · පොසොන් පුන් පොහොය',
    },
    title: {
      en: 'Poson & Living Buddhist Heritage',
      si: 'පොසොන් උත්සවය හා බෞද්ධ උරුමය',
    },
    subtitle: {
      en: 'Commemorating the Arrival of Buddhism Since 249 BCE',
      si: 'ක්‍රි.පූ. 249 සිට අඛණ්ඩව පැවත එන මහින්දාගමන පූජෝත්සවය',
    },
    narration: {
      en: 'Each June under the Poson full moon, white-clad pilgrims ascend Mihintale’s stone steps and gather beneath Anuradhapura’s glowing lanterns and pandols—honoring peace, generosity, and Sri Lanka’s unbroken spiritual awakening.',
      si: 'සෑම වසරකම ජූනි මස පොසොන් පුන් පොහෝ දින සුදු වතින් සැරසුණු සැදැහැවතුන් දසදහස් ගණනක් මිහින්තලාව හා අටමස්ථානය වන්දනා කරමින් මහින්දාගමනයේ ශ්‍රේෂ්ඨ ආධ්‍යාත්මික පණිවිඩය සිහිපත් කරති.',
    },
    caption: {
      en: 'Traditional Poson lanterns and heritage illuminations celebrating Buddhist devotion across Sri Lanka.',
      si: 'මහින්දාගමනය සිහිපත් කරමින් ආලෝකවත් වූ සම්ප්‍රදායික පොසොන් පහන් කූඩු හා සැරසිලි.',
    },
  },
];
