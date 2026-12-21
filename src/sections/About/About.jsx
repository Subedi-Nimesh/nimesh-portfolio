
import { motion, useReducedMotion } from 'motion/react'
import {
  Code2,
  Layers3,
  Lightbulb,
  ArrowUpRight,
} from 'lucide-react'

const principles = [
  {
    number: '01',
    icon: Code2,
    title: 'Engineering',
    description:
      'Building reliable, maintainable applications with thoughtful architecture, clean code, and attention to detail.',
  },
  {
    number: '02',
    icon: Layers3,
    title: 'Ownership',
    description:
      'Taking products from initial ideas and technical planning through development, testing, and deployment.',
  },
  {
    number: '03',
    icon: Lightbulb,
    title: 'Problem solving',
    description:
      'Turning complex business requirements into practical software solutions and automated workflows.',
  },
]

function About() {
  const shouldReduceMotion = useReducedMotion()

  const reveal = {
    hidden: shouldReduceMotion ? {} : { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0 },
  }

  return (
    <section
      id="about"
      className="relative overflow-hidden bg-[#151515] px-6 py-28 sm:px-10 lg:px-16 lg:py-36"
    >
      <div className="mx-auto max-w-7xl">

        {/* Section heading */}
        <motion.div
          variants={reveal}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7 }}
          className="mb-16"
        >
          <p className="mb-5 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.25em] text-accent">
            <span className="h-px w-8 bg-accent" />
            A little about me
          </p>

          <h2 className="max-w-4xl font-display text-5xl font-bold uppercase leading-[0.95] tracking-tight sm:text-7xl lg:text-8xl">
            More than just
            <span className="block text-accent">writing code.</span>
          </h2>
        </motion.div>

        {/* Introduction */}
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-20">

          <motion.div
            variants={reveal}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-7"
          >
            <p className="text-2xl font-medium leading-relaxed text-foreground sm:text-3xl">
              I enjoy turning complex ideas into practical software
              solutions that make a real difference.
            </p>

            <div className="mt-8 space-y-5 text-base leading-8 text-muted">
              <p>
                I'm a Full-Stack Developer and Technical Leader who enjoys
                solving challenging problems, building products from the
                ground up, and exploring technologies that help me create
                better software.
              </p>

              <p>
                My experience spans enterprise applications, HR management
                systems, automation tools, e-commerce platforms, and
                data-driven solutions. I enjoy working across the entire
                development lifecycle — from backend architecture and
                database design to intuitive interfaces and API integrations.
              </p>

              <p>
                I also enjoy taking ownership of projects, making technical
                decisions, and translating business requirements into
                reliable, maintainable software.
              </p>
            </div>

            <a
              href="https://www.linkedin.com/in/nimesh-subedi/"
              target="_blank"
              rel="noreferrer"
              className="group mt-9 inline-flex items-center gap-3 border-b border-accent pb-2 text-sm font-medium text-foreground transition-colors hover:text-accent"
            >
              More about my journey
              <ArrowUpRight
                size={17}
                className="transition-transform group-hover:-translate-y-1 group-hover:translate-x-1"
              />
            </a>
          </motion.div>

          {/* Principles */}
          <div className="flex flex-col gap-0 lg:col-span-5">
            {principles.map((item, index) => {
              const Icon = item.icon

              return (
                <motion.div
                  key={item.number}
                  variants={reveal}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    duration: 0.6,
                    delay: shouldReduceMotion ? 0 : index * 0.12,
                  }}
                  className="border-t border-white/10 py-7 last:border-b"
                >
                  <div className="flex items-start gap-5">
                    <span className="pt-1 text-xs tracking-widest text-accent">
                      {item.number}
                    </span>

                    <div className="flex-1">
                      <div className="mb-3 flex items-center justify-between">
                        <h3 className="text-xl font-semibold text-foreground">
                          {item.title}
                        </h3>

                        <Icon
                          size={21}
                          strokeWidth={1.5}
                          className="text-accent"
                        />
                      </div>

                      <p className="text-sm leading-7 text-muted">
                        {item.description}
                      </p>
                    </div>
                  </div>
                </motion.div>
              )
            })}
          </div>
        </div>

        {/* Closing statement */}
        <motion.div
          variants={reveal}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mt-24 border-t border-white/10 pt-10"
        >
          <p className="text-sm uppercase tracking-[0.2em] text-muted">
            My approach
          </p>

          <p className="mt-5 max-w-5xl font-display text-3xl font-bold leading-tight text-foreground sm:text-5xl">
            Think deeply.
            <span className="text-accent"> Build thoughtfully.</span>
            <br />
            Make it meaningful.
          </p>
        </motion.div>

      </div>
    </section>
  )
}

export default About
