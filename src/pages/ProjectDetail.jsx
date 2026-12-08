import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';
import { studies } from '../data/studies';
import { projects } from '../data/content';
import { SecurityArt, DucketArt } from '../components/ProjectArt';

const sectionId = (title) => title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

function ResourceLinks({ links = [] }) {
  return <div className="resource-links">{links.filter((link) => /^https:\/\//.test(link.url)).map((link) => <a key={link.url} href={link.url} target="_blank" rel="noopener noreferrer">{link.label}<ArrowUpRight size={15} aria-hidden="true" /></a>)}</div>;
}

function Study({ study }) {
  const product = study.slug === 'ducket';
  const hasArt = product || study.slug === 'ttp-generator';
  const next = studies[(studies.findIndex((item) => item.slug === study.slug) + 1) % studies.length];
  return <article className="case">
    <div className="case-back shell"><Link to="/#projects"><ArrowLeft size={16} aria-hidden="true" />Selected work</Link></div>
    <header className={`case-cover ${product ? 'case-product' : 'case-security'}`}><div className={`case-cover-inner shell ${hasArt ? 'with-figure' : ''}`}>
      <div><p className="mini">{study.category}</p><h1>{study.title}</h1><p className="case-deck">{study.summary}</p></div>
      {hasArt && <div className="cover-art">{product ? <DucketArt interactive /> : <SecurityArt />}</div>}
    </div></header>
    <div className="case-body shell">
      <aside className="case-aside"><p className="mini">{study.format}</p><p className="byline">{study.context}</p>
        <ResourceLinks links={study.links} />
        <nav aria-label="In this study"><h2>In this study</h2>{study.sections.map((section) => <Link key={section.title} to={`/project/${study.slug}#${sectionId(section.title)}`}>{section.title}</Link>)}</nav>
        {study.stack?.length > 0 && <div className="study-stack"><h2>Built with</h2><p>{study.stack.join(' · ')}</p></div>}
      </aside>
      <div className="reading"><p className="standfirst">{study.intro}</p>
        {study.sections.map((section) => <section key={section.title} id={sectionId(section.title)} tabIndex="-1">
          <h2>{section.title}</h2>{section.paragraphs?.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
          {section.bullets?.length > 0 && <ul className="reading-list">{section.bullets.map((bullet) => <li key={bullet}>{bullet}</li>)}</ul>}
          {section.evidence?.length > 0 && <dl className="evidence-list">{section.evidence.map((item) => <div key={item.label}><dt>{item.label}</dt><dd>{item.detail}</dd></div>)}</dl>}
          <ResourceLinks links={section.links} />
        </section>)}
        <div className="read-next"><span className="mini">Next case study</span><Link to={`/project/${next.slug}`}>{next.title}<ArrowRight size={24} aria-hidden="true" /></Link></div>
      </div>
    </div>
  </article>;
}

function DetailList({ items }) {
  return <dl className="archive-entries">{items.map((item) => <div key={item.title || item.name}><dt>{item.title || item.name}</dt><dd>{item.description}</dd>{item.solution && <dd>{item.solution}</dd>}</div>)}</dl>;
}
function ArchivedProject({ project }) {
  const detail = project.detail;
  const labels = { website: 'Project website', github: 'Source code', userGuide: 'User guide', developerGuide: 'Developer guide' };
  const links = Object.entries(detail.links || {}).map(([key, url]) => ({ label: labels[key] || key, url }));
  return <article className="case">
    <div className="case-back shell"><Link to="/archive"><ArrowLeft size={16} aria-hidden="true" />Project archive</Link></div>
    <header className="case-cover case-security"><div className="case-cover-inner shell"><p className="mini">Earlier project</p><h1>{project.title}</h1><p className="case-deck">{detail.subtitle}</p></div></header>
    <div className="case-body shell"><aside className="case-aside"><p className="mini">Project links</p><ResourceLinks links={links} /><p className="archive-context">A record of earlier work. Features describe the project at the time; availability may have changed.</p></aside>
      <div className="reading"><p className="standfirst">{detail.overview}</p><img src={project.image} alt={`${project.title} project preview`} loading="lazy" />
        <section><h2>The problem</h2><p>{detail.motivation}</p></section>
        {detail.architecture && <section><h2>Architecture</h2><p>{detail.architecture.intro}</p><DetailList items={detail.architecture.stages} /></section>}
        <section><h2>Engineering</h2><DetailList items={detail.features} /></section>
        <section><h2>Challenges & decisions</h2><DetailList items={detail.challenges} /></section>
        {detail.gallery?.length > 0 && <section><h2>Project views</h2>{detail.gallery.map((src, index) => <img key={src} src={src} alt={`${project.title} screen ${index + 1}`} loading="lazy" />)}</section>}
        <Link className="text-action" to="/archive">Browse the archive</Link>
      </div>
    </div>
  </article>;
}

export default function ProjectDetail() {
  const { slug } = useParams();
  const study = studies.find((item) => item.slug === slug);
  if (study) return <Study study={study} />;
  const project = projects.find((item) => item.slug === slug);
  if (project?.detail) return <ArchivedProject project={project} />;
  return <div className="notes shell"><h1>Project not found.</h1><Link className="text-action" to="/#projects">Browse selected work</Link></div>;
}
