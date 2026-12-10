import StructuredData from "@/components/seo/StructuredData";
import QuickLinks from "@/components/shared/QuickLinks";
import Breadcrumb from "@/components/ui/Breadcrumb";
import { projects, SITE_OWNER_NAME } from "@/data";
import { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { FaExternalLinkAlt } from "react-icons/fa";

const project = projects.find((p) => p.id === 2)!;
const eventsPreview = project.previews[1];
const caseStudyUrl = "https://www.osifemi.dev/projects/events-management-platform";
const description = "How I built Kunle’s Games Night, a platform for discovering, registering for, and running gaming events in London.";

export const metadata: Metadata = {
	title: "Kunle’s Games Night | Events Platform Case Study",
	description,
	openGraph: {
		title: `Kunle’s Games Night | ${SITE_OWNER_NAME}`,
		description,
		type: "article",
		url: caseStudyUrl,
		images: [
			{
				url: "/projects/events-management-platform/home.jpg",
				width: 1440,
				height: 900,
				alt: "Kunle's Games Night events platform homepage captured in August 2026",
			},
		],
	},
	twitter: {
		card: "summary_large_image",
		title: `Kunle’s Games Night | ${SITE_OWNER_NAME}`,
		description,
		images: ["/projects/events-management-platform/home.jpg"],
	},
	alternates: {
		canonical: caseStudyUrl,
	},
};

export default function EventsManagementProjectPage() {
	return (
		<>
			<StructuredData
				type="project"
				data={{
					name: project.title,
					description,
					url: caseStudyUrl,
					image: new URL(project.img, caseStudyUrl).href,
					sameAs: project.link,
					keywords: ["event management", "Next.js", "TypeScript", "MongoDB"],
				}}
			/>
			<main id="main-content" tabIndex={-1} className="bg-black-100 px-5 sm:px-10">
				<div className="mx-auto max-w-6xl pb-16">
					<Breadcrumb />

					<header className="pb-8 pt-10 sm:pt-16">
						<h1 className="text-4xl font-bold tracking-tight text-white sm:text-6xl">
							Kunle&apos;s Games Night
						</h1>
						<p className="mt-4 max-w-2xl text-lg leading-relaxed text-white-200 sm:text-xl">
							I built an events platform for a London gaming community. Attendees
							can find and register for events, and organisers can manage events
							and check people in.
						</p>
						{project.link && (
							<Link
								href={project.link}
								target="_blank"
								rel="noopener noreferrer"
								className="mt-6 inline-flex min-h-11 items-center gap-2 rounded-lg bg-purple px-5 font-semibold text-black-100 transition-colors hover:bg-white"
							>
								View live platform <FaExternalLinkAlt aria-hidden="true" className="size-3" />
							</Link>
						)}
					</header>

					<dl className="mb-8 grid grid-cols-2 gap-x-4 gap-y-5 rounded-xl border border-white/10 bg-black-200 p-5 sm:grid-cols-4 sm:p-6">
						{[
							["Role", "Solo developer"],
							["Timeline", "6 weeks · 2023"],
							["Stack", "Next.js, TypeScript, MongoDB, Tailwind CSS"],
							["Status", "Live platform"],
						].map(([label, value]) => (
							<div key={label}>
								<dt className="text-sm text-white-200">{label}</dt>
								<dd className="mt-1 font-semibold text-white">{value}</dd>
							</div>
						))}
					</dl>

					<figure>
						<Image
							src={project.img}
							alt={project.alt}
							width={1440}
							height={900}
							sizes="(max-width: 767px) 95vw, (max-width: 1232px) 93vw, 1152px"
							className="h-auto w-full rounded-xl border border-white/10"
							priority
						/>
						<figcaption className="mt-3 text-sm leading-relaxed text-white-200">
							The homepage introduces the London events and gives visitors a clear
							route to browse or book. Captured August 2026.
						</figcaption>
					</figure>

					<article className="mx-auto my-14 max-w-3xl space-y-12 text-base leading-relaxed text-white-200 sm:text-lg">
						<section>
							<h2 className="mb-3 text-2xl font-bold text-white sm:text-3xl">The brief</h2>
							<p>
								The community needed a public place to list upcoming games nights
								and a way to manage registrations. I built both sides of the
								platform, from event discovery and sign-up to the organiser
								dashboard and participant check-in.
							</p>
						</section>

						<section>
							<h2 className="mb-3 text-2xl font-bold text-white sm:text-3xl">Finding and joining an event</h2>
							<p>
								A visitor can browse upcoming events, narrow the list with search
								and filters, then open an event to register. On the organiser side,
								I built tools to create events, manage participants, and check them
								in on the day.
							</p>
							<figure className="mt-6">
								<Image
									src={eventsPreview.src}
									alt={eventsPreview.alt}
									width={1440}
									height={900}
									sizes="(max-width: 800px) 93vw, 768px"
									className="h-auto w-full rounded-xl border border-white/10"
								/>
								<figcaption className="mt-3 text-sm leading-relaxed">
									The events catalogue puts search and filters above the listings
									so visitors can narrow their options before opening an event.
									Captured August 2026.
								</figcaption>
							</figure>
						</section>

						<section>
							<h2 className="mb-3 text-2xl font-bold text-white sm:text-3xl">How I built it</h2>
							<p>
								I used Next.js to render the public pages on the server and
								optimise their images. I built the interface in TypeScript and
								Tailwind CSS, used API route handlers for backend functionality,
								and designed and indexed MongoDB collections for event and user
								data.
							</p>
						</section>

						<section>
							<h2 className="mb-3 text-2xl font-bold text-white sm:text-3xl">What shipped</h2>
							<p>
								The live platform brings the public event catalogue, registration,
								and organiser tools together. The community has used it to host
								multiple games nights.
							</p>
						</section>
					</article>

					<QuickLinks currentPage="projects/events-management-platform" />
				</div>
			</main>
		</>
	);
}
