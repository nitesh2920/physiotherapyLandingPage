"use client";

import { motion } from "framer-motion";
import { Container } from "@/components/ui/Container";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export function FulfillingLife() {
    return (
        <section className="bg-[#F9F6F0]">
            <div className="grid grid-cols-1 lg:grid-cols-2 min-h-[80vh]">

                {/* Left Column: Text Content */}
                <div className="flex flex-col justify-center px-6 md:px-12 lg:pl-20 lg:pr-12 py-20 lg:py-0">
                    <div className="max-w-xl">
                        <motion.h2
                            className="text-4xl md:text-5xl lg:text-[3.5rem] leading-tight font-sans font-medium text-[#1a2e22] mb-8"
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.8, ease: "easeOut" }}
                        >
                            Live a fulfilling life.
                        </motion.h2>

                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
                            className="flex flex-col gap-6 text-[#1a2e22] text-lg font-sans leading-relaxed"
                        >
                            <p>
                                Life can be challenging—especially when you're trying to balance your personal and professional life.
                            </p>
                            <p>
                                It's easy to feel like you're alone in facing these challenges, but I want you to know that I'm here to help.
                            </p>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0 }}
                            whileInView={{ opacity: 1 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.8, delay: 0.4 }}
                            className="mt-16 pt-8 border-t border-[#1a2e22] w-full"
                        >
                            <Link href="/contact" className="group flex items-center justify-between text-xs uppercase tracking-widest font-semibold text-[#1a2e22] hover:opacity-70 transition-opacity">
                                Get in Touch
                                <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
                            </Link>
                        </motion.div>
                    </div>
                </div>

                {/* Right Column: Image */}
                <div className="relative h-[50vh] lg:h-auto w-full">
                    <motion.div
                        className="absolute inset-0 w-full h-full"
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 1.2, delay: 0.2 }}
                    >
                        {/* Note: Using the potentially truncated link provided by user. 
                             If this fails, it will show alt text, which is acceptable for a first pass. 
                             The user can then provide the full link. */}
                        <Image
                            src="https://images.squarespace-cdn.com/content/v1/65d10c6adcfabe1819ed4e07/b4160408-27b0-466d-8860-647242d547d6/tanya-trukyr-ornZV1YJNNo-unsplash.jpg?format=2500w"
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
