"use client";

import { motion } from "framer-motion";
import { Container } from "@/components/ui/Container";
import Image from "next/image";

const specialties = [
    {
        title: "Self-Esteem",
        description: "Building a strong sense of self-worth is key to living a fulfilled life. Let's work together to bolster your self-esteem.",
        image: "https://images.squarespace-cdn.com/content/v1/65d10c6adcfabe1819ed4e07/166607b6-21a7-4e30-8c74-9c911c9f33fb/milles-studio-GU-Q4-SQFTg-unsplash.jpg?format=1000w",
        objectPosition: "14% 57%",
    },
    {
        title: "Relationships",
        description: "Navigating relationships can be complex. I'm here to guide you through these complexities to help you form healthier connections.",
        image: "https://images.squarespace-cdn.com/content/v1/65d10c6adcfabe1819ed4e07/f53aed66-5bd9-43e0-b00b-3a3537fed68d/ori-song-LPbKfdQJS2E-unsplash.jpg?format=750w",
        objectPosition: "bottom",
    },
    {
        title: "Burnout",
        description: "Feeling overwhelmed by your career is more common than you think. Together, we'll identify strategies to manage and prevent burnout.",
        image: "https://images.squarespace-cdn.com/content/v1/65d10c6adcfabe1819ed4e07/515651b9-4001-47ae-8ca1-2a6ff8f2bef0/ivana-cajina--wn1PECo5-U-unsplash.jpg?format=750w",
        objectPosition: "center",
    },
];

export function ServiceGrid() {
    return (
        <section className="py-24 lg:py-32 bg-[#F9F6F0]">
            <Container>
                <div className="text-center mb-16 lg:mb-24">
                    <motion.h2
                        className="text-4xl md:text-5xl font-sans font-medium text-[#1a2e22]"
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
                            className="flex flex-col border border-[#1a2e22] p-5 bg-[#E5E0DA] items-start text-left min-h-[500px] overflow-hidden"
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.8, delay: index * 0.2 }}
                        >
                            <h3 className="text-xl font-sans font-bold text-[#1a2e22] mb-6">
                                {item.title}
                            </h3>
                            <p className="text-[#1a2e22] text-sm leading-relaxed mb-6 font-medium">
                                {item.description}
                            </p>

                            <div className="relative w-[95%] aspect-square rounded-full overflow-hidden shrink-0 mt-auto mx-auto translate-y-2">
                                <Image
                                    src={item.image}
                                    alt={item.title}
                                    fill
                                    className="object-cover"
                                    style={{ objectPosition: item.objectPosition }}
                                    sizes="(max-width: 768px) 100vw, 33vw"
                                />
                            </div>
                        </motion.div>
                    ))}
                </div>
            </Container>
        </section>
    );
}
