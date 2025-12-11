import { db } from "@/lib/db";
import { notFound } from "next/navigation";
import { Navbar } from "@/components/layout/Navbar";
import { CourseCard } from "@/components/dashboard/CourseCard";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/Avatar";
import { Badge } from "@/components/ui/Badge";
import { ChevronLeft, Mail, Award } from "lucide-react";
import Link from "next/link";

export default async function TeacherProfilePage({ params }: { params: Promise<{ id: string }> }) {
    const { id } = await params;
    const teacher = db.users.findById(id);

    if (!teacher || teacher.role !== 'teacher') {
        notFound();
    }

    const teacherModules = db.modules.findAll().filter(m => m.teacherId === teacher.id);

    return (
        <div className="min-h-screen bg-background">
            <Navbar />

            <main className="container max-w-5xl mx-auto py-8 px-4">
                <Link href="/dashboard" className="inline-flex items-center text-sm text-muted-foreground hover:text-primary mb-8 transition-colors">
                    <ChevronLeft className="h-4 w-4 mr-1" />
                    Back to Dashboard
                </Link>

                {/* Teacher Header */}
                <div className="bg-card rounded-xl border border-border p-8 mb-12 shadow-sm">
                    <div className="flex flex-col md:flex-row items-start gap-8">
                        <Avatar className="h-32 w-32 border-4 border-background shadow-md">
                            <AvatarImage src={teacher.avatar} alt={teacher.name} />
                            <AvatarFallback className="text-4xl">{teacher.name[0]}</AvatarFallback>
                        </Avatar>

                        <div className="flex-1 space-y-4">
                            <div>
                                <h1 className="text-3xl font-bold tracking-tight mb-2">{teacher.name}</h1>
                                <div className="flex items-center gap-2 text-muted-foreground">
                                    <Award className="h-4 w-4 text-primary" />
                                    <span>Verified Instructor</span>
                                </div>
                            </div>

                            <p className="text-lg text-muted-foreground leading-relaxed max-w-2xl">
                                {teacher.bio || "No biography available."}
                            </p>

                            {teacher.skills && (
                                <div className="flex flex-wrap gap-2">
                                    {teacher.skills.map(skill => (
                                        <Badge key={skill} variant="secondary">
                                            {skill}
                                        </Badge>
                                    ))}
                                </div>
                            )}
                        </div>
                    </div>
                </div>

                {/* Teacher's Courses */}
                <div className="space-y-6">
                    <h2 className="text-2xl font-bold tracking-tight">Courses by {teacher.name}</h2>
                    {teacherModules.length > 0 ? (
                        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                            {teacherModules.map((module) => (
                                <CourseCard
                                    key={module.id}
                                    id={module.slug}
                                    title={module.title}
                                    description={module.description}
                                    progress={0} // Public view doesn't show user progress
                                    totalLessons={module.chapters.reduce((acc, c) => acc + c.lessons.length, 0)}
                                    completedLessons={0}
                                />
                            ))}
                        </div>
                    ) : (
                        <p className="text-muted-foreground">No courses available yet.</p>
                    )}
                </div>
            </main>
        </div>
    );
}
