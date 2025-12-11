import { db } from "@/lib/db";
import { getSession } from "@/lib/auth";
import { redirect } from "next/navigation";
import { Button } from "@/components/ui/Button";
import { CheckCircle, PlayCircle, BookOpen, BarChart, Clock, Star, User as UserIcon } from "lucide-react";
import EnrollButton from "./EnrollButton";
import Link from "next/link";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/Avatar";

export default async function CourseDetailsPage({ params }: { params: Promise<{ slug: string }> }) {
    const session = await getSession();
    const { slug } = await params;
    const module = db.modules.findBySlug(slug);

    if (!module) {
        return <div>Course not found</div>;
    }

    const user = session ? db.users.findById(session.id) : null;
    const isEnrolled = user?.enrolledModuleIds?.includes(module.id);
    const teacher = module.teacherId ? db.users.findById(module.teacherId) : null;

    // Calculate Ratings
    const ratingCount = module.ratings?.length || 0;
    const averageRating = ratingCount > 0
        ? (module.ratings!.reduce((acc, r) => acc + r.score, 0) / ratingCount).toFixed(1)
        : "New";

    const totalLessons = module.chapters.reduce((acc, c) => acc + c.lessons.length, 0);

    return (
        <div className="min-h-screen bg-background">
            {/* Hero Section */}
            <div className="bg-primary/5 border-b border-primary/10 py-12 md:py-20">
                <div className="container mx-auto px-4 max-w-5xl">
                    <div className="flex flex-col md:flex-row gap-8 items-start">
                        <div className="flex-1 space-y-6">
                            <div className="flex items-center gap-3 text-sm font-medium text-primary">
                                <span className="px-3 py-1 rounded-full bg-primary/10 capitalize">
                                    {module.category || "General"}
                                </span>
                                <span className="px-3 py-1 rounded-full bg-primary/10 capitalize">
                                    {module.difficulty || "All Levels"}
                                </span>
                                <div className="flex items-center gap-1 text-amber-500">
                                    <Star className="h-4 w-4 fill-current" />
                                    <span className="font-bold">{averageRating}</span>
                                    <span className="text-muted-foreground font-normal">({ratingCount} reviews)</span>
                                </div>
                            </div>

                            <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-foreground">
                                {module.title}
                            </h1>
                            <p className="text-xl text-muted-foreground leading-relaxed">
                                {module.description}
                            </p>

                            {/* Teacher Info */}
                            {teacher && (
                                <Link href={`/teachers/${teacher.id}`} className="flex items-center gap-3 group">
                                    <Avatar className="h-10 w-10 border border-border">
                                        <AvatarImage src={teacher.avatar} />
                                        <AvatarFallback>{teacher.name[0]}</AvatarFallback>
                                    </Avatar>
                                    <div>
                                        <p className="text-sm text-muted-foreground">Created by</p>
                                        <p className="font-medium group-hover:text-primary transition-colors">{teacher.name}</p>
                                    </div>
                                </Link>
                            )}

                            <div className="flex flex-wrap gap-4 pt-4">
                                {isEnrolled ? (
                                    <Link href={`/learn/${module.slug}`}>
                                        <Button size="lg" className="gap-2">
                                            Continue Learning
                                            <PlayCircle className="h-5 w-5" />
                                        </Button>
                                    </Link>
                                ) : (
                                    <EnrollButton moduleId={module.id} />
                                )}
                            </div>
                        </div>

                        {/* Course Stats / Meta / Image */}
                        <div className="w-full md:w-80 space-y-6">
                            {module.image && (
                                <div className="rounded-xl overflow-hidden border border-border shadow-sm aspect-video relative">
                                    <img
                                        src={module.image}
                                        alt={module.title}
                                        className="w-full h-full object-cover"
                                    />
                                </div>
                            )}

                            <div className="bg-card rounded-xl border border-border p-6 shadow-sm space-y-4">
                                <div className="flex items-center gap-3">
                                    <BookOpen className="h-5 w-5 text-primary" />
                                    <div>
                                        <p className="font-medium">Lessons</p>
                                        <p className="text-sm text-muted-foreground">{totalLessons} lessons</p>
                                    </div>
                                </div>
                                <div className="flex items-center gap-3">
                                    <BarChart className="h-5 w-5 text-primary" />
                                    <div>
                                        <p className="font-medium">Level</p>
                                        <p className="text-sm text-muted-foreground capitalize">{module.difficulty || "Beginner"}</p>
                                    </div>
                                </div>
                                <div className="flex items-center gap-3">
                                    <Clock className="h-5 w-5 text-primary" />
                                    <div>
                                        <p className="font-medium">Duration</p>
                                        <p className="text-sm text-muted-foreground">Self-paced</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Syllabus Section (Chapters) */}
            <div className="container mx-auto px-4 max-w-5xl py-12">
                <h2 className="text-2xl font-bold mb-8">Course Syllabus</h2>
                <div className="space-y-6">
                    {module.chapters.map((chapter, chapterIndex) => (
                        <div key={chapter.id} className="border border-border rounded-xl overflow-hidden bg-card">
                            <div className="bg-muted/30 px-6 py-4 border-b border-border">
                                <h3 className="font-semibold text-lg">
                                    Chapter {chapterIndex + 1}: {chapter.title}
                                </h3>
                            </div>
                            <div className="divide-y divide-border">
                                {chapter.lessons.map((lesson, lessonIndex) => (
                                    <div
                                        key={lesson.id}
                                        className="flex items-center gap-4 p-4 hover:bg-muted/20 transition-colors"
                                    >
                                        <div className="h-8 w-8 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold text-sm shrink-0">
                                            {lessonIndex + 1}
                                        </div>
                                        <div className="flex-1">
                                            <h4 className="font-medium">{lesson.title}</h4>
                                            <p className="text-sm text-muted-foreground capitalize">{lesson.type}</p>
                                        </div>
                                        {isEnrolled && (
                                            <Link href={`/learn/${module.slug}?lesson=${lesson.id}`}>
                                                <Button variant="ghost" size="sm">Start</Button>
                                            </Link>
                                        )}
                                    </div>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
