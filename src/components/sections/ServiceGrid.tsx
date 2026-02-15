"use client";

import { motion } from "framer-motion";
import { Container } from "@/components/ui/Container";
import Image from "next/image";

const specialties = [
    {
        title: "Anxiety & Stress",
        description: "Quiet the constant worry and regain control. We use practical, evidence-based tools to help you lower stress and find a sense of calm in your daily life.",
        image: "https://images.unsplash.com/photo-1474418397713-7ede21d49118?auto=format&fit=crop&q=80", // Calm Water Surface
        objectPosition: "center",
        rationale: "Calm water represents the quieting of a racing mind."
    },
    {
        title: "Trauma & PTSD",
        description: "Heal the past without reliving it. Using EMDR and somatic therapies, we safely process traumatic memories so you can feel grounded in the present.",
        image: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&q=80", // Mountains/Resilience
        objectPosition: "center",
        rationale: "Mountains symbolize resilience and the strength to overcome."
    },
    {
        title: "Burnout & Perfectionism",
        description: "For high-achievers who feel empty despite their success. Learn to set boundaries, overcome perfectionism, and build a life that feels as good as it looks.",
        image: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&q=80", // Sunlight/Fields
        objectPosition: "center",
        rationale: "Open fields represent space, freedom, and new energy."
    },
];

export function ServiceGrid() {
    return (
        <section id="services" className="py-24 lg:py-32 bg-background">
            <Container>
                <div className="text-center mb-16 lg:mb-24">
                    <motion.h2
                        className="text-4xl md:text-5xl font-serif font-medium text-foreground"
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                    >
                        My Specialties
                    </motion.h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {specialties.map((item, index) => (
                        <motion.div
                            key={item.title}
                            className="flex flex-col border border-foreground p-12 bg-background items-start text-left min-h-[500px] overflow-hidden"
                            initial={{ opacity: 0, y: 50 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: "-100px" }}
                            transition={{ duration: 0.8, delay: index * 0.2 }}
                        >
                            <h3 className="text-xl font-serif font-bold text-foreground mb-6">
                                {item.title}
                            </h3>
                            <p className="text-foreground/80 text-sm leading-relaxed mb-6 font-medium font-sans">
                                {item.description}
                            </p>

                            <div className="relative w-[95%] aspect-square rounded-full overflow-hidden shrink-0 mt-auto mx-auto translate-y-2 group cursor-help">
                                <Image
                                    src={item.image}
                                    alt={item.title}
                                    fill
                                    className="object-cover transition-transform duration-700"
                                    style={{ objectPosition: item.objectPosition }}
                                    sizes="(max-width: 768px) 100vw, 33vw"
                                />

                                {/* Tooltip Overlay */}
                                <div className="absolute inset-0 bg-foreground/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                                    <div className="bg-background/95 backdrop-blur-sm px-4 py-3 shadow-lg border border-foreground/10 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300 text-center max-w-[200px]">
                                        <p className="text-accent text-[8px] font-bold tracking-widest uppercase mb-1">
                                            Why this image?
                                        </p>
                                        <p className="text-foreground text-[10px] font-serif italic leading-tight">
                                            "{item.rationale}"
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </Container>
        </section>
    );
}
