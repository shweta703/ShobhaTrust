import radheshyamNaikPortrait from '../assets/Radheshyam Pic.png';
import teamSuma from '../assets/our team/Suma COF.png';
import teamKarumbaiah from '../assets/our team/Karumbaiah T.png';
import teamHema from '../assets/our team/Hema T2.png';
import teamNaga from '../assets/our team/Naga AD.png';
import teamVinod from '../assets/our team/Vinod Medic AD.png';
import teamNaganandini from '../assets/our team/Naganandini Senior Professor.png';
import teamAdithya from '../assets/our team/Aditya.png';
import teamISPrasad from '../assets/our team/CA DR I.S Prasad.png';
import shobha4 from '../assets/Shobha 4.webp';
import program6 from '../assets/program_6.webp';
import program1 from '../assets/Program_1.png';
import program2 from '../assets/Program_2.webp';
import shobhaLogo from '../assets/Shobha-only-logo-scaled-1.png';
import picture24 from '../assets/Picture24.png';
import aboutBG from '../assets/About BG.png';
import programBG from '../assets/Program BG.png';
import projectUdharamBG from '../assets/ProjectUrdharm BG.png';
import blogBG from '../assets/BlogBG.png';
import contactBG from '../assets/ContactBG.png';
import donationBG from '../assets/DonationBG.png';
import volunteerImage from '../assets/volunteer image.png';
import heroCarouselFirst from '../assets/hero1.2.png';

export const routes = {
  home: '/',
  about: '/about',
  programs: '/programs',
  udharam: '/project-udharam',
  blog: '/blog',
  donate: '/donate',
  volunteer: '/volunteer',
  contact: '/contact',
};

export const navLinks = [
  {
    label: 'Home',
    to: routes.home,
    dropdown: [
      { label: 'Our Unique Approach', to: '/#approach' },
      { label: 'Impact Section', to: '/#impact' },
      { label: 'Why Prevention Matters', to: '/#why-prevention' },
    ],
  },
  {
    label: 'About Us',
    to: routes.about,
    dropdown: [
      { label: 'About the Founder', to: '/about#about-founder' },
      { label: 'Our Mission & Vision', to: '/about#vision-mission' },
      { label: 'Meet Our Team', to: '/about#team' },
      { label: 'Our CSR Partners', to: '/about#csr-partners' },
    ],
  },
  {
    label: 'Programs',
    to: routes.programs,
    dropdown: [
      { label: 'Sponsor a Screening', to: '/programs#sponsor-screening' },
      { label: 'Events', to: '/programs#event-catalog' },
    ],
  },
  { label: 'Project Udharam', to: routes.udharam },
  { label: 'Blog', to: routes.blog },
  { label: 'Contact', to: routes.contact },
];

