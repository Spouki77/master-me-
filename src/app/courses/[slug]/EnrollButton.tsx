"use client";

import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { useRouter } from "next/navigation";
import { Loader2 } from "lucide-react";

export default function EnrollButton({ moduleId }: { moduleId: string }) {
    const [isLoading, setIsLoading] = useState(false);
    const router = useRouter();

    const handleEnroll = async () => {
        setIsLoading(true);
        try {
            const response = await fetch("/api/courses/enroll", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ moduleId }),
            });

            if (response.ok) {
                router.refresh(); // Refresh to update UI state
            }
        } catch (error) {
            console.error("Enrollment failed", error);
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <Button size="lg" onClick={handleEnroll} disabled={isLoading}>
            {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
            Enroll Now
        </Button>
    );
}
