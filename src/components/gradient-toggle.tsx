import { Sparkles } from "lucide-react"
import { useTheme } from "@/components/theme-provider"
import { Button } from "@/components/ui/button"
import {
    Tooltip,
    TooltipContent,
    TooltipProvider,
    TooltipTrigger,
} from "@/components/ui/tooltip"

export function GradientToggle() {
    const { gradient, setGradient } = useTheme()
    const label = gradient ? "Disable gradient background" : "Enable gradient background"

    return (
        <TooltipProvider>
            <Tooltip>
                <TooltipTrigger asChild>
                    <Button
                        type="button"
                        variant="ghost"
                        size="icon"
                        className={`h-8 w-8 border border-transparent px-0 hover:border-transparent hover:bg-zinc-200 ${gradient ? "text-indigo-600 dark:text-indigo-300" : ""}`}
                        aria-label={label}
                        aria-pressed={gradient}
                        onClick={() => setGradient(!gradient)}
                    >
                        <Sparkles />
                    </Button>
                </TooltipTrigger>
                <TooltipContent>{label}</TooltipContent>
            </Tooltip>
        </TooltipProvider>
    )
}
