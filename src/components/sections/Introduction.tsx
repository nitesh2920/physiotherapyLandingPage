"use client";

import { motion } from "framer-motion";
import { Container } from "@/components/ui/Container";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export function Introduction() {
    return (
        <section className="bg-[#E5E0DA] py-24 lg:py-32 overflow-hidden">
            <Container>
                <div className="grid grid-cols-1 lg:grid-cols-[1.2fr_0.8fr] gap-12 lg:gap-24 items-center">
                    {/* Left Column: Text Content */}
                    <div className="max-w-xl order-2 lg:order-1">
                        <motion.h2
                            className="text-4xl md:text-5xl font-sans font-bold text-[#1a2e22] mb-8"
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.8 }}
                        >
                            Hi, I’m Lilac.
                        </motion.h2>

                        <motion.div
                            className="text-[#1a2e22] text-lg leading-relaxed mb-10 space-y-6"
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.8, delay: 0.2 }}
                        >
                            <p>
                                I’m committed to providing a safe and supportive environment where we can explore your thoughts, feelings, and behaviors. With empathy and guidance, we'll work together to navigate the challenges life throws your way.
                            </p>
                        </motion.div>

                        <motion.div
                            className="flex justify-center"
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.8, delay: 0.4 }}
                        >
                            <Link
                                href="/contact"
                                className="inline-flex items-center gap-3 px-8 py-4 border border-[#1a2e22] text-[#1a2e22] text-xs font-bold uppercase tracking-[0.2em] hover:bg-[#1a2e22] hover:text-[#E5E0DA] transition-colors duration-300"
                            >
                                Let's Chat
                                <ArrowRight className="w-4 h-4" />
                            </Link>
                        </motion.div>
                    </div>

                    {/* Right Column: Images */}
                    <div className="relative order-1 lg:order-2 mt-12 lg:mt-0 px-4 lg:px-0 w-[80%] md:w-[70%] lg:w-full mx-auto">
                        {/* Main Arch Image */}
                        <motion.div
                            className="relative w-full lg:w-[90%] lg:ml-auto aspect-[0.7] rounded-t-full overflow-hidden z-10"
                            initial={{ opacity: 0, scale: 0.95 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.8 }}
                        >
                            <Image
                                src="https://images.squarespace-cdn.com/content/v1/65d10c6adcfabe1819ed4e07/9a77a6f2-1c50-4582-a5c1-5ec0dc2e94e8/daiga-ellaby-Ct6LBZHaOSc-unsplash.jpg?format=2500w"
                                alt="Lilac holding flowers"
                                fill
                                className="object-cover object-[50%_35%]"
                                sizes="(max-width: 768px) 100vw, 50vw"
                            />
                        </motion.div>

                        {/* Overlapping Circle Image */}
                        <motion.div
                            className="absolute -bottom-12 -right-12 lg:-bottom-20 lg:-right-24 w-[55%] aspect-square rounded-full overflow-hidden z-20"
                            initial={{ opacity: 0, x: 20, y: 20 }}
                            whileInView={{ opacity: 1, x: 0, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.8, delay: 0.3 }}
                        >
                            <Image
                                src="https://images.squarespace-cdn.com/content/v1/65d10c6adcfabe1819ed4e07/9f889e1b-ba2b-4a6d-92e9-767dd3db67ae/lilac+template+white+lilac.jpeg?format=2500w"
                                alt="White Lilac Details"
                                fill
                                className="object-cover object-center"
                                sizes="(max-width: 768px) 50vw, 25vw"
                            />
                        </motion.div>
                    </div>
                </div>
            </Container>
        </section>
    );
}
