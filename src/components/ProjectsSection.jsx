import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { studies } from '../data/studies';
import { SecurityArt, DucketArt } from './ProjectArt';

export default function ProjectsSection() {
  const featured = ['ttp-generator', 'ducket'].map((slug) => studies.find((study) => study.slug === slug));
  const others = ['ctf-agent', 'voice-agent-security'].map((slug) => studies.find((study) => study.slug === slug));
  return <section id="projects" className="work-area shell" tabIndex="-1" aria-labelledby="work-heading">
    <div className="section-heading"><h2 id="work-heading">Selected work</h2><p className="work-period">Security & AI tool engineering</p></div>
    <div className="feature-pair">{featured.map((study) => <Link className="feature" key={study.slug} to={`/project/${study.slug}`}>
      <div className={`print ${study.slug === 'ducket' ? 'print-product' : 'print-ttp'}`}>
        <span className="print-sign">{study.category}</span>
        {study.slug === 'ducket' ? <DucketArt /> : <SecurityArt />}
        <span className="technical-caption">{study.slug === 'ducket' ? 'The research pipeline' : 'The verification harness'}</span>
      </div>
      <div className="feature-text"><h3>{study.title}</h3><ArrowUpRight size={22} aria-hidden="true" /></div>
      <p>{study.summary}</p>
    </Link>)}</div>
    <div className="other-studies">{others.map((study) => <Link key={study.slug} to={`/project/${study.slug}`}>
      <div><span className="mini">{study.category}</span><h3>{study.title}</h3><p>{study.summary}</p></div><ArrowUpRight size={19} aria-hidden="true" />
    </Link>)}</div>
    <Link className="archive-link" to="/archive">Earlier projects & experiments</Link>
  </section>;
}
