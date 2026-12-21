
import { useLayoutEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { projects } from '../../data/projects'

gsap.registerPlugin(ScrollTrigger)

export default function Projects() {
  const sectionRef = useRef(null)
  const trackRef = useRef(null)
  const progressRef = useRef(null)
  const counterRef = useRef(null)

  useLayoutEffect(() => {
    const section = sectionRef.current
    const track = trackRef.current
    const progress = progressRef.current
    const counter = counterRef.current

    if (!section || !track) return

    const media = gsap.matchMedia()

    // Desktop: vertical scrolling controls horizontal movement.
    // Mobile: visitors can swipe horizontally through the projects.
    media.add(
      '(min-width: 768px) and (prefers-reduced-motion: no-preference)',
      () => {
        const getDistance = () =>
          Math.max(0, track.scrollWidth - window.innerWidth)

        gsap.set(progress, {
          scaleX: 0,
          transformOrigin: 'left center',
        })

        const animation = gsap.to(track, {
          x: () => -getDistance(),
          ease: 'none',
          scrollTrigger: {
            trigger: section,
            start: 'top top',
            end: () => `+=${getDistance()}`,
            pin: true,
            scrub: 1,
            anticipatePin: 1,
            invalidateOnRefresh: true,
            onUpdate: (self) => {
              gsap.set(progress, { scaleX: self.progress })

              if (counter) {
                const current = Math.min(
                  projects.length,
                  Math.floor(self.progress * projects.length) + 1
                )

                counter.textContent =
                  `${String(current).padStart(2, '0')} / ${String(projects.length).padStart(2, '0')}`
              }
            },
          },
        })

        return () => {
          animation.scrollTrigger?.kill()
          animation.kill()
        }
      }
    )

    return () => media.revert()
  }, [])

  return (
    <section
      ref={sectionRef}
      id="work"
      className="relative h-[100svh] w-full overflow-hidden bg-[#101010] text-[#F5F2ED]"
    >
      {/* Section heading */}
      <div className="pointer-events-none absolute left-6 right-6 top-6 z-20 flex items-center justify-between md:left-12 md:right-12 md:top-8">
        <div>
          <p className="text-xs uppercase tracking-[0.3em] text-[#FF704F]">
            Portfolio / 03
          </p>
          <h2 className="mt-1 text-xl font-bold uppercase tracking-tight md:text-2xl">
            Selected Work
          </h2>
        </div>

        <div className="text-right">
          <p className="text-xs uppercase tracking-[0.2em] text-[#99948F]">
            Scroll to explore
          </p>
          <p
            ref={counterRef}
            className="mt-1 text-sm tabular-nums text-[#F5F2ED]"
          >
            01 / {String(projects.length).padStart(2, '0')}
          </p>
        </div>
      </div>

      {/* Horizontal project track */}
      <div
        ref={trackRef}
        className="flex h-full w-max snap-x snap-mandatory overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden md:overflow-visible"
      >
        {projects.map((project, index) => (
          <article
            key={project.number}
            className="relative flex h-full w-screen min-w-[100vw] snap-start items-center px-6 pb-20 pt-28 md:px-16 md:pb-16 md:pt-24 lg:px-24"
          >
            <div className="mx-auto grid w-full max-w-[1440px] grid-cols-1 items-center gap-8 md:grid-cols-2 md:gap-12 lg:gap-20">

              {/* Project information */}
              <div className="relative z-10">
                <div className="mb-5 flex items-center gap-3">
                  <span
                    className="h-px w-10"
                    style={{ backgroundColor: project.accent }}
                  />
                  <span className="text-xs uppercase tracking-[0.25em] text-[#99948F]">
                    {project.category}
                  </span>
                </div>

                <p
                  className="mb-3 font-mono text-sm"
                  style={{ color: project.accent }}
                >
                  PROJECT {project.number}
                </p>

                <h3 className="max-w-xl text-4xl font-black uppercase leading-[0.95] tracking-tight sm:text-5xl md:text-5xl lg:text-7xl">
                  {project.name}
                </h3>

                <p className="mt-4 text-xs uppercase tracking-[0.2em] text-[#99948F]">
                  {project.year}
                </p>

                <p className="mt-6 max-w-lg text-sm leading-7 text-[#B5B0AA] md:text-base">
                  {project.description}
                </p>

                <p className="mt-4 max-w-lg text-sm leading-7 text-[#99948F]">
                  {project.contribution}
                </p>

                <div className="mt-7 flex max-w-xl flex-wrap gap-2">
                  {project.technologies.map((technology) => (
                    <span
                      key={technology}
                      className="border border-white/10 px-3 py-2 text-xs text-[#D5D0CA]"
                    >
                      {technology}
                    </span>
                  ))}
                </div>
              </div>

              {/* Abstract project visual */}
              <div
                className="relative hidden aspect-[5/4] w-full overflow-hidden border border-white/10 p-6 md:flex md:items-center md:justify-center lg:p-10"
                style={{
                  background: `radial-gradient(circle at 75% 25%, ${project.accent}35, transparent 45%), linear-gradient(135deg, #222222, #111111 75%)`,
                }}
              >
                <span
                  className="pointer-events-none absolute -right-5 -top-20 select-none text-[15rem] font-black leading-none opacity-[0.06] lg:text-[20rem]"
                  style={{ color: project.accent }}
                >
                  {project.number}
                </span>

                <div className="relative w-full max-w-md border border-white/10 bg-[#101010]/80 p-6 shadow-2xl lg:p-8">
                  <div className="mb-8 flex items-center justify-between border-b border-white/10 pb-4">
                    <span className="text-xs uppercase tracking-[0.2em] text-[#99948F]">
                      Project overview
                    </span>
                    <span
                      className="h-2 w-2 rounded-full"
                      style={{ backgroundColor: project.accent }}
                    />
                  </div>

                  <p className="mb-5 text-2xl font-bold uppercase leading-tight">
                    {project.name}
                  </p>

                  <div className="space-y-3">
                    {project.features.slice(0, 4).map((feature, featureIndex) => (
                      <div
                        key={feature}
                        className="flex items-center gap-4 border-b border-white/10 pb-3"
                      >
                        <span
                          className="font-mono text-xs"
                          style={{ color: project.accent }}
                        >
                          0{featureIndex + 1}
                        </span>
                        <span className="text-xs text-[#B5B0AA] lg:text-sm">
                          {feature}
                        </span>
                      </div>
                    ))}
                  </div>

                  <div className="mt-8 flex items-center justify-between">
                    <span className="text-[10px] uppercase tracking-[0.2em] text-[#77716C]">
                      {project.category}
                    </span>
                    <span
                      className="text-xs font-semibold"
                      style={{ color: project.accent }}
                    >
                      {project.year}
                    </span>
                  </div>
                </div>
              </div>

              {/* Mobile project features */}
              <div className="md:hidden">
                <p className="mb-3 text-xs uppercase tracking-[0.2em] text-[#99948F]">
                  Key features
                </p>
                <ul className="space-y-2">
                  {project.features.slice(0, 3).map((feature) => (
                    <li
                      key={feature}
                      className="flex items-center gap-3 text-xs text-[#B5B0AA]"
                    >
                      <span style={{ color: project.accent }}>—</span>
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <span className="pointer-events-none absolute bottom-8 right-8 hidden font-mono text-8xl font-black text-white/[0.04] md:block lg:text-9xl">
              {String(index + 1).padStart(2, '0')}
            </span>
          </article>
        ))}
      </div>

      {/* Scroll progress */}
      <div className="absolute bottom-0 left-0 z-30 h-[3px] w-full bg-white/10">
        <div
          ref={progressRef}
          className="h-full w-full origin-left scale-x-0 bg-[#FF704F]"
        />
      </div>
    </section>
  )
}
