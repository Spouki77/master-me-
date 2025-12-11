import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { getSession } from "@/lib/auth";

export async function POST(req: Request) {
    try {
        const session = await getSession();
        if (!session) {
            return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
        }

        const { moduleId } = await req.json();
        if (!moduleId) {
            return NextResponse.json({ error: "Module ID is required" }, { status: 400 });
        }

        const user = db.users.findById(session.id);
        if (!user) {
            return NextResponse.json({ error: "User not found" }, { status: 404 });
        }

        const currentEnrollments = user.enrolledModuleIds || [];
        if (!currentEnrollments.includes(moduleId)) {
            db.users.update(user.id, {
                enrolledModuleIds: [...currentEnrollments, moduleId],
            });
        }

        return NextResponse.json({ success: true });
    } catch (error) {
        console.error("Enrollment error:", error);
        return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
    }
}
