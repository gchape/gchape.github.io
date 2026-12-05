import { bitumlandOrganization } from "@/content/experience";
import type { Project } from "../project";

export const bitumland: Project = {
	slug: "bitumland",
	title: bitumlandOrganization.name,
	description: bitumlandOrganization.summary,
	category: "Ecommerce",
	tags: ["React", "Go", "Python", "LangGraph"],
	resumeHighlights: [
		"Build a Georgian storefront for U.S. outlet deals with a Go API and Keepz checkout",
		"Automate deal discovery with LangGraph and route paid orders to Telegram for fulfillment",
	],
	github: bitumlandOrganization.github,
	url: "https://bitumland.com",
};
