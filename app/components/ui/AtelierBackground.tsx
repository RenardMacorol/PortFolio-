export const AtelierBackground = () => {
	return (
		<div className="fixed inset-0 -z-50 w-full h-full overflow-hidden pointer-events-none bg-vampire">

			{/* THE TEXTURE LAYER */}
			<div
				className="absolute inset-0 opacity-40"
				style={{
					backgroundImage: "url('/texture2.png')",
					/* 
					   Instead of 'cover', use a specific width (like 120%) 
					   to keep the pixel density higher, or use 'auto' 
					   if the image is already large.
					*/
					backgroundSize: '110% auto',
					backgroundPosition: 'top center',
					backgroundRepeat: 'no-repeat',
					mixBlendMode: 'luminosity', // This keeps the map details but matches your theme colors
					filter: 'contrast(1.2) brightness(0.8) sharpness(1.1)',
				}}
			/>

			{/* THE MAGICAL DEPTH */}
			<div className="absolute top-[-10%] left-[-5%] w-[600px] h-[600px] bg-seagreen/15 blur-[100px] rounded-full animate-pulse" />

			{/* VIGNETTE: Darkens the edges to make the center map details pop */}
			<div className="absolute inset-0 bg-gradient-to-t from-vampire via-transparent to-vampire opacity-60" />
		</div>
	);
};
