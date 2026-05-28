import { RESUME_DATA } from "@/app/constants/constants"; // Adjust path based on where you saved constants.ts

export const Hero = () => (
	<section className="relative h-screen flex items-center justify-center overflow-hidden">
		{/* 1. ATMOSPHERIC DEPTH: Shifted to act like a 'lens' over the map center */}
		<div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,rgba(13,6,3,0.4)_100%)] pointer-events-none" />

		{/* 2. THE CONTENT STACK */}
		<div className="z-10 text-center px-6">
			{/* Label: Styled as a subtle document header */}
			<div className="relative inline-block mb-8">
				<div className="absolute inset-x-0 -bottom-1 h-px bg-gradient-to-r from-transparent via-seagreen/40 to-transparent" />
				<span className="text-lightseagreen/60 font-mono text-[9px] tracking-[0.8em] uppercase">
					Atelier Connection Established
				</span>
			</div>

			{/* Title: The 'Ink' on the Map */}
			<h1 className="text-6xl md:text-8xl font-display text-peach leading-tight mix-blend-plus-lighter lg:drop-shadow-[0_2px_10px_rgba(13,6,3,0.8)]">
				{RESUME_DATA.name}
			</h1>

			{/* Subtitle: The Researcher's Creed */}
			<div className="mt-6 max-w-xl mx-auto relative">
				{/* Decorative Bracket-lines for a more 'architectural' feel */}
				<div className="absolute -left-4 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-seagreen/20 to-transparent" />
				<div className="absolute -right-4 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-seagreen/20 to-transparent" />

				<p className="text-seagreen/70 italic font-serif text-lg md:text-xl px-4">
					"{RESUME_DATA.title}"
				</p>
			</div>

			{/* 3. SCROLL INDICATOR: Minimalist needle */}
			<div className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-4">
				<div className="w-px h-16 bg-gradient-to-b from-seagreen/50 to-transparent" />
				<span className="text-[8px] uppercase tracking-[0.4em] text-seagreen/30 rotate-90 origin-left ml-1">
					Navigate
				</span>
			</div>
		</div>
	</section>
);
