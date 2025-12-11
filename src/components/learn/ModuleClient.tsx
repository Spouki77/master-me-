"use client";

import { useState } from "react";
import { VideoPlayer } from "@/components/learn/VideoPlayer";
import { ArticleViewer } from "@/components/learn/ArticleViewer";
import { Quiz } from "@/components/learn/Quiz";
import { PlayCircle, FileText, HelpCircle } from "lucide-react";
import { cn } from "@/lib/utils";
import { Module, Lesson } from "@/lib/db";

export function ModuleClient({ module }: { module: Module }) {
    // Flatten lessons for easy navigation, but keep chapter structure for sidebar
    const allLessons = module.chapters.flatMap(c => c.lessons);
    const [activeLesson, setActiveLesson] = useState<Lesson>(allLessons[0]);

    if (!activeLesson) {
        return <div>No lessons available in this module.</div>;
    }

    return (
        <div className="grid lg:grid-cols-3 gap-8">
            {/* Main Content Area */}
            <div className="lg:col-span-2 space-y-6">
                {activeLesson.type === "video" && <VideoPlayer title={activeLesson.title} url={activeLesson.content} />}
                {activeLesson.type === "article" && <ArticleViewer content={activeLesson.content} />}
                {activeLesson.type === "quiz" && <Quiz data={activeLesson.content} />}
            </div>

            {/* Sidebar / Navigation */}
            <div className="space-y-6">
                <div className="bg-card rounded-xl border border-border p-4">
                    <h3 className="font-semibold mb-4 px-2">Course Content</h3>
                    <div className="space-y-4">
                        {module.chapters.map((chapter, index) => (
                            <div key={chapter.id}>
                                <h4 className="text-xs font-bold text-muted-foreground uppercase tracking-wider mb-2 px-2">
                                    Chapter {index + 1}: {chapter.title}
                                </h4>
                                <div className="space-y-1">
                                    {chapter.lessons.map((lesson) => (
                                        <button
                                            key={lesson.id}
                                            onClick={() => setActiveLesson(lesson)}
                                            className={cn(
                                                "w-full flex items-center gap-3 p-2 rounded-lg text-sm font-medium transition-colors text-left",
                                                activeLesson.id === lesson.id
                                                    ? "bg-primary/10 text-primary"
                                                    : "hover:bg-muted text-muted-foreground hover:text-foreground"
                                            )}
                                        >
                                            {lesson.type === "video" && <PlayCircle className="h-4 w-4 shrink-0" />}
                                            {lesson.type === "article" && <FileText className="h-4 w-4 shrink-0" />}
                                            {lesson.type === "quiz" && <HelpCircle className="h-4 w-4 shrink-0" />}
                                            <span className="truncate">{lesson.title}</span>
                                        </button>
                                    ))}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="bg-secondary/5 rounded-xl border border-secondary/20 p-6">
                    <h4 className="font-semibold text-secondary mb-2">Learning Tip</h4>
                    <p className="text-sm text-muted-foreground">
                        Complete lessons in order to maximize your understanding.
                    </p>
                </div>
            </div>
        </div>
    );
}
