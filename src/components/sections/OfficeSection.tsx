"use client";

import { motion } from "framer-motion";
import { Container } from "@/components/ui/Container";
import Image from "next/image";

export function OfficeSection() {
    return (
        <section id="office" className="bg-muted py-24 lg:py-32">
            <Container>
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24 items-center">
                    {/* Left Column: Text Content */}
                    <div className="order-2 lg:order-1">
                        <motion.span
                            className="block text-accent text-xs font-bold uppercase tracking-[0.2em] mb-6"
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: "-100px" }}
                            transition={{ duration: 0.8 }}
                        >
                            Our Office
                        </motion.span>

                        <motion.h2
                            className="text-4xl md:text-5xl font-serif font-medium text-foreground mb-8"
                            initial={{ opacity: 0, y: 50 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: "-100px" }}
                            transition={{ duration: 0.8, delay: 0.1 }}
                        >
                            A sanctuary for healing in Santa Monica.
                        </motion.h2>

                        <motion.div
                            className="space-y-6 text-foreground/80 text-lg font-sans leading-relaxed"
                            initial={{ opacity: 0, y: 50 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: "-100px" }}
                            transition={{ duration: 0.8, delay: 0.2 }}
                        >
                            <p>
                                My office is designed to be a safe container for your work—a place where you can drop your guard and speak freely. Tucked away from the bustle of the city, it offers privacy, comfort, and a sense of calm from the moment you step inside.
                            </p>
                            <p>
                                Natural light, organic textures, and a quiet atmosphere create a grounded environment that supports deep reflection and nervous system regulation.
                            </p>
                            <div className="pt-4 border-l-2 border-accent pl-6 mt-8">
                                <p className="italic text-foreground font-serif text-xl">
                                    "I want you to feel exhaled the moment you walk through the door."
                                </p>
                            </div>
                        </motion.div>

                        <motion.div
                            className="mt-12 grid grid-cols-2 gap-8 text-sm font-sans uppercase tracking-widest text-foreground/60"
                            initial={{ opacity: 0 }}
                            whileInView={{ opacity: 1 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.8, delay: 0.4 }}
                        >
                            <div className="flex items-center gap-3">
                                <span className="w-2 h-2 rounded-full bg-accent" />
                                In-Person Sessions
                            </div>
                            <div className="flex items-center gap-3">
                                <span className="w-2 h-2 rounded-full bg-accent" />
                                Private Waiting Room
                            </div>
                        </motion.div>
                    </div>

                    {/* Right Column: Image Gallery */}
                    <div className="order-1 lg:order-2 grid grid-cols-2 gap-4">
                        <motion.div
                            className="relative aspect-[3/4] rounded-t-full overflow-hidden mt-12"
                            initial={{ opacity: 0, y: 50 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: "-100px" }}
                            transition={{ duration: 1.2 }}
                        >
                            <Image
                                src="/office1.jpeg"
                                alt="Therapy office seating area"
                                fill
                                className="object-cover"
                                sizes="(max-width: 768px) 50vw, 25vw"
                            />
                        </motion.div>
                        <motion.div
                            className="relative aspect-[3/4] rounded-b-full overflow-hidden mb-12"
                            initial={{ opacity: 0, y: 50 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: "-100px" }}
                            transition={{ duration: 1.2, delay: 0.2 }}
                        >
                            <Image
                                src="/office2.jpeg"
                                alt="Calm office details"
                                fill
                                className="object-cover"
                                sizes="(max-width: 768px) 50vw, 25vw"
                            />
                        </motion.div>
                    </div>
                </div>
            </Container>
        </section>
    );
}
