"use client";

import { carData } from "@/data/carData";
import {
    AnimatePresence,
    motion,
    MotionValue,
    useMotionValueEvent,
} from "framer-motion";
import { useState } from "react";

interface ZondaExperienceProps {
    scrollYProgress: MotionValue<number>;
}

type Phase = "hero" | "design" | "engine";

const fadeSlideUp = {
    initial: { opacity: 0, y: 30 },
    animate: { opacity: 1, y: 0 },
    exit: { opacity: 0, y: -20 },
    transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] as const },
};

const fadeSlideRight = {
    initial: { opacity: 0, x: 40 },
    animate: { opacity: 1, x: 0 },
    exit: { opacity: 0, x: -20 },
    transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] as const },
};

const staggerChildren = {
    animate: { transition: { staggerChildren: 0.1 } },
};

export default function ZondaExperience({
    scrollYProgress,
}: ZondaExperienceProps) {
    const [phase, setPhase] = useState<Phase>("hero");

    useMotionValueEvent(scrollYProgress, "change", (latest) => {
        if (latest < 0.33) {
            setPhase("hero");
        } else if (latest < 0.66) {
            setPhase("design");
        } else {
            setPhase("engine");
        }
    });

    return (
        <div className="absolute inset-0 z-10 pointer-events-none">
            {/* Corner decorations */}
            <CornerDecorations />

            {/* Phase indicator */}
            <PhaseIndicator phase={phase} />

            {/* Main content */}
            <AnimatePresence mode="wait">
                {phase === "hero" && <HeroPhase key="hero" />}
                {phase === "design" && <DesignPhase key="design" />}
                {phase === "engine" && <EnginePhase key="engine" />}
            </AnimatePresence>

            {/* Scroll indicator */}
            {phase === "hero" && <ScrollIndicator />}

            {/* Bottom HUD bar */}
            <BottomHUD phase={phase} />
        </div>
    );
}

/* ─── HERO PHASE ─── */
function HeroPhase() {
    return (
        <motion.div
            className="absolute inset-0 flex flex-col items-center justify-center text-center px-6"
            variants={staggerChildren}
            initial="initial"
            animate="animate"
            exit="exit"
        >
            {/* Subtitle */}
            <motion.p
                variants={fadeSlideUp}
                className="font-rajdhani text-xs md:text-sm tracking-[0.5em] text-pagani-gold/80 uppercase mb-4"
            >
                {carData.hero.subtitle}
            </motion.p>

            {/* Main title */}
            <motion.h1
                variants={fadeSlideUp}
                className="font-orbitron text-5xl sm:text-7xl md:text-8xl lg:text-9xl font-black uppercase tracking-wider text-white text-gold-glow"
            >
                {carData.name}
            </motion.h1>

            {/* Brand line */}
            <motion.div variants={fadeSlideUp} className="flex items-center gap-4 mt-6">
                <span className="w-12 h-px bg-pagani-gold/40" />
                <span className="font-orbitron text-[10px] tracking-[0.6em] text-pagani-gold/60 uppercase">
                    {carData.brand}
                </span>
                <span className="w-12 h-px bg-pagani-gold/40" />
            </motion.div>

            {/* Price */}
            <motion.div variants={fadeSlideUp} className="mt-10">
                <p className="font-orbitron text-2xl md:text-3xl text-gradient-gold font-bold">
                    {carData.price}
                </p>
                <p className="font-rajdhani text-xs tracking-[0.3em] text-white/40 uppercase mt-1">
                    {carData.priceNote}
                </p>
            </motion.div>

            {/* CTA */}
            <motion.div variants={fadeSlideUp} className="mt-10 pointer-events-auto">
                <button className="group relative px-10 py-3 border border-pagani-gold/50 hover:border-pagani-gold transition-all duration-500 overflow-hidden">
                    <div className="absolute inset-0 bg-pagani-gold/0 group-hover:bg-pagani-gold/10 transition-all duration-500" />
                    <span className="relative font-orbitron text-xs tracking-[0.4em] text-pagani-gold uppercase">
                        {carData.hero.cta}
                    </span>
                </button>
            </motion.div>
        </motion.div>
    );
}

