import { ArrowUpRight, Code, Play } from "lucide-react";
import { useParams } from "wouter";
import { NotFoundPage } from "@/app/not-found-page";
import { DetailBody, DetailPage } from "@/components/content/detail-page";
import { lazyMarkdown } from "@/components/content/lazy-markdown";
import { PageHeading } from "@/components/page-heading";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { projects } from "@/features/portfolio/content/projects";

const bodies = import.meta.glob<string>("./content/bodies/*.ts", { import: "default" });
const contentComponents = lazyMarkdown(bodies);

export function ProjectPage() {
	const { slug } = useParams<{ slug: string }>();
	const project = projects.find((project) => project.slug === slug);
	const Content = contentComponents[slug];
	if (!project || !Content) return <NotFoundPage />;
	return (
		<DetailPage backHref="/portfolio" backLabel="All projects">
			<PageHeading title={project.title} eyebrow={project.category}>
				<p>{project.description}</p>
			</PageHeading>
			<div className="-mt-5 mb-8 flex flex-wrap gap-x-4 gap-y-2 font-sans text-xs text-muted-foreground">
				{project.tags.map((tag) => (
					<Badge key={tag} variant="secondary">
						{tag}
					</Badge>
				))}
			</div>
			{project.image && (
				<img
					src={project.image.src}
					fetchPriority="high"
					decoding="async"
					alt={project.image.alt}
					className="mb-10 h-auto w-full rounded border border-border"
					width={project.image.width}
					height={project.image.height}
				/>
			)}
			{(project.url || project.github || project.video) && (
				<div className="mb-10 flex flex-wrap gap-5 text-sm">
					{project.url && (
						<Button
							variant="outline"
							size="sm"
							nativeButton={false}
							render={<a href={project.url} target="_blank" rel="noopener noreferrer" />}
						>
							Visit site
							<ArrowUpRight aria-hidden="true" />
						</Button>
					)}
					{project.video && (
						<Button
							variant="outline"
							size="sm"
							nativeButton={false}
							render={<a href={project.video} target="_blank" rel="noopener noreferrer" />}
						>
							Watch demo
							<Play aria-hidden="true" />
						</Button>
					)}
					{project.github && (
						<Button
							variant="outline"
							size="sm"
							nativeButton={false}
							render={<a href={project.github} target="_blank" rel="noopener noreferrer" />}
						>
							View on GitHub
							<Code aria-hidden="true" />
						</Button>
					)}
				</div>
			)}
			<DetailBody>
				<Content />
			</DetailBody>
		</DetailPage>
	);
}
