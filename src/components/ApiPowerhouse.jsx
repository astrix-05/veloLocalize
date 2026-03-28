import { motion } from 'framer-motion';

const APIS = [
    {
        name: 'Lip-Sync API',
        description:
            'Real-time phoneme-mapped facial articulation. Every spoken word is re-rendered with precise mouth movements matching the target language, eliminating the uncanny valley of dubbed content.',
        tag: 'ARTICULATION',
        icon: (
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 18.5C15.5 18.5 18.5 16.5 19 14C19 14 17.5 15 12 15C6.5 15 5 14 5 14C5.5 16.5 8.5 18.5 12 18.5Z" />
                <circle cx="8.5" cy="9" r="1.5" />
                <circle cx="15.5" cy="9" r="1.5" />
                <circle cx="12" cy="12" r="10" />
            </svg>
        ),
    },
    {
        name: 'Translate API',
        description:
            'Context-aware neural translation engine. Goes beyond literal word mapping to capture idiom, register, and cultural nuance — producing copy that reads as if written natively in each target market.',
        tag: 'TRANSLATION',
        icon: (
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M5 8L10 13" />
                <path d="M4 14L10 8" />
                <path d="M2 5H12" />
                <path d="M7 2V5" />
                <path d="M14 14L16.5 20L19 14" />
                <path d="M14.5 18H19.5" />
                <path d="M11 11C11 11 13 13 16 13C19 13 21 11 21 11" />
            </svg>
        ),
    },
    {
        name: 'Generative Fill API',
        description:
            'In-scene text and asset replacement powered by Adobe Firefly. Signage, packaging, UI elements — any visual text surface is intelligently regenerated with target-language content while preserving perspective, lighting, and material properties.',
        tag: 'GENERATION',
        icon: (
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <rect x="3" y="3" width="18" height="18" rx="3" />
                <path d="M3 15L8 10L13 15" />
                <path d="M14 13L17 10L21 14" />
                <circle cx="16" cy="7" r="1.5" />
            </svg>
        ),
    },
];

const containerVariants = {
    hidden: {},
    visible: {
        transition: {
            staggerChildren: 0.15,
        },
    },
};

const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
        opacity: 1,
        y: 0,
        transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
    },
};

export default function ApiPowerhouse() {
    return (
        <section id="apis" className="py-24 md:py-32 px-8 md:px-16">
            <div className="max-w-[1400px] mx-auto">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-80px' }}
                    transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                    className="max-w-xl mb-16"
                >
                    <p className="font-body text-sm font-medium tracking-[0.2em] uppercase text-accent mb-4">
                        The Stack
                    </p>
                    <h2 className="font-header font-[800] text-3xl md:text-4xl leading-tight tracking-tight text-text mb-4">
                        The API Powerhouse
                    </h2>
                    <p className="font-body text-base text-accent leading-relaxed">
                        Three Adobe Firefly Services form the execution layer. Each API handles a discrete
                        dimension of the transcreation pipeline — articulation, translation, and generation.
                    </p>
                </motion.div>

                <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: '-60px' }}
                    className="grid grid-cols-1 md:grid-cols-3 gap-6"
                >
                    {APIS.map((api) => (
                        <motion.div
                            key={api.name}
                            variants={cardVariants}
                            whileHover={{ y: -6, transition: { duration: 0.3 } }}
                            className="group relative bg-bg-elevated border border-border rounded-2xl p-8 transition-colors duration-300 hover:border-charcoal"
                        >
                            {/* Tag */}
                            <span className="inline-block font-body text-[0.65rem] font-semibold tracking-[0.15em] text-accent mb-6 px-2.5 py-1 border border-border rounded-full">
                                {api.tag}
                            </span>

                            {/* Icon */}
                            <div className="text-charcoal mb-5 transition-colors duration-300 group-hover:text-text">
                                {api.icon}
                            </div>

                            <h3 className="font-header font-[700] text-lg md:text-xl text-text mb-3 tracking-tight">
                                {api.name}
                            </h3>
                            <p className="font-body text-sm text-accent leading-relaxed">
                                {api.description}
                            </p>
                        </motion.div>
                    ))}
                </motion.div>
            </div>
        </section>
    );
}