/* ─── DESIGN PHASE ─── */
function DesignPhase() {
    return (
        <motion.div
            className="absolute inset-0 flex items-center px-6 md:px-16 lg:px-24"
            initial="initial"
            animate="animate"
            exit="exit"
        >
            <div className="max-w-xl">
                {/* Section label */}
                <motion.div {...fadeSlideUp} className="flex items-center gap-3 mb-4">
                    <span className="w-8 h-px bg-pagani-gold" />
                    <span className="font-orbitron text-[10px] tracking-[0.5em] text-pagani-gold uppercase">
                        02 — {carData.design.subtitle}
                    </span>
                </motion.div>

                {/* Title */}
                <motion.h2
                    {...fadeSlideUp}
                    transition={{ ...fadeSlideUp.transition, delay: 0.1 }}
                    className="font-orbitron text-4xl md:text-6xl font-bold uppercase tracking-wide text-white mb-6"
                >
                    {carData.design.title}
                </motion.h2>

                {/* Divider */}
                <motion.div
                    {...fadeSlideUp}
                    transition={{ ...fadeSlideUp.transition, delay: 0.2 }}
                    className="w-16 h-px bg-gradient-to-r from-pagani-gold to-transparent mb-6"
                />

                {/* Description */}
                <motion.p
                    {...fadeSlideUp}
                    transition={{ ...fadeSlideUp.transition, delay: 0.3 }}
                    className="font-rajdhani text-base md:text-lg text-white/70 leading-relaxed mb-8"
                >
                    {carData.design.description}
                </motion.p>

                {/* Highlights */}
                <motion.div
                    {...fadeSlideUp}
                    transition={{ ...fadeSlideUp.transition, delay: 0.4 }}
                    className="space-y-3"
                >
                    {carData.design.highlights.map((highlight, i) => (
                        <div key={i} className="flex items-start gap-3">
                            <span className="w-1.5 h-1.5 bg-pagani-gold rotate-45 mt-2 shrink-0" />
                            <span className="font-rajdhani text-sm text-white/60 tracking-wide">
                                {highlight}
                            </span>
                        </div>
                    ))}
                </motion.div>

                {/* HUD decorative border */}
                <motion.div
                    {...fadeSlideUp}
                    transition={{ ...fadeSlideUp.transition, delay: 0.5 }}
                    className="mt-8 hud-border p-4 inline-block"
                >
                    <span className="font-orbitron text-[10px] tracking-[0.3em] text-pagani-gold/60 uppercase">
                        5,000+ Hours Wind Tunnel Testing
                    </span>
                </motion.div>
            </div>
        </motion.div>
    );
}

/* ─── ENGINE PHASE ─── */
function EnginePhase() {
    const specs = [
        { label: "Engine", value: carData.engine.type },
        { label: "Power", value: carData.engine.power },
        { label: "Torque", value: carData.engine.torque },
        { label: "0-100", value: carData.engine.acceleration },
        { label: "Top Speed", value: carData.engine.topSpeed },
        { label: "Weight", value: carData.engine.weight },
    ];

    return (
        <motion.div
            className="absolute inset-0 flex items-center justify-end px-6 md:px-16 lg:px-24"
            initial="initial"
            animate="animate"
            exit="exit"
        >
            <div className="max-w-lg text-right">
                {/* Section label */}
                <motion.div
                    {...fadeSlideRight}
                    className="flex items-center justify-end gap-3 mb-4"
                >
                    <span className="font-orbitron text-[10px] tracking-[0.5em] text-pagani-gold uppercase">
                        03 — {carData.engine.subtitle}
                    </span>
                    <span className="w-8 h-px bg-pagani-gold" />
                </motion.div>

                {/* Title */}
                <motion.h2
                    {...fadeSlideRight}
                    transition={{ ...fadeSlideRight.transition, delay: 0.1 }}
                    className="font-orbitron text-4xl md:text-6xl font-bold uppercase tracking-wide text-white mb-2"
                >
                    {carData.engine.title}
                </motion.h2>

                {/* Power detail */}
                <motion.p
                    {...fadeSlideRight}
                    transition={{ ...fadeSlideRight.transition, delay: 0.15 }}
                    className="font-rajdhani text-sm tracking-[0.2em] text-pagani-gold/60 uppercase mb-8"
                >
                    {carData.engine.powerDetail}
                </motion.p>

                {/* Specs grid */}
                <motion.div
                    {...fadeSlideRight}
                    transition={{ ...fadeSlideRight.transition, delay: 0.2 }}
                    className="space-y-0"
                >
                    {specs.map((spec, i) => (
                        <motion.div
                            key={spec.label}
                            initial={{ opacity: 0, x: 30 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: 0.3 + i * 0.08, duration: 0.5 }}
                            className="flex items-center justify-end gap-4 py-3 border-b border-white/5 last:border-none"
                        >
                            <span className="font-rajdhani text-xs tracking-[0.3em] text-white/40 uppercase">
                                {spec.label}
                            </span>
                            <span className="font-orbitron text-sm md:text-base text-white font-medium tracking-wider">
                                {spec.value}
                            </span>
                        </motion.div>
                    ))}
                </motion.div>

                {/* Weight distribution badge */}
                <motion.div
                    {...fadeSlideRight}
                    transition={{ ...fadeSlideRight.transition, delay: 0.6 }}
                    className="mt-8 inline-block"
                >
                    <div className="hud-border-bright p-4 gold-glow">
                        <p className="font-orbitron text-[10px] tracking-[0.3em] text-pagani-gold/80 uppercase mb-1">
                            Weight Distribution
                        </p>
                        <p className="font-orbitron text-lg text-white font-bold tracking-widest">
                            {carData.engine.weightDistribution}
                        </p>
                        <p className="font-rajdhani text-[10px] tracking-[0.2em] text-white/30 uppercase mt-1">
                            Front / Rear
                        </p>
                    </div>
                </motion.div>
            </div>
        </motion.div>
    );
}

