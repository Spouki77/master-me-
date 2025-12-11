import { db } from "@/lib/db";
import { getSession } from "@/lib/auth";
import { redirect } from "next/navigation";
import { CourseCard } from "@/components/dashboard/CourseCard";
import { BookOpen } from "lucide-react";
import { Button } from "@/components/ui/Button";
import Link from "next/link";

export default async function MyModulesPage() {
    const session = await getSession();
    if (!session) redirect("/login");

    const modules = db.modules.findAll();
    const progress = db.progress.findByUser(session.id);
    const user = db.users.findById(session.id);

    const enrolledIds = new Set(user?.enrolledModuleIds || []);

    // Also include modules with progress (legacy support or implicit enrollment)
    const activeModuleIds = new Set(progress.map(p => {
        const module = modules.find(m => m.chapters.flatMap(c => c.lessons).some(l => l.id === p.lessonId));
        return module?.id;
    }).filter(Boolean));

    // Merge enrolled and active
    const allMyModuleIds = new Set([...enrolledIds, ...activeModuleIds]);

    const myModules = modules.filter(m => allMyModuleIds.has(m.id));

    return (
        <div className="space-y-8">
            <div>
                <h1 className="text-3xl font-bold tracking-tight">My Modules</h1>
                <p className="text-muted-foreground">Continue learning where you left off.</p>
            </div>

            {myModules.length > 0 ? (
                <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                    {myModules.map((module) => {
                        // Calculate progress for this module
                        const allLessons = module.chapters.flatMap(c => c.lessons);
                        const moduleLessonIds = new Set(allLessons.map(l => l.id));
                        const completedCount = progress.filter(p => moduleLessonIds.has(p.lessonId) && p.completed).length;
                        const totalLessons = allLessons.length;
                        const progressPercentage = totalLessons > 0 ? Math.round((completedCount / totalLessons) * 100) : 0;

                        return (
                            <CourseCard
                                key={module.id}
                                id={module.slug}
                                title={module.title}
                                description={module.description}
                                progress={progressPercentage}
                                totalLessons={totalLessons}
                                completedLessons={completedCount}
                            />
                        );
                    })}
                </div>
            ) : (
                <div className="text-center py-12 bg-card rounded-xl border border-border">
                    <div className="inline-flex p-4 rounded-full bg-primary/10 text-primary mb-4">
                        <BookOpen className="h-8 w-8" />
                    </div>
                    <h3 className="text-xl font-bold mb-2">No Active Modules</h3>
                    <p className="text-muted-foreground mb-6 max-w-md mx-auto">
                        You haven't started any modules yet. Explore the dashboard to find a topic that interests you.
                    </p>
                    <Link href="/dashboard">
                        <Button>Browse Modules</Button>
                    </Link>
                </div>
            )}
        </div>
    );
}
