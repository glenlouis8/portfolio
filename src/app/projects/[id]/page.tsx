import { PortfolioData } from "@/types";
import { notFound } from "next/navigation";
import portfolioData from "@/data/portfolio.json";
import { ProjectDetailClient } from "@/components/ui/project-detail-client";
import type { Metadata } from "next";

const typedPortfolioData = portfolioData as PortfolioData;

export async function generateMetadata(
    { params }: { params: Promise<{ id: string }> }
): Promise<Metadata> {
    const { id } = await params;
    const project = typedPortfolioData.projects.find((p) => p.id === id);

    if (!project) {
        return {
            title: "Project Not Found | Glen Louis",
        };
    }

    return {
        title: `${project.name} | Glen Louis`,
        description: project.description,
        alternates: { canonical: `/projects/${project.id}` },
        openGraph: {
            title: project.name,
            description: project.description,
            type: "article",
            url: `https://www.glenlouis.com/projects/${project.id}`,
            images: project.image
                ? [{ url: `https://www.glenlouis.com${project.image}`, alt: project.name }]
                : [],
        },
        twitter: {
            card: "summary_large_image",
            title: project.name,
            description: project.description,
            images: project.image ? [`https://www.glenlouis.com${project.image}`] : [],
        },
    };
}

export function generateStaticParams() {
    return typedPortfolioData.projects.map((p) => ({ id: p.id }));
}

export default async function ProjectPage(
    { params }: { params: Promise<{ id: string }> }
) {
    const { id } = await params;
    const project = typedPortfolioData.projects.find((p) => p.id === id);

    if (!project) {
        notFound();
    }

    // Next project in the same order as the home page, wrapping around.
    const ordered = [...typedPortfolioData.projects].sort((a, b) => (a.priority ?? 999) - (b.priority ?? 999));
    const next = ordered[(ordered.findIndex((p) => p.id === project.id) + 1) % ordered.length];

    return <ProjectDetailClient project={project} basics={typedPortfolioData.basics} next={next.id === project.id ? undefined : next} />;
}
