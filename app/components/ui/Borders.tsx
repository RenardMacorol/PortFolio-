// src/components/ui/AtelierFrame.tsx
export const AtelierFrame = ({ children }: { children: React.ReactNode }) => (
	<div className="border border-goldish/20 p-8 md:p-12 relative group">
		{/* Decorative Corner Accents */}
		<div className="absolute -top-2 -left-2 w-4 h-4 border-t-2 border-l-2 border-tealish group-hover:scale-110 transition-transform" />
		<div className="absolute -bottom-2 -right-2 w-4 h-4 border-b-2 border-r-2 border-tealish group-hover:scale-110 transition-transform" />
		{children}
	</div>
);
