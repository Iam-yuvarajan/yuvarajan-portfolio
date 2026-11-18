'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { contactInfo, person, socials } from '@/data/portfolio';
import {
  ArrowLeftIcon,
  GithubIcon,
  HuggingFaceIcon,
  LeetcodeIcon,
  LinkedinIcon,
  ResumeIcon,
} from '@/components/ref/Icons';

/** Distinctive Quantum Core emblem featuring Yuvarajan's YJ monogram and orbital rings */
function QuantumCoreIcon({ size = 180 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg" className="quantum-core-svg">
      <circle cx="100" cy="100" r="92" stroke="currentColor" strokeWidth="1.5" strokeDasharray="5 5" opacity="0.4" className="core-orbit-dash" />
      <circle cx="100" cy="100" r="82" stroke="currentColor" strokeWidth="2.5" opacity="0.8" />
      <path
        d="M100 18 A82 82 0 0 1 100 182 A41 41 0 0 1 100 100 A41 41 0 0 0 100 18 Z"
        fill="currentColor"
        className="core-yin"
      />
      <circle cx="100" cy="59" r="10" fill="var(--core-dot-top, #fcf6f4)" className="core-dot-top" />
      <circle cx="100" cy="141" r="10" fill="var(--core-dot-bot, #000000)" className="core-dot-bot" />
      <circle cx="100" cy="100" r="26" fill="currentColor" stroke="var(--core-dot-top, #fcf6f4)" strokeWidth="2.5" />
      <text x="100" y="106" textAnchor="middle" fill="var(--core-dot-top, #fcf6f4)" fontFamily="var(--font-display)" fontSize="15" fontWeight="700" letterSpacing="-0.02em">
        YJ
      </text>
    </svg>
  );
}

export default function HomeExperience({ defaultOpen = false }: { defaultOpen?: boolean }) {
  const [open, setOpen] = useState(defaultOpen);

  useEffect(() => {
    if (defaultOpen) setOpen(true);
  }, [defaultOpen]);

  useEffect(() => {
    document.body.dataset.page = 'home';
    document.body.dataset.homeOpen = open ? 'true' : 'false';

    return () => {
      delete document.body.dataset.page;
      delete document.body.dataset.homeOpen;
    };
  }, [open]);

  return (
    <div className="home-container">
      {/* Dark curtain for left 50% split screen */}
      <div className={`home-curtain ${open ? 'is-open' : ''}`} aria-hidden="true" />

      {/* Top Left Branding */}
      <div className={`home-brand-wrap ${open ? 'is-open' : ''}`}>
        <Link href="/" className="home-logo" aria-label={`${person.name} Home`}>
          {person.initials}
        </Link>
        <span className="home-brand-status">
          <span className="pulse-dot" /> Open to Roles
        </span>
      </div>

      {/* Top Center Back Button (visible when open to close modal) */}
      {open && (
        <button
          type="button"
          className="home-back-button"
          onClick={() => setOpen(false)}
          aria-label="Close introduction"
        >
          <ArrowLeftIcon size={22} />
        </button>
      )}

      {/* Top Right "Let's connect" */}
      <a className="home-sayhi" href={`mailto:${contactInfo.email}`}>
        Say hello ↗
      </a>

      {/* Left Vertical Rail */}
      <div className={`home-rail-left ${open ? 'is-open' : ''}`}>
        <a className="home-rail-link home-resume-link" href="/resume" aria-label="View resume" title="View resume">
          <ResumeIcon size={20} />
        </a>
        <Link className="home-rail-link home-projects-link" href="/work">
          Projects
        </Link>
      </div>

      <nav className="home-socials" aria-label="Social links">
        <a href={socials.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
          <LinkedinIcon size={20} />
        </a>
        <a href={socials.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub">
          <GithubIcon size={20} />
        </a>
        <a href={socials.leetcode} target="_blank" rel="noopener noreferrer" aria-label="LeetCode">
          <LeetcodeIcon size={20} />
        </a>
        <a href={socials.huggingface} target="_blank" rel="noopener noreferrer" aria-label="Hugging Face">
          <HuggingFaceIcon size={20} />
        </a>
      </nav>

      {/* Feats sits above the social dock */}
      <div className="home-rail-right">
        <Link className="home-rail-link home-feats-link" href="/experience">
          Feats
        </Link>
      </div>

      {/* Bottom Center Navigation */}
      <div className="home-bottom">
        <Link className={`home-bottom-link home-about-link ${open ? 'is-open' : ''}`} href="/about">
          About
        </Link>
        <Link className="home-bottom-link home-skills-link" href="/skills">
          Skills
        </Link>
      </div>

      {/* Center Intro Card with Architectural Corner Accents */}
      {open && (
        <div className="home-intro-card" role="region" aria-label="Introduction">
          <span className="card-bracket bracket-tl" />
          <span className="card-bracket bracket-tr" />
          <span className="card-bracket bracket-bl" />
          <span className="card-bracket bracket-br" />

          <div className="home-intro-sub home-intro-copy">
            <div className="home-intro-meta-pill">
              <span className="pulse-dot-indigo" /> SIH 2026 Top 40 Finalist
            </div>
            <h1 className="home-intro-greeting">Hi,</h1>
            <h2 className="home-intro-name">I&apos;m {person.name}.</h2>
            <p className="home-intro-role-lead">AI Engineer · ECE Student · Builder</p>
            <p className="home-intro-desc">
              Building AI companions, computer-vision defense, and multilingual voice agents.
              Passionate about shipping end-to-end intelligent systems.
            </p>
            <div className="home-intro-actions">
              <Link href="/work" className="home-intro-btn home-intro-btn--primary">
                View 4 Main Projects →
              </Link>
              <Link href="/about" className="home-intro-btn home-intro-btn--secondary">
                About Me
              </Link>
            </div>
          </div>
          <div className="home-intro-sub home-intro-portrait">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/media/intro.png"
              alt={person.name}
              className="home-intro-pic"
            />
          </div>
        </div>
      )}

      {/* Center Signature Quantum Core Button */}
      <button
        type="button"
        className={`home-yinyang-button ${open ? 'is-open' : ''}`}
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        aria-label={open ? 'Close introduction' : 'Explore introduction'}
      >
        <div className="yinyang-spin">
          <QuantumCoreIcon size={open ? 96 : 190} />
        </div>
        {!open && <span className="yinyang-click-text">explore portfolio</span>}
      </button>
    </div>
  );
}
