import { db, Module, Lesson } from '../src/lib/db';
import { v4 as uuidv4 } from 'uuid';

const modules: Partial<Module>[] = [
    {
        title: "Cardiology Fundamentals",
        description: "Master the basics of heart anatomy, physiology, and common pathologies.",
        slug: "cardiology-fundamentals",
    },
    {
        title: "Neurology Basics",
        description: "Understand the nervous system structure and function.",
        slug: "neurology-basics",
    },
    {
        title: "Respiratory System",
        description: "Comprehensive guide to lung mechanics and gas exchange.",
        slug: "respiratory-system",
    }
];

const lessons = [
    {
        title: "Heart Anatomy Overview",
        type: "video",
        content: "https://www.youtube.com/embed/dQw4w9WgXcQ", // Placeholder
        moduleSlug: "cardiology-fundamentals",
    },
    {
        title: "Cardiac Cycle Notes",
        type: "article",
        content: "# The Cardiac Cycle\n\nThe cardiac cycle is the performance of the human heart from the beginning of one heartbeat to the beginning of the next.",
        moduleSlug: "cardiology-fundamentals",
    },
    {
        title: "Cardiology Quiz 1",
        type: "quiz",
        content: JSON.stringify([
            {
                id: 1,
                text: "Which of the following is the primary pacemaker of the heart?",
                options: ["AV Node", "SA Node", "Bundle of His", "Purkinje Fibers"],
                correctAnswer: 1,
                explanation: "The Sinoatrial (SA) Node is the natural pacemaker of the heart, initiating the electrical impulse.",
            }
        ]),
        moduleSlug: "cardiology-fundamentals",
    }
];

async function main() {
    console.log('Seeding database...');

    // Clear existing data (optional, for dev)
    // db.write({ users: [], modules: [], progress: [] });

    for (const modData of modules) {
        let mod = db.modules.findBySlug(modData.slug!);
        if (!mod) {
            mod = db.modules.create({
                id: uuidv4(),
                title: modData.title!,
                description: modData.description!,
                slug: modData.slug!,
                lessons: []
            });
            console.log(`Created module: ${mod.title}`);
        }

        // Add lessons
        const modLessons = lessons.filter(l => l.moduleSlug === mod!.slug);
        for (const lessonData of modLessons) {
            const existingLesson = mod.lessons.find(l => l.title === lessonData.title);
            if (!existingLesson) {
                const lesson: Lesson = {
                    id: uuidv4(),
                    title: lessonData.title,
                    slug: lessonData.title.toLowerCase().replace(/ /g, '-'),
                    type: lessonData.type as any,
                    content: lessonData.content,
                    moduleId: mod.id
                };
                mod.lessons.push(lesson);
                console.log(`  Added lesson: ${lesson.title}`);
            }
        }
        // Update module with new lessons
        // Note: db.modules.create actually appends, so we need a way to update.
        // Since our simple DB just reads/writes, we can just re-write the whole DB or update the object in memory and write.
        // For simplicity in this seed script, we'll just re-read and write.

        // Actually, db.modules.create pushes to the array.
        // To update, we need to find the index.
        const allData = db.read();
        const modIndex = allData.modules.findIndex(m => m.id === mod!.id);
        if (modIndex >= 0) {
            allData.modules[modIndex] = mod;
            db.write(allData);
        }
    }

    console.log('Seeding complete.');
}

main().catch(console.error);
