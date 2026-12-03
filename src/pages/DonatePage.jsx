import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import PageHero from '../components/ui/PageHero';
import DonateWhyFunding from '../components/sections/donate/DonateWhyFunding';
import DonateTransparency from '../components/sections/donate/DonateTransparency';
import DonatePayment from '../components/sections/donate/DonatePayment';
import { pageHero } from '../data/content';
import './DonatePage.css';

export default function DonatePage() {
  const { hash } = useLocation();

  useEffect(() => {
    if (!hash) return;
    const el = document.getElementById(hash.slice(1));
    if (el) {
      setTimeout(() => el.scrollIntoView({ behavior: 'smooth', block: 'start' }), 120);
    }
  }, [hash]);

  return (
    <div className="donate-page">
      <PageHero
        title={pageHero.donate.title}
        description={pageHero.donate.description}
        image={pageHero.donate.image}
        breadcrumbs={[{ label: 'Donate' }]}
      />
      <DonateWhyFunding />
      <DonateTransparency />
      <DonatePayment />
    </div>
  );
}