export const homePage = {
  hero: {
    headline: ['Preventing Cancer', 'Before It Starts'],
    tagline:
      'Together, we are building healthier, cancer-aware communities across Bengaluru, Karnataka, and rural India.',
    primaryCta: { label: 'Donate', to: '/donate' },
    secondaryCta: { label: 'Partner With Us', to: '/contact' },
    carousel: [
      { src: heroCarouselFirst, alt: 'Shobha Trust — cancer awareness volunteers' },
      { src: picture24, alt: 'Shobha Trust — community health screening camp' },
      { src: aboutBG, alt: 'Shobha Trust — rural medical outreach' },
      { src: blogBG, alt: 'Shobha Trust — community health education session' },
      { src: program6, alt: 'Shobha Trust — preventive oncology programs' },
    ],
  },
  credentials: {
    eyebrow: 'Why trust us',
    title: 'A Mission Built on Medical Expertise & Compassion',
    lead: 'Evidence-led preventive oncology with the reach and rigor communities deserve.',
    items: [
      { figure: '25,000+', caption: 'People screened' },
      { figure: '500+', caption: 'Screening camps' },
      { figure: '100+', caption: 'Early cancers detected' },
      { figure: '50+', caption: 'Corporates reached' },
      { figure: '10+', caption: 'Districts covered' },
    ],
  },
  aboutIntro: {
    label: 'Stopping Cancer Before It Starts',
    title: 'At Shobha Trust, we believe prevention saves families.',
    paragraphs: [
      'Founded by renowned oncologist Dr. Radheshyam Naik, Shobha Trust was created to shift the focus from late-stage cancer treatment to prevention, awareness, and early diagnosis. Inspired by personal loss and decades of medical experience, our work focuses on helping communities recognize risks early and access life-saving screenings before cancer progresses.',
      'We work with communities, hospitals, caregivers, and medical professionals to create a future where cancer is detected early, prevented effectively, and treated affordably.',
    ],
    cta: { label: 'Know More About Us', to: '/about' },
    image: shobhaLogo,
    imageAlt: 'Shobha Trust logo',
  },
  focusAreas: {
    label: 'Our Unique Approach',
    title: 'We Make Cancer Prevention Possible',
    subtitle: 'We turn medical knowledge into real protection — for individuals, families, and entire communities.',
    areas: [
      {
        icon: 'risk',
        title: 'Comprehensive Prevention Strategies',
        description:
          'Comprehensive prevention strategies with all risk factors evaluated — lifestyle, environment, genetics, and infections — to protect every individual holistically.',
      },
      {
        icon: 'lifestyle',
        title: 'Primary Prevention Through Lifestyle Modification',
        description:
          'Empowering communities to reduce cancer risk through targeted lifestyle changes, healthy habits, tobacco cessation, and nutrition education.',
      },
      {
        icon: 'education',
        title: 'Educating Medical Professionals',
        description:
          'Educating medical professionals to act as force multipliers — training doctors, nurses, and healthcare workers to champion preventive oncology in their communities.',
      },
      {
        icon: 'screening',
        title: 'Secondary Prevention Through Cancer Screening',
        description:
          'Making life-saving cancer screening accessible and affordable through organised camps, early detection drives, and specialist referral networks.',
      },
      {
        icon: 'family',
        title: 'Beyond the Patient — Family-Centred Prevention',
        description:
          'Going beyond cancer care for the patient by enforcing preventive measures for the patient\'s families and friends in one go — protecting entire households.',
      },
    ],
  },
  projectUdharam: {
    label: 'Project Udharam',
    title: 'Fighting the Hidden Stomach Cancer Crisis in Rural Karnataka',
    description:
      'In rural regions of India, stomach cancer continues to affect vulnerable families due to unsafe water, H. pylori infections, poor nutrition, and environmental risks. Through Project Udharam, Shobha Trust is creating awareness, enabling screening, and promoting prevention to stop stomach cancer before it spreads.',
    subtitle: 'We aim to build healthier, cancer-aware villages through:',
    initiatives: [
      'Early Screening Programs',
      'Safe Drinking Water Awareness',
      'Tobacco & Alcohol Risk Education',
      'Community Health Training',
      'H. Pylori Prevention Initiatives',
    ],
    cta: { label: 'Explore Project Udharam', to: '/project-udharam' },
    image: program1,
    imageAlt: 'Project Udharam — Shobha Trust rural health outreach',
  },
  impact: {
    label: 'Impact Section',
    title: 'Creating Measurable Change',
    subtitle: 'Every number represents a life touched, a risk identified, and a community protected.',
    stats: [
      { value: '25,000+', label: 'People Screened' },
      { value: '500+', label: 'Screening Camps' },
      { value: '100+', label: 'Early Cancers Detected' },
      { value: '50+', label: 'Corporates Reached' },
      { value: '10+', label: 'Districts Covered' },
    ],
    closing:
      "Early detection saves lives. That's why we bring cancer screening camps to underserved communities across Karnataka.",
  },
  whyPrevention: {
    title: 'Prevention Matters',
    subtitle: 'Early Detection Saves Lives',
    paragraphs: [
      'One truth grounds everything we do: prevention is the most powerful medicine we can offer.',
      "Nearly 70% of cancers are preventable or curable when caught early. Yet delayed diagnosis still pushes thousands of families into emotional, physical, and financial crisis-a burden that timely screening can prevent. Through preventive oncology, community cancer awareness, and early screening programs, we're working to close this gap and change outcomes for good.",
      'Treatment saves lives. Prevention saves families.',
    ],
  },
  founderStory: {
    label: 'Our Story',
    title: 'One Story. Thousands of Lives Protected.',
    body: [
      'Shobha Trust was founded by Dr. Radheshyam Naik, a renowned Medical Oncologist whose vision was shaped by both decades of medical experience and the personal loss of loved ones to cancer.',
      'Witnessing the emotional, physical, and financial impact of late-stage cancer led to one powerful belief — "While treatment saves lives, prevention saves families." This belief became the foundation of Shobha Trust.',
      'Today, we are dedicated to promoting cancer awareness, early detection, preventive healthcare, and community education, helping individuals and families take informed steps towards healthier lives. Through compassion, research, and community partnerships, we continue to work towards a future where preventable cancers are detected early and every family has access to life-saving knowledge.',
    ],
    quote: 'While treatment saves lives, prevention saves families.',
    closingTagline: 'Preventing Cancer. Protecting Lives. Building Healthier Communities.',
    cta: { label: 'Read Our Full Story', to: '/about' },
    image: shobhaLogo,
    imageAlt: 'Shobha Trust logo',
    imageIsLogo: true,
  },
  founder: {
    label: "A Message from Our Founder",
    title: 'Together, We Can Prevent Cancer Before It Begins',
    body: [
      'At Shobha Trust, we believe that the greatest impact in healthcare comes through prevention, awareness, and early detection. While medical science continues to advance, many families still face emotional and financial challenges because cancer is often diagnosed too late.',
      'This inspired us to create a comprehensive, community-based approach that focuses on educating people, promoting healthier lifestyles, encouraging early screening, and addressing the multiple risk factors associated with stomach cancer.',
      'Over the past year, our awareness programmes, health camps, volunteer initiatives, and healthcare partnerships have reached thousands of individuals across Karnataka. Every life we touch strengthens our belief that prevention has the power to transform communities.',
      'I sincerely thank our doctors, volunteers, donors, healthcare professionals, and partners for standing with us in this mission. Together, we can build a future where every individual has the opportunity to live a healthier, cancer-aware life.',
    ],
    quote: 'While treatment saves lives, prevention saves families.',
    name: 'Dr. Radheshyam Naik',
    role: 'Founder, Shobha Trust',
    image: radheshyamNaikPortrait,
    imageAlt: 'Dr. Radheshyam Naik, Chairperson of Shobha Trust',
  },
};

