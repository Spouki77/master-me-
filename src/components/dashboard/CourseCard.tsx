import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { PlayCircle, FileText, HelpCircle } from "lucide-react";

interface CourseCardProps {
    id: string;
    title: string;
    description: string;
    progress: number;
    videoCount: number;
    articleCount: number;
    quizCount: number;
}

export function CourseCard({
    id,
    title,
    description,
    progress,
    videoCount,
    articleCount,
    quizCount,
}: CourseCardProps) {
    return (
        <div className="bg-card rounded-xl border border-border shadow-sm overflow-hidden flex flex-col h-full hover:shadow-md transition-shadow">
            <div className="h-32 bg-gradient-to-r from-primary/20 to-secondary/20 flex items-center justify-center">
                <PlayCircle className="h-12 w-12 text-primary/50" />
            </div>

            <div className="p-6 flex-1 flex flex-col">
                <h3 className="font-bold text-lg mb-2 line-clamp-1">{title}</h3>
                <p className="text-sm text-muted-foreground mb-4 line-clamp-2 flex-1">
                    {description}
                </p>

                <div className="flex items-center gap-4 text-xs text-muted-foreground mb-4">
                    <div className="flex items-center gap-1">
                        <PlayCircle className="h-3 w-3" />
                        <span>{videoCount} Videos</span>
                    </div>
                    <div className="flex items-center gap-1">
                        <FileText className="h-3 w-3" />
                        <span>{articleCount} Articles</span>
                    </div>
                    <div className="flex items-center gap-1">
                        <HelpCircle className="h-3 w-3" />
                        <span>{quizCount} Quizzes</span>
                    </div>
                </div>

                <div className="space-y-2">
                    <div className="flex justify-between text-xs font-medium">
                        <span>Progress</span>
                        <span>{progress}%</span>
                    </div>
                    <div className="h-2 w-full bg-muted rounded-full overflow-hidden">
                        <div
                            className="h-full bg-primary transition-all duration-500"
                            style={{ width: `${progress}%` }}
                        />
                    </div>
                </div>

                <Link href={`/learn/${id}`} className="mt-4">
                    <Button className="w-full" variant={progress > 0 ? "outline" : "primary"}>
                        {progress > 0 ? "Continue Learning" : "Start Module"}
                    </Button>
                </Link>
            </div>
        </div>
    );
}
