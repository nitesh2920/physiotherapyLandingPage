"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import Link from "next/link";

export function HopeSection() {
    return (
        <section className="bg-muted text-foreground">
            <div className="grid grid-cols-1 lg:grid-cols-2 min-h-[85vh]">
                {/* Left Column: Image */}
                <div className="relative h-[60vh] lg:h-auto w-full group cursor-help">
                    <Image
                        src="https://images.unsplash.com/photo-1523712999610-f77fbcfc3843?auto=format&fit=crop&q=80"
                        alt="Balanced stones in nature"
                        fill
                        className="object-cover transition-transform duration-700 group-hover:scale-105"
                        sizes="(max-width: 768px) 100vw, 50vw"
                        priority
                    />

                    {/* Symbolic Tooltip */}
                    <div className="absolute inset-0 bg-foreground/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center">
                        <div className="bg-background/95 backdrop-blur-md px-6 py-4 shadow-xl border border-foreground/10 transform translate-y-8 group-hover:translate-y-0 transition-transform duration-500 max-w-xs text-center">
                            <p className="text-accent text-[10px] font-bold tracking-widest uppercase mb-1">
                                Why this image?
                            </p>
                            <p className="text-foreground text-xs md:text-sm font-serif italic">
                                "Stacking stones symbolizes the balance, stability, and patience we cultivate in our work together."
                            </p>
                        </div>
                    </div>
                </div>

                {/* Right Column: Text Content */}
                <div className="flex flex-col justify-between bg-muted">
                    <div className="flex-1 flex flex-col justify-center px-8 md:px-16 lg:px-24 py-20 lg:py-24">
                        <motion.h2
                            className="text-4xl md:text-5xl lg:text-[3.5rem] leading-[1.1] font-serif font-medium mb-8"
                            initial={{ opacity: 0, y: 50 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: "-100px" }}
                            transition={{ duration: 0.8 }}
                        >
                            You don’t have to do this all <span className="italic font-serif">alone</span>.
                        </motion.h2>

                        <motion.p
                            className="text-lg md:text-xl font-sans font-medium mb-8 text-foreground/90"
                            initial={{ opacity: 0, y: 50 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: "-100px" }}
                            transition={{ duration: 0.8, delay: 0.2 }}
                        >
                            If you are facing any of these, there’s hope:
                        </motion.p>

                        <motion.ul
                            className="space-y-4 mb-12 list-disc pl-5 marker:text-accent font-sans"
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.8, delay: 0.4 }}
                        >
                            {[
                                "Persistent worry or panic attacks",
                                "Feeling disconnected or 'numb'",
                                "Difficulty sleeping or relaxing",
                                "Replaying past events",
                                "Feeling overwhelmed by daily tasks"
                            ].map((item, index) => (
                                <li key={index} className="text-base md:text-lg pl-2">
                                    {item}
                                </li>
                            ))}
                        </motion.ul>

                        <motion.p
                            className="text-base md:text-lg leading-relaxed font-sans text-foreground/80"
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.8, delay: 0.6 }}
                        >
                            Together, we can create a space where you feel safe enough to slow down and heal.
                        </motion.p>
                    </div>

                    {/* Bottom CTA */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8, delay: 0.4 }}
                        className="w-full mt-auto"
                    >
                        <Link
                            href="/contact"
                            className="group block w-full py-8 text-center text-xs uppercase tracking-[0.2em] font-bold text-accent bg-transparent hover:bg-accent hover:text-white transition-colors duration-500 ease-out border-t border-foreground/20"
                        >
                            <span className="flex items-center justify-center gap-3">
                                Begin Therapy
                                <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
                            </span>
                        </Link>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
