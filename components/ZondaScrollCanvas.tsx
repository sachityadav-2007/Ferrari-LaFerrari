"use client";

import { MotionValue, useMotionValueEvent } from "framer-motion";
import { useCallback, useEffect, useRef, useState } from "react";

interface ZondaScrollCanvasProps {
    scrollYProgress: MotionValue<number>;
    totalFrames: number;
    imageFolderPath: string;
}

export default function ZondaScrollCanvas({
    scrollYProgress,
    totalFrames,
    imageFolderPath,
}: ZondaScrollCanvasProps) {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const imagesRef = useRef<HTMLImageElement[]>([]);
    const [imagesLoaded, setImagesLoaded] = useState(false);
    const currentFrameRef = useRef(0);
    const rafRef = useRef<number>(0);

    // Preload all images
    useEffect(() => {
        const images: HTMLImageElement[] = [];
        let loadedCount = 0;

        for (let i = 1; i <= totalFrames; i++) {
            const img = new Image();
            const paddedIndex = String(i).padStart(3, "0");
            img.src = `${imageFolderPath}/ezgif-frame-${paddedIndex}.jpg`;

            img.onload = () => {
                loadedCount++;
                if (loadedCount === totalFrames) {
                    setImagesLoaded(true);
                }
            };

            img.onerror = () => {
                console.warn(`Failed to load frame: ${img.src}`);
                loadedCount++;
                if (loadedCount === totalFrames) {
                    setImagesLoaded(true);
                }
            };

            images.push(img);
        }

        imagesRef.current = images;
    }, [totalFrames, imageFolderPath]);

    // Draw frame on canvas with object-fit: contain logic
    const drawFrame = useCallback((frameIndex: number) => {
        const canvas = canvasRef.current;
        if (!canvas) return;

        const ctx = canvas.getContext("2d");
        if (!ctx) return;

        const img = imagesRef.current[frameIndex];
        if (!img || !img.complete || img.naturalWidth === 0) return;

        const dpr = window.devicePixelRatio || 1;
        const displayWidth = canvas.clientWidth;
        const displayHeight = canvas.clientHeight;

        // Set canvas resolution for retina
        if (canvas.width !== displayWidth * dpr || canvas.height !== displayHeight * dpr) {
            canvas.width = displayWidth * dpr;
            canvas.height = displayHeight * dpr;
            ctx.scale(dpr, dpr);
        }

        // Clear canvas
        ctx.clearRect(0, 0, displayWidth, displayHeight);

        // Object-fit: cover logic
        const imgRatio = img.naturalWidth / img.naturalHeight;
        const canvasRatio = displayWidth / displayHeight;

        let drawWidth: number;
        let drawHeight: number;
        let drawX: number;
        let drawY: number;

        if (imgRatio > canvasRatio) {
            // Image is wider — fit by height, crop width
            drawHeight = displayHeight;
            drawWidth = displayHeight * imgRatio;
            drawX = (displayWidth - drawWidth) / 2;
            drawY = 0;
        } else {
            // Image is taller — fit by width, crop height
            drawWidth = displayWidth;
            drawHeight = displayWidth / imgRatio;
            drawX = 0;
            drawY = (displayHeight - drawHeight) / 2;
        }

        ctx.drawImage(img, drawX, drawY, drawWidth, drawHeight);
    }, []);

    // Handle resize
    useEffect(() => {
        const handleResize = () => {
            drawFrame(currentFrameRef.current);
        };

        window.addEventListener("resize", handleResize);
        return () => window.removeEventListener("resize", handleResize);
    }, [drawFrame]);

    // Listen to scroll progress
    useMotionValueEvent(scrollYProgress, "change", (latest) => {
        const frameIndex = Math.min(
            Math.floor(latest * totalFrames),
            totalFrames - 1
        );

        if (frameIndex !== currentFrameRef.current) {
            currentFrameRef.current = frameIndex;

            if (rafRef.current) {
                cancelAnimationFrame(rafRef.current);
            }

            rafRef.current = requestAnimationFrame(() => {
                drawFrame(frameIndex);
            });
        }
    });

    // Draw first frame once loaded
    useEffect(() => {
        if (imagesLoaded) {
            drawFrame(0);
        }
    }, [imagesLoaded, drawFrame]);

    return (
        <div className="absolute inset-0 z-0">
            {/* Loading state */}
            {!imagesLoaded && (
                <div className="absolute inset-0 flex flex-col items-center justify-center bg-pagani-black z-10">
                    <div className="relative">
                        <div className="w-16 h-16 border border-pagani-gold/30 rotate-45 animate-pulse" />
                        <div className="absolute inset-2 border border-pagani-gold/60 rotate-45 animate-pulse-gold" />
                    </div>
                    <p className="mt-8 font-orbitron text-xs tracking-[0.4em] text-pagani-gold/60 uppercase">
                        Loading Experience
                    </p>
                </div>
            )}

            {/* Canvas */}
            <canvas
                ref={canvasRef}
                className="w-full h-full"
                style={{ display: "block" }}
            />

            {/* Subtle vignette overlay */}
            <div
                className="absolute inset-0 pointer-events-none"
                style={{
                    background:
                        "radial-gradient(ellipse at center, transparent 50%, rgba(26,26,26,0.6) 100%)",
                }}
            />
        </div>
    );
}
