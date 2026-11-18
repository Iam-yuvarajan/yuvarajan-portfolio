import type { Metadata } from 'next';
import { contactInfo, person } from '@/data/portfolio';
import PageShell from '@/components/site/PageShell';

export const metadata: Metadata = {
  title: 'Resume | Yuvarajan J',
  description: `View ${person.name}'s resume.`,
};

export default function ResumePage() {
  return (
    <PageShell index="06" ghost="RESUME" title="Resume">
      <h1 className="page-title">{person.name}&apos;s Resume</h1>
      <p className="page-intro">View the resume below or download a copy.</p>
      <div className="resume-viewer">
        <iframe title={`${person.name}'s resume`} src={contactInfo.resume} />
      </div>
      <div className="resume-viewer__actions">
        <a className="pill pill--accent" href={contactInfo.resume} download={contactInfo.resumeFile}>
          Download resume ↓
        </a>
      </div>
    </PageShell>
  );
}
