import PageHero from '../components/ui/PageHero';
import BlogPageIntro from '../components/sections/blog/BlogPageIntro';
import BlogImpactStory from '../components/sections/blog/BlogImpactStory';
import BlogPosts from '../components/sections/blog/BlogPosts';
import BlogCategories from '../components/sections/blog/BlogCategories';
import BlogWhyMatters from '../components/sections/blog/BlogWhyMatters';
import { pageHero } from '../data/content';
import './BlogPage.css';

export default function BlogPage() {
  return (
    <div className="blog-page">
      <PageHero
        title={pageHero.blog.title}
        description={pageHero.blog.description}
        image={pageHero.blog.image}
        breadcrumbs={[{ label: 'Blog' }]}
      />
      <BlogPageIntro />
      <BlogImpactStory />
      <BlogPosts />
      <BlogCategories />
      <BlogWhyMatters />
    </div>
  );
}
