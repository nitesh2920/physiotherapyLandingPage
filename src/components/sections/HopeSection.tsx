"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import Link from "next/link";

export function HopeSection() {
    return (
        <section className="bg-[#D8D5DB] text-[#1a2e22]">
            <div className="grid grid-cols-1 lg:grid-cols-2 min-h-[85vh]">
                {/* Left Column: Image */}
                <div className="relative h-[60vh] lg:h-auto w-full">
                    <Image
                        src="https://images.squarespace-cdn.com/content/v1/65d10c6adcfabe1819ed4e07/a77b422e-33ac-47b2-825f-293d33884041/valeriia-miller-5jR4rAMs5tk-unsplash+%281%29.jpg?format=2500w"
                        alt="Woman looking up with hope"
                        fill
                        className="object-cover"
                        sizes="(max-width: 768px) 100vw, 50vw"
                        priority
                    />
                </div>

                {/* Right Column: Text Content */}
                <div className="flex flex-col justify-between bg-[#D8D5DB]">
                    <div className="flex-1 flex flex-col justify-center px-8 md:px-16 lg:px-24 py-20 lg:py-24">
                        <motion.h2
                            className="text-4xl md:text-5xl lg:text-[3.5rem] leading-[1.1] font-sans font-medium mb-8"
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.8 }}
                        >
                            You don’t have to do this all <span className="italic font-serif">alone</span>.
                        </motion.h2>

                        <motion.p
                            className="text-lg md:text-xl font-medium mb-8"
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.8, delay: 0.2 }}
                        >
                            If you are facing any of these, there’s hope:
                        </motion.p>

                        <motion.ul
                            className="space-y-4 mb-12 list-disc pl-5 marker:text-[#1a2e22]"
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.8, delay: 0.4 }}
                        >
                            {[
                                "Persistent feelings of sadness or hopelessness",
                                "Trouble focusing or making decisions",
                                "Difficulty maintaining relationships",
                                "Feeling constantly exhausted or unmotivated",
                                "A pervasive sense of being overwhelmed"
                            ].map((item, index) => (
                                <li key={index} className="text-base md:text-lg pl-2">
                                    {item}
                                </li>
                            ))}
                        </motion.ul>

                        <motion.p
                            className="text-base md:text-lg leading-relaxed"
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.8, delay: 0.6 }}
                        >
                            With empathy and guidance, we'll work together to navigate the challenges life throws your way.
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
                            className="group block w-full py-8 text-center text-xs uppercase tracking-[0.2em] font-bold text-[#1a2e22] bg-transparent hover:bg-[#1a2e22] hover:text-[#F9F6F0] transition-colors duration-500 ease-out border-t border-[#1a2e22]/20"
                        >
                            <span className="flex items-center justify-center gap-3">
                                Get in Touch
                                <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
                            </span>
                        </Link>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
