import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const LANGUAGES = {
    EN: {
        label: 'Original (EN)',
        sign: 'GRAND OPENING',
        subtitle: 'Fresh Pastries Daily',
        caption: 'Original English footage — baseline asset.',
    },
    JA: {
        label: 'Localized (JA)',
        sign: 'グランドオープン',
        subtitle: '毎日焼きたてのペストリー',
        caption: 'Japanese localization — in-scene text replaced, lip-sync active.',
    },
    DE: {
        label: 'Localized (DE)',
        sign: 'GROSSE ERÖFFNUNG',
        subtitle: 'Täglich Frische Backwaren',
        caption: 'German localization — cultural context remapped via Firefly.',
    },
};

function MockVideoPlayer({ lang }) {
    const data = LANGUAGES[lang];
    const isLocalized = lang !== 'EN';

    return (
        <div className="relative w-full aspect-video bg-charcoal rounded-2xl overflow-hidden">
            {/* Scene: Stylized storefront */}
            <div className="absolute inset-0 flex items-end justify-center">
                {/* Sky */}
                <div className="absolute inset-0 bg-gradient-to-b from-[#3a3a3a] to-[#2D2D2D]" />

                {/* Buildings silhouette */}
                <div className="absolute bottom-0 left-0 right-0 h-[70%] flex items-end justify-center gap-1 px-4">
                    <div className="w-[15%] h-[50%] bg-[#404040] rounded-t-sm" />
                    <div className="w-[20%] h-[65%] bg-[#383838] rounded-t-sm" />
                    {/* Main storefront */}
                    <div className="relative w-[40%] h-[60%] bg-[#4a4a4a] rounded-t-lg flex flex-col items-center justify-start pt-4 md:pt-8">
                        {/* Sign board */}
                        <div className="relative bg-[#F3F3F3] rounded-lg px-3 py-2 md:px-6 md:py-3 mx-4 shadow-lg">
                            <AnimatePresence mode="wait">
                                <motion.div
                                    key={lang + '-sign'}
                                    initial={{ opacity: 0, scale: 0.85, y: 8 }}
                                    animate={{ opacity: 1, scale: 1, y: 0 }}
                                    exit={{ opacity: 0, scale: 0.85, y: -8 }}
                                    transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                                    className="text-center"
                                >
                                    <p className="font-header font-[800] text-[0.6rem] md:text-base lg:text-lg text-charcoal tracking-tight leading-tight">
                                        {data.sign}
                                    </p>
                                    <p className="font-body text-[0.45rem] md:text-xs text-accent mt-0.5 md:mt-1">
                                        {data.subtitle}
                                    </p>
                                </motion.div>
                            </AnimatePresence>
                        </div>
                        {/* Storefront door */}
                        <div className="mt-auto mb-0 w-[40%] h-[35%] bg-[#353535] rounded-t-lg border-t-2 border-x-2 border-[#555]" />
                    </div>
                    <div className="w-[18%] h-[55%] bg-[#3c3c3c] rounded-t-sm" />
                    <div className="w-[12%] h-[45%] bg-[#424242] rounded-t-sm" />
                </div>
            </div>

            {/* Lip-Sync Active Pulse */}
            <AnimatePresence>
                {isLocalized && (
                    <motion.div
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.8 }}
                        transition={{ duration: 0.4 }}
                        className="absolute top-4 right-4 flex items-center gap-2 bg-[#1a1a1a]/80 backdrop-blur-sm px-3 py-1.5 rounded-full"
                    >
                        <motion.div
                            animate={{
                                boxShadow: [
                                    '0 0 0 0 rgba(74, 222, 128, 0.7)',
                                    '0 0 0 8px rgba(74, 222, 128, 0)',
                                ],
                            }}
                            transition={{ duration: 1.5, repeat: Infinity, ease: 'easeOut' }}
                            className="w-2.5 h-2.5 rounded-full bg-pulse-green"
                        />
                        <span className="text-[0.65rem] md:text-xs font-medium text-pulse-green tracking-wide">
                            LIP-SYNC ACTIVE
                        </span>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Playback bar */}
            <div className="absolute bottom-0 left-0 right-0 h-8 md:h-10 bg-gradient-to-t from-black/60 to-transparent flex items-end px-4 pb-2">
                <div className="w-full h-1 bg-white/20 rounded-full overflow-hidden">
                    <motion.div
                        className="h-full bg-white/60 rounded-full"
                        initial={{ width: '0%' }}
                        animate={{ width: '65%' }}
                        transition={{ duration: 2, ease: 'easeOut' }}
                    />
                </div>
            </div>
        </div>
    );
}

export default function TranscreationTimeline() {
    const [activeLang, setActiveLang] = useState('EN');

    return (
        <section id="transcreation" className="py-24 md:py-32 px-8 md:px-16">
            <div className="max-w-[1400px] mx-auto">
                <div className="grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-16">
                    {/* Left: Title + description */}
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: '-80px' }}
                        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                        className="md:col-span-4 flex flex-col justify-center"
                    >
                        <p className="font-body text-sm font-medium tracking-[0.2em] uppercase text-accent mb-4">
                            Interactive Demo
                        </p>
                        <h2 className="font-header font-[800] text-3xl md:text-4xl leading-tight tracking-tight text-text mb-6">
                            The Transcreation
                            <br />
                            Timeline
                        </h2>
                        <p className="font-body text-base text-accent leading-relaxed mb-8">
                            Watch a single storefront asset transform across language boundaries in real time.
                            Toggle between locales to see in-scene text replacement powered by Adobe Firefly's
                            Generative Fill, paired with real-time lip-sync articulation.
                        </p>

                        {/* Language toggle pills */}
                        <div className="flex flex-wrap gap-2">
                            {Object.entries(LANGUAGES).map(([key, val]) => (
                                <button
                                    key={key}
                                    onClick={() => setActiveLang(key)}
                                    className={`px-4 py-2 text-sm font-medium rounded-full transition-all duration-300 border cursor-pointer ${activeLang === key
                                            ? 'bg-charcoal text-bg border-charcoal'
                                            : 'bg-transparent text-text border-border-dark hover:border-charcoal'
                                        }`}
                                >
                                    {val.label}
                                </button>
                            ))}
                        </div>
                    </motion.div>

                    {/* Right: Mock video player */}
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: '-80px' }}
                        transition={{ duration: 0.7, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
                        className="md:col-span-8"
                    >
                        <MockVideoPlayer lang={activeLang} />

                        {/* Caption */}
                        <AnimatePresence mode="wait">
                            <motion.p
                                key={activeLang + '-caption'}
                                initial={{ opacity: 0, y: 6 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -6 }}
                                transition={{ duration: 0.3 }}
                                className="mt-4 font-body text-sm text-accent"
                            >
                                {LANGUAGES[activeLang].caption}
                            </motion.p>
                        </AnimatePresence>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
