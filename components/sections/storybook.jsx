import SectionWrapper from '@/components/ui/section-wrapper';
import SectionLabel from '@/components/ui/section-label';
import SideIndex from '@/components/ui/side-index';
import Button, { iconSVG } from '@/components/ui/button';
import { ICONS as WHY_ICONS } from '@/components/sections/home/why-choose';
import {
  STORYBOOK_HEAD, STORYBOOK_GROUPS, STORYBOOK_CHAPTERS, SB_INSTITUTE, SB_VALUES, SB_JOURNEY, SB_MOTIFS, SB_LOGO, SB_COLOUR,
  SB_TYPE, SB_SPACING, SB_ICONS, SB_MOTION, SB_COMPONENTS, SB_STACK, SB_PAGES, SB_CATALOGUE, SB_WORKFLOW, SB_CLOSING,
} from '@/lib/data/storybook';

const LUCIDE = {
  phone: ['M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z'],
  mail: ['M4 4h16a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z', 'm22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7'],
  'map-pin': ['M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0', 'M12 7a3 3 0 1 0 0 6 3 3 0 1 0 0-6'],
  clock: ['M12 2a10 10 0 1 0 0 20 10 10 0 1 0 0-20', 'M12 6v6l4 2'],
  next: ['M4 4h16v16H4z', 'M9 15V9l6 8V9'],
  css: ['M4 3h16l-1.5 17L12 22l-6.5-2z', 'M8 8h8l-.5 6-3.5 1-3.5-1'],
  warn: ['m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3', 'M12 9v4', 'M12 17h.01'],
  data: ['M12 3c4.97 0 9 1.34 9 3s-4.03 3-9 3-9-1.34-9-3 4.03-3 9-3', 'M3 6v12c0 1.66 4.03 3 9 3s9-1.34 9-3V6', 'M3 12c0 1.66 4.03 3 9 3s9-1.34 9-3'],
  bolt: ['M13 2 3 14h9l-1 8 10-12h-9z'],
  motion: ['M3 12h4l3-8 4 16 3-8h4'],
  type: ['M4 7V4h16v3', 'M9 20h6', 'M12 4v16'],
  ship: ['M12 2v8', 'm16 6-4 4-4-4', 'M2 14h20l-2 6H4z'],
  book: ['M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20'],
  log: ['M8 6h13', 'M8 12h13', 'M8 18h13', 'M3 6h.01', 'M3 12h.01', 'M3 18h.01'],
  frame: ['M3 3h18v18H3z', 'M3 9h18', 'M9 21V9'],
  pin: ['M12 17v5', 'M9 10.76a2 2 0 0 1-1.11 1.79l-1.78.9A2 2 0 0 0 5 15.24V16a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-.76a2 2 0 0 0-1.11-1.79l-1.78-.9A2 2 0 0 1 15 10.76V7a1 1 0 0 1 1-1 2 2 0 0 0 0-4H8a2 2 0 0 0 0 4 1 1 0 0 1 1 1z'],
  figma: ['M12 2H8.5a3.5 3.5 0 1 0 0 7H12z', 'M12 9H8.5a3.5 3.5 0 1 0 0 7H12z', 'M12 16H8.5A3.5 3.5 0 1 0 12 19.5z', 'M12 2h3.5a3.5 3.5 0 1 1 0 7H12z', 'M19 12.5a3.5 3.5 0 1 1-7 0 3.5 3.5 0 1 1 7 0'],
  doc: ['M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7z', 'M14 2v5h6', 'M8 13h8', 'M8 17h5'],
};

const Lucide = ({ name, className = 'sb-lu' }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
    {LUCIDE[name].map(d => <path key={d} d={d} />)}
  </svg>
);

const d = i => ({ '--d': `${(0.05 + i * 0.07).toFixed(2)}s` });

function Chapter({ id, title, lead, children, first }) {
  return (
    <SectionWrapper id={`sb-${id}`} labelledBy={`sb-${id}H`} half bleed className={`sb-ch${first ? ' sb-ch--first' : ''}`}>
      <div className="sb-ch__head">
        <h2 id={`sb-${id}H`} className="sb-ch__t rv">{title}</h2>
        {lead && <p className="sb-ch__lead rv" style={{ '--d': '.12s' }}>{lead}</p>}
      </div>
      {children}
    </SectionWrapper>
  );
}

