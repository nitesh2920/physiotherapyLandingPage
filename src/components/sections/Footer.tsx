"use client";

import { Container } from "@/components/ui/Container";
import Link from "next/link";

export function Footer() {
    return (
        <footer className="font-sans text-[#1a2e22]">
            {/* Main Footer Content - Cream Background */}
            <div className="bg-[#F9F6F0] py-12 md:py-16">
                <Container className="!px-6 md:!px-10">
                    <div className="flex flex-col lg:flex-row justify-between gap-10 lg:gap-20">

                        {/* Left Column: Brand & Info */}
                        <div className="flex flex-col gap-6 max-w-lg">
                            <h2 className="text-5xl md:text-6xl font-serif font-semibold tracking-tight text-[#1a2e22]">Lilac Template</h2>

                            <div className="flex flex-col gap-6 mt-2">
                                <address className="not-italic text-[#1a2e22] text-sm md:text-base leading-relaxed font-normal">
                                    <p>123 Example Road</p>
                                    <p>Minneapolis, MN</p>
                                </address>

                                <div className="flex flex-col gap-1 text-sm md:text-base text-[#1a2e22] font-normal underline-offset-2">
                                    <Link href="mailto:email@example.com" className="underline hover:decoration-2 w-fit">email@example.com</Link>
                                    <Link href="tel:5555555555" className="underline hover:decoration-2 w-fit">(555) 555-5555</Link>
                                </div>
                            </div>
                        </div>

                        {/* Right Space */}
                        <div className="flex gap-12 lg:gap-24 lg:pr-10 items-start">
                            {/* Hours Column */}
                            <div className="flex flex-col gap-6">
                                <h3 className="text-3xl md:text-4xl font-sans font-medium text-[#1a2e22]">Hours</h3>
                                <p className="text-sm md:text-base text-[#1a2e22] leading-7 font-normal">
                                    Monday – Friday<br />
                                    10am – 6pm
                                </p>
                            </div>

                            {/* Find Column */}
                            <div className="flex flex-col gap-6 text-right">
                                <h3 className="text-3xl md:text-4xl font-sans font-medium text-[#1a2e22]">Find</h3>
                                <nav className="flex flex-col gap-2 items-end text-sm md:text-base text-[#1a2e22] font-normal underline-offset-2">
                                    <Link href="/" className="underline hover:decoration-2 w-fit">Home</Link>
                                    <Link href="/contact" className="underline hover:decoration-2 w-fit">Contact</Link>
                                    <Link href="/blog" className="underline hover:decoration-2 w-fit">Blog</Link>
                                </nav>
                            </div>
                        </div>
                    </div>
                </Container>
            </div>

            {/* Bottom Legal Text - Darker Beige */}
            <div className="bg-[#EAE6DE] py-12">
                <Container className="!px-6 md:!px-10">
                    <div className="flex flex-col items-center text-center gap-6">

                        {/* Legal Links - Line 1 */}
                        <div className="flex flex-wrap justify-center gap-x-6 gap-y-2 text-[10px] md:text-xs uppercase tracking-widest text-[#1a2e22] font-medium">
                            <Link href="#" className="border-b border-[#1a2e22] hover:border-transparent transition-colors">Privacy & Cookies Policy</Link>
                            <Link href="#" className="border-b border-[#1a2e22] hover:border-transparent transition-colors">Good Faith Estimate</Link>
                            <Link href="#" className="border-b border-[#1a2e22] hover:border-transparent transition-colors">Website Terms & Conditions</Link>
                            <Link href="#" className="border-b border-[#1a2e22] hover:border-transparent transition-colors">Disclaimer</Link>
                        </div>

                        {/* Credits - Line 2 */}
                        <div className="text-[10px] md:text-xs uppercase tracking-widest text-[#1a2e22] font-medium">
                            <span>Website Template Credits: <Link href="#" className="border-b border-[#1a2e22] hover:border-transparent transition-colors">Go Bloom Creative</Link></span>
                        </div>

                        {/* Copyright - Bottom */}
                        <p className="text-[10px] uppercase tracking-widest text-[#1a2e22] font-normal mt-2 opacity-80">
                            All Rights Reserved © 2024 Your Business Name Here, LLC.
                        </p>
                    </div>
                </Container>
            </div>
        </footer>
    );
}
