
import { motion } from 'motion/react'
import { ArrowUpRight } from 'lucide-react'
import { experience } from '../../data/experience'

export default function Experience() {
  return (
    <section
      id="experience"
      className="relative overflow-hidden bg-[#151515] px-6 py-28 text-[#F5F2ED] md:px-12 md:py-36"
    >
      <div className="mx-auto max-w-[1440px]">

        {/* Heading */}
        <div className="mb-20 grid gap-8 md:grid-cols-2 md:items-end">
          <div>
            <p className="mb-4 text-xs uppercase tracking-[0.3em] text-[#FF704F]">
              Career / 04
            </p>

            <h2 className="text-5xl font-black uppercase leading-[0.95] tracking-tight md:text-7xl">
              Professional
              <br />
              <span className="text-[#FF704F]">Experience.</span>
            </h2>
          </div>

          <p className="max-w-md text-sm leading-7 text-[#99948F] md:justify-self-end md:text-base">
            A journey through software development, problem solving,
            automation, and technical leadership. Every role has
            contributed to how I approach building software today.
          </p>
        </div>

        {/* Experience timeline */}
        <div className="relative">
          <div className="absolute bottom-0 left-[15px] top-0 w-px bg-white/10 md:left-[27px]" />

          <div className="space-y-16 md:space-y-20">
            {experience.map((item, index) => (
              <motion.article
                key={item.number}
                initial={{ opacity: 0, y: 35 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.6, delay: 0.05 }}
                className="relative grid gap-6 pl-12 md:grid-cols-[180px_1fr] md:gap-12 md:pl-20"
              >
                {/* Timeline marker and date */}
                <div>
                  <span className="absolute left-[9px] top-1 h-[13px] w-[13px] rounded-full border-2 border-[#FF704F] bg-[#151515] md:left-[21px]" />

                  <p className="font-mono text-xs text-[#FF704F]">
                    {item.number} / 06
                  </p>

                  <p className="mt-3 max-w-[160px] text-xs leading-6 text-[#99948F]">
                    {item.period}
                  </p>
                </div>

                {/* Role details */}
                <div className="border-b border-white/10 pb-12">
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div>
                      <h3 className="text-2xl font-bold uppercase tracking-tight md:text-3xl">
                        {item.role}
                      </h3>

                      <p className="mt-2 text-sm text-[#FF704F]">
                        {item.company}
                      </p>

                      <p className="mt-1 text-xs text-[#77716C]">
                        {item.location}
                      </p>
                    </div>

                    <ArrowUpRight
                      className="h-6 w-6 text-[#77716C]"
                      strokeWidth={1.5}
                    />
                  </div>

                  <p className="mt-6 max-w-3xl text-sm leading-7 text-[#B5B0AA] md:text-base">
                    {item.description}
                  </p>

                  <div className="mt-8">
                    <p className="mb-4 text-xs uppercase tracking-[0.2em] text-[#77716C]">
                      Key contributions
                    </p>

                    <ul className="grid gap-3 md:grid-cols-2">
                      {item.achievements.map((achievement) => (
                        <li
                          key={achievement}
                          className="flex gap-3 text-sm leading-6 text-[#B5B0AA]"
                        >
                          <span className="mt-0.5 text-[#FF704F]">↗</span>
                          <span>{achievement}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-8 flex flex-wrap gap-2">
                    {item.technologies.map((technology) => (
                      <span
                        key={technology}
                        className="border border-white/10 px-3 py-2 text-xs text-[#99948F]"
                      >
                        {technology}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
