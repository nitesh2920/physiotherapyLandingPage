"use client";

import { motion } from "framer-motion";
import { Container } from "@/components/ui/Container";
import Image from "next/image";
import { ArrowRight } from "lucide-react";

export function Hero() {
    return (
        <section className="relative min-h-screen flex items-center bg-background pt-32 pb-20 overflow-hidden">
            <Container>
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-32 items-center">

                    {/* Left Column: Arch Image */}
                    <div className="lg:col-span-6 relative order-2 lg:order-1 flex justify-center lg:justify-start">
                        <motion.div
                            className="relative w-full lg:w-[90%] aspect-[3/4] overflow-hidden rounded-t-full rounded-b-none"
                            initial={{ opacity: 0, y: 50 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
                        >
                            <Image
                                src="https://images.squarespace-cdn.com/content/v1/65d10c6adcfabe1819ed4e07/08197a74-c045-4a19-a7c9-0f85c1032bc4/daiga-ellaby-M2P08N9zi2k-unsplash.jpg?format=2500w"
                                alt="Lilac Theme Hero Image"
                                fill
                                className="object-cover"
                                priority
                                sizes="(max-width: 768px) 100vw, 50vw"
                            />
                        </motion.div>
                    </div>

                    {/* Right Column: Content */}
                    <div className="lg:col-span-6 text-center lg:text-left order-1 lg:order-2 flex flex-col items-center lg:items-start lg:pl-0">
                        <motion.h1
                            className="text-5xl md:text-7xl lg:text-[5.5rem] leading-[1.05] font-sans font-semibold text-foreground mb-8 tracking-tight"
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
                        >
                            Live your life <br />
                            in full bloom
                        </motion.h1>

                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 1, ease: "easeOut", delay: 0.6 }}
                            className="flex flex-col items-center lg:items-start w-full"
                        >
                            <p className="text-lg md:text-xl font-sans text-foreground/90 mb-12 tracking-wide font-medium">
                                Therapy for Adults in Minneapolis, MN.
                            </p>

                            <button className="group relative px-10 py-4 border border-foreground bg-transparent hover:bg-foreground hover:text-background transition-colors duration-300 text-xs uppercase tracking-[0.2em] flex items-center gap-3 font-medium">
                                Connect with me
                                <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
                            </button>
                        </motion.div>
                    </div>

                </div>
            </Container>
        </section>
    );
}
