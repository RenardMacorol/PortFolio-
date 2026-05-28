// components/ui/SkillSeal.tsx
export const SkillSeal = ({ name }: { name: string }) => (
	<div className="flex flex-col items-center group relative p-4">
		<div className="w-20 h-20 rounded-full border border-seagreen/40 flex items-center justify-center bg-vampire/40 backdrop-blur-[2px] relative transition-all group-hover:border-lightseagreen group-hover:scale-110 shadow-lg shadow-black/50">
			{/* Inner ring for complexity */}
			<div className="absolute inset-1 rounded-full border border-seagreen/10" />

			<span className="text-[11px] font-mono text-peach/90 tracking-tighter group-hover:text-white transition-colors">
				{name}
			</span>
		</div>
	</div>
);
