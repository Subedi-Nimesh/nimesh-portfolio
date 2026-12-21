
import { motion } from 'motion/react'
import { ArrowUpRight } from 'lucide-react'
import { education, schoolEducation } from '../../data/education'

export default function Education() {
  return (
    <section
      id="education"
      className="relative overflow-hidden bg-[#101010] px-6 py-28 text-[#F5F2ED] md:px-12 md:py-36"
    >
      <div className="mx-auto max-w-[1440px]">

        {/* Heading */}
        <div className="mb-20 flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <div>
            <p className="mb-4 text-xs uppercase tracking-[0.3em] text-[#FF704F]">
              Background / 05
            </p>

            <h2 className="text-5xl font-black uppercase leading-[0.95] tracking-tight md:text-7xl">
              Education
              <br />
              <span className="text-[#FF704F]">& Learning.</span>
            </h2>
          </div>

          <p className="max-w-md text-sm leading-7 text-[#99948F] md:text-base">
            My academic journey has given me a foundation in software
            engineering, information systems, and the principles
            behind building reliable technology.
          </p>
        </div>

        {/* University education */}
        <div className="grid gap-5 md:grid-cols-2">
          {education.map((item, index) => (
            <motion.article
              key={item.number}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="group relative flex min-h-[360px] flex-col justify-between overflow-hidden border border-white/10 bg-[#171717] p-7 transition-colors duration-300 hover:border-[#FF704F]/50 md:p-10"
            >
              <div className="flex items-start justify-between">
                <div className="flex h-20 w-20 items-center justify-center rounded-lg border border-white/10 bg-white">
                  <img
                    src={item.logo}
                    alt={`${item.institution} logo`}
                    className="h-full w-full object-contain"
                  />
                </div>

                <span className="font-mono text-sm text-[#77716C]">
                  {item.number} / 02
                </span>
              </div>

              <div className="mt-12">
                <p className="mb-3 text-xs uppercase tracking-[0.2em] text-[#FF704F]">
                  {item.level}
                </p>

                <h3 className="max-w-lg text-2xl font-bold uppercase leading-tight tracking-tight md:text-3xl">
                  {item.qualification}
                </h3>

                <p className="mt-2 text-base text-[#B5B0AA]">
                  {item.field}
                </p>

                <div className="mt-7 border-t border-white/10 pt-5">
                  <p className="font-semibold text-[#F5F2ED]">
                    {item.institution}
                  </p>

                  <p className="mt-2 text-xs text-[#99948F]">
                    {item.period}
                  </p>

                  <p className="mt-1 text-xs text-[#77716C]">
                    {item.location}
                  </p>
                </div>
              </div>

              <ArrowUpRight className="absolute bottom-8 right-8 h-5 w-5 text-[#77716C] transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-[#FF704F]" />
            </motion.article>
          ))}
        </div>

        {/* Earlier education */}
        <div className="mt-24">
          <div className="mb-8 flex items-center justify-between border-b border-white/10 pb-5">
            <h3 className="text-xl font-bold uppercase tracking-tight md:text-2xl">
              Earlier Education
            </h3>

            <span className="text-xs uppercase tracking-[0.2em] text-[#77716C]">
              Nepal
            </span>
          </div>

          <div className="divide-y divide-white/10">
            {schoolEducation.map((item, index) => (
              <motion.div
                key={item.institution}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="grid gap-3 py-7 md:grid-cols-[1fr_180px_180px] md:items-center"
              >
                <div className="flex items-center gap-4">
                  <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-lg bg-white">
                    <img
                      src={item.logo}
                      alt={`${item.institution} logo`}
                      className="h-full w-full object-contain"
                    />
                  </div>

                  <div>
                    <h4 className="text-lg font-semibold">
                      {item.institution}
                    </h4>
                    <p className="mt-1 text-sm text-[#99948F]">
                      {item.qualification}
                    </p>
                  </div>
                </div>

                <p className="text-xs text-[#99948F]">
                  {item.period}
                </p>

                <p className="text-xs text-[#77716C] md:text-right">
                  {item.location}
                </p>
              </motion.div>
            ))}
          </div>
        </div>

      </div>
    </section>
  )
}
