"use client";

import { motion } from "framer-motion";
import { Container } from "@/components/ui/Container";

export function GetStarted() {
    return (
        <section id="contact" className="bg-foreground py-15 lg:py-40 text-background">
            <Container>
                <div className="max-w-3xl mx-auto text-center">
                    <motion.h2
                        className="text-4xl md:text-5xl lg:text-6xl font-serif font-medium mb-8"
                        initial={{ opacity: 0, y: 50 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: "-100px" }}
                        transition={{ duration: 0.8 }}
                    >
                        Begin your journey.
                    </motion.h2>

                    <motion.p
                        className="text-lg md:text-xl leading-relaxed mb-12 max-w-2xl mx-auto font-sans"
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                    >
                        If you are ready to move beyond just "functioning" and start living with more ease and connection, I invite you to reach out. Let's schedule a free 15-minute consultation to see if we're a good fit.
                    </motion.p>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8, delay: 0.4 }}
                    >
                        <a
                            href="#contact"
                            className="inline-block bg-accent px-10 py-5 text-sm tracking-widest uppercase text-white hover:bg-accent/90 transition-colors duration-300 font-bold"
                        >
                            Book a Consultation &rarr;
                        </a>
                    </motion.div>
                </div>
            </Container>
        </section>
    );
}
