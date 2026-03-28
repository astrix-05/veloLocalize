import { motion } from 'framer-motion';

export default function HeroFold() {
    return (
        <section className="min-h-screen flex items-center pt-24 pb-16 px-8 md:px-16">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-8 w-full max-w-[1400px]">
                {/* Left: Main statement — occupies 7 of 12 cols for asymmetry */}
                <div className="md:col-span-7 flex flex-col justify-center">
                    <motion.div
                        initial={{ opacity: 0, x: -40 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                    >
                        <p className="font-body text-sm font-medium tracking-[0.2em] uppercase text-accent mb-6">
                            Agentic Video Transcreation for Adobe Express
                        </p>
                        <h1 className="font-header font-[800] text-[3.2rem] md:text-[4.5rem] lg:text-[5.5rem] leading-[0.95] tracking-tight text-text mb-8">
                            Variants,
                            <br />
                            not Variance.
                        </h1>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, x: -40 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
                    >
                        <p className="font-header font-[300] text-xl md:text-2xl text-accent max-w-xl leading-relaxed mb-10">
                            Rethinking the enterprise content supply chain. One source asset becomes forty-seven culturally-native variants — automatically, precisely, simultaneously.
                        </p>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.5, ease: 'easeOut' }}
                        className="flex gap-4"
                    >
                        <a
                            href="#transcreation"
                            className="inline-flex items-center px-7 py-3.5 bg-charcoal text-bg font-medium text-sm rounded-full transition-all duration-300 hover:bg-text hover:scale-105"
                        >
                            See the demo
                        </a>
                        <a
                            href="#process"
                            className="inline-flex items-center px-7 py-3.5 border border-border-dark text-text font-medium text-sm rounded-full transition-all duration-300 hover:bg-charcoal hover:text-bg hover:border-charcoal"
                        >
                            How it works
                        </a>
                    </motion.div>
                </div>

                {/* Right: Decorative visual — asymmetric whitespace + subtle accent */}
                <div className="md:col-span-5 hidden md:flex items-center justify-center">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 1, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
                        className="relative w-full aspect-square max-w-[420px]"
                    >
                        {/* Abstract grid pattern */}
                        <div className="absolute inset-0 grid grid-cols-3 grid-rows-3 gap-3">
                            {[
                                { delay: 0.4, bg: 'bg-charcoal', span: 'col-span-2 row-span-2' },
                                { delay: 0.5, bg: 'bg-accent/20', span: '' },
                                { delay: 0.6, bg: 'bg-border', span: '' },
                                { delay: 0.7, bg: 'bg-accent/30', span: '' },
                                { delay: 0.55, bg: 'bg-border-dark', span: '' },
                            ].map((block, i) => (
                                <motion.div
                                    key={i}
                                    initial={{ opacity: 0, scale: 0.8 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    transition={{ duration: 0.6, delay: block.delay, ease: 'easeOut' }}
                                    className={`rounded-2xl ${block.bg} ${block.span}`}
                                />
                            ))}
                        </div>
                        {/* Floating label */}
                        <motion.div
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6, delay: 0.9 }}
                            className="absolute bottom-6 right-6 bg-bg/90 backdrop-blur-sm px-4 py-2 rounded-lg border border-border"
                        >
                            <span className="font-header font-[500] text-xs tracking-wide text-accent">47 LANGUAGES × 1 ASSET</span>
                        </motion.div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