const Group = ({ id }) => (
  <div className="sb-group">
    <SectionLabel>{STORYBOOK_GROUPS.find(g => g.id === id).label}</SectionLabel>
  </div>
);

function Institute() {
  return (
    <Chapter id="institute" title={SB_INSTITUTE.title} lead={SB_INSTITUTE.lead} first>
      <p className="sb-quote rv" style={d(1)}>{SB_INSTITUTE.story}</p>
      <dl className="sb-facts">
        {SB_INSTITUTE.facts.map((f, i) => (
          <div key={f.fig} className="sb-fact rv" style={d(i + 2)}>
            <dt>{f.fig}</dt>
            <dd>{f.text}</dd>
          </div>
        ))}
      </dl>
    </Chapter>
  );
}

function Values() {
  return (
    <Chapter id="values" title={SB_VALUES.title} lead={SB_VALUES.lead}>
      <ol className="sb-values">
        {SB_VALUES.items.map((v, i) => (
          <li key={v.title} className="sb-value rv" style={d(i)}>
            <span className="sb-value__n">{String(i + 1).padStart(2, '0')}</span>
            <h3 className="sb-value__t">{v.title}</h3>
            <p className="sb-value__p">{v.text}</p>
          </li>
        ))}
      </ol>
    </Chapter>
  );
}

function Journey() {
  return (
    <Chapter id="journey" title={SB_JOURNEY.title} lead={SB_JOURNEY.lead}>
      <ol className="sb-stages">
        {SB_JOURNEY.stages.map((s, i) => (
          <li key={s.name} className={`sb-stage sb-stage--${i + 1} rv`} style={d(i)}>
            <span className="sb-stage__n">{s.n}</span>
            <h3 className="sb-stage__t">{s.name}</h3>
            <p className="sb-stage__l">{s.line}</p>
            <p className="sb-stage__p">{s.text}</p>
          </li>
        ))}
      </ol>
      <p className="sb-after rv" style={d(3)}>{SB_JOURNEY.after}</p>
    </Chapter>
  );
}

function Motifs() {
  return (
    <Chapter id="motifs" title={SB_MOTIFS.title} lead={SB_MOTIFS.lead}>
      <ul className="sb-motifs">
        {SB_MOTIFS.items.map((m, i) => (
          <li key={m.name} className="sb-motif rv" style={d(i)}>
            <div className={`sb-motif__art${m.tile ? ' sb-motif__art--tile' : ''}${m.strip ? ' sb-motif__art--strip' : ''}`} style={m.tile ? { backgroundImage: `url(${m.src})` } : undefined}>
              {!m.tile && <img src={m.src} alt="" width="120" height="120" loading="lazy" decoding="async" />}
            </div>
            <h3 className="sb-motif__t">{m.name}</h3>
            <p className="sb-motif__p">{m.text}</p>
          </li>
        ))}
      </ul>
    </Chapter>
  );
}

function Logo() {
  return (
    <Chapter id="logo" title={SB_LOGO.title} lead={SB_LOGO.lead}>
      <div className="sb-lockups">
        {SB_LOGO.lockups.map((l, i) => (
          <figure key={l.name} className={`sb-lockup sb-lockup--${l.ground} rv`} style={d(i)}>
            <img src={l.src} alt={`Vajiram & Ravi logo, ${l.note}`} width={l.w} height={l.h} loading="lazy" decoding="async" />
            <figcaption>{l.name}, {l.note}</figcaption>
          </figure>
        ))}
      </div>
      <div className="sb-parts">
        {SB_LOGO.parts.map((p, i) => (
          <figure key={p.name} className="sb-part rv" style={d(i)}>
            <div className="sb-part__art"><img src={p.src} alt="" width={p.w} height={p.h} loading="lazy" decoding="async" /></div>
            <figcaption><b>{p.name}</b> {p.note}</figcaption>
          </figure>
        ))}
      </div>
      <dl className="sb-rows">
        {SB_LOGO.rules.map(([k, v], i) => (
          <div key={k} className="sb-row rv" style={d(i)}><dt>{k}</dt><dd>{v}</dd></div>
        ))}
      </dl>
      <ul className="sb-dl">
        {SB_LOGO.downloads.map((f, i) => (
          <li key={f.file} className="rv" style={d(i)}>
            <a href={f.file} download className="sb-dl__a">
              <span className="sb-dl__t">{f.label}</span>
              <span className="sb-dl__m">{f.meta}</span>
              <span className="sb-dl__i" dangerouslySetInnerHTML={{ __html: iconSVG('chevron') }} />
            </a>
          </li>
        ))}
      </ul>
    </Chapter>
  );
}

