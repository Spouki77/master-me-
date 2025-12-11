import { Button } from "@/components/ui/Button";
import { db } from "@/lib/db";
import { ChevronLeft } from "lucide-react";
import Link from "next/link";
import { redirect } from "next/navigation";
import { v4 as uuidv4 } from "uuid";

export default function NewModulePage() {
    async function createModule(formData: FormData) {
        "use server";

        const title = formData.get("title") as string;
        const description = formData.get("description") as string;
        const slug = formData.get("slug") as string;
        const category = formData.get("category") as string;
        const difficulty = formData.get("difficulty") as any;

        if (!title || !slug) {
            // Handle validation error
            return;
        }

        db.modules.create({
            id: uuidv4(),
            title,
            description,
            slug,
            category,
            difficulty,
            lessons: []
        });

        redirect("/admin/modules");
    }

    return (
        <div className="max-w-2xl mx-auto space-y-8">
            <div>
                <Link href="/admin/modules" className="inline-flex items-center text-sm text-muted-foreground hover:text-primary mb-4 transition-colors">
                    <ChevronLeft className="h-4 w-4 mr-1" />
                    Back to Modules
                </Link>
                <h1 className="text-3xl font-bold tracking-tight">Create New Module</h1>
                <p className="text-muted-foreground">Add a new learning module to the platform.</p>
            </div>

            <form action={createModule} className="space-y-6 bg-card p-8 rounded-xl border border-border shadow-sm">
                <div className="space-y-2">
                    <label htmlFor="title" className="text-sm font-medium leading-none">
                        Module Title
                    </label>
                    <input
                        id="title"
                        name="title"
                        type="text"
                        required
                        className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                        placeholder="e.g., Advanced Cardiology"
                    />
                </div>

                <div className="space-y-2">
                    <label htmlFor="slug" className="text-sm font-medium leading-none">
                        Slug (URL Friendly)
                    </label>
                    <input
                        id="slug"
                        name="slug"
                        type="text"
                        required
                        className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                        placeholder="e.g., advanced-cardiology"
                    />
                </div>

                <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                        <label htmlFor="category" className="text-sm font-medium">
                            Category
                        </label>
                        <input
                            id="category"
                            name="category"
                            required
                            className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                            placeholder="e.g. Cardiology"
                        />
                    </div>

                    <div className="space-y-2">
                        <label htmlFor="difficulty" className="text-sm font-medium">
                            Difficulty
                        </label>
                        <select
                            id="difficulty"
                            name="difficulty"
                            className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                        >
                            <option value="beginner">Beginner</option>
                            <option value="intermediate">Intermediate</option>
                            <option value="advanced">Advanced</option>
                        </select>
                    </div>
                </div>

                <div className="space-y-2">
                    <label htmlFor="description" className="text-sm font-medium leading-none">
                        Description
                    </label>
                    <textarea
                        id="description"
                        name="description"
                        rows={4}
                        className="flex w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                        placeholder="Brief description of the module content..."
                    />
                </div>

                <div className="flex justify-end gap-4 pt-4">
                    <Link href="/admin/modules">
                        <Button variant="ghost" type="button">Cancel</Button>
                    </Link>
                    <Button type="submit">Create Module</Button>
                </div>
            </form>
        </div>
    );
}