/* ─── CORNER DECORATIONS ─── */
function CornerDecorations() {
    return (
        <>
            {/* Top-left */}
            <div className="absolute top-6 left-6 w-8 h-8">
                <div className="absolute top-0 left-0 w-full h-px bg-pagani-gold/30" />
                <div className="absolute top-0 left-0 w-px h-full bg-pagani-gold/30" />
            </div>
            {/* Top-right */}
            <div className="absolute top-6 right-6 w-8 h-8">
                <div className="absolute top-0 right-0 w-full h-px bg-pagani-gold/30" />
                <div className="absolute top-0 right-0 w-px h-full bg-pagani-gold/30" />
            </div>
            {/* Bottom-left */}
            <div className="absolute bottom-6 left-6 w-8 h-8">
                <div className="absolute bottom-0 left-0 w-full h-px bg-pagani-gold/30" />
                <div className="absolute bottom-0 left-0 w-px h-full bg-pagani-gold/30" />
            </div>
            {/* Bottom-right */}
            <div className="absolute bottom-6 right-6 w-8 h-8">
                <div className="absolute bottom-0 right-0 w-full h-px bg-pagani-gold/30" />
                <div className="absolute bottom-0 right-0 w-px h-full bg-pagani-gold/30" />
            </div>
        </>
    );
}

/* ─── PHASE INDICATOR ─── */
function PhaseIndicator({ phase }: { phase: Phase }) {
    const phases = [
        { key: "hero", label: "01" },
        { key: "design", label: "02" },
        { key: "engine", label: "03" },
    ];

    return (
        <div className="absolute left-6 top-1/2 -translate-y-1/2 flex flex-col gap-4 hidden md:flex">
            {phases.map((p) => (
                <div key={p.key} className="flex items-center gap-2">
                    <div
                        className={`w-1 transition-all duration-500 ${phase === p.key
                            ? "h-8 bg-pagani-gold"
                            : "h-4 bg-white/20"
                            }`}
                    />
                    <span
                        className={`font-orbitron text-[9px] tracking-[0.2em] transition-colors duration-500 ${phase === p.key ? "text-pagani-gold" : "text-white/20"
                            }`}
                    >
                        {p.label}
                    </span>
                </div>
            ))}
        </div>
    );
}

/* ─── SCROLL INDICATOR ─── */
function ScrollIndicator() {
    return (
        <motion.div
            className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ delay: 1 }}
        >
            <span className="font-rajdhani text-[10px] tracking-[0.5em] text-white/30 uppercase">
                Scroll to Explore
            </span>
            <motion.div
                className="w-5 h-8 border border-white/20 rounded-full flex justify-center pt-1.5"
                animate={{ borderColor: ["rgba(255,255,255,0.2)", "rgba(212,175,55,0.4)", "rgba(255,255,255,0.2)"] }}
                transition={{ duration: 2, repeat: Infinity }}
            >
                <motion.div
                    className="w-1 h-1.5 bg-pagani-gold rounded-full"
                    animate={{ y: [0, 12, 0] }}
                    transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
                />
            </motion.div>
        </motion.div>
    );
}

/* ─── BOTTOM HUD ─── */
function BottomHUD({ phase }: { phase: Phase }) {
    const phaseLabels: Record<Phase, string> = {
        hero: "OVERVIEW",
        design: "AERODYNAMICS",
        engine: "POWERTRAIN",
    };

    return (
        <div className="absolute bottom-6 left-6 right-6 flex items-end justify-between">
            <div className="hidden md:block">
                <span className="font-orbitron text-[9px] tracking-[0.4em] text-white/20 uppercase">
                    {carData.year} · {carData.fullName}
                </span>
            </div>
            <div>
                <span className="font-orbitron text-[9px] tracking-[0.4em] text-pagani-gold/40 uppercase">
                    {phaseLabels[phase]}
                </span>
            </div>
        </div>
    );
}
