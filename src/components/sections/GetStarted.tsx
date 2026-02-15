"use client";

import { motion } from "framer-motion";
import { Container } from "@/components/ui/Container";

export function GetStarted() {
    return (
        <section className="bg-[hsla(56.79,28.57%,38.43%,1)] py-15 lg:py-40 text-white">
            <Container>
                <div className="max-w-3xl mx-auto text-center">
                    <motion.h2
                        className="text-4xl md:text-5xl lg:text-6xl font-sans font-medium mb-8"
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                    >
                        Get started today.
                    </motion.h2>

                    <motion.p
                        className="text-lg md:text-xl leading-relaxed mb-12 max-w-2xl mx-auto"
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                    >
                        Ready to take the first step towards a happier, healthier you? Contact me to book your first session. I look forward to starting this therapeutic journey with you.
                    </motion.p>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8, delay: 0.4 }}
                    >
                        <a
                            href="#contact"
                            className="inline-block border border-white px-8 py-4 text-sm tracking-widest uppercase hover:bg-white hover:text-[#8B8B67] transition-colors duration-300"
                        >
                            Get in touch &rarr;
                        </a>
                    </motion.div>
                </div>
            </Container>
        </section>
    );
}