function Colour() {
  return (
    <Chapter id="colour" title={SB_COLOUR.title} lead={SB_COLOUR.lead}>
      {SB_COLOUR.groups.map(g => (
        <div key={g.name} className="sb-swg">
          <h3 className="sb-sub rv">{g.name}</h3>
          <ul className="sb-swatches">
            {g.items.map((c, i) => (
              <li key={c.token} className="rv" style={d(i)}>
                <button type="button" className="sb-swatch" data-copy={c.hex} aria-label={`Copy ${c.hex}, ${c.token}`}>
                  <span className="sb-swatch__c" style={{ background: c.hex }}>
                    <span className="sb-swatch__ok" aria-hidden="true">Copied</span>
                  </span>
                  <span className="sb-swatch__k">{c.token}</span>
                  <span className="sb-swatch__v">{c.hex}</span>
                  <span className="sb-swatch__u">{c.use}</span>
                </button>
              </li>
            ))}
          </ul>
        </div>
      ))}
      <figure className="sb-grad rv">
        <div className="sb-grad__bar" style={{ background: SB_COLOUR.gradient.css }} />
        <figcaption><b>{SB_COLOUR.gradient.name}</b> <code>{SB_COLOUR.gradient.token}</code> {SB_COLOUR.gradient.css}</figcaption>
      </figure>
      <p className="sb-live" aria-live="polite" data-sb-live />
    </Chapter>
  );
}

function Type() {
  return (
    <Chapter id="type" title={SB_TYPE.title} lead={SB_TYPE.lead}>
      <ul className="sb-fams">
        {SB_TYPE.families.map((f, i) => (
          <li key={f.name} className="sb-fam rv" style={d(i)}>
            <span className="sb-fam__a" style={{ fontFamily: f.font }} aria-hidden="true">{f.sample}</span>
            <h3 className="sb-fam__t">{f.name}</h3>
            <p className="sb-fam__r">{f.role}</p>
            <p className="sb-fam__w">{f.weights}</p>
          </li>
        ))}
      </ul>
      <div className="sb-scale">
        {SB_TYPE.scale.map((s, i) => (
          <div key={s.name} className="sb-scale__row rv" style={d(i)}>
            <span className="sb-scale__k">{s.name}</span>
            <span className={s.cls}>{s.sample}</span>
            <span className="sb-scale__v">{s.size}<br />{s.spec}</span>
          </div>
        ))}
      </div>
      <dl className="sb-rows">
        {SB_TYPE.specialists.map(([k, v], i) => (
          <div key={k} className="sb-row rv" style={d(i)}><dt>{k}</dt><dd>{v}</dd></div>
        ))}
      </dl>
    </Chapter>
  );
}

