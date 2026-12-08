import { Link } from 'react-router-dom';
import { projects } from '../data/content';

export default function Archive() {
  const archived = projects.filter((project) => !['ttp-generator', 'ctf-agent', 'ducket'].includes(project.slug));
  return <article className="notes shell"><header><p className="practice"><i aria-hidden="true" />Earlier work</p><h1>Archive<span>.</span></h1></header>
    <div className="notes-sections"><p className="standfirst">Products, experiments, and the projects I learned from along the way.</p>
      {archived.map((project) => <section key={project.slug}><p className="mini">{project.tags.slice(0, 3).join(' · ')}</p><h2><Link to={`/project/${project.slug}`}>{project.title}</Link></h2><p>{project.detail.subtitle}</p><Link className="text-action" to={`/project/${project.slug}`}>Read the project</Link></section>)}
    </div>
  </article>;
}
