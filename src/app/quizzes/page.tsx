import { db } from "@/lib/db";
import { getSession } from "@/lib/auth";
import { redirect } from "next/navigation";
import Link from "next/link";
import { BrainCircuit, CheckCircle2, PlayCircle } from "lucide-react";
import { Button } from "@/components/ui/Button";

export default async function QuizzesPage() {
    const session = await getSession();
    if (!session) redirect("/login");

    const modules = db.modules.findAll();
    const progress = db.progress.findByUser(session.id);

    // Extract all quizzes from all modules
    const allQuizzes = modules.flatMap(module =>
        module.lessons
            .filter(lesson => lesson.type === 'quiz')
            .map(quiz => {
                const lessonProgress = progress.find(p => p.lessonId === quiz.id);
                return {
                    ...quiz,
                    moduleTitle: module.title,
                    moduleSlug: module.slug,
                    completed: !!lessonProgress?.completed,
                    score: lessonProgress?.score
                };
            })
    );

    return (
        <div className="space-y-8">
            <div>
                <h1 className="text-3xl font-bold tracking-tight">Quizzes Hub</h1>
                <p className="text-muted-foreground">Test your knowledge across all modules.</p>
            </div>

            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {allQuizzes.map((quiz) => (
                    <div key={quiz.id} className="bg-card rounded-xl border border-border p-6 shadow-sm flex flex-col">
                        <div className="flex items-start justify-between mb-4">
                            <div className="p-3 rounded-lg bg-primary/10 text-primary">
                                <BrainCircuit className="h-6 w-6" />
                            </div>
                            {quiz.completed && (
                                <div className="flex items-center gap-1 text-green-600 bg-green-50 dark:bg-green-900/20 px-2 py-1 rounded-full text-xs font-medium">
                                    <CheckCircle2 className="h-3 w-3" />
                                    Completed
                                </div>
                            )}
                        </div>

                        <h3 className="font-bold text-lg mb-1">{quiz.title}</h3>
                        <p className="text-sm text-muted-foreground mb-4">
                            Module: {quiz.moduleTitle}
                        </p>

                        <div className="mt-auto pt-4 border-t border-border flex items-center justify-between">
                            {quiz.score !== undefined && (
                                <span className="text-sm font-medium">
                                    Score: {quiz.score}
                                </span>
                            )}
                            <Link href={`/learn/${quiz.moduleSlug}?lesson=${quiz.id}`} className="ml-auto">
                                <Button size="sm" variant={quiz.completed ? "outline" : "default"}>
                                    {quiz.completed ? "Retake Quiz" : "Start Quiz"}
                                    <PlayCircle className="ml-2 h-4 w-4" />
                                </Button>
                            </Link>
                        </div>
                    </div>
                ))}

                {allQuizzes.length === 0 && (
                    <div className="col-span-full text-center py-12 text-muted-foreground">
                        No quizzes available yet. Check back later!
                    </div>
                )}
            </div>
        </div>
    );
}