export const missionVision = {
  sectionLabel: 'Our Mission & Vision',
  sectionTitle: 'Purpose that drives every action',
  sectionSubtitle: 'Two guiding principles that define everything Shobha Trust stands for.',
  mission: {
    label: 'Our mission',
    title: 'Science-led preventive oncology',
    text: 'Scientifically driven preventive oncology program through early detection, screening, lifestyle intervention that focuses on reducing cancer incidence and mortality.',
  },
  vision: {
    label: 'Our vision',
    title: 'Empowered communities at the forefront',
    text: 'We envision a future where empowered communities take the lead through timely knowledge & support which enables them to nip the cancer in the bud, minimize their financial burden and lead a healthy lifestyle.',
  },
};

export const aboutPage = {
  heroImage: aboutBG,
  intro: {
    tagline: 'Preventing Cancer. Protecting Lives.',
    paragraphs: [
      'Shobha Trust is a non-profit organization primarily into Preventive Oncology dedicated to reducing the burden of cancer through early detection, awareness, screening, education, and lifestyle intervention.',
      'We believe that cancer care should begin before diagnosis—through prevention, timely action, and informed communities.',
    ],
    missionLine:
      'To stop cancer before it starts and detect it before it becomes life-threatening.',
  },
  aboutFounder: {
    label: 'About the Founder',
    name: 'Dr. Radheshyam Naik',
    roles: [
      'Founder – Shobha Trust',
      'Senior Medical Oncologist | Hematologist | Bone Marrow Transplant Specialist',
    ],
    paragraphs: [
      'Dr. Radheshyam Naik has over 30 years of experience in medical oncology, hematology, and bone marrow transplantation. He currently serves as the Head of Medical Oncology, Hematology & Bone Marrow Transplantation at Sammprada Hospital, Bengaluru, and is widely recognized as a pioneer in developing bone marrow transplant services in Karnataka.',
      'He has successfully performed 500+ bone marrow transplants, established advanced programs in preventive oncology and translational medicine, and contributed to peer-reviewed publications, clinical trials, and population health initiatives.',
      'His work today increasingly focuses on community-based cancer prevention models, which form the scientific and ethical foundation of Shobha Trust.',
      'Through the Trust, Dr. Naik brings together medical excellence, lived experience, and social responsibility — with a singular goal: to reduce the burden of cancer by preventing it, detecting it early, and protecting families from avoidable suffering.',
    ],
    image: radheshyamNaikPortrait,
    imageAlt: 'Dr. Radheshyam Naik — Founder of Shobha Trust',
  },
  whoWeAre: {
    label: 'Who we are',
    title: 'A mission born from experience, driven by prevention',
    description: 'Rooted in purpose, built on expertise, and committed to making prevention accessible for all.',
    image: shobha4,
    imageAlt: 'Shobha Trust community health outreach and cancer awareness',
    paragraphs: [
      'Shobha Trust was founded with a deep purpose — to transform how communities fight cancer.',
      'Inspired by both medical expertise and personal experience, the Trust was established to shift the focus from expensive late-stage treatment to early cancer prevention and awareness, especially for underserved and vulnerable communities.',
      'At Shobha Trust, we work toward creating a future where families are empowered with the knowledge, access, and support needed to identify risks early, seek timely screening, and reduce preventable suffering caused by cancer.',
      'Through awareness programs, preventive screenings, community outreach, and medical education, we are helping individuals make informed health decisions before cancer becomes critical.',
    ],
  },
  approach: {
    label: 'Our unique approach',
    title: 'How we make prevention possible',
    subtitle:
      'Unlike traditional healthcare models focused on treatment, Shobha Trust focuses on preventing cancer before it progresses.',
    pillars: [
      {
        icon: 'risk',
        title: 'Comprehensive risk assessment',
        text: 'We evaluate multiple lifestyle and environmental risk factors linked to cancer.',
      },
      {
        icon: 'primary',
        title: 'Primary prevention',
        text: 'Promoting healthier habits and preventive health education.',
      },
      {
        icon: 'secondary',
        title: 'Secondary prevention',
        text: 'Supporting timely cancer screening and early-stage diagnosis.',
      },
      {
        icon: 'education',
        title: 'Medical education',
        text: 'Empowering healthcare professionals and caregivers to become force multipliers for awareness.',
      },
      {
        icon: 'family',
        title: 'Family-centered prevention',
        text: 'Encouraging preventive measures not only for patients but also for their families and communities.',
      },
    ],
  },
  focus: {
    label: 'Our focus area',
    title: 'Project Udharam – preventing stomach cancer in rural Karnataka',
    description:
      'One of our flagship initiatives, Project Udharam, focuses on preventing stomach cancer in vulnerable rural communities.',
    body: 'By addressing unsafe drinking water, H. pylori infections, environmental toxins, tobacco use, and dietary risks, the initiative works to reduce preventable stomach cancer through screening, education, and early intervention.',
    image: program2,
    imageAlt: 'Project Udharam — preventive stomach cancer initiative',
    cta: { label: 'Learn about Project Udharam', to: '/project-udharam' },
  },
  whyMatters: {
    label: 'Why our work matters',
    title: 'Because prevention can change futures',
    intro:
      'Cancer affects more than health—it impacts families emotionally, socially, and financially. Delayed diagnosis often means:',
    bullets: [
      'Higher treatment costs',
      'Increased suffering',
      'Reduced survival chances',
      'Financial hardship for families',
    ],
    closing:
      'At Shobha Trust, we believe no family should suffer because cancer was detected too late. Prevention today can protect generations tomorrow.',
  },
};

