import Image from "next/image";
import ProjectTechBadge from "./ProjectTechBadge";

type TechnicalBullet = {
    label: string;
    text: string;
};

export type TechnicalContent =
    | string
    | { intro?: string; bullets: TechnicalBullet[]; outro?: string };

const SOURCE_NOTES: Record<string, string> = {
    client: "Client project, source code is private",
    proprietary: "Built on proprietary company code",
    default: "Source code is not public",
};

type ProjectSliderProps = {
    showSlide: boolean;
    toggleSlider: () => void;
    onPlayVideo: () => void;
    name: string;
    subtitle: string;
    projectUrl: string;
    github: string;
    sourceNote?: string;
    description: string;
    technical: TechnicalContent;
    technologyBadge: string[];
    exampleImages: string;
};

export default function ProjectSlider({ showSlide, toggleSlider, onPlayVideo, name, subtitle, projectUrl, github, sourceNote, description, technical, technologyBadge }: ProjectSliderProps) {
    const isVideoOnly = !projectUrl;
    const projectTooltip = isVideoOnly ? "Watch demo video" : "Visit live site";
    const hasGithub = Boolean(github);
    const tooltip = hasGithub
        ? "View source code"
        : SOURCE_NOTES[sourceNote ?? "default"] ?? sourceNote;

    return (
        <>

            {/* Footer positioning when expanded - adjust both padding-y and calculated top to adjust footer height and vertical spacing*/}
            <div className={`absolute text-[#E7E7E7] w-full z-50 bottom-0 transition-[top] ease-in-out duration-500 ${showSlide ? "top-0 py-2 sm:py-3" : "top-[calc(100%-88px)] py-3"}`}>
                <div className="bg-[#1B1A1F] h-full overflow-hidden rounded-t-lg">

                    {/* Wrapper for footer head - project name, subtitle, github, and expand button */}
                    <div className="flex flex-col justify-center self-center gap-0.5 h-[67.5px] px-5 sm:px-7">

                        {/* Top of footer container - name, github, and expand button */}
                        <div className="flex justify-between">

                            {/* Project name */}
                            {(() => {
                                const titleClasses = `group flex flex-row w-auto gap-0.5 tracking-wide font-medium duration-100 hover:text-white/50`;
                                const playIcon = (
                                    <Image
                                        src="/icon-play-circle.svg"
                                        alt=""
                                        width={20}
                                        height={20}
                                        className="w-4 xl:w-5 group-hover:brightness-[.5] duration-100 ml-0.5" />
                                );
                                const linkIcon = (
                                    <Image
                                        src="/icon-external-link.svg"
                                        alt=""
                                        width={20}
                                        height={20}
                                        priority={true}
                                        className="w-3.5 xl:w-5 group-hover:brightness-[.5] duration-100 mb-1"
                                    />
                                );

                                return isVideoOnly ? (
                                    <button
                                        type="button"
                                        onClick={onPlayVideo}
                                        title={projectTooltip}
                                        aria-label={`Play ${name} demo video`}
                                        className={`${titleClasses} cursor-pointer`}
                                    >
                                        {name}
                                        {playIcon}
                                    </button>
                                ) : (
                                    <a
                                        href={projectUrl}
                                        title={projectTooltip}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className={titleClasses}
                                    >
                                        {name}
                                        {linkIcon}
                                    </a>
                                );
                            })()}

                            <div className="flex gap-6">

                                {/* Github icon */}
                                <div className="relative group">
                                    {hasGithub ? (
                                        <a
                                            href={github}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            aria-label="View source code"
                                        >
                                            <Image
                                                src="/icon-github-project.svg"
                                                alt="Github logo"
                                                width={24}
                                                height={24}
                                                className="w-6 hover:brightness-[.5] duration-100"
                                            />
                                        </a>
                                    ) : (
                                        <span
                                            role="img"
                                            aria-label={tooltip}
                                            aria-disabled="true"
                                            className="block cursor-not-allowed"
                                        >
                                            <Image
                                                src="/icon-github-project.svg"
                                                alt=""
                                                width={24}
                                                height={24}
                                                className="w-6 opacity-30 grayscale"
                                            />
                                        </span>
                                    )}

                                    {/* Tooltip */}
                                    <span
                                        className="pointer-events-none absolute right-0 top-full mt-2 z-10
                                                whitespace-nowrap rounded bg-black/80 px-2 py-1 text-xs text-white
                                                opacity-0 transition-opacity duration-100 group-hover:opacity-100"
                                    >
                                        {tooltip}
                                    </span>
                                </div>

                                {/* Info button to display project slide */}
                                <button
                                    onClick={toggleSlider}
                                    title="View project details"
                                    aria-label={showSlide ? "Hide project card footer" : "Show project card footer"}
                                    type="button"
                                    aria-expanded={showSlide}
                                    className="group flex justify-center cursor-pointer border-2 border-[#E7E7E7] rounded-[4px] w-6 h-[23.5px] hover:bg-[#E7E7E7] duration-100">
                                    <span
                                        aria-hidden="true"
                                        className={`self-center transition-all duration-100 ${showSlide ? "rotate-180" : ""}`}
                                    >
                                        <Image
                                            src="/icon-chevron.svg"
                                            alt=""
                                            width={24}
                                            height={24}
                                            className="w-6 hover:brightness-[0] duration-100"
                                        />
                                    </span>
                                </button>
                            </div>
                        </div>

                        {/* Bottom of footer container - Subtitle */}
                        <div className="text-sm text-[#A1A1AA]">
                            {subtitle}
                        </div>
                    </div>

                    {/* Slider main content */}
                    <div className="custom-scrollbar overflow-y-auto h-[calc(100%-67.5px)] px-5 sm:px-7 py-7 xs:py-10">
                        <div className={`flex flex-col gap-7 lg:gap-10 transition-opacity duration-700 ${showSlide ? "opacity-100" : "opacity-0"}`}>

                            {/* Map languages and framework badges */}
                            <div className="flex flex-wrap justify-start self-center w-full gap-3 sm:gap-4">
                                {technologyBadge.map((label, index) => (
                                    <ProjectTechBadge key={index} label={label} />
                                ))}
                            </div>

                            {/* Description */}
                            <div className="flex flex-col gap-5">
                                <div className="font-semibold">Description</div>
                                <div className="leading-normal text-white/80 text-sm whitespace-pre-line">{description}</div>
                            </div>

                            {/* Technical */}
                            <div className="flex flex-col gap-5">
                                <div className="font-semibold">Technical</div>

                                {typeof technical === "string" ? (
                                    <div className="leading-normal text-white/80 text-sm whitespace-pre-line">
                                        {technical}
                                    </div>
                                ) : (
                                    <div className="flex flex-col gap-4 leading-normal text-white/80 text-sm">
                                        {technical.intro && <p>{technical.intro}</p>}

                                        <ul className="list-disc pl-5 flex flex-col gap-2 marker:text-white/50">
                                            {technical.bullets.map((bullet, index) => (
                                                <li key={index}>
                                                    <span className="font-semibold text-white/90">{bullet.label}:</span>{" "}
                                                    {bullet.text}
                                                </li>
                                            ))}
                                        </ul>

                                        {technical.outro && <p>{technical.outro}</p>}
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}
