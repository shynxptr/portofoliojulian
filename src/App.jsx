import React, { useEffect, useState } from 'react'
import {
  ArrowDownRight,
  ArrowUpRight,
  Check,
  Copy,
  Download,
  Grid3X3,
  Menu,
  Send,
  X,
} from 'lucide-react'
import { portfolioData } from './data/portfolioData'
import {
  BarcodeStamp,
  DashedTelemetryRail,
  MarqueeTape,
  OrbitStarHero,
  ProjectArtwork,
  SparkleStar,
  TopographicBackdrop,
} from './components/Graphics'
import { ProjectModal } from './components/ProjectModal'
import {
  DiscordPresenceCard,
  DiscordTelemetry,
  GitHubLiveFeed,
  SpotifyNowPlayingCard,
  useLanyard,
} from './components/DiscordTelemetry'

const NAV_LINKS = [
  { code: '00', label: 'INDEX', href: '#top' },
  { code: '01', label: 'PROFILE', href: '#profile' },
  { code: '02', label: 'ARCHIVE', href: '#archive' },
  { code: '03', label: 'LOGS', href: '#logs' },
  { code: '04', label: 'SIGNAL', href: '#contact' },
]

export default function App() {
  const [gridOverlay, setGridOverlay] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [activeCategory, setActiveCategory] = useState('ALL')
  const [activeSkillTab, setActiveSkillTab] = useState(0)
  const [selectedProject, setSelectedProject] = useState(null)
  const [copied, setCopied] = useState(false)
  const [mouseOffset, setMouseOffset] = useState({ x: 0, y: 0 })
  const [clock, setClock] = useState('')
  const [formState, setFormState] = useState({ name: '', email: '', message: '' })
  const [submitted, setSubmitted] = useState(false)
  const lanyard = useLanyard(portfolioData.discord.userId)

  // Live telemetry clock
  useEffect(() => {
    const updateClock = () => {
      const now = new Date()
      setClock(
        now.toLocaleTimeString('en-GB', {
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit',
          hour12: false,
        })
      )
    }
    updateClock()
    const timer = setInterval(updateClock, 1000)
    return () => clearInterval(timer)
  }, [])

  // Subtle parallax for hero Vectorheart emblem
  const handleHeroMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect()
    const x = ((e.clientX - rect.left) / rect.width - 0.5) * 18
    const y = ((e.clientY - rect.top) / rect.height - 0.5) * 18
    setMouseOffset({ x, y })
  }

  const categories = ['ALL', ...new Set(portfolioData.projects.map((p) => p.category))]
  const filteredProjects =
    activeCategory === 'ALL'
      ? portfolioData.projects
      : portfolioData.projects.filter((p) => p.category === activeCategory)

  const handleCopyEmail = () => {
    navigator.clipboard?.writeText(portfolioData.contact.email)
    setCopied(true)
    setTimeout(() => setCopied(false), 2200)
  }

  const handleFormSubmit = (e) => {
    e.preventDefault()
    if (!formState.name.trim() || !formState.email.trim() || !formState.message.trim()) return
    setSubmitted(true)
    setFormState({ name: '', email: '', message: '' })
    setTimeout(() => setSubmitted(false), 5000)
  }

  return (
    <div id="top" className="min-h-screen bg-[#F4F5F8] text-[#0B0C10] relative overflow-x-clip">
      {/* Optional Live Blueprint Construction Grid Overlay */}
      {gridOverlay && <div className="blueprint-overlay" aria-hidden="true" />}

      {/* =====================================================================
          TOP TELEMETRY BAR + STICKY NAVIGATION
      ===================================================================== */}
      <header className="sticky top-0 z-40 bg-[#F4F5F8]/95 backdrop-blur-sm border-b-2 border-[#0B0C10]">
        {/* Micro-HUD Strip */}
        <div className="bg-[#0B0C10] text-white px-3 sm:px-4 lg:px-8 py-1.5 flex items-center justify-between gap-2 font-mono-tech text-[9px] sm:text-[10px] tracking-[0.12em] sm:tracking-[0.2em]">
          <div className="flex items-center gap-4">
            <span className="inline-flex items-center gap-1.5 text-[#7C8BFF]">
              <span
                className={`w-1.5 h-1.5 rounded-full ring-2 animate-pulse ${
                  lanyard.isConfigured
                    ? `${lanyard.statusInfo.dot} ${lanyard.statusInfo.ring}`
                    : 'bg-[#001EFF] ring-[#7C8BFF]/50'
                }`}
              />
              {lanyard.isConfigured
                ? `DISCORD: ${lanyard.statusInfo.label}`
                : portfolioData.meta.statusShort}
            </span>
            <span className="hidden md:inline text-white/60">
              AREA // {portfolioData.meta.coordinates}
            </span>
            <span className="hidden lg:inline text-white/60">
              ALL ENGINES READY
            </span>
          </div>
          <div className="flex items-center gap-4">
            <span className="font-jp text-white/75 hidden sm:inline">
              {portfolioData.meta.jpStamp}
            </span>
            <span className="text-white/90">LOCAL {clock || '00:00:00'}</span>
          </div>
        </div>

        {/* Main Nav Bar */}
        <div className="max-w-[1440px] mx-auto px-4 lg:px-8 h-14 flex items-center justify-between gap-4">
          <a href="#top" className="flex items-center gap-3 group">
            <span className="inline-flex items-center justify-center w-8 h-8 bg-[#001EFF] text-white font-display font-extrabold text-xs tracking-tighter border border-[#0B0C10] group-hover:bg-[#0B0C10] transition-colors">
              {portfolioData.meta.monogram}
            </span>
            <div className="leading-none">
              <span className="font-display font-extrabold text-sm tracking-wide block">
                {portfolioData.identity.firstName} {portfolioData.identity.lastName}
              </span>
              <span className="font-mono-tech text-[9px] tracking-[0.22em] text-[#001EFF]">
                {portfolioData.meta.edition}
              </span>
            </div>
          </a>

          {/* Desktop Links */}
          <nav className="hidden md:flex items-center gap-1" aria-label="Primary Navigation">
            {NAV_LINKS.map((item) => (
              <a
                key={item.code}
                href={item.href}
                className="font-mono-tech text-[11px] tracking-[0.16em] px-3 py-1.5 border border-transparent hover:border-[#0B0C10] hover:bg-[#001EFF] hover:text-white transition-colors"
              >
                <span className="text-[#001EFF] group-hover:text-white mr-1">[{item.code}]</span>
                {item.label}
              </a>
            ))}
          </nav>

          {/* Right Controls */}
          <div className="flex items-center gap-2">
            <button
              onClick={() => setGridOverlay((v) => !v)}
              className={`inline-flex items-center gap-1.5 font-mono-tech text-[10px] tracking-[0.18em] px-2.5 py-1.5 border border-[#0B0C10] transition-colors cursor-pointer ${
                gridOverlay
                  ? 'bg-[#001EFF] text-white'
                  : 'bg-white text-[#0B0C10] hover:bg-[#0B0C10] hover:text-white'
              }`}
              title="Toggle blueprint construction grid"
            >
              <Grid3X3 className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">GRID: {gridOverlay ? 'ON' : 'OFF'}</span>
            </button>

            <a
              href={portfolioData.identity.cvUrl}
              className="hidden sm:inline-flex items-center gap-1.5 font-mono-tech text-[10px] tracking-[0.18em] bg-[#0B0C10] text-white px-3 py-1.5 border border-[#0B0C10] hover:bg-[#001EFF] transition-colors"
            >
              CV.PDF <Download className="w-3 h-3" />
            </a>

            <button
              onClick={() => setMobileMenuOpen((v) => !v)}
              className="md:hidden inline-flex items-center justify-center w-9 h-9 border border-[#0B0C10] bg-white cursor-pointer"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileMenuOpen && (
          <div className="md:hidden border-t border-[#0B0C10] bg-[#F4F5F8] px-4 py-4 space-y-2">
            {NAV_LINKS.map((item) => (
              <a
                key={item.code}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center justify-between font-mono-tech text-xs tracking-[0.18em] py-3 px-3.5 border border-[#0B0C10] bg-white hover:bg-[#001EFF] hover:text-white"
              >
                <span>
                  [{item.code}] {item.label}
                </span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
            ))}
            <a
              href={portfolioData.identity.cvUrl}
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center justify-between font-mono-tech text-xs tracking-[0.18em] py-3 px-3.5 border border-[#0B0C10] bg-[#001EFF] text-white"
            >
              <span>DOWNLOAD CV.PDF</span>
              <Download className="w-4 h-4" />
            </a>
          </div>
        )}
      </header>

      {/* =====================================================================
          HERO POSTER SPREAD (DENSE EXPERIMENTAL VECTORHEART)
      ===================================================================== */}
      <section
        onMouseMove={handleHeroMouseMove}
        className="relative bg-archival-grid border-b-2 border-[#0B0C10] overflow-hidden"
      >
        {/* Top Checkerboard + Technical Rail */}
        <div className="max-w-[1440px] mx-auto px-4 lg:px-8 pt-4">
          <div className="flex items-center justify-between gap-4 mb-2">
            <div className="flex items-center gap-2">
              <div className="w-24 h-3 checker-mini border border-[#001EFF]" />
              <span className="font-mono-tech text-[10px] tracking-[0.2em] text-[#001EFF] font-semibold">
                (* ) {portfolioData.meta.serial}
              </span>
            </div>
            <div className="hidden sm:flex items-center gap-3 font-mono-tech text-[10px] tracking-[0.22em] text-[#0B0C10]/70">
              <span>////////////</span>
              <span>AGE OF DATA · ANALOG ALGORITHM</span>
            </div>
            <div className="font-mono-tech text-[10px] tracking-[0.2em] bg-[#001EFF] text-white px-2 py-0.5">
              {portfolioData.meta.location}
            </div>
          </div>
          <DashedTelemetryRail
            left="PORTFOLIO // JULIAN"
            center="✦ VECTORHEART EDITION ✦"
            right="BANDUNG.ID"
          />
        </div>

        {/* Main Hero Poster Canvas */}
        <div className="max-w-[1440px] mx-auto px-4 lg:px-8 py-8 lg:py-12 relative">
          {/* Vertical Japanese Stamp pinned right */}
          <div className="hidden xl:flex flex-col items-center gap-4 absolute right-6 top-10 bottom-10 z-20 pointer-events-none">
            <SparkleStar className="w-4 h-4 text-[#001EFF]" />
            <div className="writing-vertical font-jp font-black text-xs tracking-[0.45em] text-[#0B0C10] border border-[#0B0C10] bg-white px-1.5 py-3 shadow-[3px_3px_0px_#001EFF]">
              {portfolioData.meta.jpStamp}
            </div>
            <div className="flex-1 w-px bg-[#001EFF]/40" />
            <span className="writing-vertical font-mono-tech text-[9px] tracking-[0.3em] text-[#001EFF]">
              SYS.ARCHIVE.2026
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center">
            {/* LEFT: Expressive Layered Typography */}
            <div className="lg:col-span-7 relative z-10">
              <div className="inline-flex items-center gap-2 border border-[#0B0C10] bg-white px-3 py-1 mb-5 shadow-[3px_3px_0px_#001EFF]">
                <SparkleStar className="w-3.5 h-3.5 text-[#001EFF]" />
                <span className="font-mono-tech text-[10px] sm:text-[11px] tracking-[0.18em] font-semibold">
                  {portfolioData.meta.status}
                </span>
              </div>

              {/* Layered Experimental Headline */}
              <div className="relative">
                <div className="font-mono-tech text-xs sm:text-sm tracking-[0.32em] text-[#001EFF] font-bold mb-1 flex items-center gap-3">
                  <span>{portfolioData.identity.taglinePrimary}</span>
                  <span className="h-px w-16 bg-[#001EFF]" />
                  <span className="font-jp text-[#0B0C10]">{portfolioData.meta.jpSub}</span>
                </div>

                <h1 className="font-display font-extrabold uppercase leading-[0.88] tracking-[-0.04em]">
                  <span className="block text-[clamp(2.75rem,11vw,7.4rem)] text-[#0B0C10]">
                    {portfolioData.identity.firstName}
                  </span>
                  <span className="flex flex-wrap items-baseline gap-x-3 sm:gap-x-4">
                    <span className="text-[clamp(2.75rem,11vw,7.4rem)] text-stroke-cobalt">
                      {portfolioData.identity.lastName}
                    </span>
                    <span className="font-serif-editorial italic font-semibold lowercase text-[clamp(1.5rem,5.2vw,3.4rem)] tracking-normal text-[#001EFF]">
                      ({portfolioData.identity.taglineItalic})
                    </span>
                  </span>
                </h1>

                {/* Slash graphic bar under title */}
                <div className="mt-4 flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-3">
                  <div className="h-2.5 sm:h-3 w-32 sm:w-56 bg-slash-cobalt border border-[#001EFF] shrink-0" />
                  <span className="font-mono-tech text-[9px] sm:text-[10px] tracking-[0.14em] sm:tracking-[0.2em] text-[#5C6275] uppercase leading-snug">
                    {portfolioData.identity.role}
                  </span>
                </div>
              </div>

              {/* Bio Box + Metadata Frame */}
              <div className="mt-7 grid grid-cols-1 sm:grid-cols-12 border-2 border-[#0B0C10] bg-white shadow-[6px_6px_0px_#0B0C10]">
                <div className="sm:col-span-8 p-5 border-b sm:border-b-0 sm:border-r border-[#0B0C10]">
                  <p className="text-sm sm:text-[15px] leading-relaxed text-[#0B0C10]/90">
                    {portfolioData.identity.summary}
                  </p>
                </div>
                <div className="sm:col-span-4 p-4 bg-[#E9ECF2] flex flex-col justify-between gap-3">
                  <div className="font-mono-tech text-[10px] space-y-1">
                    <div className="flex justify-between">
                      <span className="text-[#5C6275]">NICK</span>
                      <span className="font-bold text-[#001EFF]">JULIAN</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-[#5C6275]">GITHUB</span>
                      <span className="font-bold">@SHYNXPTR</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-[#5C6275]">SMA</span>
                      <span className="font-bold">CLASS 2024</span>
                    </div>
                  </div>
                  <BarcodeStamp code={portfolioData.meta.serial} />
                </div>
              </div>

              {/* Action Buttons */}
              <div className="mt-6 flex flex-col sm:flex-row sm:flex-wrap sm:items-center gap-3">
                <a
                  href="#archive"
                  className="group inline-flex items-center justify-center gap-2.5 bg-[#001EFF] text-white font-mono-tech text-xs tracking-[0.18em] uppercase px-6 py-3.5 border-2 border-[#0B0C10] shadow-[4px_4px_0px_#0B0C10] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[2px_2px_0px_#0B0C10] transition-all w-full sm:w-auto"
                >
                  EXPLORE ARCHIVE
                  <ArrowDownRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:translate-y-0.5 transition-transform" />
                </a>
                <a
                  href="#contact"
                  className="inline-flex items-center justify-center gap-2.5 bg-white text-[#0B0C10] font-mono-tech text-xs tracking-[0.18em] uppercase px-6 py-3.5 border-2 border-[#0B0C10] hover:bg-[#0B0C10] hover:text-white transition-colors w-full sm:w-auto"
                >
                  INITIATE SIGNAL <ArrowUpRight className="w-4 h-4" />
                </a>
              </div>
            </div>

            {/* RIGHT: Interactive Vectorheart Poster Emblem */}
            <div className="lg:col-span-5 relative flex items-center justify-center mt-2 lg:mt-0">
              <div className="relative w-full max-w-[320px] sm:max-w-[440px] aspect-square border-2 border-[#0B0C10] bg-white/80 p-3 shadow-[5px_5px_0px_#001EFF] sm:shadow-[8px_8px_0px_#001EFF] overflow-hidden">
                {/* Halftone corner accent */}
                <div className="absolute inset-0 bg-halftone-cobalt opacity-35 pointer-events-none" />

                {/* Corner micro-stamps */}
                <span className="absolute top-2.5 left-3 font-mono-tech text-[9px] tracking-[0.22em] text-[#001EFF] font-bold">
                  FIG.00 // ORBITAL CORE
                </span>
                <span className="absolute top-2.5 right-3 font-mono-tech text-[9px] tracking-[0.22em] text-[#0B0C10]">
                  [ 98% SYNC ]
                </span>
                <span className="absolute bottom-2.5 left-3 font-mono-tech text-[9px] tracking-[0.22em] text-[#0B0C10]">
                  (PLEASE) REMEMBER
                </span>
                <span className="absolute bottom-2.5 right-3 font-mono-tech text-[9px] tracking-[0.22em] text-[#001EFF] font-bold">
                  (*) 04
                </span>

                {/* Parallax SVG Emblem */}
                <div
                  className="w-full h-full transition-transform duration-200 ease-out"
                  style={{
                    transform: `translate3d(${mouseOffset.x}px, ${mouseOffset.y}px, 0)`,
                  }}
                >
                  <OrbitStarHero className="w-full h-full" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Counter-scrolling Marquee Telemetry Tapes */}
      <MarqueeTape
        variant="cobalt"
        items={[
          'ZOELIAN ANDESTIA PUTRA // JULIAN',
          'GRAPHIC DESIGNER · PHOTOSHOP & ILLUSTRATOR',
          'SCHOOL ADMIN STAFF · BANDUNG, ID',
          'ジュリアン・アーカイブ',
          'DISCORD BOT DEV // @SHYNXPTR',
          'MURPHY-HOME COMMUNITY OPS',
        ]}
      />
      <MarqueeTape
        variant="dark"
        reverse
        items={[
          'INDEX // 01 PROFILE',
          'INDEX // 02 ARCHIVE & LIVE GITHUB',
          'INDEX // 03 MURPHY-HOME TELEMETRY',
          'INDEX // 04 SIGNAL',
          '(*) FRONTEND & BACKEND EXPLORER',
          'ALL ENGINES READY',
        ]}
      />

      {/* =====================================================================
          SECTION [01] — PROFILE & SYSTEM SPECS
      ===================================================================== */}
      <section id="profile" className="relative py-16 lg:py-24 border-b-2 border-[#0B0C10] bg-[#F4F5F8]">
        <div className="max-w-[1440px] mx-auto px-4 lg:px-8">
          <DashedTelemetryRail
            left="[01] PROFILE & SPECIFICATIONS"
            center="✦"
            right="SPEC SHEET // V.26"
          />

          {/* Section Title Row */}
          <div className="mt-6 mb-10 flex flex-col md:flex-row md:items-end justify-between gap-4 border-b-2 border-[#0B0C10] pb-6">
            <div>
              <span className="font-mono-tech text-[11px] tracking-[0.25em] text-[#001EFF] font-bold block mb-1">
                SECTION 01 // DOSSIER
              </span>
              <h2 className="font-display text-4xl sm:text-6xl font-extrabold uppercase tracking-tight leading-none">
                PROFILE <span className="font-serif-editorial italic font-semibold text-[#001EFF] lowercase">&amp; specs</span>
              </h2>
            </div>
            <div className="flex items-center gap-3">
              <span className="font-jp text-xs font-bold border border-[#0B0C10] px-2.5 py-1 bg-white">
                プロフィール詳細
              </span>
              <span className="font-mono-tech text-xs text-[#5C6275]">01 / 04</span>
            </div>
          </div>

          {/* 12-Column Dense Editorial Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Left: Narrative + Quote + Spec Table */}
            <div className="lg:col-span-6 space-y-6">
              {/* Pull Quote Poster Box */}
              <div className="relative border-2 border-[#0B0C10] bg-[#001EFF] text-white p-6 sm:p-8 shadow-[6px_6px_0px_#0B0C10]">
                <SparkleStar className="w-7 h-7 text-white absolute top-4 right-4" />
                <span className="font-mono-tech text-[10px] tracking-[0.25em] text-white/75 block mb-3">
                  MANIFESTO // NOTE 01
                </span>
                <blockquote className="font-serif-editorial italic text-2xl sm:text-3xl leading-snug">
                  {portfolioData.identity.quote}
                </blockquote>
              </div>

              {/* Key Facts Spec Ledger */}
              <div className="border-2 border-[#0B0C10] bg-white">
                <div className="bg-[#0B0C10] text-white px-4 py-2 flex items-center justify-between font-mono-tech text-[10px] tracking-[0.2em]">
                  <span>IDENTIFICATION LEDGER</span>
                  <span>VERIFIED // 2026</span>
                </div>
                <div className="divide-y divide-[#0B0C10]/20">
                  {portfolioData.specs.map((spec) => (
                    <div
                      key={spec.label}
                      className="flex flex-col sm:grid sm:grid-cols-12 gap-0.5 sm:gap-2 px-4 py-3 text-xs sm:text-sm sm:items-center hover:bg-[#001EFF]/5 transition-colors"
                    >
                      <span className="sm:col-span-4 font-mono-tech text-[10px] tracking-[0.18em] text-[#001EFF] font-bold">
                        {spec.label}
                      </span>
                      <span className="sm:col-span-8 font-medium text-[#0B0C10]">
                        {spec.value}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Right: Interactive Skill Matrix + Tool Tags */}
            <div className="lg:col-span-6 flex flex-col justify-between gap-6">
              <div className="border-2 border-[#0B0C10] bg-white p-5 sm:p-6 shadow-[6px_6px_0px_#001EFF] flex-1">
                <div className="flex flex-wrap items-center justify-between gap-3 mb-5 pb-4 border-b border-dashed border-[#0B0C10]/30">
                  <div>
                    <span className="font-mono-tech text-[10px] tracking-[0.22em] text-[#001EFF] font-bold block">
                      CAPABILITY MATRIX
                    </span>
                    <h3 className="font-display font-bold text-xl uppercase">
                      CORE DISCIPLINES
                    </h3>
                  </div>

                  {/* Category Tabs */}
                  <div className="flex flex-wrap gap-1.5">
                    {portfolioData.skills.map((group, idx) => (
                      <button
                        key={group.code}
                        onClick={() => setActiveSkillTab(idx)}
                        className={`font-mono-tech text-[10px] tracking-[0.16em] px-2.5 py-1 border border-[#0B0C10] transition-colors cursor-pointer ${
                          activeSkillTab === idx
                            ? 'bg-[#001EFF] text-white'
                            : 'bg-[#F4F5F8] text-[#0B0C10] hover:bg-[#0B0C10] hover:text-white'
                        }`}
                      >
                        {group.code}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Active Skill Group */}
                <div>
                  <div className="font-mono-tech text-xs font-bold tracking-[0.2em] text-[#0B0C10] mb-4 flex items-center gap-2">
                    <SparkleStar className="w-3.5 h-3.5 text-[#001EFF]" />
                    {portfolioData.skills[activeSkillTab].category}
                  </div>
                  <div className="space-y-4">
                    {portfolioData.skills[activeSkillTab].items.map((skill) => (
                      <div key={skill.name}>
                        <div className="flex items-center justify-between text-xs sm:text-sm mb-1.5">
                          <span className="font-medium">{skill.name}</span>
                          <span className="font-mono-tech text-[11px] font-bold text-[#001EFF]">
                            {skill.level}%
                          </span>
                        </div>
                        <div className="w-full h-2.5 bg-[#E9ECF2] border border-[#0B0C10] overflow-hidden">
                          <div
                            className="h-full bg-[#001EFF] transition-all duration-500"
                            style={{ width: `${skill.level}%` }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Dense Tool Index */}
                <div className="mt-7 pt-5 border-t border-[#0B0C10]">
                  <span className="font-mono-tech text-[10px] tracking-[0.22em] text-[#5C6275] block mb-3">
                    INSTRUMENTS &amp; ENVIRONMENT // STACK
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {portfolioData.tools.map((tool) => (
                      <span
                        key={tool}
                        className="font-mono-tech text-[10px] tracking-[0.16em] border border-[#0B0C10] px-2.5 py-1 bg-[#F4F5F8] hover:bg-[#001EFF] hover:text-white hover:border-[#001EFF] transition-colors"
                      >
                        {tool}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION [02] — SELECTED WORKS / ARCHIVE
      ===================================================================== */}
      <section id="archive" className="relative py-16 lg:py-24 bg-archival-grid border-b-2 border-[#0B0C10]">
        <div className="max-w-[1440px] mx-auto px-4 lg:px-8">
          <DashedTelemetryRail
            left="[02] SELECTED ARCHIVE"
            center="(*)"
            right="CLICK ENTRY FOR CASE STUDY"
          />

          <div className="mt-6 mb-8 flex flex-col lg:flex-row lg:items-end justify-between gap-6 border-b-2 border-[#0B0C10] pb-6">
            <div>
              <span className="font-mono-tech text-[11px] tracking-[0.25em] text-[#001EFF] font-bold block mb-1">
                SECTION 02 // INDEXED WORKS
              </span>
              <h2 className="font-display text-4xl sm:text-6xl font-extrabold uppercase tracking-tight leading-none">
                SELECTED <span className="text-stroke-cobalt">ARCHIVE</span>
              </h2>
            </div>

            {/* Category Filters */}
            <div className="flex flex-wrap gap-2">
              {categories.map((cat) => {
                const count =
                  cat === 'ALL'
                    ? portfolioData.projects.length
                    : portfolioData.projects.filter((p) => p.category === cat).length
                const active = activeCategory === cat
                return (
                  <button
                    key={cat}
                    onClick={() => setActiveCategory(cat)}
                    className={`font-mono-tech text-[10px] sm:text-[11px] tracking-[0.16em] px-3 py-2 border-2 border-[#0B0C10] transition-all cursor-pointer ${
                      active
                        ? 'bg-[#001EFF] text-white shadow-[3px_3px_0px_#0B0C10]'
                        : 'bg-white text-[#0B0C10] hover:bg-[#0B0C10] hover:text-white'
                    }`}
                  >
                    {cat} <span className="opacity-70">({count})</span>
                  </button>
                )
              })}
            </div>
          </div>

          {/* Poster Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
            {filteredProjects.map((project) => (
              <article
                key={project.id}
                onClick={() => setSelectedProject(project)}
                className="group cursor-pointer border-2 border-[#0B0C10] bg-white shadow-[6px_6px_0px_#0B0C10] hover:shadow-[8px_8px_0px_#001EFF] hover:-translate-y-1 transition-all flex flex-col"
              >
                {/* Card Top Strip */}
                <div className="flex items-center justify-between px-4 py-2 bg-[#0B0C10] text-white font-mono-tech text-[10px] tracking-[0.2em]">
                  <span className="flex items-center gap-2">
                    <span className="text-[#7C8BFF] font-bold">{project.id}</span>
                    <span>//</span>
                    <span>{project.category}</span>
                  </span>
                  <span className="font-jp text-white/75">{project.jpTag}</span>
                </div>

                {/* Procedural Vector Poster Cover */}
                <div className="relative aspect-[16/9] border-b-2 border-[#0B0C10] overflow-hidden">
                  <div className="w-full h-full group-hover:scale-[1.03] transition-transform duration-500">
                    <ProjectArtwork variant={project.artwork} index={project.index} />
                  </div>
                  <span className="absolute top-3 right-3 font-mono-tech text-[10px] tracking-[0.2em] bg-[#F4F5F8] text-[#0B0C10] border border-[#0B0C10] px-2 py-0.5">
                    {project.year}
                  </span>
                </div>

                {/* Card Body (Inverts to Cobalt on hover!) */}
                <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between group-hover:bg-[#001EFF] group-hover:text-white transition-colors duration-300">
                  <div>
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <h3 className="font-display text-2xl sm:text-3xl font-extrabold uppercase tracking-tight leading-none">
                          {project.title}
                        </h3>
                        <p className="font-serif-editorial italic text-lg text-[#001EFF] group-hover:text-white/90 mt-1">
                          {project.subtitle}
                        </p>
                      </div>
                      <span className="shrink-0 w-9 h-9 border border-[#0B0C10] group-hover:border-white flex items-center justify-center bg-[#F4F5F8] text-[#0B0C10] group-hover:bg-white group-hover:text-[#001EFF] transition-colors">
                        <ArrowUpRight className="w-4 h-4" />
                      </span>
                    </div>
                    <p className="mt-3 text-xs sm:text-sm leading-relaxed text-[#0B0C10]/80 group-hover:text-white/90">
                      {project.summary}
                    </p>
                  </div>

                  <div className="mt-5 pt-4 border-t border-dashed border-[#0B0C10]/30 group-hover:border-white/40 flex flex-wrap items-center justify-between gap-2">
                    <div className="flex flex-wrap gap-1.5">
                      {project.stack.slice(0, 3).map((s) => (
                        <span
                          key={s}
                          className="font-mono-tech text-[9px] tracking-[0.15em] uppercase px-2 py-0.5 border border-[#0B0C10]/40 group-hover:border-white/60"
                        >
                          {s}
                        </span>
                      ))}
                    </div>
                    <span className="font-mono-tech text-[10px] tracking-[0.18em] font-bold">
                      OPEN FILE ↗
                    </span>
                  </div>
                </div>
              </article>
            ))}
          </div>
          {/* Live GitHub Repositories Feed (@shynxptr) */}
          <GitHubLiveFeed username={portfolioData.meta.githubUsername} />

          {/* Live Discord Server Telemetry & Official Widget (murphy-home) */}
          <div className="mt-10">
            <DiscordTelemetry discord={portfolioData.discord} />
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION [03] — CHRONOLOGY DARK BAND (Reference 2 Homage!)
      ===================================================================== */}
      <section id="logs" className="relative bg-[#0B0C10] text-white overflow-hidden">
        {/* Top Cobalt Checkerboard Frame */}
        <div className="w-full h-5 checker-dark-cobalt border-b border-[#001EFF]" />

        {/* Subtle Halftone & Orbital Rings */}
        <div className="absolute inset-0 bg-halftone-dark opacity-45 pointer-events-none" />
        <SparkleStar className="w-12 h-12 text-[#001EFF] absolute top-14 right-10 opacity-75 pointer-events-none" />
        <SparkleStar className="w-8 h-8 text-white absolute bottom-20 left-8 opacity-40 pointer-events-none" />

        <div className="max-w-[1440px] mx-auto px-4 lg:px-8 py-16 lg:py-24 relative z-10">
          <DashedTelemetryRail
            left="[03] CHRONOLOGY & STRENGTHS"
            center="✦ DARK ARCHIVE BAND ✦"
            right="2024 — PRESENT"
            dark
          />

          <div className="mt-6 mb-12 flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-white/20 pb-6">
            <div>
              <span className="font-mono-tech text-[11px] tracking-[0.25em] text-[#7C8BFF] font-bold block mb-1">
                SECTION 03 // RECORD LOGS
              </span>
              <h2 className="font-display text-4xl sm:text-6xl font-extrabold uppercase tracking-tight leading-none">
                BACKGROUND <span className="font-serif-editorial italic font-semibold text-[#7C8BFF] lowercase">chronology</span>
              </h2>
            </div>
            <span className="font-jp text-xs border border-[#001EFF] bg-[#001EFF]/20 text-white px-3 py-1">
              経歴・学歴アーカイブ
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* Education Column */}
            <div className="lg:col-span-5 space-y-4">
              <div className="flex items-center gap-2 font-mono-tech text-xs tracking-[0.22em] text-[#7C8BFF] font-bold mb-2">
                <SparkleStar className="w-3.5 h-3.5 text-[#001EFF]" />
                01 / EDUCATION
              </div>
              {portfolioData.education.map((edu, idx) => (
                <div
                  key={idx}
                  className="border border-white/25 bg-[#12141C] p-5 hover:border-[#001EFF] transition-colors"
                >
                  <div className="flex items-center justify-between font-mono-tech text-[10px] tracking-[0.18em] mb-2">
                    <span className="text-[#7C8BFF]">{edu.period}</span>
                    <span className="bg-[#001EFF] text-white px-2 py-0.5">{edu.tag}</span>
                  </div>
                  <h3 className="font-display font-bold text-lg sm:text-xl leading-snug">
                    {edu.title}
                  </h3>
                  <p className="font-serif-editorial italic text-lg text-white/80 mt-0.5">
                    {edu.org}
                  </p>
                  <p className="mt-3 text-xs sm:text-sm text-white/70 leading-relaxed">
                    {edu.detail}
                  </p>
                </div>
              ))}
            </div>

            {/* Experience & Leadership Column */}
            <div className="lg:col-span-7 space-y-4">
              <div className="flex items-center gap-2 font-mono-tech text-xs tracking-[0.22em] text-[#7C8BFF] font-bold mb-2">
                <SparkleStar className="w-3.5 h-3.5 text-[#001EFF]" />
                02 / EXPERIENCE &amp; LEADERSHIP
              </div>
              {portfolioData.experience.map((exp, idx) => (
                <div
                  key={idx}
                  className="border border-white/25 bg-[#12141C] p-5 hover:border-[#001EFF] transition-colors grid grid-cols-1 sm:grid-cols-12 gap-3"
                >
                  <div className="sm:col-span-4">
                    <span className="font-mono-tech text-[10px] tracking-[0.18em] text-[#7C8BFF] block">
                      {exp.period}
                    </span>
                    <span className="inline-block mt-1.5 font-mono-tech text-[9px] tracking-[0.18em] border border-white/30 px-2 py-0.5 text-white/80">
                      {exp.tag}
                    </span>
                  </div>
                  <div className="sm:col-span-8">
                    <h3 className="font-display font-bold text-lg leading-snug">{exp.title}</h3>
                    <p className="font-serif-editorial italic text-base text-[#7C8BFF]">
                      {exp.org}
                    </p>
                    <p className="mt-2 text-xs sm:text-sm text-white/70 leading-relaxed">
                      {exp.detail}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Honors Strip */}
          <div className="mt-10 pt-8 border-t border-dashed border-white/25">
            <div className="font-mono-tech text-xs tracking-[0.22em] text-[#7C8BFF] font-bold mb-4 flex items-center gap-2">
              <SparkleStar className="w-3.5 h-3.5 text-[#001EFF]" />
              03 / HONORS &amp; RECOGNITION
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
              {portfolioData.honors.map((item, idx) => (
                <div
                  key={idx}
                  className="border border-white/20 bg-white/[0.03] p-4 hover:bg-[#001EFF] transition-colors group"
                >
                  <span className="font-mono-tech text-[10px] tracking-[0.2em] text-[#7C8BFF] group-hover:text-white/85 block mb-1">
                    AWARD // {item.year}
                  </span>
                  <p className="font-semibold text-sm leading-snug">{item.title}</p>
                  <p className="font-mono-tech text-[10px] text-white/60 group-hover:text-white/80 mt-2">
                    {item.issuer}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Cobalt Checkerboard Frame */}
        <div className="w-full h-5 checker-dark-cobalt border-t border-[#001EFF]" />
      </section>

      {/* =====================================================================
          SECTION [04] — SIGNAL / CONTACT + COLOPHON FOOTER
      ===================================================================== */}
      <footer id="contact" className="relative bg-[#F4F5F8] overflow-hidden">
        {/* Topographic Contour Backdrop */}
        <div className="absolute bottom-0 left-0 right-0 h-72 opacity-55 pointer-events-none">
          <TopographicBackdrop />
        </div>

        <div className="max-w-[1440px] mx-auto px-4 lg:px-8 pt-16 pb-10 relative z-10">
          <DashedTelemetryRail
            left="[04] SIGNAL & TRANSMISSION"
            center="(PROMISE)"
            right="MEMORY: TO YOU"
          />

          <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left: Big Editorial Invitation + Direct Email Copy + Socials */}
            <div className="lg:col-span-6 space-y-6">
              <div>
                <span className="font-mono-tech text-[11px] tracking-[0.25em] text-[#001EFF] font-bold block mb-2">
                  {portfolioData.contact.subheadline}
                </span>
                <h2 className="font-display text-4xl sm:text-6xl lg:text-7xl font-extrabold uppercase leading-[0.88] tracking-tight">
                  {portfolioData.contact.headline}
                  <span className="text-[#001EFF]">.</span>
                </h2>
                <p className="mt-4 text-sm sm:text-base text-[#0B0C10]/80 max-w-lg leading-relaxed">
                  {portfolioData.contact.availabilityNote}
                </p>
              </div>

              {/* Copy Email Bar */}
              <div className="border-2 border-[#0B0C10] bg-white p-4 shadow-[5px_5px_0px_#001EFF] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <span className="font-mono-tech text-[9px] tracking-[0.22em] text-[#5C6275] block">
                    DIRECT FREQUENCY // EMAIL
                  </span>
                  <span className="font-mono-tech text-sm sm:text-base font-bold text-[#0B0C10] break-all">
                    {portfolioData.contact.email}
                  </span>
                </div>
                <button
                  onClick={handleCopyEmail}
                  className="shrink-0 inline-flex items-center justify-center gap-2 bg-[#001EFF] text-white font-mono-tech text-[11px] tracking-[0.18em] uppercase px-4 py-2.5 border border-[#0B0C10] hover:bg-[#0B0C10] transition-colors cursor-pointer"
                >
                  {copied ? (
                    <>
                      <Check className="w-3.5 h-3.5" /> COPIED // OK
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" /> COPY EMAIL
                    </>
                  )}
                </button>
              </div>

              {/* Live Discord Presence & Spotify Now Playing (Lanyard API) */}
              <div className="space-y-3">
                <DiscordPresenceCard discord={portfolioData.discord} lanyard={lanyard} />
                <SpotifyNowPlayingCard
                  spotify={lanyard.spotify}
                  profileUrl={
                    portfolioData.contact.socials.find((s) => s.name === 'SPOTIFY')?.url ||
                    'https://open.spotify.com'
                  }
                />
              </div>

              {/* Indexed Social Directory */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {portfolioData.contact.socials.map((soc) => (
                  <a
                    key={soc.code}
                    href={soc.url}
                    target="_blank"
                    rel="noreferrer"
                    className="group border border-[#0B0C10] bg-white px-4 py-3 flex items-center justify-between hover:bg-[#001EFF] hover:text-white transition-colors"
                  >
                    <div>
                      <span className="font-mono-tech text-[10px] tracking-[0.2em] text-[#001EFF] group-hover:text-white/80 block">
                        [{soc.code}] {soc.name}
                      </span>
                      <span className="font-mono-tech text-xs font-semibold">{soc.handle}</span>
                    </div>
                    <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                  </a>
                ))}
              </div>
            </div>

            {/* Right: Interactive Transmission Form */}
            <div className="lg:col-span-6 border-2 border-[#0B0C10] bg-white shadow-[8px_8px_0px_#0B0C10]">
              <div className="bg-[#0B0C10] text-white px-5 py-3 flex items-center justify-between font-mono-tech text-[10px] tracking-[0.2em]">
                <span>DISPATCH MESSAGE // FORM.04</span>
                <span className="text-[#7C8BFF]">READY</span>
              </div>

              <form onSubmit={handleFormSubmit} className="p-6 space-y-4">
                {submitted && (
                  <div className="border-2 border-[#001EFF] bg-[#001EFF] text-white px-4 py-3 font-mono-tech text-xs tracking-[0.15em] flex items-center gap-2">
                    <SparkleStar className="w-4 h-4 shrink-0" />
                    TRANSMISSION RECEIVED — THANK YOU FOR REACHING OUT!
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="font-mono-tech text-[10px] tracking-[0.2em] text-[#001EFF] font-bold block mb-1.5"
                    >
                      01 / YOUR NAME *
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      value={formState.name}
                      onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                      placeholder="Alex Tanaka"
                      className="w-full border border-[#0B0C10] bg-[#F4F5F8] px-3.5 py-2.5 text-base sm:text-sm focus:outline-none focus:border-[#001EFF] focus:bg-white"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="contact-email"
                      className="font-mono-tech text-[10px] tracking-[0.2em] text-[#001EFF] font-bold block mb-1.5"
                    >
                      02 / EMAIL ADDRESS *
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      value={formState.email}
                      onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                      placeholder="alex@studio.com"
                      className="w-full border border-[#0B0C10] bg-[#F4F5F8] px-3.5 py-2.5 text-base sm:text-sm focus:outline-none focus:border-[#001EFF] focus:bg-white"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="font-mono-tech text-[10px] tracking-[0.2em] text-[#001EFF] font-bold block mb-1.5"
                  >
                    03 / MESSAGE PAYLOAD *
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    required
                    value={formState.message}
                    onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                    placeholder="Tell me about the role, project, or collaboration..."
                    className="w-full border border-[#0B0C10] bg-[#F4F5F8] px-3.5 py-2.5 text-base sm:text-sm focus:outline-none focus:border-[#001EFF] focus:bg-white resize-none"
                  />
                </div>

                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2">
                  <BarcodeStamp code="SIGNAL // 2026" />
                  <button
                    type="submit"
                    className="inline-flex items-center justify-center gap-2 bg-[#001EFF] text-white font-mono-tech text-xs tracking-[0.2em] uppercase px-6 py-3 border-2 border-[#0B0C10] shadow-[4px_4px_0px_#0B0C10] hover:bg-[#0B0C10] transition-colors cursor-pointer"
                  >
                    SEND TRANSMISSION <Send className="w-3.5 h-3.5" />
                  </button>
                </div>
              </form>
            </div>
          </div>

          {/* Colophon Bottom Bar */}
          <div className="mt-14 pt-6 border-t-2 border-[#0B0C10] flex flex-col sm:flex-row items-center justify-between gap-4 font-mono-tech text-[10px] tracking-[0.2em] text-[#0B0C10]/75">
            <div className="flex items-center gap-3">
              <span className="bg-[#0B0C10] text-white px-2 py-0.5 font-bold">
                © 2026 {portfolioData.identity.firstName} {portfolioData.identity.lastName}
              </span>
              <span className="hidden md:inline">ALL RIGHTS RESERVED // EXPERIMENTAL EDITION</span>
            </div>
            <div className="flex items-center gap-4">
              <span className="font-jp text-[#001EFF] font-bold">{portfolioData.meta.jpStamp}</span>
              <a href="#top" className="underline hover:text-[#001EFF]">
                BACK TO TOP ↑
              </a>
            </div>
          </div>
        </div>
      </footer>

      {/* Interactive Case Study Modal */}
      <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
    </div>
  )
}
