"use client";

import { carData } from "@/data/carData";
import { motion } from "framer-motion";

const iconMap: Record<string, React.ReactNode> = {
    aero: (
        <svg viewBox="0 0 24 24" fill="none" className="w-8 h-8" stroke="currentColor" strokeWidth={1}>
            <path d="M2 12c0 0 4-8 10-8s10 8 10 8-4 8-10 8S2 12 2 12z" />
            <path d="M12 4l-2 8 2 8M6 8l2 4-2 4M18 8l-2 4 2 4" />
        </svg>
    ),
    hybrid: (
        <svg viewBox="0 0 24 24" fill="none" className="w-8 h-8" stroke="currentColor" strokeWidth={1}>
            <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" />
        </svg>
    ),
    carbon: (
        <svg viewBox="0 0 24 24" fill="none" className="w-8 h-8" stroke="currentColor" strokeWidth={1}>
            <polygon points="12,2 22,8.5 22,15.5 12,22 2,15.5 2,8.5" />
            <line x1="12" y1="2" x2="12" y2="22" />
            <line x1="2" y1="8.5" x2="22" y2="8.5" />
            <line x1="2" y1="15.5" x2="22" y2="15.5" />
        </svg>
    ),
    diff: (
        <svg viewBox="0 0 24 24" fill="none" className="w-8 h-8" stroke="currentColor" strokeWidth={1}>
            <circle cx="12" cy="12" r="10" />
            <circle cx="12" cy="12" r="4" />
            <line x1="12" y1="2" x2="12" y2="8" />
            <line x1="12" y1="16" x2="12" y2="22" />
            <line x1="2" y1="12" x2="8" y2="12" />
            <line x1="16" y1="12" x2="22" y2="12" />
        </svg>
    ),
};

export default function Features() {
    return (
        <section className="py-32 px-6 md:px-16 lg:px-24 relative overflow-hidden">
            {/* Background pattern */}
            <div className="absolute inset-0 opacity-[0.02]">
                <div
                    className="w-full h-full"
                    style={{
                        backgroundImage:
                            "linear-gradient(rgba(212,175,55,1) 1px, transparent 1px), linear-gradient(90deg, rgba(212,175,55,1) 1px, transparent 1px)",
                        backgroundSize: "60px 60px",
                    }}
                />
            </div>

            {/* Section header */}
            <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
                className="text-center mb-20 relative"
            >
                <p className="font-orbitron text-[10px] tracking-[0.6em] text-pagani-gold/60 uppercase mb-3">
                    Engineering Excellence
                </p>
                <h2 className="font-orbitron text-3xl md:text-5xl font-bold uppercase tracking-wider text-white">
                    Innovation Beyond Limits
                </h2>
                <div className="flex items-center justify-center gap-4 mt-6">
                    <span className="w-16 h-px bg-gradient-to-r from-transparent to-pagani-gold/40" />
                    <span className="w-2 h-2 bg-pagani-gold rotate-45" />
                    <span className="w-16 h-px bg-gradient-to-l from-transparent to-pagani-gold/40" />
                </div>
            </motion.div>

            {/* Feature cards */}
            <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-6">
                {carData.features.map((feature, i) => (
                    <motion.div
                        key={feature.title}
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: i * 0.15, duration: 0.6 }}
                        className="group relative p-8 md:p-10 border border-white/5 hover:border-pagani-gold/30 transition-all duration-700 overflow-hidden bg-carbon-gray/20"
                    >
                        {/* Hover background */}
                        <div className="absolute inset-0 bg-gradient-to-br from-pagani-gold/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700" />

                        {/* Top accent line */}
                        <div className="absolute top-0 left-0 w-0 group-hover:w-full h-px bg-gradient-to-r from-pagani-gold to-transparent transition-all duration-700" />

                        <div className="relative">
                            {/* Icon */}
                            <div className="text-pagani-gold/60 group-hover:text-pagani-gold transition-colors duration-500 mb-6">
                                {iconMap[feature.icon]}
                            </div>

                            {/* Title */}
                            <h3 className="font-orbitron text-lg font-semibold uppercase tracking-[0.15em] text-white mb-4 group-hover:text-pagani-gold transition-colors duration-500">
                                {feature.title}
                            </h3>

                            {/* Description */}
                            <p className="font-rajdhani text-sm text-white/50 leading-relaxed tracking-wide">
                                {feature.description}
                            </p>

                            {/* Arrow indicator */}
                            <div className="mt-6 flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-all duration-500 transform translate-x-[-10px] group-hover:translate-x-0">
                                <span className="w-6 h-px bg-pagani-gold" />
                                <span className="font-orbitron text-[9px] tracking-[0.3em] text-pagani-gold uppercase">
                                    Learn More
                                </span>
                            </div>
                        </div>

                        {/* Corner marks */}
                        <div className="absolute top-3 right-3 w-3 h-3">
                            <div className="absolute top-0 right-0 w-full h-px bg-pagani-gold/20" />
                            <div className="absolute top-0 right-0 w-px h-full bg-pagani-gold/20" />
                        </div>
                        <div className="absolute bottom-3 left-3 w-3 h-3">
                            <div className="absolute bottom-0 left-0 w-full h-px bg-pagani-gold/20" />
                            <div className="absolute bottom-0 left-0 w-px h-full bg-pagani-gold/20" />
                        </div>
                    </motion.div>
                ))}
            </div>
        </section>
    );
}