function Spacing() {
  const D = SB_SPACING.diagram;
  return (
    <Chapter id="spacing" title={SB_SPACING.title} lead={SB_SPACING.lead}>
      <div className="sb-diag rv" aria-hidden="true">
        <div className="sb-diag__band"><code>{D.gap}</code></div>
        <div className="sb-diag__in">
          <span className="sb-diag__lbl" />
          <span className="sb-diag__gap"><code>{D.head}</code></span>
          <span className="sb-diag__h" />
          <span className="sb-diag__gap"><code>{D.intro}</code></span>
          <span className="sb-diag__p" />
          <span className="sb-diag__p sb-diag__p--short" />
          <span className="sb-diag__gap"><code>{D.content}</code></span>
          <span className="sb-diag__cards"><i /><i /><i /></span>
        </div>
        <div className="sb-diag__band"><code>{D.gap}</code></div>
      </div>
      <dl className="sb-stats">
        {SB_SPACING.stats.map((s, i) => (
          <div key={s.k} className="sb-stat rv" style={d(i)}>
            <dt>{s.k}</dt>
            <dd>{s.v} <code>{s.token}</code></dd>
          </div>
        ))}
      </dl>
      <dl className="sb-rows sb-rows--3">
        {SB_SPACING.tokens.map(([k, v, use], i) => (
          <div key={k} className="sb-row rv" style={d(i)}><dt><code>{k}</code></dt><dd className="sb-row__v">{v}</dd><dd>{use}</dd></div>
        ))}
      </dl>
      <h3 className="sb-sub rv">Corners</h3>
      <ul className="sb-radii">
        {SB_SPACING.radii.map((r, i) => (
          <li key={r.token} className="sb-radius rv" style={d(i)}>
            <span className="sb-radius__box" style={{ borderTopLeftRadius: r.v }} />
            <code>{r.token}</code>
            <span>{r.v} · {r.use}</span>
          </li>
        ))}
      </ul>
      <h3 className="sb-sub rv">SectionWrapper sizes</h3>
      <dl className="sb-rows sb-rows--3">
        {SB_SPACING.sizes.map(([k, v, use], i) => (
          <div key={k} className="sb-row rv" style={d(i)}><dt><code>{k}</code></dt><dd className="sb-row__v">{v}</dd><dd>{use}</dd></div>
        ))}
      </dl>
    </Chapter>
  );
}

function Icons() {
  return (
    <Chapter id="icons" title={SB_ICONS.title} lead={SB_ICONS.lead}>
      <ul className="sb-icons">
        {SB_ICONS.drawn.map((ic, i) => (
          <li key={ic.key} className="sb-icon rv" style={d(i)}>
            <svg viewBox="0 0 48 48" className="sb-icon__svg" aria-hidden="true">{WHY_ICONS[ic.key]}</svg>
            <span>{ic.name}</span>
          </li>
        ))}
      </ul>
      <ul className="sb-chips rv">
        {SB_ICONS.spec.map(s => <li key={s}>{s}</li>)}
      </ul>
      <div className="sb-icons2">
        <div className="sb-icongrp rv">
          <h3 className="sb-sub">Button icons</h3>
          <ul className="sb-mini">
            {SB_ICONS.ui.map(ic => (
              <li key={ic.key}><span className={`sb-mini__i${ic.key === 'arrow-left' ? ' sb-mini__i--flip' : ''}`} dangerouslySetInnerHTML={{ __html: iconSVG(ic.key) }} /><code>{ic.name}</code></li>
            ))}
          </ul>
        </div>
        <div className="sb-icongrp rv" style={d(1)}>
          <h3 className="sb-sub">Lucide, in the interface</h3>
          <ul className="sb-mini">
            {['phone', 'mail', 'map-pin', 'clock'].map(n => (
              <li key={n}><Lucide name={n} className="sb-mini__lu" /><code>{n}</code></li>
            ))}
          </ul>
        </div>
      </div>
    </Chapter>
  );
}

