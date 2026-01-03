export interface Project {
    title: string;
    description: string;
    tags: string[];
    image: string;
    video?: string; // Optional: Link to video (mp4 or youtube embed)
    hueRotation?: number; // Optional: for the placeholder filter effect
}

export const projects: Project[] = [
    {
        title: "EduAssist: Générateur d'Examens IA",
        description: "Générateur d'examens intelligent. L'enseignant sélectionne la classe, la matière et les leçons, et l'IA crée le devoir avec le barème.\n\nنظام ذكي لتوليد الفروض. يختار الأستاذ القسم والمادة والدروس، ليقوم الذكاء الاصطناعي بإنشاء الفرض مع سلم التنقيط تلقائياً.",
        tags: ["React", "AI Generation", "1bac"],
        image: "/bac.png",
        video: "/prof.mp4",
        hueRotation: 0
    },
    {
        title: "Site Web Scolaire & IA",
        description: "Site web institutionnel au design moderne et attractif, intégrant un assistant IA intelligent pour guider les visiteurs.\n\nموقع ويب ذو تصميم جذاب للمؤسسات التعليمية، يتميز بمساعد ذكي (IA) لتوجيه الزوار والإجابة على استفساراتهم.",
        tags: ["Groq AI", "Modern UI", "React"],
        image: "/placeholder.png",
        video: "/ai.mp4", // Linking the AI video here as per user context
        hueRotation: 200
    },
    {
        title: "BibliOral: Lecture & Prononciation",
        description: "Application PWA pour corriger la prononciation des élèves via reconnaissance vocale.\n\nتطبيق تفاعلي لتصحيح نطق التلاميذ وقراءتهم باستخدام تقنيات التعرف الصوتي.",
        tags: ["PWA", "Speech API", "React"],
        image: "/OralBib.png",
        hueRotation: 90
    }
];
