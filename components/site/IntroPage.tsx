import Image from 'next/image';
import Link from 'next/link';
import { contactInfo, person } from '@/data/portfolio';

const pageLinks = [
  { label: 'Say hi..', href: `mailto:${contactInfo.email}`, external: true, script: true },
  { label: 'Resume', href: '/resume' },
  { label: 'Projects', href: '/work' },
  { label: 'Experience', href: '/experience' },
  { label: 'About', href: '/about' },
  { label: 'Skills', href: '/skills' },
  { label: 'Contact', href: '/contact' },
];

export default function IntroPage() {
  return (
    <div className="intro-page">
      <section className="intro-hero" aria-labelledby="intro-title">
        <div className="intro-copy">
          <p className="eyebrow">01 / Introduction</p>
          <h1 id="intro-title">Hi, I&apos;m {person.name}.</h1>
          <p className="intro-role">AI Engineer · ECE Student · Builder</p>
          <p className="intro-desc">
            Building AI companions, computer-vision defense and multilingual voice agents. I like taking ideas all the way to something people can use.
          </p>
          <div className="intro-actions">
            <Link className="pill pill--accent" href="/work">View projects ↗</Link>
            <Link className="pill" href="/about">About me</Link>
          </div>
          <a className="intro-scroll" href="#pages">
            Scroll for pages <span aria-hidden="true">↓</span>
          </a>
        </div>

        <div className="intro-portrait">
          <span className="intro-portrait__frame" aria-hidden="true" />
          <Image
            className="intro-portrait__img"
            src="/media/intro-zoom.png"
            alt={person.name}
            width={820}
            height={1120}
            priority
          />
        </div>
      </section>

      <section id="pages" className="intro-pages" aria-labelledby="pages-title">
        <div className="intro-pages__head">
          <p className="eyebrow">Page locations</p>
          <h2 id="pages-title" className="section-title">Pick a page</h2>
        </div>

        <nav className="gate__menu intro-menu" aria-label="Main menu">
          {pageLinks.map((item, i) => {
            const inner = (
              <span className={`${item.script ? 'font-script gate__script' : 'gate__display'} gate__label`}>
                {item.label}
                {item.external && !item.script ? ' ↗' : ''}
              </span>
            );
            const style = { animationDelay: `${i * 70}ms` } as React.CSSProperties;
            const className = `gate__item ${i % 2 === 0 ? 'gate__item--left' : 'gate__item--right'}`;

            if (item.external) {
              return (
                <a key={item.label} className={className} style={style} href={item.href}>
                  {inner}
                </a>
              );
            }
            return (
              <Link key={item.label} className={className} style={style} href={item.href}>
                {inner}
              </Link>
            );
          })}
        </nav>

        <p className="intro-pages__foot">Use the back arrow above to return here from any page.</p>
      </section>
    </div>
  );
}
