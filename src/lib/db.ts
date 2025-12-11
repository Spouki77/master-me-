import fs from 'fs';
import path from 'path';

const DB_PATH = path.join(process.cwd(), 'data', 'db.json');

export interface User {
    id: string;
    email: string;
    password: string;
    name: string;
    role: 'student' | 'admin' | 'teacher';
    createdAt: string;
    interests?: string[];
    goals?: string[];
    enrolledModuleIds?: string[];
    // Teacher specific
    bio?: string;
    skills?: string[];
    avatar?: string;
}

export interface Rating {
    userId: string;
    score: number; // 1-5
    comment?: string;
    createdAt: string;
}

export interface Chapter {
    id: string;
    title: string;
    lessons: Lesson[];
}

export interface Module {
    id: string;
    title: string;
    description: string;
    slug: string;
    image?: string;
    category?: string;
    difficulty?: 'beginner' | 'intermediate' | 'advanced';
    chapters: Chapter[];
    teacherId?: string;
    ratings?: Rating[];
}

export interface Lesson {
    id: string;
    title: string;
    slug: string;
    type: 'video' | 'article' | 'quiz';
    content: string;
    moduleId: string;
    chapterId?: string;
}

export interface UserProgress {
    userId: string;
    lessonId: string;
    completed: boolean;
    score?: number;
}

interface DatabaseSchema {
    users: User[];
    modules: Module[];
    progress: UserProgress[];
}

const initialData: DatabaseSchema = {
    users: [],
    modules: [],
    progress: [],
};

// Ensure DB file exists
if (!fs.existsSync(DB_PATH)) {
    if (!fs.existsSync(path.dirname(DB_PATH))) {
        fs.mkdirSync(path.dirname(DB_PATH), { recursive: true });
    }
    fs.writeFileSync(DB_PATH, JSON.stringify(initialData, null, 2));
}

export const db = {
    read: (): DatabaseSchema => {
        try {
            const data = fs.readFileSync(DB_PATH, 'utf-8');
            return JSON.parse(data);
        } catch (error) {
            return initialData;
        }
    },

    write: (data: DatabaseSchema) => {
        fs.writeFileSync(DB_PATH, JSON.stringify(data, null, 2));
    },

    users: {
        create: (user: User) => {
            const data = db.read();
            data.users.push(user);
            db.write(data);
            return user;
        },
        findAll: () => {
            const data = db.read();
            return data.users;
        },
        findByEmail: (email: string) => {
            const data = db.read();
            return data.users.find((u) => u.email === email);
        },
        findById: (id: string) => {
            const data = db.read();
            return data.users.find((u) => u.id === id);
        },
        update: (id: string, updates: Partial<User>) => {
            const data = db.read();
            const index = data.users.findIndex((u) => u.id === id);
            if (index !== -1) {
                data.users[index] = { ...data.users[index], ...updates };
                db.write(data);
                return data.users[index];
            }
            return null;
        },
    },

    modules: {
        findAll: () => {
            const data = db.read();
            return data.modules;
        },
        findBySlug: (slug: string) => {
            const data = db.read();
            return data.modules.find((m) => m.slug === slug);
        },
        create: (module: Module) => {
            const data = db.read();
            data.modules.push(module);
            db.write(data);
            return module;
        },
    },

    progress: {
        upsert: (progress: UserProgress) => {
            const data = db.read();
            const index = data.progress.findIndex(
                (p) => p.userId === progress.userId && p.lessonId === progress.lessonId
            );
            if (index >= 0) {
                data.progress[index] = { ...data.progress[index], ...progress };
            } else {
                data.progress.push(progress);
            }
            db.write(data);
            return progress;
        },
        findByUser: (userId: string) => {
            const data = db.read();
            return data.progress.filter((p) => p.userId === userId);
        },
    },
};