function Motion() {
  return (
    <Chapter id="motion" title={SB_MOTION.title} lead={SB_MOTION.lead}>
      <div className="sb-curves" data-sb-curves>
        {SB_MOTION.curves.map((c, i) => (
          <div key={c.token} className="sb-curve rv" style={{ ...d(i), '--curve': c.value }}>
            <div className="sb-curve__meta">
              <code>{c.token}</code>
              <span>{c.use}</span>
            </div>
            <div className="sb-curve__track"><span className="sb-curve__dot" /></div>
            <span className="sb-curve__v">{c.value}</span>
          </div>
        ))}
        <div className="sb-curves__go rv">
          <Button variant="outline" size="sm" iconEnd="arrow" data-sb-play="">{SB_MOTION.play}</Button>
        </div>
      </div>
      <ul className="sb-chips sb-chips--kv">
        {SB_MOTION.rules.map(([k, v], i) => <li key={k} className="rv" style={d(i)}><b>{k}</b> {v}</li>)}
      </ul>
      <div className="sb-demo">
        <div className="sb-demo__stage" data-sb-demo>
          <span className="sb-demo__l sb-demo__l--lbl" style={{ '--dd': '.05s' }}>{SB_MOTION.demo[0]}</span>
          <span className="sb-demo__l sb-demo__l--h" style={{ '--dd': '.15s' }}>{SB_MOTION.demo[1]}</span>
          <span className="sb-demo__l sb-demo__l--p" style={{ '--dd': '.25s' }}>{SB_MOTION.demo[2]}</span>
          <span className="sb-demo__l sb-demo__cards" style={{ '--dd': '.35s' }}><i /><i /><i /></span>
        </div>
        <div className="sb-demo__side">
          <dl className="sb-rows sb-rows--tight">
            {SB_MOTION.primitives.map(([k, v], i) => (
              <div key={k} className="sb-row rv" style={d(i)}><dt><code>{k}</code></dt><dd>{v}</dd></div>
            ))}
          </dl>
          <Button variant="outline" size="sm" iconStart="arrow-left" data-sb-replay="">{SB_MOTION.replay}</Button>
        </div>
      </div>
    </Chapter>
  );
}

function Components() {
  const B = SB_COMPONENTS.buttons;
  return (
    <Chapter id="components" title={SB_COMPONENTS.title} lead={SB_COMPONENTS.lead}>
      <div className="sb-panel rv">
        <div className="sb-panel__head"><h3 className="sb-sub">{B.title}</h3><p>{B.note}</p></div>
        <div className="sb-btns">
          {B.variants.map(v => (
            <div key={v.variant} className="sb-btn">
              <Button variant={v.variant} iconEnd={v.iconEnd}>{v.label}</Button>
              <code>{v.variant}</code>
            </div>
          ))}
        </div>
        <div className="sb-btns sb-btns--sizes">
          {B.sizes.map(s => (
            <div key={s} className="sb-btn">
              <Button size={s} iconEnd="arrow">Enroll</Button>
              <code>{s}</code>
            </div>
          ))}
        </div>
        <div className="sb-btns">
          {B.states.map(s => (
            <div key={s.label} className="sb-btn">
              <Button iconEnd="arrow" {...s.props}>Submit</Button>
              <code>{s.label}</code>
            </div>
          ))}
          {B.icons.map(n => (
            <div key={n} className="sb-btn">
              <Button variant="outline" size="sm" iconOnly iconStart={n} label={n} />
              <code>{n}</code>
            </div>
          ))}
        </div>
        <div className="sb-btns sb-btns--dark">
          <div className="sb-btn"><Button onDark iconEnd="arrow">Enroll now</Button><code>onDark</code></div>
          <div className="sb-btn"><Button variant="secondary" onDark iconEnd="arrow">View course</Button><code>secondary onDark</code></div>
          <div className="sb-btn"><Button variant="white" size="sm" iconEnd="arrow">Download</Button><code>white</code></div>
        </div>
      </div>
      <div className="sb-panel rv">
        <div className="sb-panel__head"><h3 className="sb-sub">{SB_COMPONENTS.labels.title}</h3><p>{SB_COMPONENTS.labels.note}</p></div>
        <div className="sb-btns">
          {SB_COMPONENTS.labels.items.map(l => (
            <div key={l.tone} className="sb-btn">
              <SectionLabel tone={l.tone} reveal={false}>{l.text}</SectionLabel>
              <code>tone=&quot;{l.tone}&quot;</code>
            </div>
          ))}
        </div>
      </div>
      <h3 className="sb-sub rv">{SB_COMPONENTS.shared.title}</h3>
      <dl className="sb-rows sb-rows--3">
        {SB_COMPONENTS.shared.items.map(([k, file, use], i) => (
          <div key={k} className="sb-row rv" style={d(i)}><dt>{k}</dt><dd className="sb-row__v"><code>{file}</code></dd><dd>{use}</dd></div>
        ))}
      </dl>
    </Chapter>
  );
}

