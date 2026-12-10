import StructuredData from "@/components/seo/StructuredData";
import QuickLinks from "@/components/shared/QuickLinks";
import Breadcrumb from "@/components/ui/Breadcrumb";
import { projects, SITE_OWNER_NAME } from "@/data";
import type { Metadata } from "next";
import Image from "next/image";

const project = projects.find((p) => p.id === 1)!;
const caseStudyUrl = "https://www.osifemi.dev/projects/wedding-rsvp-website";
const description = "How I built a wedding website that let guests reply online and gave the couple a live view of their responses.";
const archiveImageAlt = "Archived wedding invitation homepage with an RSVP button";

export const metadata: Metadata = {
	title: "Wedding RSVP Website | Client Project Case Study",
	description,
	openGraph: {
		title: `Wedding RSVP Website | ${SITE_OWNER_NAME}`,
		description,
		type: "article",
		url: caseStudyUrl,
		images: [{ url: project.img, width: 1767, height: 870, alt: archiveImageAlt }],
	},
	twitter: {
		card: "summary_large_image",
		title: `Wedding RSVP Website | ${SITE_OWNER_NAME}`,
		description,
		images: [project.img],
	},
	alternates: { canonical: caseStudyUrl },
};

const projectDetails = [
	["Role", "Web developer"],
	["Timeline", "3 weeks"],
	["Stack", "React, TypeScript, Tailwind CSS, Firebase"],
	["Status", "Delivered client project"],
];

const guestSteps = [
	["Open the invitation", "Check the wedding details and select RSVP."],
	["Enter a response", "Confirm attendance and share dietary requirements. The form checks entries as the guest fills it in."],
	["Submit the RSVP", "The site saves the response and sends a confirmation email."],
];

export default function WeddingRSVPProjectPage() {
	return (
		<>
			<StructuredData
				type="project"
				data={{
					name: project.title,
					description,
					url: caseStudyUrl,
					image: new URL(project.img, caseStudyUrl).href,
					keywords: ["wedding website", "RSVP management", "React", "Firebase"],
				}}
			/>
			<main id="main-content" tabIndex={-1} className="bg-black-100 px-5 sm:px-10">
				<div className="mx-auto max-w-6xl pb-16">
					<Breadcrumb />

					<header className="pb-8 pt-10 sm:pt-16">
						<h1 className="text-4xl font-bold tracking-tight text-white sm:text-6xl">
							Wedding RSVP Website
						</h1>
						<p className="mt-4 max-w-2xl text-lg leading-relaxed text-white-200 sm:text-xl">
							I built a wedding website that gave guests one place to find the
							wedding details and RSVP. The couple could follow replies as they
							came in and use the guest count to plan the day.
						</p>
					</header>

					<dl className="mb-8 grid grid-cols-2 gap-x-4 gap-y-5 rounded-xl border border-white/10 bg-black-200 p-5 sm:grid-cols-4 sm:p-6">
						{projectDetails.map(([label, value]) => (
							<div key={label}>
								<dt className="text-sm text-white-200">{label}</dt>
								<dd className="mt-1 font-semibold text-white">{value}</dd>
							</div>
						))}
					</dl>

					<figure>
						<Image
							src={project.img}
							alt={archiveImageAlt}
							width={1767}
							height={870}
							sizes="(max-width: 767px) 95vw, (max-width: 1232px) 93vw, 1152px"
							className="h-auto w-full rounded-xl border border-white/10"
							priority
						/>
						<figcaption className="mt-3 text-sm leading-relaxed text-white-200">
							The original invitation placed the RSVP button on the homepage,
							alongside the wedding date. Screenshot from the delivered site.
						</figcaption>
					</figure>

					<article className="mx-auto my-14 max-w-3xl space-y-12 text-base leading-relaxed text-white-200 sm:text-lg">
						<section>
							<h2 className="mb-3 text-2xl font-bold text-white sm:text-3xl">The brief</h2>
							<p>
								The couple needed a way to share wedding details with guests and
								keep track of who was coming. I built a mobile-friendly invitation
								and connected the RSVP form to the couple’s response tracker.
							</p>
						</section>

						<section>
							<h2 className="mb-3 text-2xl font-bold text-white sm:text-3xl">How guests replied</h2>
							<p>
								Guests could go straight from the invitation to the RSVP form.
								I added validation so they could catch incomplete entries as
								they filled it in, including on a phone.
							</p>
							<figure className="mt-6">
								<figcaption className="mb-3 text-sm font-medium text-white-200">
									Guest RSVP flow illustration
								</figcaption>
								<ol className="grid list-decimal gap-5 rounded-xl border border-white/10 bg-black-200 py-5 pl-10 pr-5 text-sm leading-relaxed marker:font-semibold marker:text-purple sm:grid-cols-3 sm:gap-8 sm:p-6">
									{guestSteps.map(([title, detail]) => (
										<li key={title} className="sm:ml-4">
											<strong className="block text-white">{title}</strong>
											{detail}
										</li>
									))}
								</ol>
							</figure>
						</section>

						<section>
							<h2 className="mb-3 text-2xl font-bold text-white sm:text-3xl">How the couple tracked responses</h2>
							<p>
								Each submitted RSVP went into Firebase. Firestore listeners updated
								the couple’s tracking view as replies came in, so they could see who
								had responded, keep count of attendees, and review dietary
								requirements for planning.
							</p>
							<figure className="mt-6">
								<figcaption className="mb-3 text-sm font-medium text-white-200">
									Response tracking illustration using sample data
								</figcaption>
								<div className="overflow-hidden rounded-xl border border-white/10 bg-black-200">
									<div className="flex flex-wrap gap-x-8 gap-y-2 border-b border-white/10 px-5 py-4 text-sm">
										<span><strong className="text-purple">2</strong> replies received</span>
										<span><strong className="text-purple">1</strong> guest attending</span>
									</div>
									<table className="w-full text-left text-sm leading-relaxed">
										<thead>
											<tr className="text-white">
												<th scope="col" className="px-5 py-3 font-semibold">Guest</th>
												<th scope="col" className="px-5 py-3 font-semibold">RSVP</th>
											</tr>
										</thead>
										<tbody>
											<tr className="border-t border-white/10">
												<th scope="row" className="px-5 py-3 font-medium">Guest A</th>
												<td className="px-5 py-3">Attending</td>
											</tr>
											<tr className="border-t border-white/10">
												<th scope="row" className="px-5 py-3 font-medium">Guest B</th>
												<td className="px-5 py-3">Unable to attend</td>
											</tr>
										</tbody>
									</table>
								</div>
							</figure>
						</section>

						<section>
							<h2 className="mb-3 text-2xl font-bold text-white sm:text-3xl">How I built it</h2>
							<p>
								I built the invitation and form with React, TypeScript, and
								Tailwind CSS. Firebase handled authentication, and I used
								Firestore to store RSVP submissions and sync new replies to
								the couple’s view.
							</p>
						</section>

						<section>
							<h2 className="mb-3 text-2xl font-bold text-white sm:text-3xl">What shipped</h2>
							<p>
								The delivered site combined wedding details, an online RSVP
								form with email confirmations, and a live response tracker
								for the couple.
							</p>
						</section>
					</article>

					<QuickLinks currentPage="projects/wedding-rsvp-website" />
				</div>
			</main>
		</>
	);
}
