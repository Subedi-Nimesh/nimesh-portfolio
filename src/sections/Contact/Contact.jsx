import { motion } from 'motion/react'
import {
    ArrowUpRight,
    Mail,
    Phone,
    FileDown,
} from 'lucide-react'

const contacts = [
    {
        label: 'Email',
        value: 'nimesh.subedi1@gmail.com',
        href: 'mailto:nimesh.subedi1@gmail.com',
        icon: Mail,
    },
    {
        label: 'LinkedIn',
        value: 'linkedin.com/in/nimesh-subedi',
        href: 'https://www.linkedin.com/in/nimesh-subedi/',
        icon: ArrowUpRight,
    },
    {
        label: 'WhatsApp',
        value: '+977 9767471360',
        href: 'https://wa.me/9779767471360',
        icon: Phone,
    },
]

export default function Contact() {
    return (
        <section
            id="contact"
            className="relative overflow-hidden bg-[#151515] px-6 py-28 text-[#F5F2ED] md:px-12 md:py-40"
        >
            <div className="mx-auto max-w-[1440px]">

                <div className="grid gap-16 md:grid-cols-[1.2fr_0.8fr]">

                    {/* Main message */}
                    <div>
                        <p className="mb-6 text-xs uppercase tracking-[0.3em] text-[#FF704F]">
                            Contact / 06
                        </p>

                        <motion.h2
                            initial={{ opacity: 0, y: 35 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.7 }}
                            className="text-6xl font-black uppercase leading-[0.9] tracking-tight sm:text-7xl md:text-8xl lg:text-9xl"
                        >
                            Let's
                            <br />
                            Build
                            <br />
                            <span className="text-[#FF704F]">Something.</span>
                        </motion.h2>

                        <p className="mt-10 max-w-lg text-base leading-8 text-[#99948F]">
                            Have an idea, a challenging problem, or an opportunity
                            to collaborate? I'd love to hear about it.
                        </p>

                        <a
                            href="mailto:nimesh.subedi1@gmail.com"
                            className="group mt-9 inline-flex items-center gap-4 border-b border-[#FF704F] pb-3 text-sm font-semibold uppercase tracking-wider transition-colors hover:text-[#FF704F]"
                        >
                            Start a conversation
                            <ArrowUpRight className="h-5 w-5 transition-transform group-hover:-translate-y-1 group-hover:translate-x-1" />
                        </a>
                    </div>

                    {/* Contact details */}
                    <div className="flex flex-col justify-end">
                        <p className="mb-6 text-xs uppercase tracking-[0.25em] text-[#77716C]">
                            Get in touch
                        </p>

                        <div className="divide-y divide-white/10 border-y border-white/10">
                            {contacts.map((contact) => {
                                const Icon = contact.icon

                                return (
                                    <a
                                        key={contact.label}
                                        href={contact.href}
                                        target={contact.label === 'Email' ? undefined : '_blank'}
                                        rel={contact.label === 'Email' ? undefined : 'noreferrer'}
                                        className="group flex items-center justify-between gap-4 py-6"
                                    >
                                        <div className="flex items-center gap-4">
                                            <Icon className="h-5 w-5 text-[#FF704F]" strokeWidth={1.5} />

                                            <div>
                                                <p className="text-xs text-[#77716C]">
                                                    {contact.label}
                                                </p>
                                                <p className="mt-1 text-sm font-medium transition-colors group-hover:text-[#FF704F] md:text-base">
                                                    {contact.value}
                                                </p>
                                            </div>
                                        </div>

                                        <ArrowUpRight className="h-5 w-5 text-[#77716C] transition-all group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-[#FF704F]" />
                                    </a>
                                )
                            })}
                        </div>

                        {/* Resume */}
                        <a
                            href="/files/Nimesh-Subedi-Resume.pdf"
                            download
                            className="mt-8 flex items-center justify-between border border-white/15 px-5 py-5 transition-colors hover:border-[#FF704F]"
                        >
                            <div className="flex items-center gap-4">
                                <FileDown className="h-5 w-5 text-[#FF704F]" />
                                <div>
                                    <p className="text-sm font-semibold uppercase tracking-wide">
                                        Download résumé
                                    </p>
                                    <p className="mt-1 text-xs text-[#77716C]">
                                        PDF document
                                    </p>
                                </div>
                            </div>

                            <ArrowUpRight className="h-5 w-5 text-[#77716C]" />
                        </a>
                    </div>
                </div>

                {/* Closing statement */}
                <div className="mt-32 border-t border-white/10 pt-8">
                    <p className="text-xs uppercase tracking-[0.25em] text-[#77716C]">
                        Based in Nepal · Open to opportunities
                    </p>
                </div>

            </div>
        </section>
    )
}
