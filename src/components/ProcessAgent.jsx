import { motion } from 'framer-motion';

const STEPS = [
    {
        number: '01',
        title: 'Semantic Ingestion',
        description:
            'Every frame, audio track, and text overlay is deconstructed into atomized meaning units. Our agent parses temporal relationships, visual hierarchy, and spoken context to build a complete semantic graph of your source asset.',
    },
    {
        number: '02',
        title: 'Contextual Mapping',
        description:
            'Cultural context vectors are computed across forty-seven language pairs. This is not translation — it is contextual remapping. Idioms, visual metaphors, and regulatory constraints are resolved simultaneously, ensuring each variant resonates natively in its target market.',
    },
    {
        number: '03',
        title: 'Firefly Orchestration',
        description:
            'Adobe Firefly Services are deployed in parallel to regenerate every modified asset. In-scene text is replaced through Generative Fill. Lip movements are re-articulated via the Lip-Sync API. The result: pixel-perfect, culturally-native variants at enterprise scale.',
    },
];

const containerVariants = {
    hidden: {},
    visible: {
        transition: {
            staggerChildren: 0.2,
        },
    },
};

const stepVariants = {
    hidden: { opacity: 0, x: -30 },
    visible: {
        opacity: 1,
        x: 0,
        transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] },
    },
};

export default function ProcessAgent() {
    return (
        <section id="process" className="py-24 md:py-32 px-8 md:px-16 bg-bg-elevated">
            <div className="max-w-[1400px] mx-auto">
                <div className="grid grid-cols-1 md:grid-cols-12 gap-12">
                    {/* Right-aligned title for asymmetry */}
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: '-80px' }}
                        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                        className="md:col-span-5 md:col-start-8"
                    >
                        <p className="font-body text-sm font-medium tracking-[0.2em] uppercase text-accent mb-4">
                            The Process
                        </p>
                        <h2 className="font-header font-[800] text-3xl md:text-4xl leading-tight tracking-tight text-text mb-4">
                            Three Agents.
                            <br />
                            One Pipeline.
                        </h2>
                        <p className="font-body text-base text-accent leading-relaxed">
                            From ingestion to delivery, every decision is autonomous, auditable, and reversible. No human bottleneck in the content supply chain.
                        </p>
                    </motion.div>
                </div>

                {/* Vertical timeline */}
                <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: '-60px' }}
                    className="mt-16 md:mt-20 relative"
                >
                    {/* Timeline vertical line */}
                    <div className="absolute left-[23px] md:left-[31px] top-0 bottom-0 w-px bg-border-dark" />

                    <div className="space-y-12 md:space-y-16">
                        {STEPS.map((step) => (
                            <motion.div
                                key={step.number}
                                variants={stepVariants}
                                className="flex gap-6 md:gap-10 items-start"
                            >
                                {/* Step number circle */}
                                <div className="relative flex-shrink-0">
                                    <div className="w-12 h-12 md:w-16 md:h-16 rounded-full bg-charcoal flex items-center justify-center z-10 relative">
                                        <span className="font-header font-[800] text-sm md:text-base text-bg">
                                            {step.number}
                                        </span>
                                    </div>
                                </div>

                                {/* Step content */}
                                <div className="pt-1 md:pt-3 max-w-2xl">
                                    <h3 className="font-header font-[700] text-xl md:text-2xl text-text mb-3 tracking-tight">
                                        {step.title}
                                    </h3>
                                    <p className="font-body text-sm md:text-base text-accent leading-relaxed">
                                        {step.description}
                                    </p>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
