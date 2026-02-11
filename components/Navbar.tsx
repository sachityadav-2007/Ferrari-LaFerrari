"use client";

import { motion, useMotionValueEvent, useScroll } from "framer-motion";
import { useState } from "react";

export default function Navbar() {
    const [scrolled, setScrolled] = useState(false);
    const { scrollY } = useScroll();

    useMotionValueEvent(scrollY, "change", (latest) => {
        setScrolled(latest > 50);
    });

    return (
        <motion.nav
            initial={{ y: -100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${scrolled
                    ? "glass shadow-lg shadow-pagani-gold/5"
                    : "bg-transparent"
                }`}
        >
            <div className="max-w-7xl mx-auto px-6 lg:px-8">
                <div className="flex items-center justify-between h-20">
                    {/* Logo */}
                    <div className="flex items-center gap-3">
                        <div className="relative">
                            <div className="w-8 h-8 border border-pagani-gold/60 rotate-45 flex items-center justify-center">
                                <span className="font-orbitron text-pagani-gold text-xs font-bold -rotate-45">
                                    F
                                </span>
                            </div>
                        </div>
                        <div className="flex flex-col">
                            <span className="font-orbitron text-sm font-bold tracking-[0.3em] text-white uppercase">
                                Ferrari
                            </span>
                            <span className="font-rajdhani text-[10px] tracking-[0.5em] text-pagani-gold/70 uppercase">
                                LaFerrari
                            </span>
                        </div>
                    </div>

                    {/* Nav links - hidden on mobile */}
                    <div className="hidden md:flex items-center gap-8">
                        {["Overview", "Design", "Performance", "Gallery"].map(
                            (item, i) => (
                                <motion.a
                                    key={item}
                                    href={`#${item.toLowerCase()}`}
                                    initial={{ opacity: 0, y: -10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: 0.3 + i * 0.1 }}
                                    className="font-rajdhani text-xs tracking-[0.25em] uppercase text-white/50 hover:text-pagani-gold transition-colors duration-300 relative group"
                                >
                                    {item}
                                    <span className="absolute -bottom-1 left-0 w-0 h-px bg-pagani-gold transition-all duration-300 group-hover:w-full" />
                                </motion.a>
                            )
                        )}
                    </div>

                    {/* CTA Button */}
                    <motion.button
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.6 }}
                        className="relative group"
                    >
                        <div className="absolute inset-0 bg-pagani-gold/20 blur-xl group-hover:bg-pagani-gold/30 transition-all duration-500" />
                        <div className="relative px-6 py-2.5 border border-pagani-gold/50 hover:border-pagani-gold hover:bg-pagani-gold/10 transition-all duration-300">
                            <span className="font-orbitron text-[10px] tracking-[0.3em] text-pagani-gold uppercase">
                                Inquire
                            </span>
                        </div>
                    </motion.button>
                </div>
            </div>

            {/* Bottom border line */}
            <motion.div
                className="h-px bg-gradient-to-r from-transparent via-pagani-gold/30 to-transparent"
                initial={{ scaleX: 0 }}
                animate={{ scaleX: scrolled ? 1 : 0 }}
                transition={{ duration: 0.5 }}
            />
        </motion.nav>
    );
}