export const blogPage = {
  intro: {
    tagline: 'Knowledge That Can Save Lives',
    paragraphs: [
      'Welcome to the Shobha Trust Blog — your trusted resource for cancer prevention, early detection, healthy living, medical awareness, and preventive healthcare education.',
      'We believe awareness is one of the strongest tools in fighting cancer. Through expert-backed articles, health insights, prevention guides, survivor stories, and community updates, we aim to help individuals and families make informed health decisions before it is too late.',
    ],
  },
  impactStory: {
    label: 'Impact Story',
    title: 'I Had No Symptoms—But Early Screening Saved My Life.',
    name: 'Amala',
    role: 'Mother of two · Breast cancer survivor',
    paragraphs: [
      'Amala, a mother of two young children, never imagined that a routine screening would change her life. She felt healthy and had no symptoms, but during a breast cancer screening programme supported by Shobha Trust, cancer was detected at an early stage.',
      'The diagnosis was frightening, but because it was found early, treatment was possible. Shobha Trust supported her treatment, ensuring that financial challenges did not stand in the way of her recovery.',
      'Today, Amala is cancer-free, back at work, and caring for her family.',
    ],
    quote:
      "Early screening didn't just save my life—it gave my children their mother back.",
    closing: 'Every screening can save a life. Help us create more stories of hope.',
    cta: { label: 'Support Our Screening Programs', to: '/donate' },
  },
  categories: {
    label: 'Blog categories',
    title: 'Explore Topics That Matter',
    items: [
      {
        icon: 'prevention',
        title: 'Cancer Prevention',
        description: 'Evidence-based guidance on reducing risk through lifestyle, screening, and informed choices.',
      },
      {
        icon: 'detection',
        title: 'Early Detection',
        description: 'Recognizing warning signs and understanding when to seek timely medical evaluation.',
      },
      {
        icon: 'wellness',
        title: 'Healthy Living',
        description: 'Nutrition, exercise, stress management, and habits that support long-term wellbeing.',
      },
      {
        icon: 'medical',
        title: 'Medical Awareness',
        description: 'Clear, accessible explanations of preventive oncology and common health concerns.',
      },
      {
        icon: 'stories',
        title: 'Survivor Stories',
        description: 'Inspiring journeys of courage, recovery, and hope from our community.',
      },
      {
        icon: 'community',
        title: 'Community Updates',
        description: 'News from our awareness drives, screening camps, and outreach across Karnataka.',
      },
    ],
  },
  whyMatters: {
    label: 'Why this blog matters',
    title: 'Trusted Health Information for Better Decisions',
    intro:
      'The internet is full of confusing health information. At Shobha Trust, our blog is designed to offer:',
    bullets: [
      'Expert-backed health education',
      'Reliable cancer prevention information',
      'Awareness on early warning signs',
      'Prevention-focused medical guidance',
      'Community health insights',
    ],
    goal: 'To help people act early, stay informed, and live healthier lives.',
  },
};

