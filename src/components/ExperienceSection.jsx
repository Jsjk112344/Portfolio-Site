import { Link } from 'react-router-dom';
import { ArrowRight, ArrowDown } from 'lucide-react';
import { experience, siteConfig } from '../data/content';

export default function ExperienceSection() {
  return <section id="experience" className="profile-area" tabIndex="-1" aria-labelledby="profile-heading">
    <div className="profile-inner shell">
      <div className="profile-intro"><h2 id="profile-heading">Profile</h2>
        <p>I work across penetration testing, offensive security, and product engineering. I’m interested in how systems fail under pressure, and how to build controls that survive more than a convincing demo.</p>
        <p>At Ducket, I build AI tools for sponsor research: finding evidence, preserving context, and helping an event team decide what to do next.</p>
        <p>I use Claude Code and Codex heavily. I’m still asking which parts of a problem actually need a model, and who bears the costs when we use one.</p>
        <Link className="text-action" to="/notes">Read my notes <ArrowRight size={17} aria-hidden="true" /></Link>
      </div>
      <div className="experience-list"><h3>Experience</h3><ul>{experience.map((job) => <li key={job.company}><div><strong>{job.company}</strong><span>{job.title}</span></div><span className="job-period">{job.period.replaceAll(' - ', ' – ')}</span></li>)}</ul>
        <a className="text-action" href={siteConfig.resumePath} target="_blank" rel="noopener noreferrer">Download résumé <ArrowDown size={17} aria-hidden="true" /></a>
      </div>
    </div>
  </section>;
}
