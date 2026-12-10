import { LINKEDIN_PROFILE_URL } from "@/data";
import { FaArrowUpRightFromSquare } from "react-icons/fa6";
import { ProjectsShowcase } from "./3dCard";
import ContactMe from "./ContactMe";
import Experience from "./Experience";
import ServicesPreview from "./ServicesPreview";

const HomeInteractiveSections = () => {
	return (
		<>
			<ProjectsShowcase />
			<section aria-labelledby="about-heading" id="about" className="scroll-mt-24 border-y border-white/10 py-12 sm:py-16">
				<div className="mx-auto grid max-w-4xl gap-4 px-2 sm:grid-cols-[1fr_2fr] sm:gap-10">
					<h2 id="about-heading" className="text-3xl font-bold text-white">
						About me
					</h2>
					<div>
						<p className="text-base leading-relaxed text-white-200 sm:text-lg">
							I’m Femi, a UK-based developer. I work across the front end, APIs,
							databases, and deployment, and share progress from the first brief
							through to launch and handover.
						</p>
						<a
							href={LINKEDIN_PROFILE_URL}
							target="_blank"
							rel="noopener noreferrer"
							className="mt-3 inline-flex min-h-11 items-center gap-2 rounded-md text-sm font-semibold text-purple underline-offset-4 hover:text-white hover:underline"
						>
							View my LinkedIn profile
							<FaArrowUpRightFromSquare aria-hidden="true" className="size-3" />
							<span className="sr-only"> (opens in a new tab)</span>
						</a>
					</div>
				</div>
			</section>
			<ServicesPreview />
			<Experience />
			<ContactMe />
		</>
	);
};

export default HomeInteractiveSections;
