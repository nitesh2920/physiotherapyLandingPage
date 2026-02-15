import type { Metadata } from "next";
import { Inter, Outfit } from "next/font/google";
import "./globals.css";
import { cn } from "@/lib/utils";
import { SmoothScroll } from "@/components/ui/SmoothScroll";

const inter = Inter({
    variable: "--font-inter",
    subsets: ["latin"],
});

const outfit = Outfit({
    variable: "--font-outfit",
    subsets: ["latin"],
});

export const metadata: Metadata = {
    title: "Dr. Maya Reynolds, PsyD",
    description: "Licensed Clinical Psychologist in Santa Monica, CA.",
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="en">
            <body
                className={cn(
                    inter.variable,
                    outfit.variable,
                    "antialiased bg-background text-foreground min-h-screen"
                )}
            >
                <SmoothScroll>{children}</SmoothScroll>
            </body>
        </html>
    );
}
