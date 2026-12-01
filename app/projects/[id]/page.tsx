import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import ProjectDetail from '@/components/portfolio/project-detail';
import { projects } from '@/lib/projects';

type Props = { params: Promise<{id:string}> };
export function generateStaticParams(){return projects.map(project=>({id:project.id}));}
export async function generateMetadata({params}:Props):Promise<Metadata>{const {id}=await params;const project=projects.find(item=>item.id===id);return {title:project?`${project.title} — Megan Penn`:'Project not found — Megan Penn'};}
export default async function ProjectPage({params}:Props){const {id}=await params;const project=projects.find(item=>item.id===id);if(!project)notFound();return <ProjectDetail project={project}/>;}
