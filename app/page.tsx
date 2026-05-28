import { RESUME_DATA } from "../app/constants/constants"; // Adjust path based on where you saved constants.ts
import { Hero } from "../app/components/sections/Hero";
import { ProjectCard } from "../app/components/sections/ProjectCard";
import { SkillSeal } from "../app/components/ui/SkillSeal";
import { MagicGlow } from "../app/components/ui/MagicGlow";
import { SystemLog } from "../app/components/sections/SystemLog";

export default function Home() {
	return (
		<main className="relative min-h-screen bg-transparent selection:bg-seagreen/30 selection:text-peach overflow-x-hidden">
			{/* 1. ATMOSPHERIC LAYERS */}
			<div className="opacity-40">
				<MagicGlow />
			</div>

			<Hero />

			{/* 2. THE WORKSHOP: Dynamic Technical Arsenal */}
			<section id="arsenal" className="max-w-6xl mx-auto py-24 px-6 relative flex justify-end">
				{/* Drafting Line */}
				<div className="absolute left-1/4 top-0 w-px h-full bg-gradient-to-b from-transparent via-seagreen/15 to-transparent hidden md:block" />

				<div className="w-full md:w-2/3">
					<h2 className="text-lightseagreen/80 font-display tracking-[0.6em] mb-16 uppercase text-[10px] flex items-center gap-4">
						<span className="w-12 h-[0.5px] bg-seagreen/30" />
						Technical Arsenal
					</h2>

					<div className="flex flex-wrap gap-6 md:gap-8 justify-start">
						{RESUME_DATA.skills.map((skill) => (
							<SkillSeal key={skill} name={skill} />
						))}
					</div>
				</div>
			</section>

			{/* 3. ENGINEERED INFRASTRUCTURE: Alternating Dynamic Layout */}
			<section id="infrastructure" className="max-w-5xl mx-auto py-32 px-6">
				<div className="flex items-center justify-between mb-32">
					<h2 className="text-4xl text-peach font-display italic tracking-tight opacity-90">
						Engineered Infrastructure
					</h2>
					<div className="hidden md:block w-32 h-[0.5px] bg-seagreen/30" />
				</div>

				<div className="space-y-48">
					{RESUME_DATA.projects.map((project, index) => {
						const isEven = index % 2 === 0;
						return (
							<div
								key={project.title}
								className={`flex ${isEven ? 'justify-start' : 'justify-end'} group`}
							>
								<div
									className={`max-w-2xl transition-all ${isEven
										? 'border-l border-seagreen/5 pl-12 hover:border-seagreen/40 text-left'
										: 'border-r border-lightseagreen/5 pr-12 hover:border-lightseagreen/40 text-right'
										}`}
								>
									<ProjectCard
										title={project.title}
										role={project.role}
										description={project.description}
										tags={project.technologies}
									/>
								</div>
							</div>
						);
					})}
				</div>
			</section>

			{/* 4. THE SYSTEM LOG: The terminal 'Heart' */}
			<section id='diagnostics' className="max-w-4xl mx-auto py-40 px-6">
				<div className="relative mb-20">
					<div className="absolute inset-0 flex items-center" aria-hidden="true">
						<div className="w-full border-t border-seagreen/5"></div>
					</div>
					<div className="relative flex justify-center">
						<span className="bg-transparent px-4 text-[10px] uppercase tracking-[0.8em] text-seagreen/40 italic">
							Verified Decrees & Logs
						</span>
					</div>
				</div>
				<div className="backdrop-blur-[2px]">
					<SystemLog />
				</div>
			</section>

			{/* 5. FOOTER: Dynamic Email Contact */}
			<footer className="py-32 text-center">
				<div className="inline-flex flex-col items-center group cursor-crosshair">
					<div className="w-[0.5px] h-16 bg-gradient-to-b from-seagreen/40 to-transparent mb-8 transition-all group-hover:h-24" />
					<p className="text-seagreen/30 font-serif text-sm italic tracking-[0.3em] group-hover:text-seagreen/60 transition-colors">
						{RESUME_DATA.contact.email}
					</p>
				</div>
			</footer>
		</main>
	);
}
