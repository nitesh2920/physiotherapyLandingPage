"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Container } from "@/components/ui/Container";

const backgroundItems = [
    {
        title: "Education",
        content: [
            "Euphorbia dianthus alchemilla muscari lavandula anthurium artemesia false artemesia moluccella gladiolus cirsium trollius anthurium prunus delphinium achillea."

        ]
    },
    {
        title: "Licensure",
        content: [
            "Euphorbia dianthus alchemilla muscari lavandula anthurium artemesia false artemesia moluccella gladiolus cirsium trollius anthurium prunus delphinium achillea."

        ]
    },
    {
        title: "Certifications",
        content: [
            "Euphorbia dianthus alchemilla muscari lavandula anthurium artemesia false artemesia moluccella gladiolus cirsium trollius anthurium prunus delphinium achillea."

        ]
    }
];

export function ProfessionalBackground() {
    const [openIndex, setOpenIndex] = useState<number | null>(null);

    return (
        <section className="bg-[#E5E0DA] py-24 lg:py-32">
            <Container>
                <div className="max-w-3xl mx-auto">
                    <motion.h2
                        className="text-4xl md:text-5xl font-sans font-semibold text-[#1a2e22] text-center mb-16"
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                    >
                        My Professional Background
                    </motion.h2>

                    <div className="space-y-0 border-t-2 border-[#1a2e22]">
                        {backgroundItems.map((item, index) => (
                            <motion.div
                                key={index}
                                className={`border-b border-[#1a2e22] `}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.8, delay: index * 0.1 }}
                            >
                                <button
                                    onClick={() => setOpenIndex(openIndex === index ? null : index)}
                                    className="w-full py-6 cursor-pointer flex items-center justify-between text-left group px-4"
                                >
                                    <span className="text-xl md:text-2xl text-[#1a2e22] font-medium">
                                        {item.title}
                                    </span>
                                    <div className="relative w-3 h-3 shrink-0 flex items-center justify-center">
                                        <span className="absolute w-full h-px bg-[#1a2e22]" />
                                        <motion.span
                                            className="absolute h-full w-px bg-[#1a2e22]"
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
                                                        <p key={i} className="text-[#1a2e22]/80 leading-relaxed text-lg">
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
