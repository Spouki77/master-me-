"use client";

import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { useRouter } from "next/navigation";
import { Heart, Brain, Wind, Stethoscope, Microscope, GraduationCap, Trophy, Target } from "lucide-react";
import { cn } from "@/lib/utils";

const INTERESTS = [
    { id: "cardiology", label: "Cardiology", icon: Heart },
    { id: "neurology", label: "Neurology", icon: Brain },
    { id: "respiratory", label: "Respiratory", icon: Wind },
    { id: "general", label: "General Practice", icon: Stethoscope },
    { id: "pathology", label: "Pathology", icon: Microscope },
];

const GOALS = [
    { id: "exam", label: "Pass USMLE/Exams", icon: GraduationCap },
    { id: "skills", label: "Improve Clinical Skills", icon: Stethoscope },
    { id: "knowledge", label: "Deepen Knowledge", icon: Brain },
    { id: "daily", label: "Daily Practice", icon: Target },
];

export default function OnboardingPage() {
    const router = useRouter();
    const [step, setStep] = useState(1);
    const [selectedInterests, setSelectedInterests] = useState<string[]>([]);
    const [selectedGoals, setSelectedGoals] = useState<string[]>([]);
    const [isLoading, setIsLoading] = useState(false);

    const toggleInterest = (id: string) => {
        setSelectedInterests(prev =>
            prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]
        );
    };

    const toggleGoal = (id: string) => {
        setSelectedGoals(prev =>
            prev.includes(id) ? prev.filter(g => g !== id) : [...prev, id]
        );
    };

    const handleNext = () => {
        setStep(2);
    };

    const handleFinish = async () => {
        setIsLoading(true);
        try {
            // Save to backend
            const response = await fetch("/api/user/profile", {
                method: "PUT",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    interests: selectedInterests,
                    goals: selectedGoals,
                }),
            });

            if (!response.ok) {
                throw new Error("Failed to update profile");
            }

            router.push("/dashboard");
        } catch (error) {
            console.error("Failed to save onboarding data", error);
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-background p-4">
            <div className="max-w-2xl w-full space-y-8">
                <div className="text-center space-y-2">
                    <h1 className="text-3xl font-bold tracking-tight">
                        {step === 1 ? "What are you interested in?" : "What are your goals?"}
                    </h1>
                    <p className="text-muted-foreground">
                        {step === 1
                            ? "Select the medical topics you want to master."
                            : "Tell us what you want to achieve with MasterMed."}
                    </p>
                </div>

                {step === 1 && (
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                        {INTERESTS.map((interest) => {
                            const Icon = interest.icon;
                            const isSelected = selectedInterests.includes(interest.id);
                            return (
                                <button
                                    key={interest.id}
                                    onClick={() => toggleInterest(interest.id)}
                                    className={cn(
                                        "flex flex-col items-center justify-center p-6 rounded-xl border-2 transition-all gap-3",
                                        isSelected
                                            ? "border-primary bg-primary/5 text-primary"
                                            : "border-border hover:border-primary/50 hover:bg-muted/50"
                                    )}
                                >
                                    <Icon className="h-8 w-8" />
                                    <span className="font-medium">{interest.label}</span>
                                </button>
                            );
                        })}
                    </div>
                )}

                {step === 2 && (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {GOALS.map((goal) => {
                            const Icon = goal.icon;
                            const isSelected = selectedGoals.includes(goal.id);
                            return (
                                <button
                                    key={goal.id}
                                    onClick={() => toggleGoal(goal.id)}
                                    className={cn(
                                        "flex items-center p-4 rounded-xl border-2 transition-all gap-4 text-left",
                                        isSelected
                                            ? "border-primary bg-primary/5 text-primary"
                                            : "border-border hover:border-primary/50 hover:bg-muted/50"
                                    )}
                                >
                                    <div className={cn(
                                        "p-2 rounded-full",
                                        isSelected ? "bg-primary/10" : "bg-muted"
                                    )}>
                                        <Icon className="h-6 w-6" />
                                    </div>
                                    <span className="font-medium text-lg">{goal.label}</span>
                                </button>
                            );
                        })}
                    </div>
                )}

                <div className="flex justify-end pt-8">
                    {step === 1 ? (
                        <Button
                            size="lg"
                            onClick={handleNext}
                            disabled={selectedInterests.length === 0}
                            className="w-full md:w-auto"
                        >
                            Continue
                        </Button>
                    ) : (
                        <Button
                            size="lg"
                            onClick={handleFinish}
                            disabled={selectedGoals.length === 0 || isLoading}
                            className="w-full md:w-auto"
                        >
                            {isLoading ? "Setting up..." : "Start Learning"}
                        </Button>
                    )}
                </div>
            </div>
        </div>
    );
}
