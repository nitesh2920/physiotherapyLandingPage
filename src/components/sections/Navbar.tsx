"use client";

import { useState } from "react";
import { useScroll, useMotionValueEvent, motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { cn } from "@/lib/utils";
import Link from "next/link";

const navLinks = [
    { href: "/blog", label: "Blog" },
    { href: "/contact", label: "Contact" },
];

export function Navbar() {
    const { scrollY } = useScroll();
    const [scrolled, setScrolled] = useState(false);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const [visible, setVisible] = useState(true);
    const [lastScrollY, setLastScrollY] = useState(0);

    useMotionValueEvent(scrollY, "change", (latest) => {
        const currentScrollY = latest;

        // Determine if scrolled significantly
        setScrolled(currentScrollY > 20);

        // Determine visibility direction
        if (currentScrollY > lastScrollY && currentScrollY > 100) {
            // Scrolling down and past threshold -> hide
            setVisible(false);
        } else {
            // Scrolling up -> show
            setVisible(true);
        }

        setLastScrollY(currentScrollY);
    });

    return (
        <motion.header
            className={cn(
                "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
                // If visible: show. If not: translate -100% (hide upwards)
                // If scrolled and visible: add background (cream/white)
                // If at top: transparent
                visible ? "translate-y-0" : "-translate-y-full",
                scrolled ? "py-4 bg-[#F9F6F0]/90 backdrop-blur-md shadow-sm" : "py-8 bg-transparent"
            )}
            initial={{ y: -100 }}
            animate={{ y: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
        >
            <Container className="flex items-center justify-between">
                {/* Logo */}
                <Link href="/" className="text-3xl md:text-3xl font-sans font-medium hover:opacity-80 transition-opacity tracking-tight text-[#1a2e22]">
                    Lilac Template
                </Link>

                {/* Desktop Nav */}
                <nav className="hidden md:flex items-center gap-12">
                    {navLinks.map((link) => (
                        <Link
                            key={link.label}
                            href={link.href}
                            className="text-lg font-sans text-[#1a2e22]/90 hover:text-[#1a2e22] transition-colors"
                        >
                            {link.label}
                        </Link>
                    ))}
                </nav>

                {/* Mobile Toggle */}
                <button
                    className="md:hidden p-2 -mr-2 text-[#1a2e22]"
                    onClick={() => setMobileMenuOpen(true)}
                    aria-label="Open menu"
                >
                    <Menu size={32} strokeWidth={1} />
                </button>
            </Container>

            {/* Mobile Menu Overlay */}
            <AnimatePresence>
                {mobileMenuOpen && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 z-50 bg-[#F9F6F0] flex flex-col"
                    >
                        <Container className="flex items-center justify-between py-8">
                            <Link href="/" className="text-3xl font-sans font-medium text-[#1a2e22]" onClick={() => setMobileMenuOpen(false)}>
                                Lilac Template
                            </Link>
                            <button
                                className="p-2 -mr-2 text-[#1a2e22]"
                                onClick={() => setMobileMenuOpen(false)}
                                aria-label="Close menu"
                            >
                                <X size={32} strokeWidth={1} />
                            </button>
                        </Container>

                        <nav className="flex-1 flex flex-col items-center justify-center gap-10 p-8">
                            {navLinks.map((link, i) => (
                                <motion.div
                                    key={link.label}
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: 0.1 + i * 0.1 }}
                                >
                                    <Link
                                        href={link.href}
                                        className="text-4xl font-sans font-light text-[#1a2e22] hover:text-[#1a2e22]/70 transition-colors"
                                        onClick={() => setMobileMenuOpen(false)}
                                    >
                                        {link.label}
                                    </Link>
                                </motion.div>
                            ))}
                        </nav>
                    </motion.div>
                )}
            </AnimatePresence>
        </motion.header>
    );
}
