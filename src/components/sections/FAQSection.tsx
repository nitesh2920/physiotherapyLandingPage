"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Container } from "@/components/ui/Container";
import Image from "next/image";
import { Plus } from "lucide-react";

const faqs = [
    {
        question: "Do you take insurance?",
        answer: "I am an out-of-network provider, meaning I do not bill insurance directly. However, I can provide a monthly Superbill that you can submit to your PPO insurance plan for potential reimbursement."
    },
    {
        question: "What are your fees?",
        answer: "My fee for a standard 50-minute individual therapy session is $225. I offer a limited number of sliding scale slots for those with financial need. Payment is due at the time of service."
    },
    {
        question: "Where is your office located?",
        answer: "My office is conveniently located in downtown Santa Monica, with ample parking nearby. I also offer secure video telehealth sessions for clients residing anywhere in California."
    }
];

export function FAQSection() {
    const [openIndex, setOpenIndex] = useState<number | null>(null);

    return (
        <section id="faq" className="bg-background py-24 lg:py-32">
            <Container>
                <div className="grid grid-cols-1 lg:grid-cols-[0.8fr_1.2fr] gap-12 lg:gap-24 items-start">
                    {/* Left Column: Image */}
                    <div className="relative">
                        <motion.div
                            className="relative w-full max-w-md mx-auto lg:mx-0 aspect-2/3 rounded-t-full overflow-hidden"
                            initial={{ opacity: 0, y: 50 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: "-100px" }}
                            transition={{ duration: 0.8 }}
                        >
                            <Image
                                src="https://images.unsplash.com/photo-1516062423079-7ca13cdc7f5a?auto=format&fit=crop&q=80" // Plant/Calm Corner
                                alt="Therapy office interior"
                                fill
                                className="object-cover"
                                sizes="(max-width: 768px) 100vw, 50vw"
                            />
                        </motion.div>
                    </div>

                    {/* Right Column: FAQs */}
                    <div className="flex flex-col justify-center h-full pt-8 lg:pt-12">
                        <motion.h2
                            className="text-4xl md:text-6xl font-serif font-medium text-foreground mb-12"
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.8 }}
                        >
                            Common Questions
                        </motion.h2>

                        <div className="space-y-0">
                            {faqs.map((faq, index) => (
                                <motion.div
                                    key={index}
                                    className="border-t border-foreground/20 last:border-b"
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ duration: 0.8, delay: index * 0.1 }}
                                >
                                    <button
                                        onClick={() => setOpenIndex(openIndex === index ? null : index)}
                                        className="w-full cursor-pointer py-6 flex items-center justify-between text-left group gap-4 hover:bg-foreground/5 transition-colors duration-300 px-2"
                                    >
                                        <div className="relative w-4 h-4 shrink-0 flex items-center justify-center">
                                            {/* Horizontal Line */}
                                            <span className="absolute w-full h-[1px] bg-accent" />
                                            {/* Vertical Line - Rotates to horizontal on open (effectively disappearing into horizontal line) */}
                                            <motion.span
                                                className="absolute h-full w-[1px] bg-accent"
                                                animate={{ rotate: openIndex === index ? 90 : 0 }}
                                                transition={{ duration: 0.3 }}
                                            />
                                        </div>
                                        <span className="flex-1 text-2xl md:text-3xl text-foreground font-serif">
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
                                                <p className="pb-6 pl-10 pr-4 text-foreground/80 leading-relaxed font-sans text-lg">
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
