import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import HeroCarousel from '../components/sections/home/HeroCarousel';
import HomeFounderStory from '../components/sections/home/HomeFounderStory';
import HomeImpact from '../components/sections/home/HomeImpact';
import HomeFocusAreas from '../components/sections/home/HomeFocusAreas';
import HomeWhyPrevention from '../components/sections/home/HomeWhyPrevention';
import PageCTA from '../components/ui/PageCTA';
import HomeFounder from '../components/sections/home/HomeFounder';
import '../components/sections/home/HomeSections.css';

export default function HomePage() {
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
    <div className="home-page">
      {/* 1. Hero */}
      <HeroCarousel />

      {/* 2. Founder Story — immediately after hero */}
      <HomeFounderStory />

      {/* 3. Impact — after Founder Story */}
      <HomeImpact />

      {/* 4. How We Make Prevention Possible */}
      <HomeFocusAreas />

      {/* 5. Why Prevention Matters */}
      <HomeWhyPrevention />

      {/* 6. CTA Strip */}
      <PageCTA
        title="Join India's mission for cancer prevention"
        description="Donate or volunteer today and help us protect more families across Bengaluru, Karnataka, and rural India."
        primaryLabel="Donate Now"
        primaryTo="/donate"
        secondaryLabel="Become a Volunteer"
        secondaryTo="/volunteer"
      />

      {/* 7. Founder's Message — at bottom */}
      <HomeFounder />
    </div>
  );
}
