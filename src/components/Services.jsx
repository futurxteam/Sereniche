import React from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";

const services = [
    {
        id: "intro-psychology",
        title: "Introduction to Psychology",
        description:
            "Learn the core principles of human behavior, cognition, and emotion through structured lessons and real-world examples.",
        icon: (
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
            </svg>
        ),
    },
    {
        id: "counseling-foundations",
        title: "Counseling & Therapy Foundations",
        description:
            "Understand the essential techniques used in counseling, including communication, empathy, and client support strategies.",
        icon: (
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
            </svg>
        ),
    },
    {
        id: "mental-health-wellbeing",
        title: "Mental Health & Wellbeing",
        description:
            "Explore modern approaches to mental wellness, stress management, and emotional resilience.",
        icon: (
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
            </svg>
        ),
    },
];

const containerVariants = {
    hidden: {},
    visible: {
        transition: {
            staggerChildren: 0.15,
        },
    },
};

const cardVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
        opacity: 1,
        y: 0,
        transition: {
            duration: 0.7,
            ease: [0.22, 1, 0.36, 1],
        },
    },
};

export default function Services() {
    const navigate = useNavigate();

    return (
        <section id="services" className="relative py-24 md:py-32 bg-[#fdfbfe]">
            {/* Background elements */}
            <div className="absolute top-0 right-0 w-96 h-96 bg-purple-100/30 blur-[120px] rounded-full" />
            <div className="absolute bottom-0 left-0 w-72 h-72 bg-fuchsia-100/20 blur-[100px] rounded-full" />

            <div className="relative max-w-6xl mx-auto px-6 md:px-10">
                {/* Section Header */}
                <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                    viewport={{ once: true, margin: "-80px" }}
                    className="max-w-xl mb-16"
                >
                    <span className="inline-block text-xs font-medium tracking-[0.2em] uppercase text-cream-700 mb-4 transition-colors">
                        OUR COURSES
                    </span>
                    <h2 className="text-3xl md:text-4xl font-display font-semibold text-cream-900 leading-tight mb-4">
                        Explore Our Psychology Courses.
                    </h2>
                    <p className="text-cream-600 text-[16px] leading-relaxed italic">
                        Our programs are designed to help students build strong foundations in psychology, counseling, and mental wellness.
                    </p>
                </motion.div>

                {/* Cards Grid */}
                <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: "-60px" }}
                    className="grid md:grid-cols-3 gap-6"
                >
                    {services.map((service, index) => (
                        <motion.div
                            key={index}
                            variants={cardVariants}
                            whileHover={{
                                y: -10,
                                scale: 1.02,
                                transition: { duration: 0.4, ease: "easeOut" },
                            }}
                            onClick={() => navigate(`/course/${service.id}`)}
                            className="group relative bg-white rounded-3xl p-8 md:p-10 border border-purple-100/50 hover:border-purple-200 hover:shadow-2xl hover:shadow-purple-900/5 transition-all duration-500 cursor-pointer overflow-hidden"
                        >
                            {/* Card Hover Gradient */}
                            <div className="absolute inset-0 bg-gradient-to-br from-purple-50/0 to-purple-50/50 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                            {/* Icon */}
                            <div className="relative w-14 h-14 bg-cream-100 group-hover:bg-purple-600 rounded-2xl flex items-center justify-center text-cream-700 group-hover:text-white transition-all duration-500 mb-8 transform group-hover:rotate-6">
                                {service.icon}
                            </div>

                            {/* Content */}
                            <h3 className="relative text-xl font-semibold text-cream-900 mb-4 group-hover:text-purple-900 transition-colors">
                                {service.title}
                            </h3>
                            <p className="relative text-[15px] text-cream-600 leading-relaxed mb-8 group-hover:text-cream-700 transition-colors">
                                {service.description}
                            </p>

                            {/* Read More */}
                            <span className="relative inline-flex items-center gap-2 text-sm font-semibold text-cream-800 group-hover:text-purple-600 transition-colors duration-300">
                                VIEW COURSE →
                            </span>
                        </motion.div>
                    ))}
                </motion.div>
            </div>
        </section>
    );
}
