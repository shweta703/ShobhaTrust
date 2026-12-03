import { homePage } from '../../../data/content';
import AnimateIn from '../../ui/AnimateIn';
import SectionHeader from '../../ui/SectionHeader';
import './HomeWhyPrevention.css';

const { whyPrevention } = homePage;

export default function HomeWhyPrevention() {
  return (
    <section className="section home-why" id="why-prevention">
      <div className="container home-why__inner">
        <SectionHeader
          title={whyPrevention.title}
          description={whyPrevention.subtitle}
          align="center"
          compact
        />
        <AnimateIn>
          {whyPrevention.paragraphs.map((p, i) => (
            <p
              key={i}
              className={`home-why__text ${i === whyPrevention.paragraphs.length - 1 ? 'home-why__text--closing' : ''}`}
            >
              {p}
            </p>
          ))}
        </AnimateIn>
      </div>
    </section>
  );
}
