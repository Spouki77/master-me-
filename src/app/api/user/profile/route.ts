import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { getSession } from "@/lib/auth";

export async function PUT(request: Request) {
    try {
        const session = await getSession();
        if (!session) {
            return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
        }

        const body = await request.json();
        const { interests, goals } = body;

        const users = db.users.findAll();
        const userIndex = users.findIndex((u) => u.id === session.id);

        if (userIndex === -1) {
            return NextResponse.json({ error: "User not found" }, { status: 404 });
        }

        // Update user in DB
        // Note: We need to implement update in db.ts properly, but for now we can do a read-modify-write
        const data = db.read();
        const dbUserIndex = data.users.findIndex((u) => u.id === session.id);

        if (dbUserIndex !== -1) {
            data.users[dbUserIndex] = {
                ...data.users[dbUserIndex],
                interests,
                goals
            };
            db.write(data);
        }

        return NextResponse.json({ success: true });
    } catch (error) {
        return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
    }
}
