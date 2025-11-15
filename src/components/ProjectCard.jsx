import React from 'react'
import { Github, ExternalLink } from 'lucide-react'
export default function ProjectCard({ project }) {
  return (
    <div className="rounded-2xl shadow-sm border bg-white/60 backdrop-blur supports-[backdrop-filter]:bg-white/40">
      <div className="overflow-hidden rounded-2xl">
        <div className="w-full overflow-hidden" style={{ height: "150px" }}>
          <img 
            src={project.image} 
            alt={project.name} 
            className="w-full object-cover object-top"
            />
        </div>
      </div>
      <div className="p-6">
        <h3 className="text-xl font-semibold tracking-tight">{project.name}</h3>
        <p className="mt-2 text-gray-700">{project.tagline}</p>
        <div className="mt-4 flex flex-wrap gap-2">
          {project.stack.map((s) => (<span key={s} className="inline-block rounded-full border px-3 py-1 text-xs md:text-sm font-medium">{s}</span>))}
        </div>
        <ul className="mt-4 list-disc list-inside text-gray-700 space-y-1">{project.highlights.map((h) => (<li key={h}>{h}</li>))}</ul>
        <div className="mt-5 flex gap-3">
          {project.repo && <a href={project.repo} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 px-3 py-2 rounded-lg border hover:bg-gray-50"><Github className="w-4 h-4" /> Repo</a>}
          {project.demo && <a href={project.demo} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 px-3 py-2 rounded-lg border hover:bg-gray-50"><ExternalLink className="w-4 h-4" /> Live Demo</a>}
        </div>
      </div>
    </div>
  )
}
