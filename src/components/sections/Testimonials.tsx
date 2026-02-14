"use client";

import { motion } from "framer-motion";
import { Container } from "@/components/ui/Container";

export function Testimonials() {
    return (
        <section className="py-24 bg-[#f4f2ee]">
            <Container>
                <motion.div
                    className="max-w-3xl mx-auto text-center"
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                >
                    <h2 className="text-sm uppercase tracking-widest text-muted mb-12">Client Words</h2>

                    <figure>
                        <blockquote className="font-serif text-2xl md:text-4xl leading-relaxed text-foreground">
                            "Working with Lilac was a transformative experience. They understood our vision immediately and elevated it beyond what we imagined."
                        </blockquote>
                        <figcaption className="mt-8 text-foreground/70 font-sans text-sm">
                            — Sarah Jenkins, Founder of OAK
                        </figcaption>
                    </figure>
                </motion.div>
            </Container>
        </section>
    );
}