export const pageHero = {
  about: {
    title: 'About us',
    description:
      'Preventing Cancer. Protecting Lives. Dedicated to reducing the burden of cancer through early detection, awareness, screening, education, and lifestyle intervention.',
  },
  programs: {
    title: 'Events & Awareness Programs',
    description:
      'Bringing cancer prevention closer to communities through awareness, screening, and outreach across Bengaluru, Karnataka, and rural India.',
    image: programBG,
  },
  blog: {
    title: 'Cancer Awareness & Prevention Blog',
    description:
      'Knowledge that can save lives — expert-backed insights on prevention, early detection, and healthier living.',
    image: blogBG,
  },
  donate: {
    title: 'Donate Today. Prevent Cancer Tomorrow.',
    description:
      'Your support can save lives before cancer spreads — bringing awareness, screening, and prevention to communities that need it most.',
    image: donationBG,
  },
  volunteer: {
    title: 'Become a Volunteer',
    description:
      'Be the reason someone gets help in time — join changemakers building cancer-aware communities.',
    image: volunteerImage,
  },
  contact: {
    title: 'Contact',
    description:
      'Together, we can prevent cancer before it starts. Reach out to collaborate, volunteer, or support our mission.',
    image: contactBG,
  },
  udharam: {
    title: 'Project Udharam',
    description:
      'Preventing Stomach Cancer. Protecting Families. Transforming Communities. — A Flagship Preventive Oncology Initiative by Shobha Trust.',
    image: projectUdharamBG,
  },
};

export const donatePage = {
  intro: {
    tagline: 'Your Support Can Save Lives Before Cancer Spreads',
    paragraphs: [
      'At Shobha Trust, we believe prevention is the strongest defense against cancer.',
      'Your contribution helps us bring cancer awareness, preventive screening, early detection, and healthcare education to vulnerable individuals and underserved communities.',
      'Together, we can help families avoid the emotional, physical, and financial burden caused by late-stage cancer diagnosis.',
    ],
    closing: 'Every Contribution Creates Hope. Every Donation Protects Lives.',
    primaryCta: { label: 'Donate Now', href: '#make-a-donation' },
    secondaryCta: { label: 'Support a Cause', to: '/programs' },
  },
  whyFunding: {
    label: 'Why it matters',
    title: 'Why Funding & Collaboration Matters',
    titleHighlight: 'Funding & Collaboration',
    intro:
      'Every rupee invested in cancer prevention saves multiple lives and prevents years of suffering and financial distress.',
    points: [
      'Nearly 70% of cancers are preventable',
      'Early detection reduces treatment cost by up to 70%',
      'Prevention avoids loss of productive years',
      'Screening saves families from catastrophic healthcare expenses',
      'Cancer awareness & lifestyle risk education',
      'Tobacco, alcohol & substance risk counselling',
      'Infection-linked cancer prevention (HPV, Hepatitis, H. pylori)',
      'Occupational & pesticide exposure awareness',
      'Early symptom recognition workshops',
      'Community & corporate screening initiatives',
      'Helps in preventing multiple cancers & other chronic disorders',
    ],
    commitment: {
      label: 'Our Commitment',
      body:
        'Borne from personal loss and a shared resolve, Shobha Trust stands for one clear purpose — cancer prevention. We commit ourselves to educating, screening, and empowering individuals and communities to make informed health choices. By shifting the focus from treatment to prevention, we strive to protect lives, families, and futures.',
      closing: 'Investing in prevention for a cancer-free future',
    },
  },
  confidence: {
    title: 'Donate With Confidence',
    intro:
      'Shobha Trust is a registered non-profit organization committed to transparency, accountability, and measurable impact.',
    badges: [
      '12A Registered',
      '80G Tax Exemption Eligible',
      'CSR Eligible Organization',
      'DARPAN Registered NGO',
    ],
    closing: 'Your trust empowers us to continue building healthier and cancer-aware communities.',
  },
  payment: {
    label: 'Payment',
    title: 'Make a Donation',
    description: 'Your generosity can help save lives through awareness and prevention.',
    bank: {
      title: 'Bank Details',
      fields: [
        { label: 'Account Name', value: 'SHOBHA TRUST', copy: true },
        { label: 'Account Number', value: '41632634592', copy: true },
        { label: 'IFSC Code', value: 'SBIN0003286', copy: true },
        { label: 'Bank', value: 'State Bank of India (SBI)', copy: false },
      ],
    },
    upi: {
      title: 'UPI Donation',
      id: 'shobhatrust8875@sbi',
      qrHint: 'Scan to pay via UPI',
    },
    submitLabel: 'Donate Securely',
  },
};

