
import {
  motion,
  useMotionValue,
  useSpring,
  useReducedMotion,
} from 'motion/react'
import { ArrowDown, ArrowUpRight } from 'lucide-react'

function Hero() {
  const shouldReduceMotion = useReducedMotion()

  const mouseX = useMotionValue(0)
  const mouseY = useMotionValue(0)

  const portraitX = useSpring(mouseX, {
    stiffness: 50,
    damping: 20,
  })

  const portraitY = useSpring(mouseY, {
    stiffness: 50,
    damping: 20,
  })

  const handleMouseMove = (event) => {
    if (shouldReduceMotion) return

    const { clientX, clientY, currentTarget } = event
    const rect = currentTarget.getBoundingClientRect()

    const x = (clientX - rect.left) / rect.width - 0.5
    const y = (clientY - rect.top) / rect.height - 0.5

    mouseX.set(x * 18)
    mouseY.set(y * 18)
  }

  const handleMouseLeave = () => {
    mouseX.set(0)
    mouseY.set(0)
  }

  return (
    <section
      id="home"
      onPointerMove={handleMouseMove}
      onPointerLeave={handleMouseLeave}
      className="relative isolate flex min-h-[calc(100svh-80px)] items-center overflow-hidden bg-background px-6 py-20 sm:px-10 lg:min-h-screen lg:px-16"
    >
      {/* Background decoration */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 top-1/4 h-[450px] w-[450px] rounded-full bg-accent/10 blur-[130px]"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-0 top-1/3 h-px w-1/3 bg-gradient-to-r from-accent/40 to-transparent"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-[12%] top-[15%] hidden h-40 w-40 rotate-45 border border-accent/30 lg:block"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-[12%] right-[8%] hidden h-32 w-32 border border-white/10 lg:block"
      />

      {/* Main content */}
      <div className="relative z-20 mx-auto grid w-full max-w-7xl items-center gap-10 lg:grid-cols-12">
        
        {/* Text content */}
        <div className="relative z-20 lg:col-span-7">
          <motion.p
            initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="mb-7 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.25em] text-accent sm:text-sm"
          >
            <span className="h-px w-8 bg-accent" />
            Full-Stack Developer & Technical Leader
          </motion.p>

          <motion.h1
            initial={shouldReduceMotion ? false : { opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.1 }}
            className="font-display text-[clamp(4rem,10vw,9rem)] font-black uppercase leading-[0.82] tracking-[-0.07em]"
          >
            <span className="block text-foreground">Nimesh</span>
            <span className="block text-accent">Subedi.</span>
          </motion.h1>

          <motion.p
            initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="mt-8 max-w-lg text-lg leading-relaxed text-muted sm:text-xl"
          >
            If you can think it, I can build it.
          </motion.p>

          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.45 }}
            className="mt-9 flex flex-wrap items-center gap-5"
          >
            <a
              href="mailto:nimesh.subedi1@gmail.com"
              className="group inline-flex items-center gap-4 rounded-full border border-accent px-7 py-3.5 text-sm font-semibold text-foreground transition-all duration-300 hover:bg-accent hover:text-background"
            >
              Let's talk
              <ArrowUpRight
                size={18}
                className="transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
              />
            </a>

            <a
              href="#projects"
              className="text-sm text-muted transition-colors hover:text-accent"
            >
              Explore my work
            </a>
          </motion.div>

          {/* Technology labels */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.7 }}
            className="mt-14 flex flex-wrap gap-x-6 gap-y-3 border-t border-white/10 pt-6 text-xs uppercase tracking-widest text-muted"
          >
            <span>Laravel</span>
            <span>React</span>
            <span>JavaScript</span>
            <span>MySQL</span>
            <span>Python</span>
          </motion.div>
        </div>

        {/* Portrait */}
        <div className="relative flex min-h-[420px] items-end justify-center lg:col-span-5 lg:min-h-[680px]">
          <div
            aria-hidden="true"
            className="absolute bottom-10 h-[75%] w-[75%] rounded-full bg-accent/10 blur-[80px]"
          />

          <div
            aria-hidden="true"
            className="absolute bottom-8 right-4 h-[80%] w-[75%] -skew-x-12 border border-accent/40 bg-accent/5"
          />

          <motion.div
            style={
              shouldReduceMotion
                ? {}
                : { x: portraitX, y: portraitY }
            }
            initial={shouldReduceMotion ? false : { opacity: 0, y: 35 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="relative z-10 flex h-full w-full items-end justify-center"
          >
            <img
              src="/images/nimesh-portrait.png"
              alt="Nimesh Subedi, Full-Stack Developer and Technical Leader"
              className="relative z-10 max-h-[680px] w-full max-w-[520px] object-contain object-bottom drop-shadow-[0_20px_60px_rgba(0,0,0,0.45)]"
              fetchPriority="high"
            />
          </motion.div>

          <div
            aria-hidden="true"
            className="absolute bottom-16 right-0 z-20 hidden h-24 w-24 border-b border-r border-accent lg:block"
          />
        </div>
      </div>

      {/* Scroll indicator */}
      <a
        href="#about"
        aria-label="Scroll to About section"
        className="absolute bottom-6 left-1/2 z-20 hidden -translate-x-1/2 items-center gap-3 text-xs uppercase tracking-[0.2em] text-muted transition-colors hover:text-accent lg:flex"
      >
        Scroll to explore
        <ArrowDown size={15} />
      </a>
    </section>
  )
}

export default Hero
