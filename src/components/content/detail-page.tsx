import { type ReactNode, Suspense } from "react";
import { BackLink } from "@/components/back-link";

export function DetailPage({
	backHref,
	backLabel,
	children,
}: {
	backHref: string;
	backLabel: string;
	children: ReactNode;
}) {
	return (
		<article className="mx-auto max-w-3xl rounded-2xl border border-border/70 bg-card/95 p-6 shadow-sm sm:p-10">
			<BackLink href={backHref}>{backLabel}</BackLink>
			{children}
		</article>
	);
}

export function DetailBody({ children }: { children: ReactNode }) {
	return (
		<Suspense
			fallback={
				<p role="status" className="py-8 text-sm text-muted-foreground">
					Loading content…
				</p>
			}
		>
			{children}
		</Suspense>
	);
}
