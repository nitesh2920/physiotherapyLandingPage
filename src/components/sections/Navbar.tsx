"use client";

import { useState } from "react";
import { useScroll, useMotionValueEvent, motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { cn } from "@/lib/utils";
import Link from "next/link";

const navLinks = [
    { href: "#about", label: "About" },
    { href: "#services", label: "Specialties" },
    { href: "#office", label: "Our Office" },
    { href: "#faq", label: "FAQ" },
    { href: "#contact", label: "Contact" },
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
                scrolled ? "py-3 bg-background/90 backdrop-blur-md shadow-sm" : "py-5 lg:py-6 bg-transparent"
            )}
            initial={{ y: -100 }}
            animate={{ y: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
        >
            <Container className="flex items-center justify-between">
                <Link href="/" className="text-2xl md:text-3xl font-serif font-medium hover:opacity-80 transition-opacity tracking-tight text-foreground">
                    Dr. Maya Reynolds
                </Link>

                {/* Desktop Nav */}
                <nav className="hidden md:flex items-center gap-8">
                    {navLinks.map((link) => (
                        <Link
                            key={link.label}
                            href={link.href}
                            className="text-lg font-sans text-foreground/90 hover:text-foreground transition-colors"
                        >
                            {link.label}
                        </Link>
                    ))}
                </nav>

                {/* Mobile Toggle */}
                <button
                    className="md:hidden p-2 -mr-2 text-foreground"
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
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        transition={{ duration: 0.3, ease: "easeInOut" }}
                        className="fixed inset-0 z-[60] bg-[#F4F1ED] flex flex-col h-screen w-screen" // Explicit Cream Background
                    >
                        <Container className="flex items-center justify-between py-6">
                            {/* Close Button - Top Left to match some patterns or Top Right */}
                            <button
                                className="p-2 -ml-2 text-[#3E4A3D] hover:opacity-70 transition-opacity"
                                onClick={() => setMobileMenuOpen(false)}
                                aria-label="Close menu"
                            >
                                <X size={32} strokeWidth={1} />
                            </button>

                            <span className="text-lg font-serif font-medium text-[#3E4A3D]">
                                Dr. Maya Reynolds
                            </span>
                            <div className="w-8" /> {/* Spacer for balance */}
                        </Container>

                        <nav className="flex-1 flex flex-col items-center justify-center gap-8 p-8">
                            {navLinks.map((link, i) => (
                                <motion.div
                                    key={link.label}
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: 0.1 + i * 0.1 }}
                                >
                                    <Link
                                        href={link.href}
                                        className="text-3xl md:text-4xl font-serif font-medium text-[#3E4A3D] hover:text-[#C28B6A] transition-colors"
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
