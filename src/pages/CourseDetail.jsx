import React, { useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { courses } from "../data/courses";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const CourseDetail = () => {
    const { courseId } = useParams();
    const course = courses.find((c) => c.id === courseId);

    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    if (!course) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-[#fdfbfe]">
                <div className="text-center">
                    <h1 className="text-4xl font-display font-semibold text-cream-900 mb-4">Course Not Found</h1>
                    <Link to="/" className="text-purple-600 hover:text-purple-700 font-medium">
                        Return to Home
                    </Link>
                </div>
            </div>
        );
    }

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.1,
            },
        },
    };

    const itemVariants = {
        hidden: { opacity: 0, y: 30 },
        visible: {
            opacity: 1,
            y: 0,
            transition: {
                duration: 0.7,
                ease: [0.22, 1, 0.36, 1],
            },
        },
    };

    return (
        <div className="bg-[#fdfbfe] min-h-screen">
            <Navbar />

            <motion.main
                initial="hidden"
                animate="visible"
                variants={containerVariants}
                className="pt-32 pb-24"
            >
                <div className="max-w-6xl mx-auto px-6 md:px-10">
                    {/* Header Section */}
                    <motion.div variants={itemVariants} className="mb-12">
                        <Link to="/" className="inline-flex items-center gap-2 text-sm font-medium text-cream-600 hover:text-purple-600 transition-colors mb-8 group">
                            <span className="group-hover:-translate-x-1 transition-transform">←</span> BACK TO COURSES
                        </Link>

                        <div className="grid lg:grid-cols-2 gap-12 items-center">
                            <div>
                                <span className="inline-block text-xs font-medium tracking-[0.2em] uppercase text-cream-700 mb-4 px-3 py-1 bg-purple-100/50 rounded-full">
                                    {course.level} • {course.duration}
                                </span>
                                <h1 className="text-4xl md:text-5xl lg:text-6xl font-display font-semibold text-cream-900 leading-tight mb-6">
                                    {course.title}
                                </h1>
                                <p className="text-xl text-cream-600 leading-relaxed italic mb-8">
                                    {course.description}
                                </p>
                                <div className="flex flex-wrap gap-10">
                                    <div>
                                        <p className="text-xs uppercase tracking-widest text-cream-500 mb-1">INSTRUCTOR</p>
                                        <p className="text-lg font-medium text-cream-900">{course.instructor}</p>
                                    </div>
                                    <div>
                                        <p className="text-xs uppercase tracking-widest text-cream-500 mb-1">INVESTMENT</p>
                                        <p className="text-lg font-medium text-cream-900">{course.price}</p>
                                    </div>
                                </div>
                            </div>
                            <div className="relative aspect-[4/3] rounded-[2rem] overflow-hidden shadow-2xl shadow-purple-900/10 border border-purple-100/50">
                                <img
                                    src={course.image}
                                    alt={course.title}
                                    className="w-full h-full object-cover"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-purple-900/40 to-transparent" />
                            </div>
                        </div>
                    </motion.div>

                    <div className="grid lg:grid-cols-3 gap-16 mt-20">
                        {/* Learning Objectives & outcomes */}
                        <div className="lg:col-span-2 space-y-16">
                            <motion.section variants={itemVariants}>
                                <h2 className="text-2xl font-display font-semibold text-cream-900 mb-8 flex items-center gap-4">
                                    <span className="w-8 h-[2px] bg-purple-300" />
                                    What You'll Learn
                                </h2>
                                <ul className="grid md:grid-cols-2 gap-6">
                                    {course.learningObjectives.map((obj, i) => (
                                        <li key={i} className="flex gap-4 p-5 bg-white rounded-2xl border border-purple-50 hover:border-purple-200 transition-colors shadow-sm">
                                            <span className="flex-shrink-0 w-6 h-6 rounded-full bg-purple-100 flex items-center justify-center text-purple-600 text-xs font-bold">
                                                {i + 1}
                                            </span>
                                            <p className="text-cream-700 leading-relaxed font-medium">
                                                {obj}
                                            </p>
                                        </li>
                                    ))}
                                </ul>
                            </motion.section>

                            <motion.section variants={itemVariants}>
                                <h2 className="text-2xl font-display font-semibold text-cream-900 mb-8 flex items-center gap-4">
                                    <span className="w-8 h-[2px] bg-purple-300" />
                                    Career outcomes
                                </h2>
                                <div className="p-8 bg-purple-50/50 rounded-[2rem] border border-purple-100">
                                    <p className="text-lg text-cream-700 leading-relaxed italic">
                                        "{course.outcomes}"
                                    </p>
                                </div>
                            </motion.section>

                            <motion.section variants={itemVariants}>
                                <h2 className="text-2xl font-display font-semibold text-cream-900 mb-8 flex items-center gap-4">
                                    <span className="w-8 h-[2px] bg-purple-300" />
                                    The Curriculum
                                </h2>
                                <div className="space-y-4">
                                    {course.curriculum.map((item, i) => (
                                        <div
                                            key={i}
                                            className="group flex items-center justify-between p-6 bg-white rounded-2xl border border-purple-50 hover:bg-purple-600 transition-all duration-300"
                                        >
                                            <div className="flex items-center gap-6">
                                                <span className="text-xs font-bold uppercase tracking-widest text-purple-400 group-hover:text-purple-200">
                                                    Week {item.week}
                                                </span>
                                                <h3 className="text-lg font-medium text-cream-900 group-hover:text-white transition-colors">
                                                    {item.topic}
                                                </h3>
                                            </div>
                                            <svg className="w-5 h-5 text-purple-300 group-hover:text-white transform group-hover:translate-x-1 transition-all" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                                            </svg>
                                        </div>
                                    ))}
                                </div>
                            </motion.section>
                        </div>

                        {/* Sidebar / CTA */}
                        <div className="lg:col-span-1">
                            <motion.div
                                variants={itemVariants}
                                className="sticky top-32 p-10 bg-cream-900 rounded-[2.5rem] text-white shadow-2xl shadow-purple-900/20 overflow-hidden"
                            >
                                <div className="absolute top-0 right-0 w-32 h-32 bg-purple-600/20 blur-3xl rounded-full" />
                                <div className="absolute bottom-0 left-0 w-24 h-24 bg-purple-400/10 blur-2xl rounded-full" />

                                <div className="relative">
                                    <h3 className="text-2xl font-display font-semibold mb-2">Enroll Now</h3>
                                    <p className="text-purple-200 mb-8 text-sm">Secure your spot for the next intake starting in April 2026.</p>

                                    <div className="space-y-6 mb-10">
                                        <div className="flex justify-between items-end border-b border-white/10 pb-4">
                                            <span className="text-cream-200 text-sm">One-time payment</span>
                                            <span className="text-3xl font-semibold">{course.price}</span>
                                        </div>
                                        <ul className="space-y-3">
                                            {["Full lifetime access", "Certificate of completion", "Direct instructor support", "Exclusive community access"].map((feature, i) => (
                                                <li key={i} className="flex items-center gap-3 text-sm text-cream-100">
                                                    <svg className="w-4 h-4 text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                                                    </svg>
                                                    {feature}
                                                </li>
                                            ))}
                                        </ul>
                                    </div>

                                    <button className="w-full py-5 bg-purple-600 hover:bg-purple-500 rounded-2xl font-semibold text-lg transition-all active:scale-95 shadow-lg shadow-purple-600/20">
                                        Enroll in Course
                                    </button>
                                    <p className="text-center text-xs text-cream-400 mt-6 italic">
                                        30-day money-back guarantee. No questions asked.
                                    </p>
                                </div>
                            </motion.div>
                        </div>
                    </div>
                </div>
            </motion.main>

            <Footer />
        </div>
    );
};

export default CourseDetail;
