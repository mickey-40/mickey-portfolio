import React from 'react'
import { motion } from 'framer-motion'
import { Github, Linkedin, Mail, FileText, MapPin } from 'lucide-react'
import ProjectCard from './components/ProjectCard.jsx'
import projects from './data/projects.json'

const CONFIG = {
  name: 'Mickey Arnold',
  title: 'Full‑Stack Software Engineer',
  location: 'Houston, TX',
  email: 'mickeyarnold53@gmail.com',
  links: {
    github: 'https://github.com/mickey-40',
    linkedin: 'https://www.linkedin.com/in/mickey-arnold/',
    resume: '/Mickey_Arnold_Resume.pdf'
  }
}

export default function App() {
  return (
    <main className="min-h-dvh">
      <Hero />
      <section className="max-w-6xl mx-auto px-5 sm:px-8 md:px-10 lg:px-12 py-12" id="projects">
        <h2 className="text-2xl md:text-3xl font-semibold tracking-tight mb-6">Featured Projects</h2>
        <div className="grid md:grid-cols-2 gap-6">
          {projects.map((p) => <ProjectCard key={p.name} project={p} />)}
        </div>
      </section>
      <Footer />
    </main>
  )
}

function Hero() {
  return (
    // isolate = make a new stacking context so z-index works predictably
    <div className="relative overflow-hidden isolate">
      {/* background overlay goes BEHIND everything else */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-blue-50 via-white to-white" />

      <div className="max-w-6xl mx-auto px-5 sm:px-8 md:px-10 lg:px-12 py-16 md:py-24">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          // z-10 ensures this content (including buttons) is above the background
          className="relative z-10 flex flex-col-reverse md:flex-row items-center gap-8"
        >
          <div className="flex-1">
            <h1 className="text-3xl md:text-5xl font-bold tracking-tight">{CONFIG.name}</h1>
            <p className="mt-2 text-lg md:text-xl text-gray-700">{CONFIG.title}</p>

            <div className="mt-4 flex flex-wrap items-center gap-3 text-gray-700">
              <MapPin className="w-4 h-4" /> {CONFIG.location}
            </div>

            <p className="mt-6 max-w-2xl text-gray-700 leading-relaxed">
              Building clean, scalable apps across the stack — from elegant UIs to secure APIs and cloud deployments.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href={`mailto:${CONFIG.email}`}
                className="px-4 py-2 rounded-xl border bg-white hover:bg-gray-50 inline-flex items-center gap-2"
              >
                <Mail className="w-4 h-4" /> Contact
              </a>

              <a
                href={CONFIG.links.resume}
                className="px-4 py-2 rounded-xl border bg-blue-600 text-white hover:bg-blue-700 inline-flex items-center gap-2"
                target="_blank"
                rel="noreferrer"
              >
                <FileText className="w-4 h-4" /> Download Resume
              </a>

              <a
                href={CONFIG.links.linkedin}
                className="px-4 py-2 rounded-xl border bg-white hover:bg-gray-50 inline-flex items-center gap-2"
                target="_blank"
                rel="noreferrer"
              >
                <Linkedin className="w-4 h-4" /> LinkedIn
              </a>

              <a
                href={CONFIG.links.github}
                className="px-4 py-2 rounded-xl border bg-white hover:bg-gray-50 inline-flex items-center gap-2"
                target="_blank"
                rel="noreferrer"
              >
                <Github className="w-4 h-4" /> GitHub
              </a>
            </div>
          </div>

          <div className="flex-1 w-full">
            <div className="rounded-2xl shadow-sm border bg-white/60 backdrop-blur supports-[backdrop-filter]:bg-white/40 p-6">
              <div className="grid grid-cols-3 gap-4 text-sm">
                <InfoTile title="Back End" text="Spring Boot, Node.js" />
                <InfoTile title="Front End" text="React, Angular" />
                <InfoTile title="Data" text="MongoDB, MySQL" />
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}


function InfoTile({ title, text }) {
  return (<div className="rounded-xl p-4 bg-blue-50 border"><p className="font-semibold">{title}</p><p className="text-gray-700 mt-1">{text}</p></div>)
}

function Footer() {
  return (
    <footer className="border-t">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 md:px-10 lg:px-12 py-10">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-gray-600">© {new Date().getFullYear()} {CONFIG.name}. All rights reserved.</p>
          <div className="flex items-center gap-3">
            <a className="inline-flex items-center gap-2 px-3 py-2 rounded-lg border hover:bg-gray-50" href={CONFIG.links.linkedin} target="_blank" rel="noreferrer"><Linkedin className="w-4 h-4" /> LinkedIn</a>
            <a className="inline-flex items-center gap-2 px-3 py-2 rounded-lg border hover:bg-gray-50" href={CONFIG.links.github} target="_blank" rel="noreferrer"><Github className="w-4 h-4" /> GitHub</a>
            <a className="inline-flex items-center gap-2 px-3 py-2 rounded-lg border hover:bg-gray-50" href={`mailto:${CONFIG.email}`}><Mail className="w-4 h-4" /> Email</a>
          </div>
        </div>
      </div>
    </footer>
  )
}
