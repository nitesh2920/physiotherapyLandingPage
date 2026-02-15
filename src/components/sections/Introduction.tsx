"use client";

import { motion } from "framer-motion";
import { Container } from "@/components/ui/Container";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export function Introduction() {
    return (
        <section id="about" className="bg-foreground/5 py-24 lg:py-32 overflow-hidden">
            <Container>
                <div className="grid grid-cols-1 lg:grid-cols-[1.2fr_0.8fr] gap-12 lg:gap-24 items-center">
                    {/* Left Column: Text Content */}
                    <div className="max-w-xl order-2 lg:order-1">
                        <motion.h2
                            className="text-3xl md:text-5xl font-serif font-medium text-foreground mb-8"
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.8 }}
                        >
                            About Dr. Maya
                        </motion.h2>

                        <motion.div
                            className="text-foreground/80 text-lg leading-relaxed mb-10 space-y-6 font-sans"
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.8, delay: 0.2 }}
                        >
                            <p>
                                I’m Dr. Maya Reynolds, a licensed clinical psychologist (PsyD) in Santa Monica, California. I specialize in helping adults navigate anxiety, trauma, and the pressure to be perfect.
                            </p>
                            <p>
                                Many of my clients are high-achieving professionals who look successful on the outside but feel exhausted, stuck, or emotionally overwhelmed on the inside.
                            </p>
                            <p>
                                My approach is warm, active, and grounded in science. I integrate <strong>Cognitive Behavioral Therapy (CBT)</strong>, <strong>EMDR</strong>, and <strong>Mindfulness</strong> to help you understand your patterns and make lasting changes.
                            </p>
                        </motion.div>

                        <motion.div
                            className="flex justify-start"
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.8, delay: 0.4 }}
                        >
                            <Link
                                href="/about"
                                className="inline-flex items-center gap-3 px-8 py-3 bg-transparent border border-accent text-accent text-xs font-bold uppercase tracking-[0.15em] hover:bg-accent hover:text-white transition-colors duration-300"
                            >
                                More about me
                                <ArrowRight className="w-4 h-4" />
                            </Link>
                        </motion.div>
                    </div>

                    {/* Right Column: Images */}
                    <div className="relative order-1 lg:order-2 mt-12 lg:mt-0 px-4 lg:px-0 w-[80%] md:w-[70%] lg:w-full mx-auto">
                        {/* Main Arch Image */}
                        <motion.div
                            className="relative w-full lg:w-[90%] lg:ml-auto aspect-[0.7] rounded-t-full overflow-hidden z-10"
                            initial={{ opacity: 0, y: 50 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: "-100px" }}
                            transition={{ duration: 0.8 }}
                        >
                            <Image
                                src="/Dr. Maya Reynolds.png"
                                alt="Dr. Maya Reynolds"
                                fill
                                className="object-cover object-top"
                                sizes="(max-width: 768px) 100vw, 50vw"
                            />
                        </motion.div>

                        <motion.div
                            className="absolute -bottom-12 -right-12 lg:-bottom-20 lg:-right-24 w-[55%] aspect-square rounded-full overflow-hidden z-20 border-4 border-background group cursor-help"
                            initial={{ opacity: 0, x: 20, y: 50 }}
                            whileInView={{ opacity: 1, x: 0, y: 0 }}
                            viewport={{ once: true, margin: "-100px" }}
                            transition={{ duration: 0.8, delay: 0.3 }}
                        >
                            <Image
                                src="https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80" // Office Detail
                                alt="Therapy Office Detail"
                                fill
                                className="object-cover object-center"
                                sizes="(max-width: 768px) 50vw, 25vw"
                            />

                            {/* Tooltip Overlay */}
                            <div className="absolute inset-0 bg-foreground/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                                <div className="bg-background/95 backdrop-blur-sm px-4 py-3 shadow-lg border border-foreground/10 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300 text-center max-w-[150px]">
                                    <p className="text-accent text-[8px] font-bold tracking-widest uppercase mb-1">
                                        The Space
                                    </p>
                                    <p className="text-foreground text-[10px] font-serif italic leading-tight">
                                        "Designed for safety and nervous system regulation."
                                    </p>
                                </div>
                            </div>
                        </motion.div>
                    </div>
                </div>
            </Container>
        </section>
    );
}
