export class AIHandler {
    private knowledgeBase = [
        {
            keywords: ['bonjour', 'salut', 'hello', 'hola', 'مرحبا', 'السلام'],
            answer: "Bonjour! 👋 Je suis là pour répondre à vos questions sur Mustapha.\n\nمرحباً! أنا هنا للإجابة على تساؤلاتكم حول مصطفى."
        },
        {
            keywords: ['prix', 'tarif', 'coût', 'ثمن', 'سعر', 'باقتي', 'بكم'],
            answer: "Les tarifs commencent à 3000 DH (Vitrine) et 7000 DH (App Web). Consultez la section 'Tarifs' pour plus de détails!\n\nالأسعار تبدأ من 3000 درهم للمواقع التعريفية و7000 درهم للتطبيقات. تفضل بزيارة قسم 'Tarifs' للمزيد."
        },
        {
            keywords: ['compétence', 'skill', 'techno', 'stack', 'مهارات', 'ماذا تتقن'],
            answer: "Mustapha est expert Full-Stack (React, Node.js) et spécialiste en IA (Groq/OpenAI).\n\nمصطفى خبير في تطوير المواقع (React, Node.js) ومتخصص في حلول الذكاء الاصطناعي."
        },
        {
            keywords: ['eduassist', 'massar', 'examen', 'فروض', 'مسار'],
            answer: "EduAssist est une solution innovante pour générer des examens via l'IA et gérer les données Massar.\n\nEduAssist هو حل مبتكر لتوليد الفروض بالذكاء الاصطناعي وتدبير بيانات مسار."
        },
        {
            keywords: ['biblioral', 'lecture', 'prononciation', 'قراءة', 'نطق'],
            answer: "BibliOral est une PWA qui aide les élèves à améliorer leur prononciation via la reconnaissance vocale.\n\nBibliOral هو تطبيق يساعد التلاميذ على تحسين نطقهم وقراءتهم عبر التعرف الصوتي."
        },
        {
            keywords: ['contact', 'email', 'joindre', 'تواصل', 'اتصال', 'إيميل'],
            answer: "Utilisez le formulaire en bas ou les liens sociaux (LinkedIn/GitHub) pour nous joindre.\n\nيمكنكم استخدام استمارة التواصل بالأسفل أو الروابط الاجتماعية للتواصل معنا."
        }
    ];

    private defaultAnswer = "Désolé, je n'ai pas compris. 🤔 Posez-moi une question sur mes projets ou mes tarifs!\n\nعذراً، لم أفهم السؤال. يمكنك سؤالي عن المشاريع أو الأسعار!";

    getAnswer(question: string): string {
        const lowerQ = question.toLowerCase();
        for (const item of this.knowledgeBase) {
            if (item.keywords.some(k => lowerQ.includes(k))) {
                return item.answer;
            }
        }
        return this.defaultAnswer;
    }
}
