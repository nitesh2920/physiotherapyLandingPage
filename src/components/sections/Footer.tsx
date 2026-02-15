"use client";

import { Container } from "@/components/ui/Container";
import Link from "next/link";
import { motion } from "framer-motion";

export function Footer() {
    return (
        <footer className="font-sans text-[#1a2e22] overflow-hidden">
            <motion.div
                initial={{ opacity: 0, y: 100 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 1.0, delay: 0.5 }}
            >
                {/* Main Footer Content - Cream Background */}
                <div className="bg-[#F9F6F0] py-12 md:py-16">
                    <Container className="px-6 md:px-10">
                        <div className="flex flex-col lg:flex-row justify-between gap-12 lg:gap-20 items-center lg:items-start">

                            {/* Left Column: Brand & Info */}
                            <div className="flex flex-col gap-6 max-w-lg items-center lg:items-start text-center lg:text-left">
                                <h2 className="text-4xl md:text-5xl lg:text-6xl font-serif font-semibold tracking-tight text-[#1a2e22]">Lilac Template</h2>

                                <div className="flex flex-col gap-6 mt-2 items-center lg:items-start">
                                    <address className="not-italic text-[#1a2e22] text-sm md:text-base leading-relaxed font-normal flex flex-col items-center lg:items-start">
                                        <p>123 Example Road</p>
                                        <p>Minneapolis, MN</p>
                                    </address>

                                    <div className="flex flex-col gap-1 text-sm md:text-base text-[#1a2e22] font-normal underline-offset-2 items-center lg:items-start">
                                        <Link href="mailto:email@example.com" className="underline hover:decoration-2 w-fit">email@example.com</Link>
                                        <Link href="tel:5555555555" className="underline hover:decoration-2 w-fit">(555) 555-5555</Link>
                                    </div>
                                </div>
                            </div>

                            {/* Right Space */}
                            <div className="flex gap-12 flex-col lg:flex-row items-center lg:items-start lg:gap-24 lg:pr-10 w-full lg:w-auto">
                                {/* Hours Column */}
                                <div className="flex flex-col gap-6 items-center lg:items-start text-center lg:text-left">
                                    <h3 className="text-3xl md:text-4xl font-sans font-medium text-[#1a2e22]">Hours</h3>
                                    <p className="text-sm md:text-base text-[#1a2e22] leading-7 font-normal">
                                        Monday – Friday<br />
                                        10am – 6pm
                                    </p>
                                </div>

                                {/* Find Column */}
                                <div className="flex flex-col gap-6 items-center lg:items-end text-center lg:text-right">
                                    <h3 className="text-3xl md:text-4xl font-sans font-medium text-[#1a2e22]">Find</h3>
                                    <nav className="flex flex-col gap-2 items-center lg:items-end text-sm md:text-base text-[#1a2e22] font-normal underline-offset-2">
                                        <Link href="/" className="underline hover:decoration-2 w-fit">Home</Link>
                                        <Link href="/contact" className="underline hover:decoration-2 w-fit">Contact</Link>
                                        <Link href="/blog" className="underline hover:decoration-2 w-fit">Blog</Link>
                                    </nav>
                                </div>
                            </div>
                        </div>
                    </Container>
                </div>

                <div className="bg-[#EAE6DE] py-1 md:py-12">
                    <Container className="px-6 md:px-10">
                        <div className="flex flex-col items-center text-center gap-8">
                            <div className="flex flex-col md:flex-row flex-wrap justify-center gap-y-1 md:gap-y-3 gap-x-6 text-[16px]   tracking-widest text-[#1a2e22] font-medium underline-offset-4">
                                <Link href="#" className="border-b border-[#1a2e22] hover:border-transparent transition-colors w-max mx-auto">Privacy & Cookies Policy</Link>
                                <Link href="#" className="border-b border-[#1a2e22] hover:border-transparent transition-colors w-max mx-auto">Good Faith Estimate</Link>
                                <Link href="#" className="border-b border-[#1a2e22] hover:border-transparent transition-colors w-max mx-auto">Website Terms & Conditions</Link>
                                <Link href="#" className="border-b border-[#1a2e22] hover:border-transparent transition-colors w-max mx-auto">Disclaimer</Link>
                            </div>

                            <div className="flex flex-col md:flex-row gap-1 items-center justify-center text-[16px]   tracking-widest text-[#1a2e22] font-medium">
                                <span>Website Template Credits:</span>
                                <Link href="#" className="border-b border-[#1a2e22] hover:border-transparent transition-colors underline-offset-4">Go Bloom Creative</Link>
                            </div>

                            <p className="text-[16px]  tracking-widest text-[#1a2e22] font-normal opacity-80 max-w-xs md:max-w-none mx-auto leading-relaxed">
                                All Rights Reserved © 2024 Your Business Name Here, LLC.
                            </p>
                        </div>
                    </Container>
                </div>
            </motion.div>
        </footer>
    );
}
