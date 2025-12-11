import { db } from "@/lib/db";
import { getSession } from "@/lib/auth";
import { redirect } from "next/navigation";
import { UserCircle, Mail, Calendar, Trophy, Star, Target } from "lucide-react";
import { Button } from "@/components/ui/Button";
import Link from "next/link";

export default async function ProfilePage() {
    const session = await getSession();
    if (!session) redirect("/login");

    const user = db.users.findById(session.id);
    if (!user) redirect("/login");

    const progress = db.progress.findByUser(user.id);
    const completedLessons = progress.filter(p => p.completed).length;
    const totalScore = progress.reduce((acc, curr) => acc + (curr.score || 0), 0);

    return (
        <div className="space-y-8">
            <div className="flex items-center justify-between">
                <h1 className="text-3xl font-bold tracking-tight">My Profile</h1>
                <Link href="/onboarding">
                    <Button variant="outline">Edit Interests & Goals</Button>
                </Link>
            </div>

            <div className="grid gap-6 md:grid-cols-2">
                {/* User Info Card */}
                <div className="bg-card rounded-xl border border-border p-6 shadow-sm">
                    <div className="flex items-center gap-4 mb-6">
                        <div className="h-20 w-20 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                            <UserCircle className="h-10 w-10" />
                        </div>
                        <div>
                            <h2 className="text-2xl font-bold">{user.name}</h2>
                            <p className="text-muted-foreground capitalize">{user.role}</p>
                        </div>
                    </div>

                    <div className="space-y-4">
                        <div className="flex items-center gap-3 text-muted-foreground">
                            <Mail className="h-5 w-5" />
                            <span>{user.email}</span>
                        </div>
                        <div className="flex items-center gap-3 text-muted-foreground">
                            <Calendar className="h-5 w-5" />
                            <span>Joined {new Date(user.createdAt).toLocaleDateString()}</span>
                        </div>
                    </div>
                </div>

                {/* Stats Card */}
                <div className="bg-card rounded-xl border border-border p-6 shadow-sm">
                    <h3 className="font-semibold mb-6 text-lg">Learning Stats</h3>
                    <div className="grid grid-cols-2 gap-4">
                        <div className="p-4 rounded-lg bg-primary/5 border border-primary/10 text-center">
                            <Trophy className="h-8 w-8 text-primary mx-auto mb-2" />
                            <p className="text-2xl font-bold">{completedLessons}</p>
                            <p className="text-xs text-muted-foreground">Lessons Completed</p>
                        </div>
                        <div className="p-4 rounded-lg bg-yellow-500/5 border border-yellow-500/10 text-center">
                            <Star className="h-8 w-8 text-yellow-500 mx-auto mb-2" />
                            <p className="text-2xl font-bold">{totalScore}</p>
                            <p className="text-xs text-muted-foreground">Total XP</p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Interests & Goals */}
            <div className="grid gap-6 md:grid-cols-2">
                <div className="bg-card rounded-xl border border-border p-6 shadow-sm">
                    <h3 className="font-semibold mb-4 flex items-center gap-2">
                        <Target className="h-5 w-5 text-primary" />
                        Your Interests
                    </h3>
                    <div className="flex flex-wrap gap-2">
                        {user.interests?.map((interest) => (
                            <span key={interest} className="px-3 py-1 rounded-full bg-secondary text-secondary-foreground text-sm font-medium capitalize">
                                {interest}
                            </span>
                        )) || <p className="text-muted-foreground text-sm">No interests selected.</p>}
                    </div>
                </div>

                <div className="bg-card rounded-xl border border-border p-6 shadow-sm">
                    <h3 className="font-semibold mb-4 flex items-center gap-2">
                        <Trophy className="h-5 w-5 text-primary" />
                        Your Goals
                    </h3>
                    <div className="space-y-2">
                        {user.goals?.map((goal) => (
                            <div key={goal} className="flex items-center gap-2 text-sm">
                                <div className="h-2 w-2 rounded-full bg-green-500" />
                                <span className="capitalize">{goal}</span>
                            </div>
                        )) || <p className="text-muted-foreground text-sm">No goals set.</p>}
                    </div>
                </div>
            </div>
        </div>
    );
}
