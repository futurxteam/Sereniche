import React from "react";
import { motion } from "framer-motion";

export default function CTA() {
    return (
        <section id="cta" className="relative py-24 md:py-40 bg-[#6d5189] overflow-hidden">
            {/* Background decoration */}
            <div className="absolute inset-0">
                <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-[#8260a5] rounded-full blur-[120px] opacity-60" />
                <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-[#47325b] rounded-full blur-[120px] opacity-60" />
            </div>

            {/* Clearpath background thread (reused from Hero for consistency) */}
            <svg className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none" viewBox="0 0 1000 1000" preserveAspectRatio="none">
                <path d="M0,500 C200,400 300,600 500,500 S800,400 1000,500" stroke="white" strokeWidth="2" fill="none" />
                <path d="M0,550 C200,450 300,650 500,550 S800,450 1000,550" stroke="white" strokeWidth="1" fill="none" />
            </svg>

            <div className="relative max-w-4xl mx-auto px-6 md:px-10 text-center">
                <motion.div
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
                    viewport={{ once: true, margin: "-80px" }}
                >
                    <span className="inline-block text-xs font-bold tracking-[0.3em] uppercase text-purple-200 mb-6 px-4 py-1 border border-purple-200/30 rounded-full">
                        Step Into Your Future
                    </span>

                    <h2 className="text-4xl md:text-5xl lg:text-6xl font-display font-semibold text-white leading-[1.1] mb-8">
                        Begin your journey toward
                        <br />
                        <span className="text-purple-200 italic">psychological mastery.</span>
                    </h2>

                    <p className="text-purple-100/90 text-[18px] md:text-[20px] leading-relaxed max-w-2xl mx-auto mb-12 font-light">
                        Mastering the mind is a journey of discovery. Whether you're starting fresh or advancing your skills, every course brings you closer to clinical and personal expertise.
                    </p>

                    <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
                        <motion.button
                            whileHover={{ scale: 1.05, boxShadow: "0 20px 40px rgba(0,0,0,0.2)" }}
                            whileTap={{ scale: 0.95 }}
                            className="bg-white text-[#6d5189] px-12 py-5 rounded-full text-[16px] font-bold hover:bg-purple-50 transition-all duration-300 shadow-xl"
                        >
                            Browse All Courses
                        </motion.button>

                        <motion.button
                            whileHover={{ scale: 1.03, backgroundColor: "rgba(255,255,255,0.1)" }}
                            whileTap={{ scale: 0.97 }}
                            className="text-white border border-white/30 px-10 py-5 rounded-full text-[16px] font-medium transition-all duration-300"
                        >
                            Academy Curriculum
                        </motion.button>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
