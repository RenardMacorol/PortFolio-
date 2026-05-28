// app/components/ui/Navbar.tsx
import { RESUME_DATA } from "@/app/constants/constants";

export const Navbar = () => {
	return (
		<nav className="fixed top-0 inset-x-0 z-50 bg-vampire/40 backdrop-blur-md border-b border-seagreen/15 select-none">
			<div className="max-w-6xl mx-auto px-6 h-20 flex items-center justify-between">
				{/* Brand Identity */}
				<div className="flex flex-col">
					<span className="font-display text-peach tracking-widest text-sm uppercase">
						{RESUME_DATA.name}
					</span>
					<span className="text-[9px] font-mono text-lightseagreen/50 tracking-[0.3em] uppercase">
						Core Node
					</span>
				</div>

				{/* Architectural Map Links */}
				<div className="flex items-center gap-8 md:gap-12">
					{RESUME_DATA.navLinks.map((link) => (
						<a
							key={link.label}
							href={link.href}
							className="relative group py-2 text-[10px] font-mono tracking-[0.4em] uppercase text-seagreen/60 hover:text-peach transition-colors duration-300"
						>
							<span className="text-lightseagreen/30 group-hover:text-lightseagreen transition-colors mr-1">
								//
							</span>
							{link.label}

							{/* Sleek Underline Accent */}
							<span className="absolute bottom-0 left-0 w-0 h-[1px] bg-gradient-to-r from-seagreen/40 to-transparent group-hover:w-full transition-all duration-500" />
						</a>
					))}
				</div>
			</div>
		</nav>
	);
};
