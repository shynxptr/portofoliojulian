import React, { useEffect } from 'react'
import { ArrowUpRight, X } from 'lucide-react'
import { BarcodeStamp, DashedTelemetryRail, ProjectArtwork, SparkleStar } from './Graphics'

export function ProjectModal({ project, onClose }) {
  useEffect(() => {
    if (!project) return
    const handleKey = (e) => {
      if (e.key === 'Escape') onClose()
    }
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', handleKey)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', handleKey)
    }
  }, [project, onClose])

  if (!project) return null

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0B0C10]/80 backdrop-blur-xs p-3 sm:p-6 overflow-y-auto"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-project-title"
    >
      <div
        className="relative w-full max-w-4xl max-h-[92vh] overflow-y-auto bg-[#F4F5F8] border-2 border-[#0B0C10] shadow-[4px_4px_0px_#001EFF] sm:shadow-[8px_8px_0px_#001EFF] my-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Modal Telemetry Bar (Sticky on mobile scroll) */}
        <div className="sticky top-0 z-10 flex items-center justify-between bg-[#0B0C10] text-white px-4 py-2.5 border-b border-[#001EFF]">
          <div className="flex items-center gap-3 font-mono-tech text-[11px] tracking-[0.2em]">
            <span className="bg-[#001EFF] px-2 py-0.5 font-bold">{project.id}</span>
            <span className="hidden sm:inline text-white/75">{project.category}</span>
            <span className="font-jp text-white/60 text-[10px]">{project.jpTag}</span>
          </div>
          <button
            onClick={onClose}
            className="inline-flex items-center gap-1.5 font-mono-tech text-[11px] tracking-[0.18em] uppercase bg-white text-[#0B0C10] hover:bg-[#001EFF] hover:text-white px-2.5 py-1 transition-colors cursor-pointer"
            aria-label="Close case study"
          >
            CLOSE <X className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Visual Header */}
        <div className="grid grid-cols-1 md:grid-cols-12 border-b border-[#0B0C10]">
          <div className="md:col-span-5 border-b md:border-b-0 md:border-r border-[#0B0C10] aspect-[16/10] md:aspect-auto overflow-hidden">
            <ProjectArtwork variant={project.artwork} index={project.index} />
          </div>
          <div className="md:col-span-7 p-6 flex flex-col justify-between bg-archival-grid">
            <div>
              <div className="flex items-center justify-between font-mono-tech text-[10px] tracking-[0.2em] text-[#001EFF] mb-2">
                <span>ARCHIVE ENTRY // {project.index}</span>
                <span>YEAR {project.year}</span>
              </div>
              <h3
                id="modal-project-title"
                className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-[#0B0C10] leading-none"
              >
                {project.title}
              </h3>
              <p className="font-serif-editorial italic text-xl text-[#001EFF] mt-1">
                {project.subtitle}
              </p>
              <p className="mt-4 text-sm leading-relaxed text-[#0B0C10]/85">{project.summary}</p>
            </div>

            <div className="mt-5 pt-4 border-t border-dashed border-[#0B0C10]/30 grid grid-cols-2 gap-3 font-mono-tech text-[10px]">
              <div>
                <span className="text-[#5C6275] block">ROLE</span>
                <span className="font-semibold text-[#0B0C10]">{project.role}</span>
              </div>
              <div>
                <span className="text-[#5C6275] block">HIGHLIGHT</span>
                <span className="font-semibold text-[#001EFF]">{project.metrics}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Case Study Breakdown */}
        <div className="p-6 space-y-5">
          <DashedTelemetryRail
            left="CASE ANALYSIS"
            center="(*)"
            right={`SPEC // ${project.id}`}
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="border border-[#0B0C10] bg-white p-4">
              <div className="flex items-center gap-2 font-mono-tech text-[10px] tracking-[0.2em] text-[#001EFF] font-bold mb-2">
                <SparkleStar className="w-3 h-3" /> 01 / CHALLENGE
              </div>
              <p className="text-xs sm:text-sm leading-relaxed text-[#0B0C10]/85">
                {project.challenge}
              </p>
            </div>
            <div className="border border-[#0B0C10] bg-white p-4">
              <div className="flex items-center gap-2 font-mono-tech text-[10px] tracking-[0.2em] text-[#001EFF] font-bold mb-2">
                <SparkleStar className="w-3 h-3" /> 02 / SOLUTION
              </div>
              <p className="text-xs sm:text-sm leading-relaxed text-[#0B0C10]/85">
                {project.solution}
              </p>
            </div>
            <div className="border border-[#001EFF] bg-[#001EFF] text-white p-4">
              <div className="flex items-center gap-2 font-mono-tech text-[10px] tracking-[0.2em] text-white/90 font-bold mb-2">
                <SparkleStar className="w-3 h-3" /> 03 / IMPACT
              </div>
              <p className="text-xs sm:text-sm leading-relaxed text-white/95">
                {project.impact}
              </p>
            </div>
          </div>

          {/* Stack + Actions */}
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pt-3 border-t border-[#0B0C10]">
            <div>
              <span className="font-mono-tech text-[10px] tracking-[0.2em] text-[#5C6275] block mb-2">
                STACK &amp; METHODS
              </span>
              <div className="flex flex-wrap gap-1.5">
                {project.stack.map((tech) => (
                  <span
                    key={tech}
                    className="font-mono-tech text-[10px] uppercase tracking-wider border border-[#0B0C10] px-2 py-0.5 bg-white"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center gap-2.5 sm:gap-3 w-full sm:w-auto">
              <BarcodeStamp code={`${project.id} // ${project.year}`} className="hidden sm:flex" />
              <a
                href={project.liveUrl}
                onClick={(e) => project.liveUrl === '#' && e.preventDefault()}
                className="inline-flex items-center justify-center gap-1.5 bg-[#001EFF] text-white font-mono-tech text-xs tracking-[0.15em] uppercase px-4 py-3 sm:py-2.5 border border-[#0B0C10] hover:bg-[#0B0C10] transition-colors w-full sm:w-auto"
              >
                LIVE PREVIEW <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
              <a
                href={project.repoUrl}
                onClick={(e) => project.repoUrl === '#' && e.preventDefault()}
                className="inline-flex items-center justify-center gap-1.5 bg-white text-[#0B0C10] font-mono-tech text-xs tracking-[0.15em] uppercase px-4 py-3 sm:py-2.5 border border-[#0B0C10] hover:bg-[#0B0C10] hover:text-white transition-colors w-full sm:w-auto"
              >
                SOURCE <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

