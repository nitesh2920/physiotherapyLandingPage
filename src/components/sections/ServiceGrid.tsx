"use client";

import { motion } from "framer-motion";
import { Container } from "@/components/ui/Container";
import Image from "next/image";
import { cn } from "@/lib/utils";

const services = [
    {
        title: "Individual Therapy",
        description: "A safe space to explore your inner world, understand your patterns, and nurture your growth.",
        image: "/api/placeholder/800/1000",
        colSpan: "md:col-span-5",
        startCol: "md:col-start-1",
        marginTop: "mt-0"
    },
    {
        title: "Couples Counseling",
        description: "Strengthen your bond, improve communication, and deepen intimacy with your partner.",
        image: "/api/placeholder/800/1100",
        colSpan: "md:col-span-6",
        startCol: "md:col-start-7",
        marginTop: "md:mt-32"
    },
    {
        title: "Mindfulness Coaching",
        description: "Practical tools to help you stay present, reduce stress, and find specific moments of calm.",
        image: "/api/placeholder/800/900",
        colSpan: "md:col-span-5",
        startCol: "md:col-start-3",
        marginTop: "md:mt-[-5rem]"
    },
];

export function ServiceGrid() {
    return (
        <section className="py-24 md:py-48 bg-background overflow-hidden relative">
            {/* Soft decorative background element */}
            <div className="absolute top-1/2 left-0 w-full h-[500px] bg-accent/20 -skew-y-3 z-0 pointer-events-none" />

            <Container className="relative z-10">
                <div className="grid grid-cols-1 md:grid-cols-12 gap-y-24 md:gap-y-0 md:gap-x-12">
                    {services.map((service, index) => (
                        <motion.div
                            key={index}
                            className={cn(
                                "relative flex flex-col gap-6",
                                service.colSpan,
                                service.startCol,
                                service.marginTop
                            )}
                            initial={{ opacity: 0, y: 100 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: "-10%" }}
                            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1], delay: index * 0.1 }}
                        >
                            {/* Image Container with Soft Rounded Corners */}
                            <div className="relative w-full aspect-[4/5] overflow-hidden rounded-2xl">
                                <motion.div
                                    className="absolute inset-0 bg-accent z-10"
                                    initial={{ scaleY: 1 }}
                                    whileInView={{ scaleY: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ duration: 1.2, ease: "circOut", delay: 0.2 }}
                                    style={{ originY: 0 }}
                                />
                                <Image
                                    src={service.image}
                                    alt={service.title}
                                    fill
                                    className="object-cover transition-transform duration-[2s] hover:scale-105"
                                />
                            </div>

                            {/* Content */}
                            <div className="max-w-md">
                                <h3 className="text-3xl md:text-4xl font-sans font-medium mb-3 text-foreground tracking-tight">{service.title}</h3>
                                <p className="text-muted text-base md:text-lg leading-relaxed">{service.description}</p>
                                <button className="mt-6 text-sm font-medium border-b border-muted pb-1 hover:border-foreground transition-colors text-foreground/80 hover:text-foreground">
                                    Learn More
                                </button>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </Container>
        </section>
    );
}
