"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Container } from "@/components/ui/Container";

const backgroundItems = [
    {
        title: "Education",
        content: [
            "Doctor of Psychology (PsyD) in Clinical Psychology",
            "Master of Arts in Clinical Psychology",
            "Bachelor of Arts in Psychology"
        ]
    },
    {
        title: "Licensure",
        content: [
            "Licensed Clinical Psychologist",
            "California Board of Psychology"
        ]
    },
    {
        title: "Clinical Training",
        content: [
            "Eye Movement Desensitization and Reprocessing (EMDR)",
            "Cognitive Behavioral Therapy (CBT)",
            "Mindfulness-Based Stress Reduction (MBSR)",
            "Somatic and Body-Oriented Therapy"
        ]
    }
];

export function ProfessionalBackground() {
    const [openIndex, setOpenIndex] = useState<number | null>(null);

    return (
        <section className="bg-background py-24 lg:py-32">
            <Container>
                <div className="max-w-3xl mx-auto">
                    <motion.h2
                        className="text-4xl md:text-5xl font-serif font-semibold text-foreground text-center mb-16"
                        initial={{ opacity: 0, y: 50 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: "-100px" }}
                        transition={{ duration: 0.8 }}
                    >
                        My Professional Background
                    </motion.h2>

                    <div className="space-y-0 border-t-2 border-foreground">
                        {backgroundItems.map((item, index) => (
                            <motion.div
                                key={index}
                                className={`border-b border-foreground `}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.8, delay: index * 0.1 }}
                            >
                                <button
                                    onClick={() => setOpenIndex(openIndex === index ? null : index)}
                                    className="w-full py-6 cursor-pointer flex items-center justify-between text-left group px-4 hover:bg-foreground/5 transition-colors"
                                >
                                    <span className="text-xl md:text-2xl text-foreground font-medium font-serif">
                                        {item.title}
                                    </span>
                                    <div className="relative w-3 h-3 shrink-0 flex items-center justify-center">
                                        <span className="absolute w-full h-px bg-accent" />
                                        <motion.span
                                            className="absolute h-full w-px bg-accent"
                                            animate={{ rotate: openIndex === index ? 90 : 0 }}
                                            transition={{ duration: 0.3 }}
                                        />
                                    </div>
                                </button>
                                <AnimatePresence>
                                    {openIndex === index && (
                                        <motion.div
                                            initial={{ height: 0, opacity: 0 }}
                                            animate={{ height: "auto", opacity: 1 }}
                                            exit={{ height: 0, opacity: 0 }}
                                            transition={{ duration: 0.3, ease: "easeInOut" }}
                                            className="overflow-hidden"
                                        >
                                            <div className="px-4 pb-8 pt-4">
                                                <div className="max-w-lg mx-auto text-left">
                                                    {item.content.map((line, i) => (
                                                        <p key={i} className="text-foreground/80 leading-relaxed text-lg font-sans">
                                                            {line}
                                                        </p>
                                                    ))}
                                                </div>
                                            </div>
                                        </motion.div>
                                    )}
                                </AnimatePresence>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </Container>
        </section>
    );
}
