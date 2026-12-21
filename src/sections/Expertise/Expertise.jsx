
import { motion, useReducedMotion } from 'motion/react'
import {
  Code2,
  PanelsTopLeft,
  Server,
  Database,
  Wrench,
  ArrowUpRight,
} from 'lucide-react'

const skillGroups = [
  {
    number: '01',
    title: 'Languages',
    description: 'The foundations I use to build software.',
    icon: Code2,
    skills: ['PHP', 'JavaScript', 'Python', 'Java', 'C', 'C++', 'C#', 'SQL'],
  },
  {
    number: '02',
    title: 'Frontend development',
    description: 'Building responsive and engaging user experiences.',
    icon: PanelsTopLeft,
    skills: [
      'React',
      'Vue.js',
      'AngularJS',
      'HTML5',
      'CSS3',
      'Tailwind CSS',
      'Bootstrap',
      'SCSS',
      'jQuery',
      'Vuetify',
    ],
  },
  {
    number: '03',
    title: 'Backend development',
    description: 'Application architecture, APIs, and business logic.',
    icon: Server,
    skills: [
      'Laravel',
      'Node.js',
      'Express.js',
      'REST APIs',
      'Authentication',
      'Role-Based Access Control',
      'JSON',
      'XML',
      'Magento',
    ],
  },
  {
    number: '04',
    title: 'Databases & data',
    description: 'Designing and optimizing data-driven applications.',
    icon: Database,
    skills: [
      'MySQL',
      'Database Design',
      'SQL Optimization',
      'Google Sheets API',
    ],
  },
  {
    number: '05',
    title: 'Tools & workflow',
    description: 'The tools I use to develop, test, and deliver software.',
    icon: Wrench,
    skills: [
      'Git',
      'GitHub',
      'AWS EC2',
      'cPanel',
      'Selenium',
      'Composer',
      'NPM',
      'Figma',
      'VS Code',
      'Jira',
      'Confluence',
      'Unit Testing',
    ],
  },
]

function Expertise() {
  const shouldReduceMotion = useReducedMotion()

  return (
    <section
      id="expertise"
      className="relative overflow-hidden bg-background px-6 py-28 sm:px-10 lg:px-16 lg:py-36"
    >
      <div className="mx-auto max-w-7xl">

        {/* Heading */}
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mb-20"
        >
          <p className="mb-5 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.25em] text-accent">
            <span className="h-px w-8 bg-accent" />
            What I work with
          </p>

          <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
            <h2 className="max-w-3xl font-display text-5xl font-bold uppercase leading-[0.95] tracking-tight sm:text-7xl lg:text-8xl">
              My technical
              <span className="block text-accent">toolkit.</span>
            </h2>

            <p className="max-w-md text-base leading-8 text-muted">
              A versatile set of technologies and tools that help me
              turn ideas into complete, production-ready software.
            </p>
          </div>
        </motion.div>

        {/* Skill categories */}
        <div className="border-t border-white/10">
          {skillGroups.map((group, index) => {
            const Icon = group.icon

            return (
              <motion.div
                key={group.number}
                initial={
                  shouldReduceMotion ? false : { opacity: 0, y: 25 }
                }
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.6,
                  delay: shouldReduceMotion ? 0 : index * 0.08,
                }}
                className="group grid gap-6 border-b border-white/10 py-9 lg:grid-cols-12 lg:gap-10 lg:py-12"
              >
                {/* Category information */}
                <div className="lg:col-span-4">
                  <div className="flex items-center gap-4">
                    <span className="text-xs tracking-widest text-accent">
                      {group.number}
                    </span>

                    <Icon
                      size={21}
                      strokeWidth={1.5}
                      className="text-muted transition-colors group-hover:text-accent"
                    />
                  </div>

                  <h3 className="mt-5 text-2xl font-semibold text-foreground">
                    {group.title}
                  </h3>

                  <p className="mt-2 max-w-xs text-sm leading-7 text-muted">
                    {group.description}
                  </p>
                </div>

                {/* Skill tags */}
                <div className="flex flex-wrap content-start gap-3 lg:col-span-8 lg:pt-5">
                  {group.skills.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-full border border-white/10 px-4 py-2.5 text-sm text-muted transition-all duration-300 hover:border-accent/60 hover:bg-accent/10 hover:text-foreground"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </motion.div>
            )
          })}
        </div>

        {/* Closing statement */}
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mt-14 flex flex-col justify-between gap-5 sm:flex-row sm:items-center"
        >
          <p className="max-w-xl text-sm leading-7 text-muted">
            Technology is a tool. Understanding the problem is where
            great software begins.
          </p>

          <a
            href="https://www.linkedin.com/in/nimesh-subedi/"
            target="_blank"
            rel="noreferrer"
            className="group inline-flex items-center gap-2 text-sm text-accent"
          >
            Connect with me
            <ArrowUpRight
              size={17}
              className="transition-transform group-hover:-translate-y-1 group-hover:translate-x-1"
            />
          </a>
        </motion.div>

      </div>
    </section>
  )
}

export default Expertise
