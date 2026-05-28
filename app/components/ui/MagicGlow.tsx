"use client";
import { useEffect, useState } from "react";

export const MagicGlow = () => {
	const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

	useEffect(() => {
		const handleMove = (e: MouseEvent) => {
			setMousePos({ x: e.clientX, y: e.clientY });
		};
		window.addEventListener("mousemove", handleMove);
		return () => window.removeEventListener("mousemove", handleMove);
	}, []);

	return (
		<div
			className="pointer-events-none fixed inset-0 z-30 transition-opacity duration-500"
			style={{
				background: `radial-gradient(600px at ${mousePos.x}px ${mousePos.y}px, rgba(131, 177, 149, 0.05), transparent 80%)`
			}}
		/>
	);
};
