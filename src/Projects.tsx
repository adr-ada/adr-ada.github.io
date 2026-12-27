import {
    Card,
    CardContent,
    // CardDescription,
    CardHeader,
    CardTitle,
} from "@/components/ui/card"
import { useTheme } from "@/components/theme-provider"

const Projects = () => {
    const { gradient } = useTheme()
    const projectList = [
        { id: 1, name: "DNA-PAINT protein Localization Analysis", description: "Developed an unsupervised ML pipeline in MATLAB to classify cell types from 3D DNA-Paint localization data using t-SNE and k-means clustering. Engineered 240-dimensional features from point cloud geometry, used spatial tiling to grow a 16-cell dataset into 1,024 samples, and applied t-SNE plus k-means clustering to identify cell-type groupings." },
        { id: 2, name: "PitchPal", description: "An AI-powered web app that generates pitch decks, logos, narration, and PowerPoint exports from startup details. Integrated Gemini, ElevenLabs, Supabase, and pptxGenJs into a polished Reach, TypeScript, and Vite app built for StormHacks 2025." },
        { id: 3, name: "Spotify Insights", description: "Designed and built an interactive web application to summarize users' Spotify data, providing personalized insight into their listening habits. Integrated the Spotify API to fetch real-time data. Built a mini player to enhance user engagement." },
        { id: 4, name: "PriceHunt", description: "Worked in a group of 5 to develop a full-stack android application, enabling users to save and compare prices of various items. Designed a user-friendly interface. Implemented a hybrid backend using Java and Kotlin. Incorporated Agile practices to promote iterative and incremental development." },
        { id: 5, name: "Emergency Dashboard", description: "Built a React-based web application to simluate an emergency communication system, with a focus on frontend development. Collaborated with a group of 5 members, using GIT for version control and conducting code reviews to maintain high-quality development standards. Utilized the DOM for efficient local data management. Deployed the application using Vercel." },
        { id: 6, name: "MadJack", description: "Collaborated in a group of 4 to create a black jack web game for Mountain Madness 2025 hackathon. Handled game implementation with JavaScript. Adopted Extreme Programming practices for rapid and efficient development." },
        { id: 7, name: "DestroyerX", description: "Led a team of 4 novice developers to design a 2-D space-themed game in Unity for FallHacks 2024 hackathon. Mentored the group in Unity and Git. Managed version control using GitHub to ensure continous collaboration." },
    ];

    // https://github.com/wesbos/hot-tips/tree/main/remix-ticket
    // https://github.com/simeydotme/pokemon-cards-css
    return (
        <div className="flex flex-col pb-16 overflow-x-hidden">
            <h1 className="mx-auto w-full max-w-[1200px] px-6 py-10 text-left text-3xl font-bold">
                My Projects
            </h1>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 px-6 max-w-[1200px] mx-auto w-full">
                {projectList.map((project) => (
                    <Card
                        key={project.id}
                        className={`${gradient ? "bg-white/50 dark:bg-zinc-950/50" : ""} min-h-[460px] w-full grid grid-rows-[120px_auto]`}
                    >
                        <CardHeader>
                            <CardTitle className="text-2xl font-bold">
                                {project.name}
                            </CardTitle>
                        </CardHeader>
                        <CardContent className="text-left">{project.description}</CardContent>
                    </Card>
                ))}
            </div>
        </div>
    );
};

export default Projects;