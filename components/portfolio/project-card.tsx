import Link from 'next/link';
import { BookOpen, Coffee, MapPin, Plane, CalendarDays, ChartColumn } from 'lucide-react';
import type { Project } from '@/lib/projects';
export const covers: Record<string, {first:string;second:string;caption:string;icon:typeof BookOpen}> = {
 storybook:{first:'A new',second:'chapter.',caption:'A student perspective on study abroad.',icon:Plane},
 events:{first:'Clik',second:'',caption:'Events, interests, and community.',icon:CalendarDays},
 stem:{first:'Women in',second:'STEM.',caption:'Visualizing challenges for Women in STEM.',icon:ChartColumn},
 'junimos-guide':{first:'Junimo’s',second:'Guide',caption:'Stardew made simple.',icon:BookOpen},
 'deja-brew':{first:'Deja',second:'Brew',caption:'A day at the café.',icon:Coffee},
 'campus-navigation':{first:'Find your',second:'way.',caption:'Campus navigation · 48-hour build',icon:MapPin}
};
function ProjectCard({project}:{project:Project}) {
 const cover=covers[project.id];const Icon=cover.icon;
 return <article className="project-card"><Link className={'image-button typographic-preview '+project.id} href={`/projects/${project.id}`} aria-label={`Read about ${project.title}`}>
 <div className="project-cover"><Icon size={36} strokeWidth={1.4} aria-hidden="true"/><span className="cover-title">{cover.first}{cover.second&&<><br/><em>{cover.second}</em></>}</span><span className="cover-caption">{cover.caption}</span></div>
 <span className={'tag '+project.id}>{project.category}</span></Link><div className="card-body"><h3>{project.title}</h3><p>{project.description}</p><span className="card-project-type">{project.collaboration} project</span><div className="card-bottom"><Link className="text-link" href={`/projects/${project.id}`}>View Project Details</Link>{project.year&&<span className="year">{project.year}</span>}</div></div></article>;
}

export default ProjectCard;
