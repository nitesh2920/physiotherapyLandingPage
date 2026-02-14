import type { Metadata } from "next";
import { Inter, Lora } from "next/font/google";
import "./globals.css";
import { cn } from "@/lib/utils";
import { SmoothScroll } from "@/components/ui/SmoothScroll";

const inter = Inter({
    variable: "--font-inter",
    subsets: ["latin"],
});

const lora = Lora({
    variable: "--font-lora",
    subsets: ["latin"],
});

export const metadata: Metadata = {
    title: "Lilac Clone",
    description: "A clone of the Lilac Squarespace template.",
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
                    lora.variable,
                    "antialiased bg-background text-foreground min-h-screen"
                )}
            >
                <SmoothScroll>{children}</SmoothScroll>
            </body>
        </html>
    );
}
