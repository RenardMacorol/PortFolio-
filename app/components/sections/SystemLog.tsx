import { RESUME_DATA } from "@/app/constants/constants";

export const SystemLog = () => {
	const currentInternship = RESUME_DATA.experience[0];

	return (
		<div className="w-full bg-hunter/10 border border-seagreen/20 rounded-sm font-mono backdrop-blur-md">
			<div className="bg-seagreen/20 px-4 py-2 border-b border-seagreen/30 flex justify-between">
				<span className="text-lightseagreen text-[10px] uppercase tracking-tighter">System_Diagnostics.sh</span>
				<div className="flex gap-1">
					<div className="w-2 h-2 rounded-full bg-seagreen/40" />
					<div className="w-2 h-2 rounded-full bg-seagreen/60 animate-pulse" />
				</div>
			</div>
			<div className="p-6 text-[11px] md:text-sm space-y-2">
				<p className="text-seagreen flex gap-2">
					<span className="opacity-50">01</span> [DECREE] {RESUME_DATA.education[0].degree}
				</p>
				<p className="text-seagreen flex gap-2">
					<span className="opacity-50">02</span> [DEPLOY] {currentInternship.role} @ {currentInternship.company} ({currentInternship.period})
				</p>
				<p className="text-lightseagreen flex gap-2 font-bold">
					<span className="opacity-50">03</span> [STATUS] Backend_Infrastructure_Active
				</p>
				<div className="h-[1px] w-full bg-seagreen/10 my-4" />
				<p className="text-peach/50 italic font-serif">"Recording system metrics and deployment cycles..."</p>
			</div>
		</div>
	);
};
