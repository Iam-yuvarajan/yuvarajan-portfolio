import Link from 'next/link';
import { highlights } from '@/data/portfolio';

export default function WorkHighlights() {
  return (
    <section className="work-highlights" aria-labelledby="work-highlights-title">
      <div className="work-highlights__head">
        <div>
          <p className="eyebrow">05 / Highlights</p>
          <h2 id="work-highlights-title" className="section-title">More to explore</h2>
        </div>
        <p className="work-highlights__note">Achievements, practice and useful links, all in one place.</p>
      </div>

      <ul className="highlight-grid">
        {highlights.map((item) => {
          const isFile = item.href.endsWith('.pdf');
          const isExternal = item.external || item.href.startsWith('http') || isFile;
          const content = (
            <>
              <div className="highlight-card__media">
                {/* eslint-disable-next-line @next/next/no-img-element -- local highlight artwork */}
                <img src={item.image} alt="" />
              </div>
              <div className="highlight-card__body">
                <p className="eyebrow">{item.meta}</p>
                <h3>{item.title}</h3>
                <span className="highlight-card__go" aria-hidden="true">↗</span>
              </div>
            </>
          );
          const className = 'highlight-card';

          return (
            <li key={item.title}>
              {isExternal ? (
                <a className={className} href={item.href} target="_blank" rel="noopener noreferrer">
                  {content}
                </a>
              ) : (
                <Link className={className} href={item.href}>
                  {content}
                </Link>
              )}
            </li>
          );
        })}
      </ul>
    </section>
  );
}
