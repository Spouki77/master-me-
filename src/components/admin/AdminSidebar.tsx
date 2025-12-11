"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import {
    LayoutDashboard,
    Users,
    FileVideo,
    Settings,
    LogOut,
    Stethoscope
} from "lucide-react";
import { useAuth } from "@/context/AuthContext";

const adminSidebarItems = [
    { icon: LayoutDashboard, label: "Overview", href: "/admin" },
    { icon: FileVideo, label: "Manage Modules", href: "/admin/modules" },
    { icon: Users, label: "Students", href: "/admin/users" },
    { icon: Settings, label: "Settings", href: "/admin/settings" },
];

export function AdminSidebar() {
    const pathname = usePathname();
    const { logout, user } = useAuth();

    return (
        <aside className="hidden md:flex flex-col w-64 border-r border-border bg-slate-900 text-slate-50 h-screen sticky top-0">
            <div className="p-6 border-b border-slate-800">
                <Link href="/" className="flex items-center gap-2 font-bold text-xl text-white">
                    <Stethoscope className="h-6 w-6 text-primary" />
                    <span>MasterMed Admin</span>
                </Link>
            </div>

            <div className="flex-1 py-6 px-4 space-y-2">
                {adminSidebarItems.map((item) => {
                    const isActive = pathname === item.href;
                    return (
                        <Link
                            key={item.href}
                            href={item.href}
                            className={cn(
                                "flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-colors",
                                isActive
                                    ? "bg-primary text-white"
                                    : "text-slate-400 hover:bg-slate-800 hover:text-white"
                            )}
                        >
                            <item.icon className="h-5 w-5" />
                            {item.label}
                        </Link>
                    );
                })}
            </div>

            <div className="p-4 border-t border-slate-800">
                <div className="flex items-center gap-3 px-4 py-3 mb-2">
                    <div className="h-8 w-8 rounded-full bg-primary/20 flex items-center justify-center text-primary font-bold">
                        A
                    </div>
                    <div className="flex-1 overflow-hidden">
                        <p className="text-sm font-medium truncate">Administrator</p>
                        <p className="text-xs text-slate-400 truncate">{user?.email}</p>
                    </div>
                </div>
                <button
                    onClick={logout}
                    className="flex w-full items-center gap-3 px-4 py-2 rounded-lg text-sm font-medium text-red-400 hover:bg-red-900/20 transition-colors"
                >
                    <LogOut className="h-5 w-5" />
                    Sign Out
                </button>
            </div>
        </aside>
    );
}
