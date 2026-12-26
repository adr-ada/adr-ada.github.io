import { CylinderCarousel } from "@/components/motion/cylinder-carousel"
import {
    Card,
    CardContent,
    CardHeader,
    CardTitle,
} from "@/components/ui/card"

const MainBody = () => {
    const experience = [
        { id: 1, role: "IT Infrastructure Analyst", location: "Surrey", workplace: "Canada Revenue Agency", dates: "August 2026 - Present" }
    ];

    const education = [
        { id: 1, name: "Simon Fraser University", location: "Burnaby", major: "Computing Science", dates: "January 2024 - Present", bonus: "" },
        { id: 2, name: "Kwantlen Polytechnic University", location: "Surrey", major: "Undeclared Business Major", dates: "January 2023 - December 2023", bonus: "3.98 GPA" },
    ];

    const projectList = [
        { id: 1, name: "DNA-PAINT Protein Analysis", description: "An unsupervised ML pipeline in MATLAB to classify cell types from 3D DNA-Paint localization data" },
        { id: 2, name: "PitchPal", description: "An AI-powered web application that generates professional pitch decks in minutes" },
        { id: 3, name: "Spotify Insights", description: "An interactive web application summarizing users' Spotify Data, complete with built in mini player" },
        { id: 4, name: "PriceHunt", description: "Full-stack Android application to save and compare prices of various items" },
        { id: 5, name: "Emergency Dashboard", description: "React-based web application that simulates an emergency dashboard" },
        { id: 6, name: "MadJack", description: "Blackjack web game, created for Mountain Madness 2025 hackathon" },
        { id: 7, name: "DestroyerX", description: "2D space themed Unity game, created for FallHacks 2024 Hackathon" },
    ];
    return (
        <>
            <div className="mx-auto flex w-full max-w-xl flex-col items-start px-6 py-10">
                <h1 className="text-3xl font-bold pb-5">
                    About Me
                </h1>
                <p className="max-w-2xl text-left">Hi, I am a third-year student at Simon Fraser University majoring in Computing Science. I am currently interning at the Canada Revenue Agency.</p>
            </div>
            <div className="mx-auto flex w-full max-w-xl flex-col items-start px-6">
                <h1 className="text-3xl font-bold">
                    Experience
                </h1>
                <div className="max-w-2xl text-left">
                    {experience.map((exp) => (
                        <>
                            <p className="text-sm text-neutral-500 dark:text-neutral-300 pt-6">{exp.dates}</p>
                            <p><span className="font-bold">{exp.workplace}, {exp.location}</span> - {exp.role}</p>
                        </>
                    ))}
                </div>
                <h1 className="text-3xl font-bold pt-10">
                    Education
                </h1>
                <div className="max-w-2xl text-left">
                    {education.map((educ) => (
                        <>
                            <p className="text-sm text-neutral-500 dark:text-neutral-300 pt-6">{educ.dates}</p>
                            <p><span className="font-bold">{educ.name}, {educ.location}</span> - {educ.major}</p>
                            <p className="text-xs text-neutral-500 dark:text-neutral-300">{educ.bonus}</p>
                        </>
                    ))}
                </div>
            </div>
            <div>
                <h1 className="text-3xl font-bold py-10">
                    Projects at a glance
                </h1>
                <div className="mx-auto w-full max-w-6xl px-6">
                    <div className="w-full rounded-3xl py-6 [clip-path:inset(0_round_1.5rem)]">
                        <CylinderCarousel
                            variant="convex"
                            itemSize={280}
                            visibleItems={3}
                            height={360}
                            dragSpeed={0.65}
                            wheelSpeed={0.65}
                            autoRotate
                            autoRotateSpeed={0.12}
                            className="w-full"
                        >
                            {projectList.map((project) => (
                                <Card
                                    key={project.id}
                                    className="absolute left-1/2 top-1/2 flex h-[65%] w-full -translate-x-1/2 -translate-y-1/2 flex-col justify-center overflow-hidden rounded-xl text-center"
                                >
                                    <CardHeader className="px-4 pb-2 pt-5">
                                        <CardTitle className="text-base font-bold leading-tight sm:text-xl">
                                            {project.name}
                                        </CardTitle>
                                    </CardHeader>
                                    <CardContent className="px-4 pb-5 pt-0 text-sm">
                                        {project.description}
                                    </CardContent>
                                </Card>
                            ))}
                        </CylinderCarousel>
                    </div>
                    <p className="pb-8 text-center text-xs text-zinc-500">
                        Drag, scroll, or use arrow keys to roll
                    </p>
                </div>
            </div>
        </>
    )
}
export default MainBody