'use client';

import { useRouter } from 'next/navigation';
import { person } from '@/data/portfolio';
import { GateMark } from './Chrome';

export default function GateMenu() {
  const router = useRouter();

  return (
    <section className="gate">
      <div className="gate__identity">
        <p className="gate__name">{person.name}</p>
        <p className="eyebrow gate__role">{person.role}</p>
        <p className="eyebrow gate__location">{person.location}</p>
      </div>

      <div className="gate__trigger">
        <button
          type="button"
          className="gate__button"
          onClick={() => router.push('/intro')}
          aria-label="Open the introduction"
        >
          <GateMark />
        </button>
        <span className="font-script gate__click">click here</span>
      </div>

      <p className="eyebrow gate__copyright">© {new Date().getFullYear()} {person.name}</p>
    </section>
  );
}
