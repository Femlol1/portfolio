import { SITE_OWNER_NAME } from "@/data";
import { FaArrowDown } from "react-icons/fa6";
import CVDownloadButton from "../ui/CVDownloadButton";

const Hero = () => {
	return (
		<header className="relative isolate overflow-hidden rounded-b-[2rem] border-b border-white/10 px-5 pb-14 pt-32 text-center sm:px-10 sm:pb-20 sm:pt-40">
			<div
				aria-hidden="true"
				className="pointer-events-none absolute inset-0 -z-10 bg-grid-white/[0.06] [mask-image:linear-gradient(black,transparent)]"
			/>
			<div
				aria-hidden="true"
				className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top,#35245e_0%,transparent_65%)]"
			/>
			<p className="hero-kicker">{SITE_OWNER_NAME}</p>
			<h1 className="mx-auto max-w-4xl text-4xl font-bold leading-tight tracking-tight text-white sm:text-6xl lg:text-7xl">
				Full-stack <span className="text-purple">web developer</span>
			</h1>
			<p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-white-200 sm:text-xl">
				I build event platforms, online stores, and custom web apps, from
				interface and database to deployment.
			</p>
			<div className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-3">
				<a
					href="#projects"
					className="inline-flex min-h-12 items-center justify-center gap-3 rounded-lg bg-purple px-6 font-semibold text-black-100 transition-colors hover:bg-white"
				>
					View projects <FaArrowDown aria-hidden="true" className="size-4" />
				</a>
				<CVDownloadButton variant="text" />
			</div>
		</header>
	);
};

export default Hero;
