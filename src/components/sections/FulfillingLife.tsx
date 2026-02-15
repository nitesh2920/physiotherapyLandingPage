"use client";

import { motion } from "framer-motion";
import { Container } from "@/components/ui/Container";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export function FulfillingLife() {
    return (
        <section className="bg-background">
            <div className="grid grid-cols-1 lg:grid-cols-2 min-h-[80vh]">

                {/* Left Column: Text Content */}
                <div className="flex flex-col order-2 lg:order-1 justify-between bg-white/50 min-h-[inherit]">
                    <div className="flex-1 flex flex-col justify-center px-6 md:px-12 lg:pl-20 lg:pr-12 py-20 lg:pb-12">
                        <div className="max-w-xl">
                            <motion.h2
                                className="text-4xl md:text-5xl lg:text-[3.5rem] leading-tight font-serif font-medium text-foreground mb-8"
                                initial={{ opacity: 0, y: 50 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true, margin: "-100px" }}
                                transition={{ duration: 0.8, ease: "easeOut" }}
                            >
                                A grounded approach to healing.
                            </motion.h2>

                            <motion.div
                                initial={{ opacity: 0, y: 50 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true, margin: "-100px" }}
                                transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
                                className="flex flex-col gap-6 text-foreground/80 text-lg font-sans leading-relaxed"
                            >
                                <p>
                                    Therapy works best when you feel respected, understood, and actively involved. My goal is not just symptom relief, but helping you develop insight and resilience.
                                </p>
                                <p>
                                    I integrate evidence-based methods such as CBT, EMDR, and mindfulness to help you understand both the emotional and physiological sides of your experience.
                                </p>
                            </motion.div>
                        </div>
                    </div>

                    <motion.div
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8, delay: 0.4 }}
                        className="w-full"
                    >
                        <Link
                            href="/contact"
                            className="group block w-full py-8 text-center text-xs uppercase tracking-[0.2em] font-bold text-accent bg-transparent hover:bg-accent hover:text-white transition-colors duration-500 ease-out border-t border-foreground/20"
                        >
                            <span className="flex items-center justify-center gap-3">
                                Get in Touch
                                <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
                            </span>
                        </Link>
                    </motion.div>
                </div>

                {/* Right Column: Image */}
                <div className="relative h-[50vh] order-1 lg:order-2 lg:h-auto w-full">
                    <motion.div
                        className="absolute inset-0 w-full h-full"
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 1.2, delay: 0.2 }}
                    >
                        <Image
                            src="https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&q=80" // Forest Path
                            alt="Live a fulfilling life"
                            fill
                            className="object-cover"
                            sizes="(max-width: 1024px) 100vw, 50vw"
                        />
                    </motion.div>
                </div>

            </div>
        </section>
    );
}
