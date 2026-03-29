import React from 'react'
import { motion } from 'framer-motion'
import { ArrowRight, Award, PenTool, RotateCcw, Truck } from 'lucide-react'
import heroImage from './assets/hero.png'
import chairImage from './assets/chair.png'
import lampImage from './assets/lamp.png'
import ErrorBoundary from './components/ErrorBoundary'
import LightExperience from './components/LightExperience'
import Navbar from './components/Navbar'
import Showroom from './components/Showroom'

const MotionDiv = motion.div
const MotionArticle = motion.article

const revealUp = {
  hidden: { opacity: 0, y: 36 },
  show: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.82,
      delay,
      ease: [0.22, 1, 0.36, 1],
    },
  }),
}

const metrics = [
  { value: '12', label: 'signature room concepts' },
  { value: '48h', label: 'for concierge design replies' },
  { value: '3D', label: 'fully interactive product storytelling' },
]

const services = [
  {
    icon: Award,
    title: 'Gallery-grade materials',
    copy: 'Solid timber, performance textiles, and metal details selected for long-term presence.',
  },
  {
    icon: Truck,
    title: 'White-glove delivery',
    copy: 'Placement, assembly, and protective setup coordinated from warehouse to final room.',
  },
  {
    icon: RotateCcw,
    title: 'Layout-first revisions',
    copy: 'Switch formats, finishes, and mood direction before a project is approved.',
  },
  {
    icon: PenTool,
    title: 'Interior consult support',
    copy: 'A more elevated buying path for clients, studios, and furnished homes.',
  },
]

const editorialNotes = [
  'Layered lighting studies',
  'Configurable finish palettes',
  'Local 3D geometry with no fragile remote assets',
  'Mobile-ready luxury presentation',
]

const collection = [
  {
    name: 'Nocturne Sectional',
    category: 'Modular lounge system',
    price: '$4,800',
    material: 'Graphite boucle / smoked oak',
    description: 'Deep proportions with a low, architectural stance for living rooms that need gravity.',
    image: heroImage,
    featured: true,
  },
  {
    name: 'Pivot Work Chair',
    category: 'Executive seating',
    price: '$1,190',
    material: 'Midnight velvet / walnut',
    description: 'A sculpted profile designed to soften the look of dedicated workspaces.',
    image: chairImage,
  },
  {
    name: 'Halo Floor Lamp',
    category: 'Ambient lighting',
    price: '$720',
    material: 'Brushed brass / opal glass',
    description: 'A clean vertical form that adds warmth without visual clutter.',
    image: lampImage,
  },
]

const process = [
  {
    step: '01',
    title: 'Choose the atmosphere',
    copy: 'Start with palette, room tone, and silhouette before drilling into individual pieces.',
  },
  {
    step: '02',
    title: 'Refine the composition',
    copy: 'Use the showroom to compare furniture layouts and judge spacing with better context.',
  },
  {
    step: '03',
    title: 'Close with confidence',
    copy: 'Move from inspiration into consultation, sourcing, and delivery without losing the mood.',
  },
]

