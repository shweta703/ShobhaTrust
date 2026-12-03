import { useEffect } from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import { HiExternalLink } from 'react-icons/hi';
import { getBlogPost } from '../data/blogPosts';
import PageHero from '../components/ui/PageHero';
import PageCTA from '../components/ui/PageCTA';
import Button from '../components/ui/Button';
import AnimateIn from '../components/ui/AnimateIn';
import { pageHero } from '../data/content';
import './BlogPostPage.css';

const SITE_URL = 'https://shobhatrust.org';

export default function BlogPostPage() {
  const { slug } = useParams();
  const post = getBlogPost(slug);

  useEffect(() => {
    if (!post) return undefined;

    const schema = {
      '@context': 'https://schema.org',
      '@type': 'NewsArticle',
      headline: post.title,
      description: post.seo.description,
      datePublished: post.publishedDateTime,
      dateModified: post.publishedDateTime,
      author: {
        '@type': 'Organization',
        name: post.author,
        url: SITE_URL,
      },
      publisher: {
        '@type': 'Organization',
        name: 'Shobha Trust',
        url: SITE_URL,
        logo: {
          '@type': 'ImageObject',
          url: `${SITE_URL}/logo.png`,
        },
      },
      mainEntityOfPage: {
        '@type': 'WebPage',
        '@id': `${SITE_URL}/blog/${post.slug}`,
      },
      keywords: post.seo.keywords.join(', '),
      articleSection: post.category,
    };

    const script = document.createElement('script');
    script.type = 'application/ld+json';
    script.id = 'blog-newsarticle-schema';
    script.text = JSON.stringify(schema);
    document.getElementById('blog-newsarticle-schema')?.remove();
    document.head.appendChild(script);

    return () => {
      document.getElementById('blog-newsarticle-schema')?.remove();
    };
  }, [post]);

  if (!post) {
    return <Navigate to="/blog" replace />;
  }

  return (
    <div className="blog-post-page">
      <PageHero
        label={post.category}
        title={post.title}
        description={`${post.author} · ${post.publishedLabel} · ${post.readingTime}`}
        image={pageHero.blog.image}
        breadcrumbs={[
          { label: 'Media', to: '/blog' },
          { label: 'Article' },
        ]}
      />

      <article className="section blog-article">
        <div className="container blog-article__inner">
          <AnimateIn>
            <div className="blog-article__meta">
              <span className="blog-article__category">{post.category}</span>
              <p>
                <span>{post.author}</span>
                <span aria-hidden="true"> · </span>
                <time dateTime={post.publishedAt}>{post.publishedLabel}</time>
                <span aria-hidden="true"> · </span>
                <span>{post.readingTime}</span>
              </p>
            </div>
          </AnimateIn>

          <AnimateIn delay={0.08}>
            <div className="blog-article__prose">
              {post.paragraphs.map((para) => (
                <p key={para.slice(0, 48)}>{para}</p>
              ))}
            </div>
          </AnimateIn>

          <AnimateIn delay={0.12}>
            <footer className="blog-article__source">
              <p>{post.source.credit}</p>
              <Button
                href={post.source.href}
                variant="primary"
                size="md"
                target="_blank"
                rel="noopener noreferrer"
              >
                {post.source.label} <HiExternalLink size={15} aria-hidden="true" />
              </Button>
              <p className="blog-article__back">
                <Link to="/blog">← Back to Media</Link>
              </p>
            </footer>
          </AnimateIn>
        </div>
      </article>

      <PageCTA
        title={post.cta.title}
        description={post.cta.text}
        primaryLabel={post.cta.buttonLabel}
        primaryTo={post.cta.buttonTo}
      />
    </div>
  );
}
