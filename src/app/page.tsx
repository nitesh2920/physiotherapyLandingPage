import { Navbar } from "@/components/sections/Navbar";
import { Hero } from "@/components/sections/Hero";
import { FulfillingLife } from "@/components/sections/FulfillingLife";
import { ServiceGrid } from "@/components/sections/ServiceGrid";
import { HopeSection } from "@/components/sections/HopeSection";
import { Introduction } from "@/components/sections/Introduction";
import { FAQSection } from "@/components/sections/FAQSection";
import { ProfessionalBackground } from "@/components/sections/ProfessionalBackground";
import { GetStarted } from "@/components/sections/GetStarted";
import { Footer } from "@/components/sections/Footer";
import { OfficeSection } from "@/components/sections/OfficeSection";

export default function Home() {
    return (
        <main className="min-h-screen bg-background text-foreground overflow-x-hidden">
            <Navbar />
            <Hero />
            <Introduction />
            <ServiceGrid />
            <HopeSection />
            <ProfessionalBackground />
            <OfficeSection />
            <FulfillingLife />
            <FAQSection />
            <GetStarted />
            <Footer />
        </main>
    );
}
