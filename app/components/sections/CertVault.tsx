import { RESUME_DATA } from "@/app/constants/constants";

export const CertVault = () => (
	<div className="space-y-2 max-w-3xl">
		{RESUME_DATA.certifications.map((cert, idx) => (
			<div
				key={cert}
				className={`flex items-center justify-between p-4 border-b border-seagreen/5 hover:bg-seagreen/5 transition-all group cursor-default
					${idx % 2 === 0 ? 'ml-0' : 'ml-8'} // Staggering to fill visual gaps
				`}
			>
				<div className="flex items-center gap-6">
					<span className="font-mono text-[10px] text-seagreen/30">
						{String(idx + 1).padStart(2, '0')}
					</span>
					<span className="text-base text-tanish/70 font-serif italic group-hover:text-peach transition-colors">
						{cert}
					</span>
				</div>
				<div className="w-1.5 h-1.5 rounded-full border border-seagreen/30 group-hover:bg-seagreen/40 transition-all" />
			</div>
		))}
	</div>
);