function List({ items }) {
  return (
    <ul className="sb-list">
      {items.map((it, i) => (
        <li key={it.name} className="sb-list__row rv" style={d(i)}>
          <span className="sb-list__ic"><Lucide name={it.icon} /></span>
          <h3 className="sb-list__t">{it.name}</h3>
          <p className="sb-list__p">{it.text}</p>
        </li>
      ))}
    </ul>
  );
}

function Pages() {
  return (
    <Chapter id="pages" title={SB_PAGES.title} lead={SB_PAGES.lead}>
      <ul className="sb-pages">
        {SB_PAGES.items.map((p, i) => (
          <li key={p.path} className="sb-page rv" style={d(i)}>
            {p.path.includes('<') ? <span className="sb-page__path">{p.path}</span> : <a className="sb-page__path" href={p.path}>{p.path}</a>}
            <span className="sb-page__n">{p.name}</span>
            <code className="sb-page__f">{p.file}</code>
            <span className="sb-page__p">{p.text}</span>
          </li>
        ))}
      </ul>
    </Chapter>
  );
}

function Catalogue() {
  return (
    <Chapter id="catalogue" title={SB_CATALOGUE.title} lead={SB_CATALOGUE.lead}>
      <ol className="sb-cat">
        {SB_CATALOGUE.items.map((s, i) => (
          <li key={s.id} className="sb-cat__card rv" style={d(i % 2)}>
            <a className="sb-cat__shot" href={`/#${s.id}`} aria-label={`${s.name} on the homepage`}>
              <img src={`/assets/img/storybook/${s.id}.webp`} alt="" width="720" height="450" loading="lazy" decoding="async" />
              <span className="sb-cat__n">{String(i + 1).padStart(2, '0')}</span>
            </a>
            <h3 className="sb-cat__t">{s.name} <code>#{s.id}</code></h3>
            <p className="sb-cat__f"><code>components/sections/home/{s.file}</code>{s.data !== '—' && <> · <code>lib/data/{s.data}</code></>}</p>
            <p className="sb-cat__p">{s.text}</p>
          </li>
        ))}
      </ol>
      <p className="sb-note rv">{SB_CATALOGUE.note}</p>
    </Chapter>
  );
}

export default function Storybook() {
  const items = STORYBOOK_CHAPTERS.map(c => ({ id: c.id, label: c.label, group: STORYBOOK_GROUPS.find(g => g.id === c.group).label }));
  const H = STORYBOOK_HEAD;
  return (
    <SectionWrapper id="storybook" labelledBy="sbH" compact className="sb-wrap">
      <div className="sb-cols">
        <SideIndex title={H.index} items={items} prefix="sb-" hashKey="sb" className="sb-side" style={{ '--d': '.2s' }} />
        <div className="sb-main">
          <header className="sb-head">
            <h1 id="sbH" className="sb-head__t rv">{H.title}</h1>
            <p className="sb-head__p rv" style={{ '--d': '.12s' }}>{H.lede}</p>
            <figure className="sb-cover rv" style={{ '--d': '.22s' }}>
              <img src="/assets/img/brand/logo-white.webp" alt="Vajiram & Ravi, Institute for IAS Examination" width="520" height="122" fetchPriority="high" />
              <figcaption>{H.caption}</figcaption>
            </figure>
          </header>

          <Group id="narrative" />
          <Institute />
          <Values />
          <Journey />
          <Motifs />

          <Group id="design" />
          <Logo />
          <Colour />
          <Type />
          <Spacing />
          <Icons />
          <Motion />
          <Components />

          <Group id="development" />
          <Chapter id="stack" title={SB_STACK.title} lead={SB_STACK.lead}><List items={SB_STACK.items} /></Chapter>
          <Pages />
          <Catalogue />
          <Chapter id="workflow" title={SB_WORKFLOW.title} lead={SB_WORKFLOW.lead}><List items={SB_WORKFLOW.items} /></Chapter>

          <div className="sb-end">
            <img className="rv" src="/assets/img/brand/lotus-line.svg" alt="" width="120" height="120" aria-hidden="true" loading="lazy" />
            <p className="sb-end__t rv">{SB_CLOSING.title}</p>
            <p className="sb-end__p rv" style={{ '--d': '.12s' }}>{SB_CLOSING.text}</p>
          </div>
        </div>
      </div>
    </SectionWrapper>
  );
}