export const volunteerPage = {
  intro: {
    tagline: 'Be the Reason Someone Gets Help in Time',
    paragraphs: [
      'At Shobha Trust, volunteers are more than supporters — they are changemakers helping communities become aware, informed, and protected against preventable cancer risks.',
      'By volunteering with us, you can help spread awareness, support screening initiatives, assist outreach programs, and bring hope to families through preventive healthcare.',
    ],
    closing: 'Together, We Can Prevent Cancer Before It Starts',
  },
  why: {
    label: 'Why volunteer',
    title: 'Why Volunteer With Shobha Trust?',
    subtitle:
      'Every volunteer contributes to something bigger — saving lives through awareness and prevention.',
    reasons: [
      {
        icon: 'impact',
        title: 'Create Real Impact',
        description: 'Help communities understand cancer risks and preventive health practices.',
      },
      {
        icon: 'awareness',
        title: 'Support Awareness Programs',
        description: 'Participate in awareness drives, health camps, and educational initiatives.',
      },
      {
        icon: 'outreach',
        title: 'Contribute to Rural Outreach',
        description:
          'Help us reach underserved communities with critical cancer prevention knowledge.',
      },
      {
        icon: 'growth',
        title: 'Learn & Grow',
        description: 'Gain exposure to healthcare outreach, nonprofit impact, and social change.',
      },
    ],
  },
  form: {
    label: 'Volunteer form',
    title: 'Ready to Make an Impact?',
    description: 'Fill out the form below and become part of our growing volunteer community.',
    submitLabel: 'Become a Volunteer',
    successMessage: 'Thank you! Our team will reach out within 3–5 business days.',
    interests: [
      'Awareness Programs & Health Camps',
      'Rural Community Outreach',
      'Screening & Event Support',
      'Health Education Workshops',
      'Digital & Communications',
      'General Support',
    ],
    availability: [
      'Weekdays',
      'Weekends',
      'Evenings only',
      'Flexible / As needed',
    ],
  },
};

export const contactPage = {
  intro: {
    tagline: 'Together, We Can Prevent Cancer Before It Starts',
    paragraphs: [
      'Have questions, want to collaborate, volunteer, support our initiatives, or learn more about cancer prevention programs? We would love to hear from you.',
      'Whether you are an individual donor, volunteer, healthcare professional, CSR partner, or community organization, your support can help us bring cancer awareness, early screening, and preventive healthcare to more communities.',
    ],
    closing: "Let's Build a Cancer-Aware Future Together",
  },
  info: {
    label: 'Contact information',
    title: 'Get in Touch',
    visit: {
      title: 'Visit Us',
      organization: 'Shobha Trust',
      premises: '(Sammprada Hospital Premises)',
      lines: [
        'No. 76-1-1, VR Layout, Sarakki Main Road,',
        '1st Phase, J.P. Nagar, Bengaluru – 560078,',
        'Karnataka, India',
      ],
    },
    email: {
      title: 'Email Us',
      description:
        'For general queries, partnerships, volunteering, or support:',
      addresses: ['suma.radheshyam@shobhatrust.org', 'dr.naga@shobhatrust.org'],
    },
    donations: {
      title: 'Support & Donations',
      description:
        'For donation-related assistance and partnership inquiries, feel free to connect with our team.',
    },
  },
  form: {
    label: 'Contact form',
    title: 'Send Us a Message',
    description: 'Have a question or suggestion? Fill out the form below and our team will get back to you.',
    submitLabel: 'Submit Inquiry',
    successMessage: "Thank you! We'll get back to you soon.",
  },
  map: {
    label: 'Our location',
    title: 'Find Us in Bengaluru',
    embed:
      'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3888.289!2d77.5930!3d12.9165!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x6365badadf869020!2sShobha+Trust!5e0!3m2!1sen!2sin!4v1719585600000!5m2!1sen!2sin',
    directionsHref:
      'https://google.com/maps/place/Shobha+Trust/data=!4m2!3m1!1s0x0:0x6365badadf869020?sa=X&ved=1t:2428&hl=en-GB&ictx=111',
  },
  faq: {
    label: 'FAQ',
    title: 'Frequently Asked Questions',
    items: [
      {
        question: 'What is Shobha Trust and what do you do?',
        answer:
          'Shobha Trust is a non-profit organization into preventive oncology and focused on cancer awareness, early detection, screening, lifestyle intervention, and preventive healthcare education. Our mission is to reduce the burden of cancer by promoting prevention and timely diagnosis before it becomes life-threatening.',
      },
      {
        question: 'Why is cancer prevention and early screening important?',
        answer:
          'Many cancers can be prevented or successfully treated when identified early. Awareness, routine screening, healthy lifestyle choices, and timely medical consultation can significantly improve outcomes and reduce treatment costs.',
      },
      {
        question: 'How can I support Shobha Trust?',
        lead: 'You can support us by:',
        bullets: [
          'Making a donation',
          'Becoming a volunteer',
          'Partnering through CSR initiatives',
          'Participating in awareness programs',
          'Helping spread cancer awareness in your community',
        ],
        answer:
          'Every contribution helps us bring preventive healthcare and awareness to more people.',
      },
      {
        question: 'Can I volunteer with Shobha Trust?',
        answer:
          'Yes. We welcome students, healthcare professionals, corporate teams, social workers, and individuals passionate about social impact. Volunteers can support awareness campaigns, outreach programs, screening events, fundraising, and digital awareness initiatives.',
      },
      {
        question: 'Is my donation eligible for tax exemption?',
        answer:
          'Yes. Shobha Trust is a registered non-profit organization with 12A and 80G approvals, making eligible donations tax exempt as per applicable guidelines. We are also CSR eligible and DARPAN registered.',
      },
      {
        question: 'Where does Shobha Trust work?',
        answer:
          'Shobha Trust is based in Bengaluru, Karnataka, and works across communities, hospitals, and underserved regions through cancer awareness, preventive healthcare, and screening initiatives, including rural outreach programs.',
      },
      {
        question: 'How can I contact Shobha Trust for support or partnership?',
        answer:
          'You can connect with us through the Contact Us page, submit an inquiry form, or email us directly for volunteering, partnerships, CSR collaboration, or general support.',
        showContactLinks: true,
      },
    ],
  },
  cta: {
    title: 'Every Conversation Can Lead to Prevention',
    description:
      "Whether you want to ask, support, volunteer, or partner — we're here to connect.",
    tagline: 'Reach Out. Join the Mission. Save Lives.',
    primaryLabel: 'Donate Now',
    primaryTo: '/donate',
    secondaryLabel: 'Become a Volunteer',
    secondaryTo: '/volunteer',
  },
};

