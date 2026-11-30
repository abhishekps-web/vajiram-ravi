import SectionWrapper from '@/components/ui/section-wrapper';
import SectionLabel from '@/components/ui/section-label';
import '@/app/tailwind-sections.css';
import { ABOUT_WHO } from '@/lib/data/about';

// Who we are: the homepage intro's layout (components/sections/Hero/HeroIntro.jsx, its classes as they are), with the About
// page's eyebrow, heading and words. Its figures sit over the page's photograph instead (AboutStats).
export default function AboutIntro() {
  return (
    <SectionWrapper id="about-vr" labelledBy="aboutVrH" compact className="hx__intro cu:z-1 cu:text-center cu:[--px:clamp(16px,5.5vw,60px)]">
      <div className="cu:mx-auto cu:flex cu:max-w-[1180px] cu:flex-col cu:items-center">
        <SectionLabel align="center">{ABOUT_WHO.label}</SectionLabel>
        <h2 id="aboutVrH" className="h2 h2--sec rv cu:text-balance" style={{ '--d': '.1s' }}>{ABOUT_WHO.title}</h2>
        <p className="intro rv ab-who__p cu:text-balance" style={{ '--d': '.2s' }}>{ABOUT_WHO.intro}</p>
      </div>
    </SectionWrapper>
  );
}
