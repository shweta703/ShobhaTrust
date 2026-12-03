import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import { HiArrowRight } from 'react-icons/hi';
import { blogPosts } from '../../../data/blogPosts';
import AnimateIn from '../../ui/AnimateIn';
import SectionHeader from '../../ui/SectionHeader';
import './BlogPosts.css';

export default function BlogPosts() {
  const reduceMotion = useReducedMotion();
  const canHover =
    typeof window !== 'undefined' &&
    window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  if (!blogPosts.length) return null;

  return (
    <section className="section blog-posts" id="media">
      <div className="container">
        <SectionHeader
          label="Media & Stories"
          title="Latest from Shobha Trust"
          align="center"
        />

        <ul className="blog-posts__grid">
          {blogPosts.map((post, i) => (
            <AnimateIn key={post.slug} delay={i * 0.05} as="li" className="blog-posts__cell">
              <motion.article
                className="blog-posts__card"
                whileHover={!reduceMotion && canHover ? { y: -6 } : undefined}
                transition={{ type: 'spring', stiffness: 300, damping: 22 }}
              >
                <Link to={`/blog/${post.slug}`} className="blog-posts__link">
                  <div className="blog-posts__body">
                    <span className="blog-posts__category">{post.category}</span>
                    <h3>{post.title}</h3>
                    <p className="blog-posts__meta">
                      <span>{post.author}</span>
                      <span aria-hidden="true">·</span>
                      <time dateTime={post.publishedAt}>{post.publishedLabel}</time>
                      <span aria-hidden="true">·</span>
                      <span>{post.readingTime}</span>
                    </p>
                    <p className="blog-posts__excerpt">{post.excerpt}</p>
                    <span className="blog-posts__cta">
                      Read article <HiArrowRight size={14} aria-hidden="true" />
                    </span>
                  </div>
                </Link>
              </motion.article>
            </AnimateIn>
          ))}
        </ul>
      </div>
    </section>
  );
}