export const team = [
  {
    name: 'Dr. Radheshyam Naik',
    role: 'Founder & Trustee',
    qualification: 'MD (General Medicine), DM (Medical Oncology)',
    category: 'Founder',
    accent: 'linear-gradient(135deg,#c0457a,#7d5294)',
    bio: 'One of India\'s leading Medical Oncologists with 30+ years of experience. Performed Karnataka\'s first bone marrow transplant and trained at MD Anderson (USA), Oxford (UK), and Hadassah University (Israel). Led over 100 national and international clinical trials.',
    image: radheshyamNaikPortrait,
    linkedin: 'https://www.linkedin.com/in/dr-radheshyam-naik/',
  },
  {
    name: 'Suma Radheshyam',
    role: 'Co-Founder & Founder Trustee',
    qualification: 'MCA, Indian Institute of Science (IISc)',
    category: 'Co-Founder',
    accent: 'linear-gradient(135deg,#7d5294,#a678b5)',
    bio: 'Entrepreneur and healthcare leader devoted to cancer prevention after personal family experiences. Director of Sammprada Hospital, she leads initiatives on cancer awareness, preventive healthcare, community outreach, and early screening.',
    image: teamSuma,
    linkedin: 'https://www.linkedin.com/in/sumaradheshyam/',
  },
  {
    name: 'Mr. Karumbaiah',
    role: 'Trustee | Community Development Advisor',
    qualification: '35+ Years of Government Service | Agriculturist',
    category: 'Trustee',
    accent: 'linear-gradient(135deg,#0f766e,#2dd4bf)',
    bio: 'Over three decades of distinguished public service combined with lifelong commitment to agriculture and community welfare. Provides strategic guidance that strengthens community engagement and the mission of creating healthier, cancer-aware communities.',
    image: teamKarumbaiah,
    linkedin: '#',
  },
  {
    name: 'Hema Karumbaiah',
    role: 'Trustee | Sustainability & Community Engagement',
    qualification: 'Corporate Leadership | Entrepreneur',
    category: 'Trustee',
    accent: 'linear-gradient(135deg,#b45309,#f59e0b)',
    bio: '20+ years at Hewlett-Packard followed by a successful entrepreneurial journey. Manages a family-owned coffee estate with responsible farming practices while championing community engagement, sustainable development, and preventive healthcare.',
    image: teamHema,
    linkedin: '#',
  },
  {
    name: 'Wg Cdr (Dr.) Nagasubramaniam',
    role: 'Strategic Advisor – Preventive Oncology & Community Health',
    qualification: 'Medical Doctor | Air Force Veteran | IIM Lucknow',
    category: 'Advisor',
    accent: 'linear-gradient(135deg,#1d4ed8,#818cf8)',
    bio: '35+ years as a clinician, Air Force veteran, and healthcare administrator. Served Narayana Health, HCG, and Fortis Hospitals. Extensive expertise in rural healthcare, tribal communities, cancer centres, and NGO leadership.',
    image: teamNaga,
    linkedin: 'https://www.linkedin.com/in/dr-wgcdr-a-naga-subramaniam-525062141/',
  },
  {
    name: 'Dr. Vinod Ramani',
    role: 'Preventive Oncology | Medical Advisory & Research Board',
    qualification: 'MD (Community Medicine) | MPH (Epidemiology), USA',
    category: 'Advisor',
    accent: 'linear-gradient(135deg,#c0457a,#e07aa0)',
    bio: 'Preventive oncology consultant and public health researcher with 18+ years in epidemiology and cancer screening. Leads research initiatives that strengthen community screening programs, particularly in stomach cancer prevention.',
    image: teamVinod,
    linkedin: '#',
  },
  {
    name: 'Dr. Naganandini',
    role: 'Senior Public Health Advisor | Medical Advisory Board',
    qualification: 'MDS in Public Health',
    category: 'Advisor',
    accent: 'linear-gradient(135deg,#7d5294,#c4a3d0)',
    bio: '30+ years in community healthcare, preventive medicine, and health policy. Prolific researcher with numerous national and international publications. Designed large-scale healthcare models for rural, tribal, and vulnerable populations.',
    image: teamNaganandini,
    linkedin: '#',
  },
  {
    name: 'Mr. Adithya V. Bagare',
    role: 'Financial Advisor',
    qualification: 'Bachelor of Commerce (B.Com), University of Mysore | Chartered Accountancy Training',
    category: 'Advisor',
    accent: 'linear-gradient(135deg,#0369a1,#38bdf8)',
    bio: 'Accomplished finance and taxation professional with over 30 years of experience in financial management, auditing, taxation, and regulatory compliance. Founder of Bagare Associates, Mysuru. At Shobha Trust, he provides financial guidance that strengthens accountability, governance, and the long-term sustainability of the Trust\'s cancer prevention initiatives.',
    image: teamAdithya,
    linkedin: 'https://www.linkedin.com/in/adithya-bagare-95b17241a/',
  },
  {
    name: 'Dr. CA IS Prasad',
    role: 'Honorary Advisor – Governance, Philanthropy & Strategic Partnerships',
    qualification: 'B.Sc. | LL.B. | Chartered Accountant | Diploma in Information Systems Audit | Honorary Doctorate',
    category: 'Honorary Advisor',
    accent: 'linear-gradient(135deg,#065f46,#34d399)',
    bio: 'Distinguished Chartered Accountant, educationist, philanthropist, and social leader with more than three decades of experience in finance, healthcare, education, and community development. Past President, FKCCI. Has championed initiatives impacting millions across Karnataka. At Shobha Trust, Dr. Prasad provides strategic guidance on governance, institutional partnerships, philanthropy, and organizational development.',
    image: teamISPrasad,
    linkedin: '#',
  },
];

