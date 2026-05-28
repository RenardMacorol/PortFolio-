// src/components/sections/ProjectCard.tsx
// src/components/sections/ProjectCard.tsx
interface ProjectProps {
	title: string;
	role: string;
	description: string;
	tags: string[];
}

export const ProjectCard = ({ title, role, description, tags }: ProjectProps) => (
	<div className="group relative py-12 px-8 transition-all duration-500">
		<div className="absolute -left-4 top-0 bottom-0 w-[1px] bg-linear-to-b from-transparent via-seagreen/40 to-transparent group-hover:via-lightseagreen transition-all" />
		<div className="absolute inset-0 bg-vampire/30 backdrop-blur-[1px] opacity-0 group-hover:opacity-100 transition-opacity rounded-r-2xl" />

		<div className="relative z-10">
			<div className="flex items-center gap-4 mb-4">
				<div className="w-8 h-[1px] bg-lightseagreen/50" />
				<span className="text-lightseagreen font-mono text-[10px] uppercase tracking-[0.5em]">
					{role}
				</span>
			</div>

			<h3 className="text-5xl text-peach font-display leading-tight tracking-wide drop-shadow-md group-hover:text-white transition-colors">
				{title}
			</h3>

			<p className="text-tanish mt-6 font-serif leading-relaxed italic max-w-2xl text-xl opacity-90 group-hover:opacity-100">
				{description}
			</p>

			<div className="flex flex-wrap gap-4 mt-8">
				{tags.map((tag: string) => (
					<span
						key={tag}
						className="text-[10px] border border-seagreen/30 px-3 py-1 text-lightseagreen font-mono tracking-tighter uppercase rounded-sm bg-vampire/20"
					>
						[{tag}]
					</span>
				))}
			</div>
		</div>
	</div>
);
