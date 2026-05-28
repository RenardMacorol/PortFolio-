// constants.ts
// constants.ts

export interface NavLink {
	label: string;
	href: string;
}

export interface Project {
	title: string;
	role: string;
	type: string;
	description: string;
	technologies: string[];
}

export interface Experience {
	role: string;
	company: string;
	period: string;
	type: string;
	achievements: string[];
}

export interface Education {
	degree: string;
	institution: string;
	period: string;
}

export interface ResumeData {
	name: string;
	title: string;
	contact: {
		phone: string;
		email: string;
		location: string;
		github: string;
		linkedin: string;
	};
	about: string;
	navLinks: NavLink[];
	skills: string[];
	education: Education[];
	experience: Experience[];
	projects: Project[];
	certifications: string[];
}

export const RESUME_DATA: ResumeData = {
	name: "Renard Macorol",
	title: "Software Engineer | Deep Learning & Backend",
	contact: {
		phone: "+09932195223",
		email: "macorolrenard023@gmail.com",
		location: "Caloocan City",
		github: "https://github.com/RenardMacorol", // Ready for your link updates
		linkedin: "https://linkedin.com/in/renardmacorol",
	},
	about:
		"Software Engineer with a specialization in bridging Back-end Engineering and Deep Learning. Experienced in building scalable data-driven systems and high-performance integrated solutions within Agile environments, focusing on clean code and efficient model deployment.",
	navLinks: [
		{ label: "Arsenal", href: "#arsenal" },
		{ label: "Infrastructure", href: "#infrastructure" },
		{ label: "Diagnostics", href: "#diagnostics" },
	],
	skills: [
		"Java", "Python", "NextJs", "Tailwind", "Flask", "MySQL",
		"Supabase", "Firebase", "React", "C#", "Flutter",
		"Project Management", "Git", "Github", "Docker", "Postman", "Machine Learning & AI"
	],
	education: [
		{
			degree: "Bachelor of Science in Computer Science",
			institution: "New Era University",
			period: "2022 - 2026",
		},
	],
	experience: [
		{
			role: "C# Backend Developer (Intern)",
			company: "Simplevia Technologies INC",
			period: "2025",
			type: "Internship",
			achievements: [
				"Collaborated on the design and management of relational databases, ensuring alignment with specific client requirements and data integrity.",
				"Developed backend API endpoints and implemented seamless database integrations to support core system functionalities."
			],
		},
	],
	projects: [
		{
			title: "Logo Verification System (WonksNet)",
			role: "Full Stack Developer",
			type: "Deep Learning | Thesis Project",
			description:
				"Developed an end-to-end forensic system for logo verification using a Siamese Network with a ResNet50 backbone and Multi-Head Cross-Attention. Built the full technical stack, including a Flask backend for model inference and a Flutter mobile app for the user interface. Handled all stages of the project, from research and model training to final deployment.",
			technologies: ["Python", "Flask", "Flutter", "Deep Learning", "ResNet50"],
		},
		{
			title: "TheCICS - Thesis Management System",
			role: "Scrum Master & Lead Developer",
			type: "Academic Project",
			description:
				"Engineered core modules for project submissions and progress tracking while facilitating Agile sprint cycles. Managed feature integration and optimized the application’s performance to ensure a seamless end-user experience while meeting critical technical deadlines.",
			technologies: ["Agile", "Scrum", "Project Management"],
		},
	],
	certifications: [
		"Introduction to Scrum Master Training",
		"SQL and Relational Databases 101",
		"Deep Learning Fundamentals",
		"Python 101 for Data Science",
		"Supervised Machine Learning: Regression",
		"Next.js App Router Fundamentals",
		"React Foundations",
		"Docker Essentials: A Developer Introduction",
		"Postman API Fundamentals Student Expert",
		"Google Project Management"
	],
};
