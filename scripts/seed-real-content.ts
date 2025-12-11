import { db, Module, Lesson, User, Chapter } from '../src/lib/db';
import { v4 as uuidv4 } from 'uuid';
import bcrypt from 'bcryptjs';

console.log('Seeding realistic medical content with Chapters & Teachers...');

// 1. Create Teacher
const teacherId = uuidv4();
const teacher: User = {
  id: teacherId,
  email: "sarah.smith@mastermed.com",
  password: bcrypt.hashSync("teacher123", 10),
  name: "Dr. Sarah Smith",
  role: "teacher",
  createdAt: new Date().toISOString(),
  bio: "Cardiologist with 15 years of experience in clinical practice and medical education. Passionate about making complex medical concepts accessible.",
  skills: ["Cardiology", "Internal Medicine", "Medical Education"],
  avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah"
};

// Update users (keep existing, add teacher if not exists)
const currentData = db.read();
const existingTeacher = currentData.users.find(u => u.email === teacher.email);
if (!existingTeacher) {
  currentData.users.push(teacher);
}
// Clear modules to rebuild with new structure
currentData.modules = [];
db.write(currentData);

// 2. Define Modules with Chapters
const modulesData = [
  {
    title: "Cardiology Fundamentals",
    slug: "cardiology-fundamentals",
    description: "Master the anatomy and physiology of the human heart. This comprehensive module covers cardiac cycle, ECG interpretation, and common arrhythmias.",
    category: "Cardiology",
    difficulty: "intermediate",
    image: "/modules/cardiology.png",
    chapters: [
      {
        title: "Anatomy & Physiology",
        lessons: [
          {
            title: "Anatomy of the Heart",
            slug: "heart-anatomy",
            type: "article",
            content: `# Anatomy of the Heart\n\nThe heart is a muscular organ...`
          },
          {
            title: "The Cardiac Cycle",
            slug: "cardiac-cycle",
            type: "video",
            content: "https://www.youtube.com/embed/5tUWOF6wEnk"
          }
        ]
      },
      {
        title: "Diagnostics",
        lessons: [
          {
            title: "ECG Basics Quiz",
            slug: "ecg-quiz",
            type: "quiz",
            content: JSON.stringify([
              {
                question: "What does the P wave represent on an ECG?",
                options: ["Atrial Depolarization", "Ventricular Repolarization", "Atrial Repolarization", "Ventricular Depolarization"],
                correctAnswer: 0,
                explanation: "The P wave represents atrial depolarization."
              }
            ])
          }
        ]
      }
    ]
  },
  {
    title: "Neurology: The Nervous System",
    slug: "neurology-basics",
    description: "Explore the complex network of the human nervous system.",
    category: "Neurology",
    difficulty: "advanced",
    image: "/modules/neurology.png",
    chapters: [
      {
        title: "Fundamentals",
        lessons: [
          {
            title: "Neuron Structure",
            slug: "neuron-structure",
            type: "article",
            content: `# Structure of a Neuron\n\nNeurons are the fundamental units...`
          }
        ]
      },
      {
        title: "Neurochemistry",
        lessons: [
          {
            title: "Neurotransmitters Quiz",
            slug: "neurotransmitters-quiz",
            type: "quiz",
            content: JSON.stringify([
              {
                question: "Which neurotransmitter is primarily associated with the reward system?",
                options: ["Serotonin", "Dopamine", "GABA", "Acetylcholine"],
                correctAnswer: 1,
                explanation: "Dopamine is the key neurotransmitter for reward and motivation."
              }
            ])
          }
        ]
      }
    ]
  },
  {
    title: "Respiratory System Essentials",
    slug: "respiratory-essentials",
    description: "A deep dive into how we breathe.",
    category: "Respiratory",
    difficulty: "beginner",
    image: "/modules/respiratory.png",
    chapters: [
      {
        title: "Mechanics of Breathing",
        lessons: [
          {
            title: "Gas Exchange",
            slug: "gas-exchange",
            type: "article",
            content: `# Gas Exchange\n\nGas exchange is the delivery of oxygen...`
          },
          {
            title: "Respiratory Quiz",
            slug: "respiratory-quiz",
            type: "quiz",
            content: JSON.stringify([
              {
                question: "Where does gas exchange primarily occur?",
                options: ["Trachea", "Bronchi", "Alveoli", "Larynx"],
                correctAnswer: 2,
                explanation: "Alveoli are the tiny air sacs where gas exchange happens."
              }
            ])
          }
        ]
      }
    ]
  }
];

// 3. Insert Modules
modulesData.forEach(mod => {
  const moduleId = uuidv4();
  const chapters: Chapter[] = mod.chapters.map(chap => {
    const chapterId = uuidv4();
    return {
      id: chapterId,
      title: chap.title,
      lessons: chap.lessons.map(l => ({
        id: uuidv4(),
        title: l.title,
        slug: l.slug,
        type: l.type as any,
        content: l.content,
        moduleId: moduleId,
        chapterId: chapterId
      }))
    };
  });

  const newModule: Module = {
    id: moduleId,
    title: mod.title,
    description: mod.description,
    slug: mod.slug,
    category: mod.category,
    difficulty: mod.difficulty as any,
    image: mod.image,
    chapters: chapters,
    teacherId: teacherId,
    ratings: [
      {
        userId: "mock-user-1",
        score: 5,
        comment: "Excellent course! Very clear explanations.",
        createdAt: new Date().toISOString()
      },
      {
        userId: "mock-user-2",
        score: 4,
        comment: "Good content, but could use more diagrams.",
        createdAt: new Date().toISOString()
      }
    ]
  };

  db.modules.create(newModule);
  console.log(`Created module: ${newModule.title} with ${newModule.chapters.length} chapters`);
});

console.log('Seeding complete!');
