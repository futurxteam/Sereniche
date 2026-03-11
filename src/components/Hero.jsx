import React, { useRef, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

export default function Hero() {
    // Determine when the hero background image has loaded
    const [imageLoaded, setImageLoaded] = useState(false);
    const ref = useRef(null);

    // Signature Easing from high-end Framer templates
    const transitionEase = [0.16, 1, 0.3, 1];

    // Set up scroll-based animations for the entire section
    const { scrollYProgress } = useScroll({
        target: ref,
        offset: ["start start", "end start"]
    });

    // Parallax values based on scroll
    const bgScrollScale = useTransform(scrollYProgress, [0, 1], [1, 1.2]);
    const textY = useTransform(scrollYProgress, [0, 1], [0, -120]);
    const lineY = useTransform(scrollYProgress, [0, 1], [0, 180]);
    const lineOpacity = useTransform(scrollYProgress, [0, 1], [1, 0]);

    return (
        <section
            ref={ref}
            className="relative min-h-[160vh] w-full overflow-hidden bg-[#0c0c12]"
        >
            {/* BACKGROUND LAYER - FIXED DEPTH */}
            <motion.div
                className="absolute inset-0 w-full h-[130vh] origin-center"
                style={{ scale: bgScrollScale }}
            >
                <motion.img
                    src="/hero-woman.png"
                    onLoad={() => setImageLoaded(true)}
                    // Opening: Slight zoom out + blur fade
                    initial={{ scale: 1.15, filter: "blur(4px)", opacity: 0 }}
                    animate={imageLoaded ? { scale: 1, filter: "blur(0px)", opacity: 1 } : {}}
                    transition={{ duration: 1.8, ease: transitionEase }}
                    className="absolute inset-0 w-full h-full object-cover object-[90%_25%]"
                />

                {/* Atmospheric Overlays - Tuned for balanced visibility */}
                <div className="absolute inset-0 bg-gradient-to-r from-[#0c0c12]/80 via-[#0c0c12]/30 to-transparent" />
                <div className="absolute inset-0 bg-gradient-to-b from-[#0c0c12]/60 via-transparent to-[#0c0c12]" />
                <div className="absolute top-0 left-0 right-0 h-64 bg-gradient-to-b from-[#0c0c12]/80 via-[#0c0c12]/20 to-transparent pointer-events-none" />
            </motion.div>

            {/* Dynamic Atmosphere Glows */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={imageLoaded ? { opacity: 1 } : {}}
                transition={{ duration: 2, delay: 0.8 }}
                className="absolute top-[-10%] left-[-10%] w-[60vw] h-[60vw] bg-purple-600/10 blur-[150px] rounded-full mix-blend-screen pointer-events-none"
            />

            {/* CURVED THREAD - Painting Animation */}
            <motion.svg
                className="absolute top-0 left-1/2 -translate-x-1/2 pointer-events-none w-[2200px] h-[1400px] z-10"
                viewBox="0 0 2200 1400"
                fill="none"
                style={{ y: lineY, opacity: lineOpacity }}
            >
                <defs>
                    <filter id="ultraGlow" x="-50%" y="-50%" width="200%" height="200%">
                        <feGaussianBlur stdDeviation="3" result="blur1" />
                        <feGaussianBlur stdDeviation="12" result="blur2" />
                        <feMerge>
                            <feMergeNode in="blur2" />
                            <feMergeNode in="blur1" />
                            <feMergeNode in="SourceGraphic" />
                        </feMerge>
                    </filter>
                </defs>

                <motion.path
                    d="M 1800 -100 C 1600 500, 800 400, 100 2000"
                    stroke="white"
                    strokeWidth="1.2"
                    strokeLinecap="round"
                    filter="url(#ultraGlow)"
                    initial={{ pathLength: 0, opacity: 0 }}
                    animate={imageLoaded ? { pathLength: 1, opacity: 0.6 } : {}}
                    transition={{
                        pathLength: { duration: 3, ease: transitionEase, delay: 1.4 },
                        opacity: { duration: 1.2, delay: 1.4 }
                    }}
                />
            </motion.svg>

            {/* CONTENT GRID */}
            <div className="relative z-20 max-w-[1600px] mx-auto px-6 md:px-16 lg:px-24">
                <motion.div
                    style={{ y: textY }}
                    className="min-h-screen flex flex-col md:flex-row items-center justify-between pt-40 pb-20"
                >
                    {/* HEADLINE SECTION - CLIP/MASK REVEAL STYLE */}
                    <div className="w-full md:w-[50%] lg:w-[45%] flex-shrink-0 relative md:translate-y-[40%]">
                        <div className="overflow-hidden py-4"> {/* Prevents blur clipping */}
                            <motion.div
                                initial={{ y: "110%", opacity: 0 }}
                                animate={imageLoaded ? { y: 0, opacity: 1 } : {}}
                                transition={{ duration: 1.6, ease: transitionEase, delay: 0.5 }}
                                className="relative"
                            >
                                {/* Cinematic Glow Duplicate */}
                                <h1 className="absolute inset-0 text-[13vw] md:text-[8vw] lg:text-[100px] leading-[1.05] font-display tracking-tight text-white/40 blur-[30px] select-none pointer-events-none">
                                    A Path<br />To Master<br />The Mind.
                                </h1>
                                {/* Main Sharp Text */}
                                <h1 className="relative text-[13vw] md:text-[8vw] lg:text-[100px] leading-[1.05] font-display tracking-tight text-white">
                                    A Path<br />To Master<br />The Mind.
                                </h1>
                            </motion.div>
                        </div>
                    </div>

                    {/* DESCRIPTION & CTA - STAGGERED FADE UP */}
                    <div className="w-full md:w-[40%] max-w-[440px] mt-20 md:mt-60 flex flex-col space-y-12 items-start">
                        <motion.p
                            initial={{ y: 40, opacity: 0 }}
                            animate={imageLoaded ? { y: 0, opacity: 1 } : {}}
                            transition={{ duration: 1.4, ease: transitionEase, delay: 0.8 }}
                            className="text-lg md:text-xl text-white/70 leading-[1.8] font-sans font-light"
                        >
                            We provide world-class courses and training to help you master the complexities of human psychology. Together, we'll build your expertise, professional insight, and the foundations for a rewarding career.
                        </motion.p>

                        <motion.div
                            initial={{ y: 30, opacity: 0, scale: 0.95 }}
                            animate={imageLoaded ? { y: 0, opacity: 1, scale: 1 } : {}}
                            transition={{ duration: 1.2, ease: transitionEase, delay: 1.1 }}
                        >
                            <button className="group relative px-10 py-5 bg-white rounded-full overflow-hidden transition-all duration-500 hover:scale-[1.03] active:scale-[0.97]">
                                <div className="absolute inset-0 bg-purple-100 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                                <span className="relative z-10 text-[13px] font-sans font-bold tracking-[0.25em] uppercase text-[#0c0c12]">
                                    Start Your Journey
                                </span>
                            </button>
                        </motion.div>
                    </div>
                </motion.div>
            </div>

            {/* SCROLL INDICATOR */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={imageLoaded ? { opacity: 1 } : {}}
                transition={{ duration: 2, delay: 2.2 }}
                className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-4 z-30"
            >
                <span className="text-[10px] uppercase font-sans tracking-[0.4em] text-white/40">Scroll</span>
                <div className="w-px h-24 bg-white/10 relative overflow-hidden">
                    <motion.div
                        animate={{ y: [-96, 96] }}
                        transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                        className="absolute top-0 left-0 w-full h-[30%] bg-gradient-to-b from-transparent via-white to-transparent"
                    />
                </div>
            </motion.div>

            {/* REVEAL GRADIENT REMOVED */}
        </section>
    );
}