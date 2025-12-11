import { Navbar } from "@/components/layout/Navbar";
import { ChevronLeft } from "lucide-react";
import Link from "next/link";
import { db } from "@/lib/db";
import { notFound } from "next/navigation";
import { ModuleClient } from "@/components/learn/ModuleClient";

export default async function ModulePage({ params }: { params: Promise<{ moduleId: string }> }) {
    const { moduleId } = await params;
    const module = db.modules.findBySlug(moduleId);

    if (!module) {
        notFound();
    }

    return (
        <div className="min-h-screen flex flex-col bg-background">
            <Navbar />

            <main className="flex-1 container max-w-5xl py-8 px-4">
                <Link href="/dashboard" className="inline-flex items-center text-sm text-muted-foreground hover:text-primary mb-6 transition-colors">
                    <ChevronLeft className="h-4 w-4 mr-1" />
                    Back to Dashboard
                </Link>

                <div className="mb-8">
                    <h1 className="text-3xl font-bold tracking-tight mb-2">{module.title}</h1>
                    <p className="text-muted-foreground">{module.description}</p>
                </div>

                <ModuleClient module={module} />
            </main>
        </div>
    );
}
