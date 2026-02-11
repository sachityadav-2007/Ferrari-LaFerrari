"use client";

import { carData } from "@/data/carData";
import { motion } from "framer-motion";

export default function Footer() {
    const currentYear = 2026;

    return (
        <footer className="relative py-20 px-6 md:px-16 lg:px-24 border-t border-white/5">
            {/* Top divider accent */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-24 h-px bg-gradient-to-r from-transparent via-pagani-gold/40 to-transparent" />

            <div className="max-w-6xl mx-auto">
                {/* Main footer content */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                    className="flex flex-col md:flex-row items-center justify-between gap-10 mb-16"
                >
                    {/* Logo area */}
                    <div className="flex flex-col items-center md:items-start">
                        <div className="flex items-center gap-3 mb-3">
                            <div className="w-6 h-6 border border-pagani-gold/60 rotate-45 flex items-center justify-center">
                                <span className="font-orbitron text-pagani-gold text-[8px] font-bold -rotate-45">
                                    F
                                </span>
                            </div>
                            <span className="font-orbitron text-sm tracking-[0.3em] text-white uppercase">
                                {carData.brand}
                            </span>
                        </div>
                        <p className="font-rajdhani text-xs tracking-[0.2em] text-white/30 uppercase">
                            {carData.tagline}
                        </p>
                    </div>

                    {/* CTA */}
                    <div className="text-center md:text-right">
                        <p className="font-rajdhani text-sm text-white/40 mb-3">
                            Experience the pinnacle of automotive engineering
                        </p>
                        <button className="group relative px-8 py-3 border border-pagani-gold/40 hover:border-pagani-gold transition-all duration-500 overflow-hidden">
                            <div className="absolute inset-0 bg-pagani-gold/0 group-hover:bg-pagani-gold/10 transition-all duration-500" />
                            <span className="relative font-orbitron text-[10px] tracking-[0.4em] text-pagani-gold uppercase">
                                Schedule a Viewing
                            </span>
                        </button>
                    </div>
                </motion.div>

                {/* Bottom bar */}
                <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-4">
                    <p className="font-rajdhani text-[10px] tracking-[0.3em] text-white/20 uppercase">
                        © {currentYear} {carData.brand}. All rights reserved.
                    </p>

                    <div className="flex items-center gap-6">
                        {["Privacy", "Terms", "Cookies"].map((link) => (
                            <a
                                key={link}
                                href="#"
                                className="font-rajdhani text-[10px] tracking-[0.2em] text-white/20 hover:text-pagani-gold/60 uppercase transition-colors duration-300"
                            >
                                {link}
                            </a>
                        ))}
                    </div>

                    <p className="font-rajdhani text-[10px] tracking-[0.3em] text-white/20 uppercase">
                        Crafted with Precision
                    </p>
                </div>
            </div>
        </footer>
    );
}
