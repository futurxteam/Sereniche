import React from "react";
import { motion } from "framer-motion";
import CountUp from "react-countup";

const stats = [
    { value: 2500, suffix: "+", label: "Students Enrolled", sublabel: "across all courses" },
    { value: 98, suffix: "%", label: "Course Completion Rate", sublabel: "among active learners" },
    { value: 25, suffix: "+", label: "Expert Instructors", sublabel: "leading psychology educators" },
];

const containerVariants = {
    hidden: {},
    visible: {
        transition: {
            staggerChildren: 0.12,
        },
    },
};

const itemVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: {
        opacity: 1,
        y: 0,
        transition: {
            duration: 0.7,
            ease: [0.22, 1, 0.36, 1],
        },
    },
};

export default function Stats() {
    return (
        <section id="stats" className="relative py-24 md:py-32 bg-[#f9f6fc] overflow-hidden">
            {/* Vibrant purple glow blobs */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
                <div className="absolute top-[-10%] left-[-5%] w-[40%] h-[40%] bg-purple-200/40 rounded-full blur-[120px]" />
                <div className="absolute bottom-[-10%] right-[-5%] w-[40%] h-[40%] bg-fuchsia-200/30 rounded-full blur-[120px]" />
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[60%] h-[60%] bg-purple-50/50 rounded-full blur-[150px]" />
            </div>

            <div className="relative max-w-6xl mx-auto px-6 md:px-10">
                {/* Section Header */}
                <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                    viewport={{ once: true, margin: "-80px" }}
                    className="text-center max-w-2xl mx-auto mb-20"
                >
                    <span className="inline-block text-xs font-semibold tracking-[0.2em] uppercase text-purple-600 mb-4 bg-purple-50 px-4 py-1.5 rounded-full">
                        ACADEMY IMPACT
                    </span>
                    <h2 className="text-3xl md:text-5xl font-display font-semibold text-cream-900 leading-tight mb-6">
                        Empowering Students Through
                        <br />
                        <span className="text-purple-700 italic">Psychology Education.</span>
                    </h2>
                    <p className="text-cream-600 text-[17px] leading-relaxed max-w-lg mx-auto">
                        Our growing community of learners reflects our commitment to accessible, high-quality psychology education.
                    </p>
                </motion.div>

                {/* Stats Grid */}
                <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: "-60px" }}
                    className="grid md:grid-cols-3 gap-8 md:gap-10"
                >
                    {stats.map((stat, index) => (
                        <motion.div
                            key={index}
                            variants={itemVariants}
                            whileHover={{ scale: 1.02, transition: { duration: 0.3 } }}
                            className="relative bg-white/60 backdrop-blur-md rounded-3xl p-10 md:p-12 text-center border border-white hover:border-purple-200 hover:shadow-2xl hover:shadow-purple-900/5 transition-all duration-500 group"
                        >
                            <motion.div
                                initial={{ scale: 0.5, opacity: 0 }}
                                whileInView={{ scale: 1, opacity: 1 }}
                                transition={{ delay: 0.2 + index * 0.1, duration: 0.6, ease: "easeOut" }}
                                viewport={{ once: true }}
                            >
                                <h3 className="text-5xl md:text-6xl font-display font-bold text-cream-900 mb-3 tracking-tight">
                                    <CountUp
                                        end={stat.value}
                                        duration={3}
                                        enableScrollSpy
                                        scrollSpyOnce
                                    />
                                    <span className="text-purple-500">{stat.suffix}</span>
                                </h3>
                            </motion.div>
                            <div className="w-10 h-1 bg-purple-100 mx-auto mb-6 group-hover:w-20 group-hover:bg-purple-400 transition-all duration-500" />
                            <p className="text-[17px] font-semibold text-cream-800 tracking-wide uppercase">
                                {stat.label}
                            </p>
                            <p className="text-[14px] text-purple-400 font-medium mt-1">
                                {stat.sublabel}
                            </p>
                        </motion.div>
                    ))}
                </motion.div>
            </div>
        </section>
    );
}
