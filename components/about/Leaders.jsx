import SectionWrapper from '@/components/ui/section-wrapper';
import SectionLabel from '@/components/ui/section-label';
import { ABOUT_LEADERS } from '@/lib/data/about';

// The people who lead Vajiram & Ravi, as three tall portraits, each with its name and role over the foot of the photograph, as
// the homepage's faculty cards have them; under the pointer (or the keyboard, or a tap) the card lifts and, as on those cards,
// the photograph blurs under a manila wash rising from its foot, with the name, role, a gold rule and the person's story on it.
// On tablets and phones the portraits are a sideways row that swipes. Styles: public/css/about.css (.ab-lp).
export default function Leaders() {
  return (
    // the shared SectionWrapper (compact, a cream section): --sec-y × .65 above and below, the eyebrow 16px over the title, as
    // every completed page (user 2026-12-09); it was a hand-written section, 104px on top and 30px under the eyebrow
    // on a full-bleed plain beige band (user 2026-12-11, "Leadership section needs a background"), the magazines' Read alongside band:
    // #F3E8D6 (`--hero-beige`), no jaali; the compact space inside it and, through its margins, the same outside (half from them, half
    // from the column sections' own padding). Supersedes "No section bands on About" (2026-12-09) for this section only
    <SectionWrapper id="leaders" labelledBy="abLeaders" compact className="ab-lp ab-lp--band">
      <div className="ab-head--c">
        <SectionLabel>{ABOUT_LEADERS.label}</SectionLabel>
        <h2 id="abLeaders" className="h2 h2--sec rv" style={{ '--d': '.12s' }}>{ABOUT_LEADERS.heading}</h2>
      </div>
      <ul className="ab-lp__row">
        {ABOUT_LEADERS.leaders.map((l, i) => (
          <li key={l.name} className="ab-lp__item rv" style={{ '--d': `${0.08 + i * 0.08}s` }}>
            <article className="ab-lp__card" tabIndex={0} aria-label={`${l.name}, ${l.role}`}>
              <img src={l.photo.src} alt={l.photo.alt} width={l.photo.width} height={l.photo.height} loading="lazy" />
              <div className="ab-lp__plate" aria-hidden="true">
                <span className="ab-lp__n">{l.name}</span>
                <span className="ab-lp__role">{l.role}</span>
              </div>
              <div className="ab-lp__info">
                <img className="ab-lp__blur" src={l.photo.src} alt="" aria-hidden="true" width={l.photo.width} height={l.photo.height} loading="lazy" />
                <span className="ab-lp__wash" aria-hidden="true" />
                <div className="ab-lp__body">
                  <h3 className="ab-lp__in">{l.name}</h3>
                  <span className="ab-lp__sub">{l.role}</span>
                  <span className="ab-lp__rule" aria-hidden="true" />
                  <p className="ab-lp__d">{l.bio}</p>
                </div>
              </div>
            </article>
          </li>
        ))}
      </ul>
    </SectionWrapper>
  );
}
