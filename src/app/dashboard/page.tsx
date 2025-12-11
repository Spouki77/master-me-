import { CourseCard } from "@/components/dashboard/CourseCard";
import { db } from "@/lib/db";
import { getSession } from "@/lib/auth";
import { redirect } from "next/navigation";

export default async function DashboardPage() {
    const session = await getSession();
    if (!session) {
        redirect("/login");
    }

    const modules = db.modules.findAll();
    const userProgress = db.progress.findByUser(session.id as string);

    // Calculate progress for each module
    const modulesWithProgress = modules.map((module) => {
        const allLessons = module.chapters.flatMap(c => c.lessons);
        const completedLessons = userProgress.filter(
            (p) => p.completed && allLessons.some((l) => l.id === p.lessonId)
        );

        const progressPercent = allLessons.length > 0
            ? Math.round((completedLessons.length / allLessons.length) * 100)
            : 0;

        return {
            ...module,
            progress: progressPercent,
            videoCount: allLessons.filter(l => l.type === 'video').length,
            articleCount: allLessons.filter(l => l.type === 'article').length,
            quizCount: allLessons.filter(l => l.type === 'quiz').length,
        };
    });

    return (
        <div className="space-y-8">
            <div>
                <h1 className="text-3xl font-bold tracking-tight">Dashboard</h1>
                <p className="text-muted-foreground">Welcome back! Here's your learning progress.</p>
            </div>

            {/* Progress Overview */}
            <div className="grid gap-4 md:grid-cols-3">
                <div className="p-6 bg-primary/10 rounded-xl border border-primary/20">
                    <h3 className="font-medium text-primary mb-1">Modules in Progress</h3>
                    <p className="text-3xl font-bold">
                        {modulesWithProgress.filter(m => m.progress > 0 && m.progress < 100).length}
                    </p>
                </div>
                <div className="p-6 bg-secondary/10 rounded-xl border border-secondary/20">
                    <h3 className="font-medium text-secondary mb-1">Completed Modules</h3>
                    <p className="text-3xl font-bold">
                        {modulesWithProgress.filter(m => m.progress === 100).length}
                    </p>
                </div>
                <div className="p-6 bg-accent/10 rounded-xl border border-accent/20">
                    <h3 className="font-medium text-accent mb-1">Total Lessons Completed</h3>
                    <p className="text-3xl font-bold">
                        {userProgress.filter(p => p.completed).length}
                    </p>
                </div>
            </div>

            <div>
                <h2 className="text-xl font-bold mb-4">Available Modules</h2>
                <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                    {modulesWithProgress.map((module) => (
                        <CourseCard
                            key={module.id}
                            id={module.slug} // Use slug for URL
                            title={module.title}
                            description={module.description}
                            progress={module.progress}
                            videoCount={module.videoCount}
                            articleCount={module.articleCount}
                            quizCount={module.quizCount}
                        />
                    ))}
                </div>
            </div>
        </div>
    );
}
