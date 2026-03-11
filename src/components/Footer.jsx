import React from "react";
import { motion } from "framer-motion";

const footerLinks = {
    Courses: ["Introduction to Psychology", "Counseling Foundations", "Mental Health & Wellbeing", "Advanced Cognition"],
    Company: ["About", "Our Team", "Careers", "Contact"],
    Resources: ["Articles", "FAQ", "Privacy Policy", "Terms"],
};

export default function Footer() {
    return (
        <footer className="bg-[#47325b] text-purple-100 pt-20 pb-10">
            <div className="max-w-6xl mx-auto px-6 md:px-10">
                <div className="grid md:grid-cols-4 gap-12 mb-16">
                    {/* Brand */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                        viewport={{ once: true }}
                    >
                        <h3 className="text-2xl font-display font-semibold text-white mb-6">
                            Sereniche Academy
                        </h3>
                        <p className="text-[15px] leading-relaxed text-purple-200/80 max-w-[240px]">
                            Expert psychological education for a professional and deeper understanding of the mind.
                        </p>
                    </motion.div>

                    {/* Link Columns */}
                    {Object.entries(footerLinks).map(([title, links], colIndex) => (
                        <motion.div
                            key={title}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6, delay: 0.1 * (colIndex + 1) }}
                            viewport={{ once: true }}
                        >
                            <h4 className="text-sm font-bold text-white mb-6 uppercase tracking-[0.2em]">
                                {title}
                            </h4>
                            <ul className="space-y-4">
                                {links.map((link) => (
                                    <li key={link}>
                                        <a
                                            href="#"
                                            className="text-[14px] text-purple-200/70 hover:text-white transition-all duration-300"
                                        >
                                            {link}
                                        </a>
                                    </li>
                                ))}
                            </ul>
                        </motion.div>
                    ))}
                </div>

                {/* Bottom Bar */}
                <div className="border-t border-purple-800/50 pt-10 flex flex-col md:flex-row items-center justify-between gap-6">
                    <p className="text-[14px] text-purple-300/60 font-medium">
                        © {new Date().getFullYear()} Sereniche Academy. All rights reserved.
                    </p>
                    <div className="flex items-center gap-8">
                        {["Twitter", "Instagram", "LinkedIn"].map((social) => (
                            <a
                                key={social}
                                href="#"
                                className="text-[14px] text-purple-300/60 hover:text-white hover:scale-110 transition-all duration-300"
                            >
                                {social}
                            </a>
                        ))}
                    </div>
                </div>
            </div>
        </footer>
    );
}
