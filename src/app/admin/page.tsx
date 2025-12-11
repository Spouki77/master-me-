import { Users, BookOpen, Activity, Plus } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { db } from "@/lib/db";

export default function AdminDashboard() {
    const users = db.users.findAll();
    const modules = db.modules.findAll();
    const progress = db.read().progress;

    // Calculate stats
    const totalStudents = users.filter(u => u.role === 'student').length;
    const activeLearners = new Set(progress.map(p => p.userId)).size;
    const totalModules = modules.length;

    return (
        <div className="space-y-8">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight">Admin Overview</h1>
                    <p className="text-muted-foreground">Manage your platform and view key metrics.</p>
                </div>
                <Button>
                    <Plus className="mr-2 h-4 w-4" />
                    Create Module
                </Button>
            </div>

            {/* Stats Grid */}
            <div className="grid gap-4 md:grid-cols-3">
                <div className="p-6 bg-card rounded-xl border border-border shadow-sm">
                    <div className="flex items-center justify-between mb-4">
                        <h3 className="font-medium text-muted-foreground">Total Students</h3>
                        <Users className="h-5 w-5 text-primary" />
                    </div>
                    <p className="text-3xl font-bold">{totalStudents}</p>
                    <p className="text-xs text-muted-foreground mt-1">+12% from last month</p>
                </div>
                <div className="p-6 bg-card rounded-xl border border-border shadow-sm">
                    <div className="flex items-center justify-between mb-4">
                        <h3 className="font-medium text-muted-foreground">Active Modules</h3>
                        <BookOpen className="h-5 w-5 text-secondary" />
                    </div>
                    <p className="text-3xl font-bold">{totalModules}</p>
                    <p className="text-xs text-muted-foreground mt-1">{modules.length} published</p>
                </div>
                <div className="p-6 bg-card rounded-xl border border-border shadow-sm">
                    <div className="flex items-center justify-between mb-4">
                        <h3 className="font-medium text-muted-foreground">Active Learners</h3>
                        <Activity className="h-5 w-5 text-accent" />
                    </div>
                    <p className="text-3xl font-bold">{activeLearners}</p>
                    <p className="text-xs text-muted-foreground mt-1">Current session users</p>
                </div>
            </div>

            {/* Recent Activity */}
            <div className="grid gap-8 md:grid-cols-2">
                <div className="p-6 bg-card rounded-xl border border-border shadow-sm">
                    <h3 className="font-semibold mb-4">Recent Signups</h3>
                    <div className="space-y-4">
                        {users.slice(-5).reverse().map((user) => (
                            <div key={user.id} className="flex items-center justify-between border-b border-border/50 pb-2 last:border-0 last:pb-0">
                                <div>
                                    <p className="font-medium">{user.name}</p>
                                    <p className="text-sm text-muted-foreground">{user.email}</p>
                                </div>
                                <span className="text-xs text-muted-foreground">
                                    {new Date(user.createdAt).toLocaleDateString()}
                                </span>
                            </div>
                        ))}
                        {users.length === 0 && <p className="text-muted-foreground">No users yet.</p>}
                    </div>
                </div>

                <div className="p-6 bg-card rounded-xl border border-border shadow-sm">
                    <h3 className="font-semibold mb-4">Popular Modules</h3>
                    <div className="space-y-4">
                        {modules.slice(0, 3).map(mod => (
                            <div key={mod.id} className="flex items-center gap-3">
                                <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center text-primary font-bold">
                                    {mod.title.charAt(0)}
                                </div>
                                <div>
                                    <p className="font-medium">{mod.title}</p>
                                    <p className="text-sm text-muted-foreground">{mod.lessons.length} lessons</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}
