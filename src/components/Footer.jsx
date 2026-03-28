import { motion } from 'framer-motion';

export default function Footer() {
    return (
        <footer className="py-20 md:py-28 px-8 md:px-16 bg-charcoal">
            <div className="max-w-[1400px] mx-auto">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-60px' }}
                    transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                >
                    <h2 className="font-header font-[800] text-3xl md:text-4xl lg:text-5xl leading-tight tracking-tight text-bg mb-6 max-w-2xl">
                        Cultural intelligence
                        <br />
                        at enterprise velocity.
                    </h2>
                    <p className="font-body text-base text-accent max-w-xl leading-relaxed mb-12">
                        VeloLocalize collapses the distance between creation and localization. What once required
                        weeks of manual adaptation now happens in minutes — with greater cultural fidelity
                        than any human-only workflow could achieve at scale.
                    </p>
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pt-8 border-t border-[#444]">
                        <div className="font-header font-[800] text-lg text-bg tracking-tight">
                            VeloLocalize
                        </div>
                        <p className="font-body text-sm text-accent">
                            © 2026 VeloLocalize. Built for the Adobe Express ecosystem.
                        </p>
                    </div>
                </motion.div>
            </div>
        </footer>
    );
}
