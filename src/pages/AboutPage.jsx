import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import PageHero from '../components/ui/PageHero';
import AboutPageIntro from '../components/sections/about/AboutPageIntro';
import MissionVision from '../components/sections/MissionVision';
import AboutOurStory from '../components/sections/about/AboutOurStory';
import Team from '../components/sections/Team';
import AboutCSR from '../components/sections/about/AboutCSR';
import AboutMidCTA from '../components/sections/about/AboutMidCTA';
import { aboutPage, pageHero } from '../data/content';
import './AboutPage.css';

export default function AboutPage() {
  const { hash } = useLocation();

  useEffect(() => {
    if (!hash) return;
    const id = hash.slice(1);
    const el = document.getElementById(id);
    if (el) {
      setTimeout(() => el.scrollIntoView({ behavior: 'smooth', block: 'start' }), 120);
    }
  }, [hash]);

  return (
    <div className="about-page">
      <PageHero
        title={pageHero.about.title}
        description={pageHero.about.description}
        image={aboutPage.heroImage}
        breadcrumbs={[{ label: 'About' }]}
      />

      <AboutPageIntro />
      <MissionVision />
      <AboutOurStory />
      <Team />
      <AboutCSR />
      <AboutMidCTA />
    </div>
  );
}
