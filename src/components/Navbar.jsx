import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Link, useLocation } from "react-router-dom";

export default function Navbar() {
    const [scrolled, setScrolled] = useState(false);
    const [mobileOpen, setMobileOpen] = useState(false);
    const location = useLocation();
    const isDetailPage = location.pathname.startsWith("/course/");

    useEffect(() => {
        const handleScroll = () => {
            if (isDetailPage) {
                setScrolled(window.scrollY > 20);
            } else {
                // Hero section is min-h-[135vh], so we trigger the white background after that
                setScrolled(window.scrollY > window.innerHeight * 1.2);
            }
        };
        handleScroll(); // Check initial scroll
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, [isDetailPage, location.pathname]);

    const navLinks = [
        { label: "Courses", href: isDetailPage ? "/#services" : "#services" },
        { label: "About", href: isDetailPage ? "/#about" : "#about" },
        { label: "Impact", href: isDetailPage ? "/#stats" : "#stats" },
    ];

    return (
        <motion.nav
            initial={{ y: -80 }}
            animate={{ y: 0 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="fixed top-0 left-0 right-0 z-50 h-[88px]"
        >
            {/* BACKGROUND LAYER - Smoother transition than a solid border line */}
            <div
                className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${scrolled
                    ? "opacity-100 bg-white/80 backdrop-blur-xl border-b border-purple-100/30 shadow-sm"
                    : isDetailPage
                        ? "opacity-100 bg-white/50 backdrop-blur-md border-b border-white/10"
                        : "opacity-100 bg-gradient-to-b from-black/40 via-black/10 to-transparent backdrop-blur-[4px]"
                    }`}
                style={{
                    maskImage: !scrolled && !isDetailPage ? 'linear-gradient(to bottom, black 50%, transparent 100%)' : 'none',
                    WebkitMaskImage: !scrolled && !isDetailPage ? 'linear-gradient(to bottom, black 50%, transparent 100%)' : 'none'
                }}
            />

            <div className="relative z-10 max-w-6xl mx-auto h-full flex items-center justify-between px-6 md:px-10">
                {/* Logo */}
                <Link
                    to="/"
                    className="flex items-center gap-2"
                >
                    <img
                        src="/Sereniche.png"
                        alt="Sereniche Academy"
                        className={`h-10 md:h-12 w-auto transition-all duration-300 ${scrolled || isDetailPage ? "brightness-100" : "brightness-0 invert opacity-90"}`}
                    />
                </Link>

                {/* Desktop Navigation */}
                <div className="hidden md:flex items-center gap-8">
                    {navLinks.map((link, i) => (
                        link.href.startsWith("/") ? (
                            <Link
                                key={link.label}
                                to={link.href}
                                className={`text-[15px] transition-colors relative after:absolute after:bottom-[-5px] after:left-0 after:w-0 after:h-[1px] after:transition-all after:duration-300 hover:after:w-full ${scrolled || isDetailPage
                                    ? "text-cream-700 hover:text-cream-900 after:bg-cream-900"
                                    : "text-white/90 hover:text-white after:bg-white"}`}
                            >
                                {link.label}
                            </Link>
                        ) : (
                            <motion.a
                                key={link.label}
                                href={link.href}
                                initial={{ opacity: 0, y: -10 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.25 + i * 0.1 }}
                                className={`text-[15px] transition-colors relative after:absolute after:bottom-[-5px] after:left-0 after:w-0 after:h-[1px] after:transition-all after:duration-300 hover:after:w-full ${scrolled || isDetailPage
                                    ? "text-cream-700 hover:text-cream-900 after:bg-cream-900"
                                    : "text-white/90 hover:text-white after:bg-white"}`}
                            >
                                {link.label}
                            </motion.a>
                        )
                    ))}

                    {/* CTA Button */}
                    <a
                        href={isDetailPage ? "/#cta" : "#cta"}
                        className={`${scrolled || isDetailPage
                            ? "bg-cream-800 text-cream-50 hover:bg-cream-900"
                            : "bg-white/20 backdrop-blur-md text-white border border-white/30 hover:bg-white/30"
                            } px-6 py-2.5 rounded-full text-[14px] font-medium tracking-wide transition-all`}
                    >
                        Join Academy
                    </a>
                </div>

                {/* Mobile Menu Button */}
                <button
                    onClick={() => setMobileOpen(!mobileOpen)}
                    className="md:hidden flex flex-col gap-[5px] p-2 relative z-50"
                    aria-label="Toggle menu"
                >
                    <motion.span
                        animate={mobileOpen ? { rotate: 45, y: 7 } : { rotate: 0, y: 0 }}
                        className={`w-5 h-[2px] block origin-center transition-colors ${scrolled || mobileOpen || isDetailPage ? "bg-cream-900" : "bg-white"}`}
                    />
                    <motion.span
                        animate={mobileOpen ? { opacity: 0 } : { opacity: 1 }}
                        className={`w-5 h-[2px] block transition-colors ${scrolled || mobileOpen || isDetailPage ? "bg-cream-900" : "bg-white"}`}
                    />
                    <motion.span
                        animate={mobileOpen ? { rotate: -45, y: -7 } : { rotate: 0, y: 0 }}
                        className={`w-5 h-[2px] block origin-center transition-colors ${scrolled || mobileOpen || isDetailPage ? "bg-cream-900" : "bg-white"}`}
                    />
                </button>
            </div>

            {/* Mobile Menu */}
            <AnimatePresence>
                {mobileOpen && (
                    <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.35 }}
                        className="md:hidden overflow-hidden bg-white/95 backdrop-blur-2xl border-t border-purple-100"
                    >
                        <div className="px-6 py-8 flex flex-col gap-6">
                            {navLinks.map((link) => (
                                link.href.startsWith("/") ? (
                                    <Link
                                        key={link.label}
                                        to={link.href}
                                        onClick={() => setMobileOpen(false)}
                                        className="text-lg font-medium text-cream-700 hover:text-purple-600 transition-colors"
                                    >
                                        {link.label}
                                    </Link>
                                ) : (
                                    <a
                                        key={link.label}
                                        href={link.href}
                                        onClick={() => setMobileOpen(false)}
                                        className="text-lg font-medium text-cream-700 hover:text-purple-600 transition-colors"
                                    >
                                        {link.label}
                                    </a>
                                )
                            ))}

                            <a
                                href={isDetailPage ? "/#cta" : "#cta"}
                                onClick={() => setMobileOpen(false)}
                                className="bg-[#6d5189] text-white px-6 py-4 rounded-full text-center text-sm font-bold shadow-lg shadow-purple-900/10"
                            >
                                Join Academy
                            </a>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </motion.nav>
    );
}