export const teamSection = {
  label: 'Meet Our Team',
  title: 'Dedicated leaders driving the mission',
  subtitle: 'A distinguished group of oncologists, public health experts, administrators, and community champions united by one purpose — a cancer-free India.',
};

export const csrSection = {
  title: 'Our CSR Partners',
  subtitle: 'We partner with forward-thinking corporates and institutions that share our commitment to preventive healthcare and building healthier communities.',
};

export const contact = {
  phone: '+91 720 464 6957',
  email: 'info@shobhatrust.org',
  emails: contactPage.info.email.addresses,
  address:
    'No 76-1-1, Sarakki Main Rd, VR Layout, 1st Phase, J. P. Nagar, Bengaluru, Karnataka 560078',
  mapEmbed: contactPage.map.embed,
};

export const footer = {
  social: [
    { label: 'Facebook', href: 'https://www.facebook.com/profile.php?id=61583589743483&sk=reels_tab', icon: 'facebook' },
    { label: 'Instagram', href: 'https://www.instagram.com/shobha_trust/', icon: 'instagram' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/company/shobha-trust/posts/?feedView=all', icon: 'linkedin' },
    { label: 'YouTube', href: 'https://www.youtube.com/@ShobhaTrust', icon: 'youtube' },
  ],
  quickLinks: [
    { label: 'About Us', to: '/about' },
    { label: 'Our Programs', to: '/programs' },
    { label: 'Blog', to: '/blog' },
    { label: 'Donate', to: '/donate' },
    { label: 'Volunteer', to: '/volunteer' },
  ],
};
