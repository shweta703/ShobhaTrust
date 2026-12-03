export const blogPosts = [
  {
    slug: 'shobha-trust-launches-community-based-stomach-cancer-prevention-initiative',
    category: 'Media Coverage',
    title:
      'Shobha Trust Launches Community-Based Stomach Cancer Prevention Initiative Across Namma Clinics',
    author: 'Shobha Trust',
    publishedAt: '2026-07-17',
    publishedDateTime: '2026-07-17T06:08:57+05:30',
    publishedLabel: 'July 17, 2026',
    readingTime: '4 min read',
    excerpt:
      'Shobha Trust launches a community-based stomach cancer prevention initiative across Bengaluru’s Namma Clinics, combining risk assessment, H. pylori screening, counselling, and follow-up.',
    paragraphs: [
      'Shobha Trust has launched a pioneering community-based stomach cancer prevention initiative in Bengaluru, introducing a comprehensive model that combines risk assessment, early screening, medical consultation, lifestyle counselling, and continued follow-up.',
      'Unlike conventional one-day health camps, this initiative focuses on preventive oncology by providing personalised healthcare services. Every participant undergoes an individual health assessment, including medical history, dietary and lifestyle evaluation, family history assessment, and screening for Helicobacter pylori (H. pylori), one of the major risk factors associated with stomach cancer.',
      'The first programme was successfully conducted at UPHC Yarabnagar Namma Clinic, Banashankari, where 30 individuals underwent comprehensive screening. This marks the beginning of seven planned stomach cancer prevention camps across Bengaluru\'s Namma Clinics.',
      'Speaking about the initiative, Dr. Radheshyam Naik, Founder of Shobha Trust and Senior Medical Oncologist, emphasized that cancer prevention begins with awareness, early detection, and timely intervention. The initiative aims to bring preventive healthcare closer to communities while reducing the burden of stomach cancer through evidence-based screening and education.',
      'Beyond screening, participants receive lifestyle counselling, awareness on stomach health, education on cancer risk factors, and referrals for further medical evaluation whenever required. This holistic approach reflects Shobha Trust\'s commitment to strengthening preventive healthcare and improving community health outcomes.',
      'Through Project Udharam and other community initiatives, Shobha Trust continues to advance stomach cancer prevention, preventive oncology, community awareness, and early detection across Karnataka.',
    ],
    cta: {
      title: 'Support the Mission',
      text: 'Help us expand preventive cancer screening and health awareness programmes across underserved communities.',
      buttonLabel: 'Support Shobha Trust',
      buttonTo: '/donate',
    },
    source: {
      credit: 'Originally reported by PNI News.',
      label: 'Read Original Article',
      href: 'https://www.pninews.com/shobha-trust-launches-unique-stomach-cancer-prevention-initiative-and-seven-more-comprehensive-camps-planned-across-namma-clinics/',
    },
    seo: {
      title:
        'Shobha Trust Launches Community-Based Stomach Cancer Prevention Initiative | Media',
      description:
        "Shobha Trust launches a community-based stomach cancer prevention initiative across Bengaluru's Namma Clinics, promoting early screening, H. pylori awareness, preventive oncology, and community healthcare.",
      keywords: [
        'Shobha Trust',
        'Stomach Cancer Prevention',
        'Preventive Oncology',
        'H. pylori',
        'Cancer Awareness',
        'Early Detection',
        'Community Healthcare',
        'Project Udharam',
        'Namma Clinics',
        'Healthcare NGO',
        'Cancer Screening',
        'Bengaluru',
      ],
    },
  },
];

export function getBlogPost(slug) {
  return blogPosts.find((post) => post.slug === slug);
}
