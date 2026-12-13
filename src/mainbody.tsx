import {
    Carousel,
    CarouselContent,
    CarouselItem,
    CarouselNext,
    CarouselPrevious,
} from "@/components/ui/carousel"
import {
    Card,
    CardContent,
    CardDescription,
    // CardFooter,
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
                <h1 className="metallic-heading text-3xl font-bold pb-5">
                    About Me
                </h1>
                <p className="max-w-2xl text-left">Hi, I am a third-year student at Simon Fraser University majoring in Computing Science. I am currently interning at the Canada Revenue Agency.</p>
            </div>
            <div className="mx-auto flex w-full max-w-xl flex-col items-start px-6">
                <h1 className="metallic-heading text-3xl font-bold">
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
                <h1 className="metallic-heading text-3xl font-bold pt-10">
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
                <h1 className="metallic-heading text-3xl font-bold py-10">
                    Projects at a glance
                </h1>
                <Carousel className="mx-auto w-full max-w-xl px-6">
                    <CarouselContent>
                        {projectList.map((project) => (
                            <CarouselItem>
                                <Card className="h-72" key={project.id}>
                                    <CardHeader className="h-[100px]">
                                        <CardTitle className="text-3xl font-bold">{project.name}</CardTitle>
                                    </CardHeader>
                                    <CardDescription></CardDescription>
                                    <CardContent>{project.description}</CardContent>
                                </Card>
                            </CarouselItem>
                        ))}
                    </CarouselContent>
                    <CarouselPrevious />
                    <CarouselNext />
                </Carousel>
            </div>
        </>
    )
}
export default MainBody