"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Container } from "@/components/ui/Container";

export function IntroText() {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: "-10%" });

    return (
        <section className="py-24 md:py-32 bg-[#fdfcf8]">
            <Container>
                <div ref={ref} className="max-w-4xl mx-auto text-center">
                    <motion.h2
                        className="text-3xl md:text-5xl font-serif leading-snug text-foreground"
                        initial={{ opacity: 0, y: 30 }}
                        animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
                        transition={{ duration: 0.8, ease: "easeOut" }}
                    >
                        We believe in the power of <span className="italic font-light">simplicity</span>.
                        Our approach strips away the non-essential to reveal the true essence of your brand.
                    </motion.h2>

                    <motion.div
                        className="w-px h-24 bg-foreground/20 mx-auto mt-12"
                        initial={{ scaleY: 0 }}
                        animate={isInView ? { scaleY: 1 } : { scaleY: 0 }}
                        transition={{ duration: 1, delay: 0.5 }}
                        style={{ transformOrigin: "top" }}
                    />
                </div>
            </Container>
        </section>
    );
}
