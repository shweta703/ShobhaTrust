import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { getBlogPost } from '../../data/blogPosts';

const SITE_URL = 'https://shobhatrust.org';
const DEFAULT_OG_IMAGE = `${SITE_URL}/logo.png`;

const pages = {
  '/': {
    title: 'Shobha Trust — Preventing Cancer. Protecting Lives.',
    description:
      "Shobha Trust empowers communities across Bengaluru, Karnataka, and rural India through cancer prevention, early screening, awareness, and preventive oncology.",
  },
  '/about': {
    title: 'About Shobha Trust — Preventing Cancer. Protecting Lives.',
    description:
      'Learn about Shobha Trust’s mission, founder, team, and approach to preventive oncology, early detection, and community cancer awareness.',
  },
  '/programs': {
    title: 'Events & Awareness Programs — Shobha Trust',
    description:
      'Explore Shobha Trust screening camps, awareness events, and major initiatives bringing preventive cancer care to communities across India.',
  },
  '/project-udharam': {
    title: 'Project Udharam — Stomach Cancer Prevention — Shobha Trust',
    description:
      'Project Udharam is Shobha Trust’s flagship initiative preventing stomach cancer in rural Karnataka through screening, education, and community outreach.',
  },
  '/blog': {
    title: 'Cancer Awareness & Prevention Blog — Shobha Trust',
    description:
      'Read stories, insights, and resources on cancer prevention, early detection, and community health from Shobha Trust.',
  },
  '/donate': {
    title: 'Donate Today. Prevent Cancer Tomorrow. — Shobha Trust',
    description:
      'Support Shobha Trust with a tax-eligible donation. Help fund cancer awareness, screening camps, and preventive healthcare for underserved communities.',
  },
  '/volunteer': {
    title: 'Become a Volunteer — Shobha Trust',
    description:
      'Join Shobha Trust as a volunteer and help spread cancer awareness, support screening initiatives, and build healthier communities.',
  },
  '/contact': {
    title: 'Contact Shobha Trust — Preventing Cancer. Protecting Lives.',
    description:
      'Contact Shobha Trust for partnerships, volunteering, donations, CSR collaboration, and cancer prevention program inquiries.',
  },
};

const notFoundMeta = {
  title: 'Page Not Found — Shobha Trust',
  description: 'The page you are looking for does not exist or has been moved.',
  noindex: true,
};

const defaultMeta = pages['/'];

function upsertMeta(attr, key, content) {
  let el = document.querySelector(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function upsertLink(rel, href) {
  let el = document.querySelector(`link[rel="${rel}"]`);
  if (!el) {
    el = document.createElement('link');
    el.setAttribute('rel', rel);
    document.head.appendChild(el);
  }
  el.setAttribute('href', href);
}

function removeMeta(attr, key) {
  const el = document.querySelector(`meta[${attr}="${key}"]`);
  if (el) el.remove();
}

function resolveMeta(pathname) {
  if (pages[pathname]) return pages[pathname];

  if (pathname.startsWith('/blog/')) {
    const slug = pathname.slice('/blog/'.length);
    const post = getBlogPost(slug);
    if (post) {
      return {
        title: post.seo.title,
        description: post.seo.description,
        keywords: post.seo.keywords.join(', '),
        ogType: 'article',
      };
    }
  }

  return pathname ? notFoundMeta : defaultMeta;
}

export default function PageMeta() {
  const { pathname } = useLocation();
  const meta = resolveMeta(pathname);
  const canonical = `${SITE_URL}${pathname === '/' ? '' : pathname}`;
  const ogImage = meta.ogImage || DEFAULT_OG_IMAGE;
  const ogType = meta.ogType || 'website';

  useEffect(() => {
    document.title = meta.title;

    upsertMeta('name', 'description', meta.description);
    if (meta.keywords) {
      upsertMeta('name', 'keywords', meta.keywords);
    } else {
      removeMeta('name', 'keywords');
    }
    upsertMeta('property', 'og:title', meta.title);
    upsertMeta('property', 'og:description', meta.description);
    upsertMeta('property', 'og:type', ogType);
    upsertMeta('property', 'og:url', canonical);
    upsertMeta('property', 'og:image', ogImage);
    upsertMeta('name', 'twitter:card', 'summary_large_image');
    upsertMeta('name', 'twitter:title', meta.title);
    upsertMeta('name', 'twitter:description', meta.description);
    upsertMeta('name', 'twitter:image', ogImage);
    upsertLink('canonical', canonical);

    if (meta.noindex) {
      upsertMeta('name', 'robots', 'noindex, nofollow');
    } else {
      removeMeta('name', 'robots');
    }
  }, [meta.title, meta.description, meta.keywords, meta.noindex, canonical, ogImage, ogType]);

  return null;
}
