"use client";

import { carData } from "@/data/carData";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";

export default function SpecsGrid() {
    const ref = useRef<HTMLDivElement>(null);
    const isInView = useInView(ref, { once: true, margin: "-100px" });

    return (
        <section id="performance" className="py-32 px-6 md:px-16 lg:px-24">
            {/* Section header */}
            <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
                className="text-center mb-20"
            >
                <p className="font-orbitron text-[10px] tracking-[0.6em] text-pagani-gold/60 uppercase mb-3">
                    Technical Specifications
                </p>
                <h2 className="font-orbitron text-3xl md:text-5xl font-bold uppercase tracking-wider text-white">
                    By The Numbers
                </h2>
                <div className="flex items-center justify-center gap-4 mt-6">
                    <span className="w-16 h-px bg-gradient-to-r from-transparent to-pagani-gold/40" />
                    <span className="w-2 h-2 bg-pagani-gold rotate-45" />
                    <span className="w-16 h-px bg-gradient-to-l from-transparent to-pagani-gold/40" />
                </div>
            </motion.div>

            {/* Grid */}
            <div
                ref={ref}
                className="max-w-6xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-px bg-white/5"
            >
                {carData.specs.map((spec, i) => (
                    <motion.div
                        key={spec.label}
                        initial={{ opacity: 0, y: 20 }}
                        animate={isInView ? { opacity: 1, y: 0 } : {}}
                        transition={{ delay: i * 0.1, duration: 0.5 }}
                        className="bg-pagani-black p-6 md:p-8 group hover:bg-carbon-gray/50 transition-colors duration-500 relative overflow-hidden"
                    >
                        {/* Hover glow */}
                        <div className="absolute inset-0 bg-gradient-to-br from-pagani-gold/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                        <div className="relative">
                            <p className="font-rajdhani text-[10px] tracking-[0.4em] text-pagani-gold/50 uppercase mb-3">
                                {spec.label}
                            </p>
                            <div className="flex items-baseline gap-1">
                                <span className="font-orbitron text-2xl md:text-3xl font-bold text-white group-hover:text-pagani-gold transition-colors duration-500">
                                    {spec.value}
                                </span>
                                {spec.unit && (
                                    <span className="font-rajdhani text-xs text-white/40 uppercase tracking-wider">
                                        {spec.unit}
                                    </span>
                                )}
                            </div>
                        </div>

                        {/* Corner accent */}
                        <div className="absolute bottom-0 right-0 w-4 h-4">
                            <div className="absolute bottom-0 right-0 w-full h-px bg-pagani-gold/20 group-hover:bg-pagani-gold/40 transition-colors duration-500" />
                            <div className="absolute bottom-0 right-0 w-px h-full bg-pagani-gold/20 group-hover:bg-pagani-gold/40 transition-colors duration-500" />
                        </div>
                    </motion.div>
                ))}
            </div>
        </section>
    );
}
