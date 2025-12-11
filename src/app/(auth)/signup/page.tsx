import { AuthForm } from "@/components/auth/AuthForm";
import { Navbar } from "@/components/layout/Navbar";

export default function SignupPage() {
    return (
        <div className="min-h-screen flex flex-col bg-muted/30">
            <Navbar />
            <div className="flex-1 flex items-center justify-center p-4">
                <AuthForm type="signup" />
            </div>
        </div>
    );
}
