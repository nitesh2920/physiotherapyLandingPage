"use client";

import { motion } from "framer-motion";
import { Container } from "@/components/ui/Container";
import Image from "next/image";
import { ArrowRight } from "lucide-react";

export function Hero() {
    return (
        <section className="relative bg-background pt-32 pb-0 lg:pb-0 overflow-hidden">
            <Container>
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">

                    {/* Left Column: Arch Image */}
                    <div className="relative order-1 lg:order-1 flex justify-center lg:justify-start">
                        <motion.div
                            className="relative w-full lg:w-[90%] aspect-[3/4] overflow-hidden rounded-t-full rounded-b-none"
                            initial={{ opacity: 0, y: 50 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: "-100px" }}
                            transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
                        >
                            <Image
                                src="https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80"
                                alt="Dr. Maya Reynolds Office - Santa Monica"
                                fill
                                className="object-cover"
                                priority
                                sizes="(max-width: 768px) 100vw, 50vw"
                            />
                        </motion.div>
                    </div>

                    {/* Right Column: Content */}
                    <div className="text-center lg:text-left order-2 lg:order-2 flex flex-col items-center justify-center lg:pl-10 pb-12 lg:pb-0">
                        <motion.h1
                            className="text-4xl md:text-6xl lg:text-[4.5rem] leading-[1.1] font-serif font-medium text-foreground mb-6 tracking-tight"
                            initial={{ opacity: 0, y: 50 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: "-100px" }}
                            transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
                        >
                            Find Calm & Resilience: <br className="hidden lg:block" />
                            Clinical Psychology in Santa Monica
                        </motion.h1>

                        <motion.div
                            initial={{ opacity: 0, y: 50 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: "-100px" }}
                            transition={{ duration: 1, ease: "easeOut", delay: 0.4 }}
                            className="flex flex-col items-center w-full"
                        >
                            <p className="text-lg md:text-xl font-sans text-foreground/80 mb-10 tracking-wide text-center max-w-2xl">
                                Evidence-based relief for anxiety, trauma, and burnout. A grounded space to heal for high-achievers.
                            </p>

                            <button className="cursor-pointer group relative px-8 py-3 bg-accent text-white hover:bg-accent/90 transition-all duration-300 ease-out text-xs uppercase tracking-[0.1em] flex items-center gap-3 font-medium rounded-full">
                                Book a Free Consultation
                                <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
                            </button>
                        </motion.div>
                    </div>

                </div>
            </Container>
        </section>
    );
}
