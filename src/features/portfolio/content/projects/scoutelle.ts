import { scoutelleProject } from "@/content/experience";
import type { Project } from "../project";

export const scoutelle: Project = {
	slug: "scoutelle",
	title: scoutelleProject.name,
	description: scoutelleProject.summary,
	category: "Ecommerce",
	tags: ["React", "Go", "Python", "LangGraph", "Gemini", "Redis", "PostgreSQL"],
	resumeHighlights: [
		"Build a bilingual outlet storefront with a Go API and Keepz checkout in Georgian lari",
		"Use LangGraph and Gemini to discover deals, and queue paid orders for approval in Telegram",
	],
	github: scoutelleProject.github,
	url: "https://scoutelle.com",
};
