import { HiArrowRight } from 'react-icons/hi';
import { blogPage } from '../../../data/content';
import AnimateIn from '../../ui/AnimateIn';
import Button from '../../ui/Button';
import './BlogImpactStory.css';

const { impactStory } = blogPage;

export default function BlogImpactStory() {
  return (
    <section className="section blog-impact" id="impact-story" aria-labelledby="blog-impact-heading">
      <div className="container">
        <AnimateIn>
          <article className="blog-impact__rect">
            <div className="blog-impact__rect-accent" aria-hidden="true" />

            <div className="blog-impact__rect-grid">
              <header className="blog-impact__rect-head">
                <span className="blog-impact__label">{impactStory.label}</span>
                <h2 className="blog-impact__title" id="blog-impact-heading">
                  {impactStory.title}
                </h2>
                <div className="blog-impact__author" aria-label={`Story of ${impactStory.name}`}>
                  <span className="blog-impact__avatar" aria-hidden="true">
                    {impactStory.name.charAt(0)}
                  </span>
                  <div>
                    <p className="blog-impact__name">{impactStory.name}</p>
                    <p className="blog-impact__role">{impactStory.role}</p>
                  </div>
                </div>
              </header>

              <div className="blog-impact__rect-body">
                <div className="blog-impact__prose">
                  {impactStory.paragraphs.map((para, i) => (
                    <p key={i} className="blog-impact__p">{para}</p>
                  ))}
                </div>

                <blockquote className="blog-impact__quote">
                  <span className="blog-impact__quote-mark" aria-hidden="true">"</span>
                  <p>{impactStory.quote}</p>
                </blockquote>

                <footer className="blog-impact__footer">
                  <p className="blog-impact__closing">{impactStory.closing}</p>
                  <Button to={impactStory.cta.to} variant="primary" size="md">
                    {impactStory.cta.label} <HiArrowRight size={15} />
                  </Button>
                </footer>
              </div>
            </div>
          </article>
        </AnimateIn>
      </div>
    </section>
  );
}
