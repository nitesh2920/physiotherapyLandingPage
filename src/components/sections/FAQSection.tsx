"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Container } from "@/components/ui/Container";
import Image from "next/image";
import { Plus } from "lucide-react";

const faqs = [
    {
        question: "Do you take insurance?",
        answer: "answer goes here"
    },
    {
        question: "What are your rates?",
        answer: "answer goes here"
    },
    {
        question: "Do you have any openings?",
        answer: "answer goes here"
    }
];

export function FAQSection() {
    const [openIndex, setOpenIndex] = useState<number | null>(null);

    return (
        <section className="bg-[#F9F6F0] py-24 lg:py-32">
            <Container>
                <div className="grid grid-cols-1 lg:grid-cols-[0.8fr_1.2fr] gap-12 lg:gap-24 items-start">
                    {/* Left Column: Image */}
                    <div className="relative">
                        <motion.div
                            className="relative w-full max-w-md mx-auto lg:mx-0 aspect-2/3 rounded-t-full overflow-hidden"
                            initial={{ opacity: 0, scale: 0.95 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.8 }}
                        >
                            <Image
                                src="https://images.squarespace-cdn.com/content/v1/65d10c6adcfabe1819ed4e07/3a7e28f0-28fd-47cd-9857-6c415afed795/myxa69-APKZU4NJcgs-unsplash.jpg?format=2500w"
                                alt="Dried flowers in a vase"
                                fill
                                className="object-cover"
                                sizes="(max-width: 768px) 100vw, 50vw"
                            />
                        </motion.div>
                    </div>

                    {/* Right Column: FAQs */}
                    <div className="flex flex-col justify-center h-full pt-8 lg:pt-12">
                        <motion.h2
                            className="text-6xl md:text-5xl font-sans font-bold text-[#1a2e22] mb-12"
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.8 }}
                        >
                            FAQs
                        </motion.h2>

                        <div className="space-y-0">
                            {faqs.map((faq, index) => (
                                <motion.div
                                    key={index}
                                    className="border-t border-[#1a2e22]/20 last:border-b"
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ duration: 0.8, delay: index * 0.1 }}
                                >
                                    <button
                                        onClick={() => setOpenIndex(openIndex === index ? null : index)}
                                        className="w-full cursor-pointer py-6 flex items-center justify-between text-left group gap-4"
                                    >
                                        <div className="relative w-4 h-4 flex-shrink-0 flex items-center justify-center">
                                            {/* Horizontal Line */}
                                            <span className="absolute w-full h-[1px] bg-[#1a2e22]/60" />
                                            {/* Vertical Line - Rotates to horizontal on open (effectively disappearing into horizontal line) */}
                                            <motion.span
                                                className="absolute h-full w-[1px] bg-[#1a2e22]/60"
                                                animate={{ rotate: openIndex === index ? 90 : 0 }}
                                                transition={{ duration: 0.3 }}
                                            />
                                        </div>
                                        <span className="flex-1 text-5xl md:text-4xl text-[#1a2e22] font-bold">
                                            {faq.question}
                                        </span>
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
                                                <p className="pb-6 text-[#1a2e22]/80 leading-relaxed">
                                                    {faq.answer}
                                                </p>
                                            </motion.div>
                                        )}
                                    </AnimatePresence>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </div>
            </Container>
        </section>
    );
}
