// app/layout.tsx
import type { Metadata } from "next";
import { Cinzel, EB_Garamond } from "next/font/google";
import "./globals.css";
import { AtelierBackground } from "./components/ui/AtelierBackground";
import { Navbar } from "./components/ui/Navbar"; // New Import

const cinzel = Cinzel({
	variable: "--font-cinzel",
	subsets: ["latin"],
	weight: ["400", "700"],
});

const ebGaramond = EB_Garamond({
	variable: "--font-eb-garamond",
	subsets: ["latin"],
	weight: ["400", "500", "600"],
});

export const metadata: Metadata = {
	title: "Renard Macorol",
	description: "Software Developer",
};

// app/layout.tsx
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
	return (
		<html lang="en" className={`${cinzel.variable} ${ebGaramond.variable} scroll-smooth antialiased`}>
			{/* Adding text-sm md:text-base acts as a baseline safety lift */}
			<body className="bg-vampire text-tanish font-serif text-[15px] leading-relaxed selection:bg-seagreen/30 selection:text-peach">
				<AtelierBackground />
				<Navbar />
				<div className="relative z-10 min-h-screen flex flex-col pt-20">
					{children}
				</div>
			</body>
		</html>
	);
}