function App() {
  return (
    <div className="min-h-screen overflow-x-hidden text-ink selection:bg-[rgba(158,109,70,0.2)]">
      <Navbar />

      <main className="pb-12">
        <section id="home" className="px-4 pb-16 pt-28 md:px-8 md:pt-36">
          <div className="mx-auto flex max-w-[1400px] flex-col gap-8">
            <div className="grid gap-8 xl:grid-cols-[1.02fr_0.98fr] xl:items-center">
              <MotionDiv
                className="section-shell p-8 sm:p-10 lg:p-12"
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, amount: 0.25 }}
                variants={revealUp}
                custom={0.05}
              >
                <p className="eyebrow">Immersive furniture commerce</p>
                <h1 className="mt-6 max-w-4xl text-[clamp(3.7rem,8vw,8rem)] leading-[0.86] text-ink">
                  Furniture for rooms with <span className="italic text-bronze">presence</span>.
                </h1>
                <p className="mt-6 max-w-xl text-base text-smoke md:text-lg">
                  A premium furniture storefront built around mood, layout, and tactile detail.
                  Browse signature pieces, enter a configurable 3D room, and sell the full atmosphere instead of a flat catalog.
                </p>

                <div className="mt-10 flex flex-col gap-4 sm:flex-row">
                  <a href="#showroom" className="cta-primary">
                    Enter 3D showroom
                    <ArrowRight size={18} />
                  </a>
                  <a href="#collection" className="cta-secondary">
                    View signature pieces
                  </a>
                </div>

                <div className="mt-12 grid gap-4 sm:grid-cols-3">
                  {metrics.map((item) => (
                    <div key={item.label} className="metric-card">
                      <p className="font-mono text-2xl font-bold uppercase tracking-[0.18em] text-bronze">
                        {item.value}
                      </p>
                      <p className="mt-2 text-sm text-smoke">{item.label}</p>
                    </div>
                  ))}
                </div>
              </MotionDiv>

              <MotionDiv
                className="relative"
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, amount: 0.2 }}
                variants={revealUp}
                custom={0.18}
              >
                <ErrorBoundary>
                  <LightExperience />
                </ErrorBoundary>

                <div className="floating-note absolute left-4 top-24 hidden max-w-[220px] rounded-[1.5rem] p-4 md:block lg:top-6">
                  <p className="font-mono text-[10px] font-bold uppercase tracking-[0.34em] text-bronze">
                    Realtime material study
                  </p>
                  <p className="mt-3 text-sm text-ink">
                    Local 3D furniture geometry with brushed brass, warm oak tones, and gallery lighting.
                  </p>
                </div>

                <div className="floating-note absolute bottom-4 right-4 max-w-[250px] rounded-[1.5rem] p-4 md:bottom-6 md:right-6">
                  <p className="font-mono text-[10px] font-bold uppercase tracking-[0.34em] text-bronze">
                    Drag to explore
                  </p>
                  <p className="mt-2 text-sm text-ink">
                    The hero scene is now stable and self-contained, so it no longer depends on remote model downloads.
                  </p>
                </div>
              </MotionDiv>
            </div>

            <div className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
              <MotionDiv
                className="section-shell overflow-hidden p-6 sm:p-8"
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, amount: 0.2 }}
                variants={revealUp}
                custom={0.08}
              >
                <div className="grid gap-6 lg:grid-cols-[0.84fr_1.16fr] lg:items-center">
                  <div className="relative overflow-hidden rounded-[1.8rem]">
                    <img
                      src={heroImage}
                      alt="An editorial living room with sofa, coffee table, and lamp"
                      className="min-h-[320px] w-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/35 via-black/5 to-transparent" />
                  </div>

                  <div>
                    <p className="eyebrow">Editorial direction</p>
                    <h2 className="mt-4 text-4xl text-ink md:text-5xl">
                      Designed like a flagship showroom, not a template store.
                    </h2>
                    <p className="mt-4 max-w-xl text-smoke">
                      The experience leans into architecture, restraint, and atmosphere. That gives the storefront a more premium feel and makes the 3D sections feel intentional instead of decorative.
                    </p>
                    <div className="mt-8 grid gap-3 sm:grid-cols-2">
                      {editorialNotes.map((note) => (
                        <div key={note} className="chip">
                          {note}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </MotionDiv>

              <MotionDiv
                className="section-shell flex flex-col justify-between gap-8 p-6 sm:p-8"
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, amount: 0.2 }}
                variants={revealUp}
                custom={0.16}
              >
                <div>
                  <p className="eyebrow">Studio services</p>
                  <h2 className="mt-4 text-4xl text-ink md:text-5xl">
                    Bespoke layouts, sourcing support, and white-glove delivery.
                  </h2>
                </div>

                <div className="space-y-4">
                  {services.map((service) => (
                    <div key={service.title} className="service-row">
                      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[rgba(31,25,21,0.92)] text-pearl shadow-float">
                        <service.icon size={20} />
                      </div>
                      <div>
                        <h3 className="text-xl text-ink">{service.title}</h3>
                        <p className="mt-1 text-sm text-smoke">{service.copy}</p>
                      </div>
                    </div>
                  ))}
                </div>

                <a
                  href="#atelier"
                  className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.24em] text-bronze"
                >
                  Book an interior consult
                  <ArrowRight size={16} />
                </a>
              </MotionDiv>
            </div>
          </div>
        </section>

        <Showroom />

        <section id="collection" className="px-4 py-24 md:px-8">
          <div className="mx-auto max-w-[1400px]">
            <MotionDiv
              className="mb-10 flex flex-col gap-5 md:flex-row md:items-end md:justify-between"
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.2 }}
              variants={revealUp}
              custom={0.06}
            >
              <div>
                <p className="eyebrow">Signature collection</p>
                <h2 className="mt-4 text-5xl text-ink md:text-6xl">
                  Pieces with sculptural weight and quiet luxury.
                </h2>
              </div>
              <p className="max-w-md text-smoke">
                Every featured card stays within the same visual language so the storefront feels cohesive from hero scene to product shelf.
              </p>
            </MotionDiv>

            <div className="grid gap-6 lg:grid-cols-3">
              {collection.map((item, index) =>
                item.featured ? (
                  <MotionArticle
                    key={item.name}
                    className="group section-shell overflow-hidden p-4 sm:p-5 lg:col-span-2"
                    initial="hidden"
                    whileInView="show"
                    viewport={{ once: true, amount: 0.16 }}
                    variants={revealUp}
                    custom={0.08 + index * 0.06}
                  >
                    <div className="grid gap-5 lg:grid-cols-[1.02fr_0.98fr] lg:items-center">
                      <div className="overflow-hidden rounded-[1.8rem]">
                        <img
                          src={item.image}
                          alt={item.name}
                          className="h-full min-h-[360px] w-full object-cover transition-transform duration-700 group-hover:scale-105"
                        />
                      </div>
                      <div className="flex h-full flex-col justify-between rounded-[1.8rem] bg-[#1f1915] p-6 text-[#f8f2ea]">
                        <div>
                          <p className="font-mono text-[10px] uppercase tracking-[0.34em] text-[#d5b18a]">
                            {item.category}
                          </p>
                          <h3 className="mt-4 text-4xl md:text-5xl">{item.name}</h3>
                          <p className="mt-4 max-w-md text-[#d3c6b8]">{item.description}</p>
                        </div>

                        <div className="mt-8 space-y-4">
                          <div className="rounded-[1.25rem] border border-white/10 bg-white/5 p-4">
                            <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-[#d5b18a]">Material note</p>
                            <p className="mt-2 text-sm text-[#f8f2ea]">{item.material}</p>
                          </div>
                          <div className="flex items-center justify-between gap-4">
                            <p className="text-xl font-semibold uppercase tracking-[0.12em]">{item.price}</p>
                            <button type="button" className="cta-secondary border-white/15 bg-white/10 text-[#f8f2ea]">
                              Reserve piece
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  </MotionArticle>
                ) : (
                  <MotionArticle
                    key={item.name}
                    className="section-shell overflow-hidden p-4 sm:p-5"
                    initial="hidden"
                    whileInView="show"
                    viewport={{ once: true, amount: 0.16 }}
                    variants={revealUp}
                    custom={0.08 + index * 0.06}
                  >
                    <div className="overflow-hidden rounded-[1.8rem] bg-[rgba(255,251,246,0.65)]">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="aspect-[4/4.3] w-full object-cover transition-transform duration-700 hover:scale-105"
                      />
                    </div>
                    <div className="px-2 pb-2 pt-6">
                      <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-bronze">{item.category}</p>
                      <h3 className="mt-3 text-3xl text-ink">{item.name}</h3>
                      <p className="mt-3 text-sm text-smoke">{item.description}</p>
                      <div className="mt-5 rounded-[1.25rem] border border-[rgba(111,83,58,0.08)] bg-[rgba(255,251,246,0.64)] p-4">
                        <p className="text-xs uppercase tracking-[0.24em] text-bronze">{item.material}</p>
                        <div className="mt-3 flex items-center justify-between gap-4">
                          <p className="text-lg font-semibold text-ink">{item.price}</p>
                          <button type="button" className="cta-secondary px-5 py-3 text-[10px]">
                            Add to shortlist
                          </button>
                        </div>
                      </div>
                    </div>
                  </MotionArticle>
                ),
              )}
            </div>
          </div>
        </section>

        <section id="atelier" className="px-4 py-24 md:px-8">
          <div className="mx-auto grid max-w-[1400px] gap-6 lg:grid-cols-[0.95fr_1.05fr]">
            <MotionDiv
              className="section-shell p-6 sm:p-8"
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.2 }}
              variants={revealUp}
              custom={0.08}
            >
              <p className="eyebrow">Atelier flow</p>
              <h2 className="mt-4 text-4xl text-ink md:text-5xl">
                A cleaner path from inspiration to consultation.
              </h2>
              <p className="mt-4 max-w-xl text-smoke">
                The storefront now has a clearer narrative: introduce the mood, let people inspect an advanced 3D vignette, then move them into room planning and product selection.
              </p>

              <div className="mt-8 grid gap-4">
                {process.map((item) => (
                  <div
                    key={item.step}
                    className="rounded-[1.6rem] border border-[rgba(111,83,58,0.08)] bg-[rgba(255,251,246,0.62)] p-5"
                  >
                    <p className="font-mono text-[10px] uppercase tracking-[0.34em] text-bronze">{item.step}</p>
                    <h3 className="mt-3 text-3xl text-ink">{item.title}</h3>
                    <p className="mt-2 text-sm text-smoke">{item.copy}</p>
                  </div>
                ))}
              </div>
            </MotionDiv>

            <MotionDiv
              className="section-shell p-6 sm:p-8"
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.2 }}
              variants={revealUp}
              custom={0.16}
            >
              <div className="rounded-[2rem] bg-[#18130f] p-7 text-[#f6efe6] md:p-8">
                <p className="font-mono text-[10px] uppercase tracking-[0.34em] text-[#d9b48a]">Launch package</p>
                <h2 className="mt-4 text-4xl md:text-5xl">
                  Premium showroom feel, now backed by stable code.
                </h2>
                <p className="mt-4 max-w-xl text-[#d5c8ba]">
                  The biggest technical fix was removing the dependency on external 3D model URLs and replacing them with custom local geometry.
                  That makes the experience more reliable and easier to maintain while still feeling high-end.
                </p>

                <div className="mt-8 grid gap-4 sm:grid-cols-2">
                  {[
                    'Build-safe icon imports',
                    '3D hero rebuilt with local primitives',
                    'Configurable showroom section',
                    'Consistent premium visual system',
                  ].map((item) => (
                    <div
                      key={item}
                      className="rounded-[1.4rem] border border-white/10 bg-white/5 px-4 py-4 text-sm text-[#f6efe6]"
                    >
                      {item}
                    </div>
                  ))}
                </div>

                <div className="mt-8 flex flex-col gap-4 sm:flex-row">
                  <a href="#home" className="cta-primary">
                    Revisit hero
                    <ArrowRight size={18} />
                  </a>
                  <a href="#collection" className="cta-secondary border-white/15 bg-white/10 text-[#f6efe6]">
                    Browse collection
                  </a>
                </div>
              </div>
            </MotionDiv>
          </div>
        </section>
      </main>

      <footer className="px-4 pb-8 md:px-8">
        <div className="mx-auto max-w-[1400px] rounded-[2rem] border border-[rgba(255,255,255,0.08)] bg-[#140f0c] px-6 py-8 text-[#d8cabd] shadow-showroom md:px-8">
          <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
            <div className="max-w-xl">
              <p className="font-mono text-[10px] uppercase tracking-[0.34em] text-[#c99f72]">Aera Atelier</p>
              <h2 className="mt-3 text-4xl text-[#f6efe6] md:text-5xl">
                Furniture, lighting, and immersive room stories.
              </h2>
              <p className="mt-3 text-sm text-[#bbaea2]">
                Built for elevated furniture browsing with more atmosphere, stronger typography, and a much more dependable 3D experience.
              </p>
            </div>

            <div className="flex flex-wrap gap-6 text-[11px] font-semibold uppercase tracking-[0.28em] text-[#bbaea2]">
              <a href="#showroom" className="transition-colors hover:text-[#f6efe6]">Showroom</a>
              <a href="#collection" className="transition-colors hover:text-[#f6efe6]">Collection</a>
              <a href="#atelier" className="transition-colors hover:text-[#f6efe6]">Atelier</a>
            </div>
          </div>

          <div className="mt-8 border-t border-white/10 pt-6 text-[11px] uppercase tracking-[0.24em] text-[#8f8378]">
            Copyright 2026 Aera Atelier. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  )
}

export default App
