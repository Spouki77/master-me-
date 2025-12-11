import { Button } from "@/components/ui/Button";
import { db } from "@/lib/db";
import { Plus, Trash2, Edit } from "lucide-react";
import Link from "next/link";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

export default function AdminModulesPage() {
    const modules = db.modules.findAll();

    async function deleteModule(formData: FormData) {
        "use server";
        const moduleId = formData.get("moduleId") as string;
        // Note: db.modules.delete is not implemented yet in db.ts, we need to add it.
        // For now, let's just log it or implement the delete method in db.ts first.
        console.log("Deleting module", moduleId);

        // Implementation of delete in db.ts is needed.
        const data = db.read();
        data.modules = data.modules.filter(m => m.id !== moduleId);
        db.write(data);

        revalidatePath("/admin/modules");
    }

    return (
        <div className="space-y-8">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight">Manage Modules</h1>
                    <p className="text-muted-foreground">Create, edit, and remove learning modules.</p>
                </div>
                <Link href="/admin/modules/new">
                    <Button>
                        <Plus className="mr-2 h-4 w-4" />
                        Create Module
                    </Button>
                </Link>
            </div>

            <div className="bg-card rounded-xl border border-border shadow-sm overflow-hidden">
                <table className="w-full text-sm text-left">
                    <thead className="bg-muted/50 text-muted-foreground font-medium border-b border-border">
                        <tr>
                            <th className="px-6 py-4">Title</th>
                            <th className="px-6 py-4">Slug</th>
                            <th className="px-6 py-4">Lessons</th>
                            <th className="px-6 py-4 text-right">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-border">
                        {modules.map((module) => (
                            <tr key={module.id} className="hover:bg-muted/50 transition-colors">
                                <td className="px-6 py-4 font-medium">{module.title}</td>
                                <td className="px-6 py-4 text-muted-foreground">{module.slug}</td>
                                <td className="px-6 py-4">{module.lessons.length}</td>
                                <td className="px-6 py-4 text-right">
                                    <div className="flex items-center justify-end gap-2">
                                        <Button variant="ghost" size="icon" disabled>
                                            <Edit className="h-4 w-4 text-muted-foreground" />
                                        </Button>
                                        <form action={deleteModule}>
                                            <input type="hidden" name="moduleId" value={module.id} />
                                            <Button variant="ghost" size="icon" className="text-red-500 hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20">
                                                <Trash2 className="h-4 w-4" />
                                            </Button>
                                        </form>
                                    </div>
                                </td>
                            </tr>
                        ))}
                        {modules.length === 0 && (
                            <tr>
                                <td colSpan={4} className="px-6 py-8 text-center text-muted-foreground">
                                    No modules found. Create one to get started.
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
}
