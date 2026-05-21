// SmartHire AI Application Logic Engine
// Fully interactive static prototype with bilingual Arabic (default) / English routing

const state = {
    currentLang: 'ar', // Default to Arabic
    currentRole: 'seeker', // seeker, company, admin
    currentView: 'landing', // landing, seeker-auth, company-auth, seeker-dashboard, company-dashboard, search, job-details, cv-analysis, post-job, candidate-matching, admin-dashboard
    
    // Seeker Profile State (Simulated)
    seekerProfile: null, 
    seekerApplications: [],
    seekerSavedJobs: [1, 3], // Pre-save some jobs
    
    // Company Profile State (Simulated)
    companyProfile: {
        name: "تقنية الغد - TechTomorrow",
        field: "تكنولوجيا المعلومات والبرمجيات",
        location: "طرابلس",
        logo: "TT"
    },
    
    // Chat history
    chatHistory: [],
    
    // Database of jobs (Bilingual data)
    jobs: [
        {
            id: 1,
            title_ar: "مهندس برمجيات أول (Full-Stack)",
            title_en: "Senior Full-Stack Software Engineer",
            company_ar: "تقنية الغد",
            company_en: "TechTomorrow",
            location_ar: "طرابلس - عن بعد",
            location_en: "Tripoli - Remote",
            type_ar: "دوام كامل",
            type_en: "Full-Time",
            salary: "4500 - 6000 LYD",
            experience_ar: "+5 سنوات",
            experience_en: "5+ Years",
            field: "IT",
            matchScore: 92,
            description_ar: "نبحث عن مهندس برمجيات أول متمكن من تقنيات ويب الحديثة مثل Node.js و React لتطوير منصاتنا السحابية وقيادة الفريق التقني.",
            description_en: "We are seeking a Senior Software Engineer proficient in modern web tech (React/Node) to build our cloud platforms and lead our tech squad.",
            responsibilities_ar: [
                "تطوير بنية برمجية قوية وقابلة للتوسع.",
                "توجيه وتدريب المطورين المبتدئين في الفريق.",
                "تحسين أداء الواجهات والعمليات الخلفية للمنصة."
            ],
            responsibilities_en: [
                "Architect robust and scalable web applications.",
                "Mentor and train junior developers within the team.",
                "Optimize performance of frontend and backend processes."
            ],
            skills: ["JavaScript", "React", "Node.js", "Docker", "REST APIs", "SQL"],
            aiSummary_ar: "هذه الوظيفة تتطلب خبرة تقنية عالية في هندسة الويب وتتميز ببيئة عمل مرنة ومزايا تنافسية مرتفعة.",
            aiSummary_en: "This role demands high technical skills in web architecture and offers a flexible working environment with competitive packages.",
            fakeFlag: false,
            duplicateFlag: false
        },
        {
            id: 2,
            title_ar: "أخصائي دعم فني وتقنية معلومات",
            title_en: "IT Support Specialist",
            company_ar: "المدار الجديد",
            company_en: "Al-Madar Al-Jadeed",
            location_ar: "بنغازي - حضوري",
            location_en: "Benghazi - Onsite",
            type_ar: "دوام كامل",
            type_en: "Full-Time",
            salary: "2000 - 3000 LYD",
            experience_ar: "1 - 3 سنوات",
            experience_en: "1-3 Years",
            field: "IT",
            matchScore: 84,
            description_ar: "مطلوب أخصائي دعم فني لإدارة وصيانة الأجهزة والشبكات وتقديم الدعم الفني اليومي لموظفي الشركة وحل مشكلات الاتصال.",
            description_en: "Required IT support specialist to manage systems, networks, and resolve daily connectivity and hardware issues for staff.",
            responsibilities_ar: [
                "تثبيت وتحديث أنظمة التشغيل والبرمجيات.",
                "متابعة خوادم المكتب وتأمين حماية الشبكة المحلية.",
                "حل مشكلات الاتصال الهاتفي وخطوط البيانات الفنية."
            ],
            responsibilities_en: [
                "Install and update operating systems and applications.",
                "Maintain office servers and secure local networks.",
                "Resolve technical connectivity and telephony issues."
            ],
            skills: ["Network Administration", "Windows Server", "Active Directory", "Hardware Troubleshooting", "Technical Support"],
            aiSummary_ar: "وظيفة مثالية لذوي الخبرة المتوسطة في إدارة الشبكات، مع فرصة عمل لدى إحدى كبرى شركات الاتصالات.",
            aiSummary_en: "An ideal role for mid-level professionals in network administration with one of the top telecommunication providers.",
            fakeFlag: false,
            duplicateFlag: false
        },
        {
            id: 3,
            title_ar: "مدير تسويق رقمي وإعلامي",
            title_en: "Digital Marketing Specialist",
            company_ar: "مجموعة الموزع الإبداعي",
            company_en: "Creative Distributor Group",
            location_ar: "مصراتة - هجين",
            location_en: "Misrata - Hybrid",
            type_ar: "دوام جزئي",
            type_en: "Part-Time",
            salary: "1500 - 2500 LYD",
            experience_ar: "+2 سنتين",
            experience_en: "2+ Years",
            field: "Marketing",
            matchScore: 65,
            description_ar: "نبحث عن مسوق رقمي مبدع يجيد إدارة حملات التواصل الاجتماعي، وتحسين محركات البحث، وصياغة المحتوى التسويقي الجذاب.",
            description_en: "Looking for an innovative digital marketer experienced in running social campaigns, SEO optimization, and copy-writing.",
            responsibilities_ar: [
                "إعداد وإدارة الحملات الإعلانية المدفوعة على فيسبوك وإنستغرام.",
                "تحليل أداء الحملات وصياغة تقارير دورية للمبيعات.",
                "كتابة وتنسيق محتوى إبداعي يتماشى مع هوية الشركة."
            ],
            responsibilities_en: [
                "Plan and execute paid ad campaigns on Facebook and Instagram.",
                "Analyze campaign metrics and deliver sales performance reports.",
                "Write engaging copy aligned with corporate brand guidelines."
            ],
            skills: ["SEO", "Social Media Ads", "Copywriting", "Google Analytics", "Content Strategy"],
            aiSummary_ar: "الوظيفة تركز على المهارات الإبداعية وصياغة المحتوى، ونسبة مطابقتك متوسطة نظراً لقلة المؤشرات التسويقية بملفك الحالي.",
            aiSummary_en: "Focuses heavily on content creation. Your match rate is moderate due to fewer marketing milestones in your current CV.",
            fakeFlag: false,
            duplicateFlag: false
        },
        {
            id: 4,
            title_ar: "مطور تطبيقات أندرويد و iOS (مكرر)",
            title_en: "Mobile App Developer (Duplicate)",
            company_ar: "الشركة الليبية للبرمجيات",
            company_en: "Libya Software Co",
            location_ar: "طرابلس",
            location_en: "Tripoli",
            type_ar: "دوام كامل",
            type_en: "Full-Time",
            salary: "3500 - 4500 LYD",
            experience_ar: "3 سنوات",
            experience_en: "3 Years",
            field: "IT",
            matchScore: 89,
            description_ar: "مطلوب مطور تطبيقات هواتف ذكية فلاتر أو نيتف لتطوير تطبيق التجارة الإلكترونية الخاص بالشركة وإطلاقه على المتاجر.",
            description_en: "Required Flutter/Native mobile developer to build and deploy our digital e-commerce application.",
            responsibilities_ar: ["برمجة واجهات التطبيق", "ربط الواجهات بالـ API", "تعديل وحل ثغرات التطبيق"],
            responsibilities_en: ["Develop app frontends", "Integrate Restful APIs", "Debug and patch issues"],
            skills: ["Flutter", "Dart", "Firebase", "Git", "REST APIs"],
            aiSummary_ar: "هذا المنشور تم تجميده تلقائياً من قبل الخوارزميات بسبب تطابقه بنسبة 100% مع منشور آخر للشركة.",
            aiSummary_en: "This job post was automatically flagged by algorithms because it matches another post 100%.",
            fakeFlag: false,
            duplicateFlag: true
        },
        {
            id: 5,
            title_ar: "مدير مشاريع ذو دخل خيالي (مشبوه)",
            title_en: "Project Manager Extraordinaire (Suspicious)",
            company_ar: "شركة مجهولة الهوية",
            company_en: "Anonymous Global Inc",
            location_ar: "عبر الإنترنت",
            location_en: "Online",
            type_ar: "عمل حر",
            type_en: "Freelance",
            salary: "50000 - 80000 LYD",
            experience_ar: "بدون خبرة",
            experience_en: "No Experience",
            field: "Management",
            matchScore: 30,
            description_ar: "اربح آلاف الدينارات يومياً بدون خبرة سابقة! فقط قم بإدارة مهام بسيطة من المنزل وسنقوم بتحويل الأموال لك فوراً.",
            description_en: "Earn thousands of dinars daily with no experience! Just perform micro-tasks from home and get paid instantly.",
            responsibilities_ar: ["تحويل أموال", "تنفيذ مهام عشوائية"],
            responsibilities_en: ["Transfer money", "Execute random tasks"],
            skills: ["None required"],
            aiSummary_ar: "تم حظر هذا العرض تلقائياً بواسطة نظام الحماية المتقدم للذكاء الاصطناعي للاشتباه في كونه احتيالياً أو وهمياً.",
            aiSummary_en: "This job has been flagged by AI security protocols due to high probability of being fraudulent.",
            fakeFlag: true,
            duplicateFlag: false
        }
    ],
    
    // Candidates list for matching
    candidates: [
        {
            id: 101,
            name: "سارة محمد الوداني",
            name_en: "Sarah M. Al-Waddani",
            title_ar: "مطورة واجهات متكاملة ورئيسة فريق",
            title_en: "Senior Web & Full-Stack Developer",
            field: "IT",
            email: "sarah.w@gmail.com",
            phone: "+218 91 1234567",
            skills: ["JavaScript", "React", "Node.js", "SQL", "Git", "REST APIs"],
            experience_ar: "6 سنوات في تطوير الويب وإدارة قواعد البيانات",
            experience_en: "6 years in web development and database systems",
            education_ar: "بكالوريوس هندسة حاسب - جامعة طرابلس",
            education_en: "B.Sc. in Computer Engineering - University of Tripoli",
            matchScore: 94,
            matchReason_ar: "تمتلك سارة كافة التقنيات الأساسية المطلوبة للوظيفة (React, Node, SQL) وتتجاوز شرط الخبرة المقدر بـ 5 سنوات مع خلفية ممتازة في قيادة المشاريع البرمجية.",
            matchReason_en: "Sarah possesses all core technical tools required (React, Node, SQL) and exceeds the 5-year experience mark with excellent leadership capabilities.",
            status: "applied"
        },
        {
            id: 102,
            name: "أحمد عبد الله الترهوني",
            name_en: "Ahmed A. Al-Tarhuni",
            title_ar: "مطور برمجيات واجهات خلفية مبتدئ",
            title_en: "Junior Backend Developer",
            field: "IT",
            email: "ahmed.tarhuni@outlook.com",
            phone: "+218 92 7654321",
            skills: ["JavaScript", "Node.js", "Express", "MongoDB", "Git"],
            experience_ar: "سنتان في تصميم قواعد البيانات الخلفية وبناء خوادم API",
            experience_en: "2 years in backend development and designing Restful APIs",
            education_ar: "دبلوم تقنية معلومات - معهد المهن الشاملة",
            education_en: "IT Diploma - Comprehensive Vocational Institute",
            matchScore: 78,
            matchReason_ar: "يتقن أحمد لغة JavaScript وتطوير Node.js المطلوبة، لكن تنقصه خبرة React الأساسية للواجهات الأمامية كما أن إجمالي خبرته (سنتان) أقل من المطلوب.",
            matchReason_en: "Ahmed is fluent in JavaScript and Node.js backend pipelines, but lacks React experience and is under the 5-year experience requirement.",
            status: "applied"
        },
        {
            id: 103,
            name: "ياسمين خالد بن حليم",
            name_en: "Yasmin K. Ben Halim",
            title_ar: "أخصائية تسويق ومحتوى إبداعي",
            title_en: "Creative Marketing Specialist",
            field: "Marketing",
            email: "y.halim@agency.ly",
            phone: "+218 91 9876543",
            skills: ["SEO", "Copywriting", "Social Media Ads", "Google Analytics"],
            experience_ar: "4 سنوات في إدارة العلامات التجارية وحملات التواصل الاجتماعي",
            experience_en: "4 years in brand communications and social advertising",
            education_ar: "بكالوريوس تسويق وإعلام - جامعة بنغازي",
            education_en: "B.Sc. in Marketing - University of Benghazi",
            matchScore: 40,
            matchReason_ar: "خبرة ممتازة في التسويق والإعلام، ولكن ملفها لا يحتوي على أي من المهارات التقنية المطلوبة لوظيفة مهندس البرمجيات.",
            matchReason_en: "Superb background in marketing, but profile lacks all core coding languages and web frameworks needed.",
            status: "applied"
        }
    ]
};

// Complete Translation Dictionary (Arabic Default & English Toggle)
const translations = {
    ar: {
        "role-seeker": "باحث عن عمل",
        "role-company": "صاحب عمل",
        "role-admin": "مسؤول النظام",
        "nav-landing": "الرئيسية",
        "nav-seeker-dash": "لوحة التحكم",
        "nav-company-dash": "لوحة الشركات",
        "nav-search": "البحث عن وظائف",
        "nav-cv-analysis": "تحليل السيرة الذاتية",
        "nav-post-job": "نشر وظيفة",
        "nav-matching": "مطابقة المرشحين",
        "nav-admin-dash": "المشرف والأمن",
        
        "hero-badge": "الجيل القادم من التوظيف المدعوم بالذكاء الاصطناعي ✨",
        "hero-title-1": "وكالة التوظيف الذكية الأولى",
        "hero-title-span": "بالذكاء الاصطناعي",
        "hero-desc": "نربط الشركات الرائدة بأفضل الكفاءات والباحثين عن عمل بشكل فوري وذكي باستخدام خوارزميات المطابقة المتقدمة وتحليل السير الذاتية بالذكاء الاصطناعي.",
        "btn-find-job": "ابحث عن وظيفة",
        "btn-hire-talent": "وظّف كفاءات",
        "stat-users": "+15,000 باحث",
        "stat-users-desc": "مسجلين بنشاط",
        "stat-jobs": "+3,200 وظيفة",
        "stat-jobs-desc": "متاحة حالياً",
        "stat-companies": "+850 شركة",
        "stat-companies-desc": "توظف عبر المنصة",
        
        "floating-tag-1-title": "تحليل ذكي فوري",
        "floating-tag-1-desc": "استخراج المهارات بنسبة 99%",
        "floating-tag-2-title": "مطابقة ذكية للوظائف",
        "floating-tag-2-desc": "توفير 80% من وقت البحث",
        
        "trusted-title": "شركات ومؤسسات تثق بنظام SmartHire AI",
        "features-title": "ميزات الذكاء الاصطناعي المتقدمة",
        "features-desc": "تضم منصتنا حزمة متطورة من الأدوات الذكية لتسهيل وتسريع عمليات التوظيف والبحث لكلا الطرفين.",
        
        "feature-1-title": "فرز السيرة الذاتية بالذكاء الاصطناعي",
        "feature-1-desc": "قم برفع سيرتك الذاتية بأي صيغة وسيقوم نظامنا باستخراج المهارات والتعليم والخبرة وتقديم تقييم شامل فوري.",
        "feature-2-title": "نسبة مطابقة ذكية مخصصة",
        "feature-2-desc": "يقوم النظام بمقارنة ملفك الشخصي بالمتطلبات الدقيقة لكل وظيفة وإظهار نسبة الملاءمة لشرح نقاط القوة والضعف.",
        "feature-3-title": "توليد الوصف الوظيفي الذكي",
        "feature-3-desc": "يمكن للشركات كتابة المسمى الوظيفي فقط، ليتكفل الذكاء الاصطناعي بصياغة المهام والمهارات والخبرات بضغطة زر.",
        "feature-4-title": "كاشف الاحتيال والتكرار",
        "feature-4-desc": "تقوم خوارزميات الأمان والنزاهة بتحليل الوظائف لتصفية الإعلانات المزيفة أو المشبوهة أو المكررة لحماية الباحثين.",
        
        "how-title": "كيف تعمل منصتنا؟",
        "how-desc": "خطوات بسيطة ومؤتمتة بالكامل تأخذك من مرحلة البحث والترشيح حتى المقابلة والتعاقد.",
        "step-1-title": "إنشاء الملف وحساب الذكاء الاصطناعي",
        "step-1-desc": "سجل كباحث عن عمل أو كصاحب عمل واملأ البيانات الأولية في ثوانٍ.",
        "step-2-title": "تحليل السيرة الذاتية أو نشر وظيفة",
        "step-2-desc": "ارفع سيرتك الذاتية لتحليلها، أو انشر وظيفة مستعيناً بمولد الوصف الذكي.",
        "step-3-title": "المطابقة التلقائية والترشيح",
        "step-3-desc": "يقوم محرك الذكاء الاصطناعي بمطابقة الملفات ورسم جدول تفصيلي بنسبة الملاءمة.",
        "step-4-title": "المقابلة والتوظيف المباشر",
        "step-4-desc": "جدولة المقابلات والتواصل من خلال المساعد الذكي وحسم المقابلة بنجاح.",
        
        "featured-jobs-title": "الوظائف المميزة المقترحة",
        "featured-jobs-desc": "أحدث الفرص الوظيفية المنشورة من قبل الشركات المعتمدة مع نسبة مطابقة تقديرية عالية.",
        "btn-view-all": "تصفح كل الوظائف",
        
        // Footer
        "footer-desc": "المنصة الرائدة في الشرق الأوسط للتوظيف الذكي باستخدام تقنيات الذكاء الاصطناعي المتطورة.",
        "footer-copyright": "© 2026 جميع الحقوق محفوظة لـ SmartHire AI.",
        "footer-link-about": "من نحن",
        "footer-link-privacy": "سياسة الخصوصية",
        "footer-link-terms": "الشروط والأحكام",
        
        // Seeker Auth
        "auth-seeker-title": "حساب باحث عن عمل جديد",
        "auth-seeker-desc": "أنشئ حسابك الآن وابدأ في مطابقة مهاراتك مع آلاف الوظائف الشاغرة.",
        "label-name": "الاسم الكامل",
        "label-email": "البريد الإلكتروني",
        "label-password": "كلمة المرور",
        "label-phone": "رقم الهاتف",
        "label-interest": "مجال الاهتمام الأساسي",
        "interest-it": "تكنولوجيا المعلومات والبرمجيات",
        "interest-marketing": "التسويق والمبيعات",
        "interest-management": "الإدارة والمشاريع",
        "label-cv-upload": "السيرة الذاتية (PDF, Word)",
        "btn-register-seeker": "إنشاء حساب باحث عن عمل",
        "auth-switch-company": "هل أنت صاحب عمل؟ سجل كشركة من هنا",
        
        // Company Auth
        "auth-company-title": "حساب صاحب عمل جديد",
        "auth-company-desc": "سجل شركتك وابدأ في الوصول إلى أفضل الكفاءات المرشحة بالذكاء الاصطناعي.",
        "label-company-name": "اسم الشركة / المؤسسة",
        "label-business-field": "مجال العمل التجاري",
        "label-location": "مقر الشركة الرئيسي",
        "label-logo-upload": "شعار الشركة (صورة)",
        "btn-register-company": "إنشاء حساب الشركة",
        "auth-switch-seeker": "هل تبحث عن وظيفة؟ سجل كباحث من هنا",
        
        // Seeker Dashboard
        "seeker-dash-title": "لوحة تحكم الباحث عن عمل",
        "seeker-profile-summary": "ملخص الملف الشخصي",
        "seeker-cv-status": "حالة السيرة الذاتية والتحليل",
        "seeker-cv-analyzed": "تم التحليل بنجاح",
        "seeker-cv-missing": "لم يتم الرفع بعد",
        "seeker-cv-upload-btn": "رفع سيرة ذاتية جديدة للتحليل",
        "seeker-ai-recs": "ترشيحات الوظائف بالذكاء الاصطناعي",
        "seeker-applied-jobs": "وظائف تقدمت إليها",
        "seeker-saved-jobs": "الوظائف المحفوظة",
        "seeker-invitations": "دعوات المقابلات الشخصية",
        "seeker-skills-suggest": "مهارات مقترحة لتحسين ملفك",
        "seeker-skill-desc": "تحليل الذكاء الاصطناعي ينصح بتعلم هذه المهارات لزيادة مطابقتك بنسبة 25%:",
        
        // Company Dashboard
        "company-dash-title": "لوحة تحكم الشركات وأصحاب العمل",
        "company-stat-posted": "إجمالي الوظائف المنشورة",
        "company-stat-applicants": "عدد المتقدمين الكلي",
        "company-stat-shortlisted": "مرشحين في القائمة المختصرة",
        "company-active-posts": "إعلانات الوظائف النشطة الحالية",
        "company-ai-recs": "أعلى المرشحين تطابقاً بالذكاء الاصطناعي",
        "btn-post-new-job": "نشر إعلان وظيفة جديدة",
        
        // Job Search
        "search-title": "البحث الذكي عن الوظائف",
        "search-placeholder": "ابحث بلغة طبيعية، مثلاً: 'أريد وظيفة تقنية للمبتدئين في طرابلس'...",
        "search-nlp-help": "أمثلة للبحث الذكي:",
        "filter-title": "تصفية النتائج",
        "filter-location": "الموقع الجغرافي",
        "filter-job-type": "نوع العمل",
        "filter-exp-level": "مستوى الخبرة",
        "filter-salary": "نطاق الراتب الكلي",
        "filter-field": "المجال المهني",
        
        // Job Details
        "job-details-title": "تفاصيل الوظيفة الشاغرة",
        "job-desc-label": "الوصف الوظيفي للمهنة",
        "job-resp-label": "المهام والمسؤوليات الأساسية",
        "job-skills-label": "المهارات التقنية المطلوبة",
        "job-exp-label": "الخبرة المطلوبة",
        "job-salary-label": "الراتب المعروض",
        "job-loc-label": "مكان العمل",
        "job-ai-summary": "ملخص الذكاء الاصطناعي للوظيفة",
        "job-ai-match-breakdown": "تفصيل مطابقة الذكاء الاصطناعي مع ملفك",
        "btn-apply-now": "تقديم طلب توظيف الآن",
        "btn-applied-success": "تم التقديم بنجاح!",
        
        // CV Analysis
        "cv-analysis-main-title": "تحليل ومراجعة السيرة الذاتية بالذكاء الاصطناعي",
        "cv-upload-label": "قم بجر وإلقاء ملف السيرة الذاتية هنا لتحليله فورياً",
        "cv-analyzing-text": "جاري فحص السيرة الذاتية واستخراج البيانات بالذكاء الاصطناعي...",
        "cv-score-label": "تقييم السيرة الذاتية العام",
        "cv-extracted-skills": "المهارات التي تم استخراجها",
        "cv-education": "التعليم والشهادات",
        "cv-experience": "الخبرة المهنية المستخلصة",
        "cv-strong-points": "نقاط القوة في سيرتك الذاتية",
        "cv-missing-skills": "مهارات مفقودة مقارنة باهتماماتك",
        "cv-suggestions": "توجيهات الذكاء الاصطناعي للتحسين",
        "cv-matching-jobs-btn": "عرض الوظائف المطابقة لسيرتك الذاتية",
        
        // Post a job
        "post-job-title": "نشر فرصة عمل جديدة",
        "post-job-intro": "املأ تفاصيل الوظيفة أو استعن بالذكاء الاصطناعي لتوليد الوصف الوظيفي بشكل كامل.",
        "post-job-title-label": "المسمى الوظيفي",
        "post-job-desc-label": "شرح تفصيلي للوظيفة",
        "post-job-skills-label": "المهارات المطلوبة (مفصولة بفاصلة)",
        "post-job-exp-label": "مستوى الخبرة المطلوبة",
        "post-job-loc-label": "الموقع ومقر العمل",
        "post-job-salary-label": "الراتب الشهري التقديري",
        "post-job-type-label": "نوع العقد والدوام",
        "post-job-ai-gen": "توليد وصف وظيفي ذكي احترافي",
        "post-job-preview": "معاينة إعلان الوظيفة المباشر",
        "btn-publish-job": "نشر الوظيفة في المنصة",
        
        // Candidate matching
        "candidate-match-title": "مطابقة وتصنيف المتقدمين الذكي",
        "candidate-match-subtitle": "فرز تلقائي وتصنيف للمتقدمين لوظيفة: ",
        "candidate-reason-label": "مبررات مطابقة الذكاء الاصطناعي:",
        "btn-shortlist": "إضافة للقائمة المختصرة",
        "btn-reject": "استبعاد",
        "btn-invite": "دعوة للمقابلة",
        "candidate-status-shortlisted": "مضاف للمختصرة",
        "candidate-status-rejected": "مستبعد",
        "candidate-status-invited": "تمت دعوته لمقابلة",
        
        // Admin
        "admin-dash-main-title": "لوحة إدارة وتحليلات النظام والذكاء الاصطناعي",
        "admin-stat-users": "إجمالي المستخدمين الباحثين",
        "admin-stat-companies": "إجمالي الشركات المسجلة",
        "admin-stat-jobs": "إجمالي الوظائف المعروضة",
        "admin-stat-pending": "وظائف بانتظار المراجعة",
        "admin-alerts-title": "تنبيهات الأمان الذكية (كاشف الاحتيال والتكرار)",
        "admin-fake-alert": "تنبيه أمني: إعلان مشبوه ومحتمل كونه وهمياً (معدل الراتب مرتفع جداً مقارنة بالخبرة)",
        "admin-duplicate-alert": "تنبيه ذكاء اصطناعي: منشور وظيفي مكرر بنسبة 100% تم تجميده وحذفه تلقائياً للحد من السبام",
        "admin-reported-jobs": "بلاغات عن وظائف مخالفة",
        "admin-graph-title": "معدلات نمو التوظيف الأسبوعي بالمنصة",
        
        // Chatbot Widget
        "bot-title": "مساعد SmartHire الذكي",
        "bot-welcome": "مرحباً بك! أنا مساعدك المهني الذكي. كيف يمكنني مساعدتك اليوم؟",
        "bot-placeholder": "اسألني أي شيء...",
        "bot-send": "إرسال",
        "bot-preset-cv": "كيف أحسن سيرتي الذاتية؟",
        "bot-preset-jobs": "ما هي الوظائف المناسبة لي؟",
        "bot-preset-interview": "كيف أستعد للمقابلة الشخصية؟",
        "bot-preset-jd": "صغ لي وصفاً وظيفياً لمهندس React",
        "bot-preset-questions": "اقترح أسئلة مقابلة للمبرمجين"
    },
    en: {
        "role-seeker": "Job Seeker",
        "role-company": "Employer",
        "role-admin": "Administrator",
        "nav-landing": "Home",
        "nav-seeker-dash": "Dashboard",
        "nav-company-dash": "Employer Portal",
        "nav-search": "Find Jobs",
        "nav-cv-analysis": "CV Analysis",
        "nav-post-job": "Post Job",
        "nav-matching": "Candidate Matching",
        "nav-admin-dash": "Admin Panel",
        
        "hero-badge": "Next-Gen AI-Powered Recruitment Platform ✨",
        "hero-title-1": "The Ultimate Intelligent",
        "hero-title-span": "AI Recruitment Agency",
        "hero-desc": "We seamlessly connect leading companies with top-tier talent. Harness state-of-the-art AI matching, automatic CV parsing, and analytics to fast-track your hiring.",
        "btn-find-job": "Find a Job",
        "btn-hire-talent": "Hire Talent",
        "stat-users": "+15,000 Seekers",
        "stat-users-desc": "Actively registered",
        "stat-jobs": "+3,200 Jobs",
        "stat-jobs-desc": "Currently open",
        "stat-companies": "+850 Companies",
        "stat-companies-desc": "Hiring via platform",
        
        "floating-tag-1-title": "Instant CV Analytics",
        "floating-tag-1-desc": "99% Skill extraction accuracy",
        "floating-tag-2-title": "AI Talent Matcher",
        "floating-tag-2-desc": "Reduces screening time by 80%",
        
        "trusted-title": "Trusted by Leading Innovators & Organizations",
        "features-title": "Advanced AI Capabilities",
        "features-desc": "Our platform integrates specialized neural components to assist job seekers and human resource panels.",
        
        "feature-1-title": "AI Resume Parsing",
        "feature-1-desc": "Upload your resume in any formatting. Our engine extracts skills, employment history, and education scores instantly.",
        "feature-2-title": "Algorithmic Matching Engine",
        "feature-2-desc": "Compare your credentials against complex job descriptions. Get a detailed match percentage explaining alignment.",
        "feature-3-title": "Smart Job Desc Generator",
        "feature-3-desc": "Type just a job title, and our AI drafts comprehensive specifications, required skills, and work milestones automatically.",
        "feature-4-title": "Fraud & Spam Sentinel",
        "feature-4-desc": "Protective neural scanners evaluate listed job offers to automatically isolate and flag fake or duplicated job posts.",
        
        "how-title": "How SmartHire AI Works",
        "how-desc": "An automated, fluid recruitment workflow designed to transition candidates from search to hire.",
        "step-1-title": "Set Up Your AI Profile",
        "step-1-desc": "Register as a candidate or company and fill key credentials in seconds.",
        "step-2-title": "Parse CV / Outline Openings",
        "step-2-desc": "Upload resumes for evaluation, or formulate vacancies using our text writer.",
        "step-3-title": "Automatic Rank & Match",
        "step-3-desc": "Our platform ranks candidates by skills alignment, outputting accurate compatibility grids.",
        "step-4-title": "Schedule & Recruit",
        "step-4-desc": "Convene interviews, test capabilities online, and secure hires with confidence.",
        
        "featured-jobs-title": "Featured Job Vacancies",
        "featured-jobs-desc": "Explore top positions selected for you based on current hiring velocity and match ratings.",
        "btn-view-all": "Browse All Jobs",
        
        // Footer
        "footer-desc": "The leading intelligent hiring platform in the MENA region utilizing state-of-the-art artificial intelligence.",
        "footer-copyright": "© 2026 SmartHire AI. All rights reserved.",
        "footer-link-about": "About Us",
        "footer-link-privacy": "Privacy Policy",
        "footer-link-terms": "Terms of Service",
        
        // Seeker Auth
        "auth-seeker-title": "Candidate Registration",
        "auth-seeker-desc": "Construct your professional profile and begin matching with thousands of roles.",
        "label-name": "Full Name",
        "label-email": "Email Address",
        "label-password": "Password",
        "label-phone": "Phone Number",
        "label-interest": "Primary Interest Area",
        "interest-it": "Information Technology & Software",
        "interest-marketing": "Marketing & Business Development",
        "interest-management": "Project Management & Operations",
        "label-cv-upload": "Resume/CV (PDF, Word)",
        "btn-register-seeker": "Create Candidate Profile",
        "auth-switch-company": "Looking to hire? Register your company here",
        
        // Company Auth
        "auth-company-title": "Company Registration",
        "auth-company-desc": "Establish your organization's panel and access qualified applicants.",
        "label-company-name": "Company/Organization Name",
        "label-business-field": "Commercial Industry",
        "label-location": "Headquarters Location",
        "label-logo-upload": "Corporate Logo (Image)",
        "btn-register-company": "Register Corporate Account",
        "auth-switch-seeker": "Seeking employment? Create a candidate profile here",
        
        // Seeker Dashboard
        "seeker-dash-title": "Candidate Dashboard",
        "seeker-profile-summary": "Profile Summary",
        "seeker-cv-status": "Resume Parsing Status",
        "seeker-cv-analyzed": "Parsed Successfully",
        "seeker-cv-missing": "Not Uploaded Yet",
        "seeker-cv-upload-btn": "Upload New Resume for AI Parsing",
        "seeker-ai-recs": "AI Recommended Jobs",
        "seeker-applied-jobs": "Applications Tracker",
        "seeker-saved-jobs": "Saved Vacancies",
        "seeker-invitations": "Interview Invitations",
        "seeker-skills-suggest": "Recommended Skills to Learn",
        "seeker-skill-desc": "AI analysis suggests studying these items to increase your match percentage by 25%:",
        
        // Company Dashboard
        "company-dash-title": "Employer Portal & Analytics",
        "company-stat-posted": "Total Posted Jobs",
        "company-stat-applicants": "Total Applicants",
        "company-stat-shortlisted": "Shortlisted Talents",
        "company-active-posts": "Your Active Job Openings",
        "company-ai-recs": "Top AI-Matched Talent",
        "btn-post-new-job": "Create New Job Opening",
        
        // Job Search
        "search-title": "Smart Job Discovery",
        "search-placeholder": "Search with natural phrases, e.g., 'Entry level IT support role in Tripoli'...",
        "search-nlp-help": "Natural language examples:",
        "filter-title": "Refine Results",
        "filter-location": "Location",
        "filter-job-type": "Job Arrangement",
        "filter-exp-level": "Experience Level",
        "filter-salary": "Salary Scale",
        "filter-field": "Professional Sector",
        
        // Job Details
        "job-details-title": "Job Specification Details",
        "job-desc-label": "Job Role Description",
        "job-resp-label": "Primary Responsibilities",
        "job-skills-label": "Technical Competencies Required",
        "job-exp-label": "Experience Threshold",
        "job-salary-label": "Stipulated Salary",
        "job-loc-label": "Location",
        "job-ai-summary": "AI Generative Summary of Job",
        "job-ai-match-breakdown": "AI Compatibility Evaluation",
        "btn-apply-now": "Apply for this Position",
        "btn-applied-success": "Applied Successfully!",
        
        // CV Analysis
        "cv-analysis-main-title": "Neural CV Parsing & Diagnostics",
        "cv-upload-label": "Drag and drop your CV file here to initiate parsing",
        "cv-analyzing-text": "Scanning document hierarchy and extracting structural data...",
        "cv-score-label": "Resume Health Score",
        "cv-extracted-skills": "Identified Skill Competencies",
        "cv-education": "Education Credentials",
        "cv-experience": "Professional Experience Records",
        "cv-strong-points": "Identified Resume Strengths",
        "cv-missing-skills": "Missing High-Value Competencies",
        "cv-suggestions": "AI Recommendations for Optimization",
        "cv-matching-jobs-btn": "View Jobs Matching Your Parsed Skills",
        
        // Post a job
        "post-job-title": "Publish a Vacancy",
        "post-job-intro": "Provide job details, or utilize our AI generator to compile professional guidelines.",
        "post-job-title-label": "Job Designation Title",
        "post-job-desc-label": "Job Description Details",
        "post-job-skills-label": "Required Core Skills (comma-separated)",
        "post-job-exp-label": "Experience Level Required",
        "post-job-loc-label": "Job Location",
        "post-job-salary-label": "Projected Monthly Salary",
        "post-job-type-label": "Employment Term",
        "post-job-ai-gen": "AI Auto-Generate Specification",
        "post-job-preview": "Vacancy Live Preview Panel",
        "btn-publish-job": "Post Job Live",
        
        // Candidate matching
        "candidate-match-title": "AI Candidate Matching Hub",
        "candidate-match-subtitle": "Automatic filtering and ranking for position: ",
        "candidate-reason-label": "AI Matching Logic Rationale:",
        "btn-shortlist": "Add to Shortlist",
        "btn-reject": "Decline Applicant",
        "btn-invite": "Schedule Interview",
        "candidate-status-shortlisted": "Shortlisted",
        "candidate-status-rejected": "Declined",
        "candidate-status-invited": "Interview Scheduled",
        
        // Admin
        "admin-dash-main-title": "Global System Integrity & Operations Board",
        "admin-stat-users": "Total Active Candidates",
        "admin-stat-companies": "Affiliated Corporate Teams",
        "admin-stat-jobs": "Active Open Job Posts",
        "admin-stat-pending": "Unapproved Job Queue",
        "admin-alerts-title": "AI Security Operations (Fraud & Spam Sentinel)",
        "admin-fake-alert": "Security Alert: Suspicious listing flagged (extremely high salary vs lower experience requirements)",
        "admin-duplicate-alert": "System Alert: Identical listing detected. Automatically frozen to prevent bulletin board spamming",
        "admin-reported-jobs": "User Reported Issues",
        "admin-graph-title": "Weekly Platform Enrollment Velocity",
        
        // Chatbot Widget
        "bot-title": "SmartHire AI Assistant",
        "bot-welcome": "Hello there! I am your AI career agent. How can I help you excel today?",
        "bot-placeholder": "Type your inquiry...",
        "bot-send": "Send",
        "bot-preset-cv": "How can I improve my CV?",
        "bot-preset-jobs": "What roles fit my profile?",
        "bot-preset-interview": "How should I prep for interviews?",
        "bot-preset-jd": "Draft a React developer job description",
        "bot-preset-questions": "Suggest junior programmer interview questions"
    }
};

// Chatbot simulated responses based on language and keywords
const chatbotReplies = {
    ar: {
        "cv": `💡 **توصيات الذكاء الاصطناعي لتحسين سيرتك الذاتية:**
1. **استهدف الكلمات المفتاحية:** أضف مهارات محددة مثل *React* أو *Node.js* في الثلث الأعلى من الصفحة.
2. **صياغة الإنجازات برقم:** بدلاً من "صيانة تطبيقات الشركة"، استخدم "إصلاح أكثر من 40 ثغرة أمنية مما حسّن أداء التطبيق بنسبة 15%".
3. **التصميم البسيط:** استخدم عموداً واحداً وتجنب الجداول المعقدة لتسهيل القراءة عبر أنظمة فرز السير الذاتية (ATS).`,
        
        "jobs": `🔍 **الوظائف المقترحة لملفك الحالي:**
بناءً على اهتماماتك التقنية، نقترح التقدم لوظيفة:
1. **مهندس برمجيات أول** بشركة *تقنية الغد* (نسبة تطابق 92%).
2. **أخصائي دعم فني** لدى *المدار الجديد* (نسبة تطابق 84%).
*انتقل إلى صفحة 'البحث عن وظائف' للتقديم مباشرة.*`,
        
        "interview": `🤝 **دليل الاستعداد للمقابلة الشخصية:**
1. **الأسئلة السلوكية:** استخدم منهجية **STAR** (الوضع، المهمة، الإجراء، النتيجة) للإجابة على الأسئلة السلوكية.
2. **مراجعة المشاريع:** كن مستعداً لشرح كود مشروع قمت ببنائه سابقاً بالتفصيل.
3. **طرح الأسئلة:** اطرح على المقابل سؤالاً ذكياً مثل: "كيف تقيسون نجاح الموظف في هذا الدور خلال أول 90 يوماً؟"`,
        
        "jd": `✍️ **مسودة وصف وظيفي لمهندس React:**
*المسمى:* مطور واجهات أمامية React
*المهام الأساسية:*
- بناء مكونات واجهة مستخدم قابلة لإعادة الاستخدام باستخدام React.js.
- تحسين أداء المكونات لتوفير تجربة مستخدم سريعة وسلسة.
- التعاون مع مصممي تجربة المستخدم ومطوري الواجهات الخلفية.
*المهارات:* React.js, Redux, JavaScript (ES6), HTML/CSS, Git.`,
        
        "questions": `❓ **أسئلة مقابلة مقترحة لوظائف المبرمجين:**
1. ما الفرق بين Virtual DOM و Real DOM في React؟
2. كيف تدير الحالة (State) في التطبيقات الكبيرة؟
3. اشرح سيناريو واجهت فيه مشكلة أداء صعبة وكيف قمت بحلها.
4. كيف تضمن أمان بيانات المستخدم في الواجهات الأمامية؟`,
        
        "default": "أنا هنا لمساعدتك! يمكنك الاستفسار عن تحسين السير الذاتية، التوجيه المهني، صياغة الوصف الوظيفي، أو التحضير للمقابلات الشخصية."
    },
    en: {
        "cv": `💡 **AI Recommendations to Improve Your Resume:**
1. **Target Key Terms:** Include exact technologies like *React* or *Node.js* in the upper section of your page.
2. **Quantify Achievements:** Instead of saying "Maintained company apps", say "Patched 40+ security bugs, improving overall performance metrics by 15%".
3. **Keep Formatting Clean:** Use a single-column layout. Avoid complex graphical grids to ensure ATS readability.`,
        
        "jobs": `🔍 **Job Opportunities Selected For You:**
Based on your system profile, we recommend evaluating:
1. **Senior Full-Stack Software Engineer** at *TechTomorrow* (92% compatibility rating).
2. **IT Support Specialist** at *Al-Madar Al-Jadeed* (84% compatibility rating).
*Go to 'Find Jobs' to submit your application immediately.*`,
        
        "interview": `🤝 **Interview Preparation Framework:**
1. **Behavioral Queries:** Leverage the **STAR** method (Situation, Task, Action, Result) to format your career responses.
2. **Code walkthroughs:** Be prepared to detail system structures and architectural tradeoffs of a project you built.
3. **Ask Smart Questions:** Pose inquiries like: "How is performance evaluated in this engineering team for the first 90 days?"`,
        
        "jd": `✍️ **Draft Job Specification (React Developer):**
*Title:* Frontend React Developer
*Responsibilities:*
- Formulate reusable UI component patterns leveraging React.js paradigms.
- Optimize rendering performance for various platforms.
- Collaborate with designers and backend architects to implement APIs.
*Requirements:* React.js, Redux, ES6 JavaScript, HTML5/CSS3, Git.`,
        
        "questions": `❓ **Suggested Technical Interview Questions:**
1. What is the fundamental difference between Virtual DOM and Real DOM in React?
2. How do you handle State Management in highly scaled applications?
3. Describe a critical performance bottleneck you resolved in production.
4. How do you mitigate security vulnerabilities in web client code?`,
        
        "default": "I am standing by to assist! Feel free to ask about resume optimization, career recommendations, draft job briefs, or technical interview preparations."
    }
};

// Simulated AI Job Description Templates based on titles
const aiJDTemplates = {
    ar: {
        "مهندس برمجيات": {
            desc: "نبحث عن مطور برمجيات متمكن للانضمام إلى فريقنا الهندسي المتنامي. ستعمل على تطوير تطبيقات الويب عالية الأداء، والمشاركة في تخطيط البنية التحتية البرمجية وتوفير تجربة مستخدم آمنة وسريعة.",
            skills: "React, Node.js, JavaScript, TypeScript, Docker, SQL, REST APIs",
            exp: "+3 سنوات",
            salary: "3000 - 4500 LYD",
            type: "دوام كامل",
            location: "طرابلس - هجين"
        },
        "مصمم واجهات": {
            desc: "مطلوب مصمم واجهات وتجربة مستخدم (UI/UX) مبدع لتحويل الأفكار المعقدة إلى واجهات مستخدم مذهلة وسهلة الاستخدام. ستتولى تصميم النماذج الأولية، واختبار سهولة الاستخدام مع المستخدمين الحقيقيين.",
            skills: "Figma, Adobe XD, Wireframing, Prototyping, Design Systems, User Research",
            exp: "1 - 3 سنوات",
            salary: "2000 - 3000 LYD",
            type: "دوام كامل",
            location: "بنغازي"
        },
        "مدير مشاريع": {
            desc: "نبحث عن مدير مشاريع ذو خبرة لقيادة وتوجيه المشاريع التقنية من الفكرة إلى التنفيذ الفعلي. ستتولى التنسيق بين الفريق التقني والإدارة وضمان التسليم في المواعيد المحددة بكفاءة عالية.",
            skills: "Agile, Scrum, Jira, Project Scheduling, Risk Management, Team Leadership",
            exp: "+5 سنوات",
            salary: "4000 - 6000 LYD",
            type: "دوام كامل",
            location: "مصراتة - عن بعد"
        }
    },
    en: {
        "Software Engineer": {
            desc: "We are seeking a competent Software Engineer to join our growing engineering team. You will build high-performance web applications, plan software infrastructure, and deliver fast, secure experiences.",
            skills: "React, Node.js, JavaScript, TypeScript, Docker, SQL, REST APIs",
            exp: "3+ Years",
            salary: "3000 - 4500 LYD",
            type: "Full-Time",
            location: "Tripoli - Hybrid"
        },
        "UI/UX Designer": {
            desc: "Looking for an innovative UI/UX Designer to turn complex ideas into beautiful, intuitive layouts. You will build mockups, wireframes, conduct user research, and refine design systems.",
            skills: "Figma, Adobe XD, Wireframing, Prototyping, Design Systems, User Research",
            exp: "1-3 Years",
            salary: "2000 - 3000 LYD",
            type: "Full-Time",
            location: "Benghazi"
        },
        "Project Manager": {
            desc: "We need an experienced Project Manager to steer tech projects from conception to deployment. You will coordinate between engineering squads and business stakeholders to ensure timely delivery.",
            skills: "Agile, Scrum, Jira, Project Scheduling, Risk Management, Team Leadership",
            exp: "5+ Years",
            salary: "4000 - 6000 LYD",
            type: "Full-Time",
            location: "Misrata - Remote"
        }
    }
};

// CV Parsing mock outputs based on Seeker Field of Interest
const mockCVParserResults = {
    IT: {
        ar: {
            name: "عمر خالد الزوي",
            title: "مطور تطبيقات ويب (Frontend Developer)",
            skills: ["JavaScript", "React", "HTML5", "CSS3", "Git", "REST APIs"],
            missingSkills: ["Node.js", "Docker", "SQL"],
            education: "بكالوريوس تقنية معلومات - جامعة بنغازي (2024)",
            experience: "تدريب عملي لمدة 6 أشهر في شركة ليبيا للمقاولات كمسؤول واجهات وتطوير مواقع الويب.",
            strengths: ["التمكن من هيكلة وتنسيق الواجهات الحديثة", "معرفة ممتازة بأدوات التحكم في الإصدارات Git", "الرغبة العالية في التعلم والتعامل مع المكتبات الحديثة"],
            suggestions: [
                "تعلّم أساسيات الواجهات الخلفية وقواعد البيانات (SQL / Node.js) لرفع تصنيفك كمطور شامل.",
                "قم بإنشاء معرض أعمال شخصي يحتوي على مشاريع React حية لجذب انتباه الشركات الكبرى."
            ],
            score: 78
        },
        en: {
            name: "Omar K. Al-Zawi",
            title: "Frontend Web Developer",
            skills: ["JavaScript", "React", "HTML5", "CSS3", "Git", "REST APIs"],
            missingSkills: ["Node.js", "Docker", "SQL"],
            education: "B.Sc. in Information Technology - University of Benghazi (2024)",
            experience: "6 months internship at Libya Contracting Co as frontend web designer and developer.",
            strengths: ["Strong capabilities in structuring modern UI layouts", "Familiarity with collaborative version control tools (Git)", "Eager to absorb modern libraries and styling approaches"],
            suggestions: [
                "Acquire basic understanding of backend databases (SQL/Node) to scale your profile as a full-stack resource.",
                "Build a personal portfolio showing live interactive React applications to catch employer attention."
            ],
            score: 78
        }
    },
    Marketing: {
        ar: {
            name: "رنا عادل الساحلي",
            title: "أخصائية تسويق رقمي وإعلانات",
            skills: ["SEO", "Copywriting", "Social Media Ads", "Google Analytics", "Canva"],
            missingSkills: ["Google Ads", "HTML/CSS basics"],
            education: "دبلوم تسويق وإدارة أعمال - المعهد التقني طرابلس (2023)",
            experience: "إدارة صفحات تواصل اجتماعي لثلاثة مشاريع تجارية محلية صغيرة مع تحسين وصول المنشورات بنسبة 30%.",
            strengths: ["مهارات كتابة إبداعية وصياغة نصوص تسويقية مقنعة", "فهم جيد لأدوات قياس الأداء وتحليل سلوك الزوار"],
            suggestions: [
                "احصل على شهادة معتمدة في إعلانات جوجل المدفوعة (Google Ads Certification).",
                "تعلم أساسيات تصميم الجرافيك والتعامل مع أدوات تحرير الفيديو كـ CapCut."
            ],
            score: 82
        },
        en: {
            name: "Rana A. Al-Sahli",
            title: "Digital Marketing Specialist",
            skills: ["SEO", "Copywriting", "Social Media Ads", "Google Analytics", "Canva"],
            missingSkills: ["Google Ads", "HTML/CSS basics"],
            education: "Diploma in Marketing & Business Admin - Tripoli Technical Institute (2023)",
            experience: "Managed social media channels for 3 small local shops, boosting engagement metrics by 30%.",
            strengths: ["Creative copywriting and persuasive messaging layout", "Capable of interpreting traffic analytics and search keywords"],
            suggestions: [
                "Earn an official Google Ads validation to boost your professional portfolio.",
                "Learn basic graphic layout structures and video editing skills using CapCut."
            ],
            score: 82
        }
    }
};

// Initial setup on window load
window.addEventListener('DOMContentLoaded', () => {
    initApp();
    setupEventListeners();
});

function initApp() {
    // Set default direction and language state
    document.documentElement.dir = 'rtl';
    document.documentElement.lang = 'ar';
    state.currentLang = 'ar';
    
    // Set initial active views
    switchView('landing');
    updateRoleSelectorUI();
    
    // Render initial templates
    translateUI();
    renderFeaturedJobs();
    renderSearchJobs();
    renderCompanyActiveJobs();
    renderAdminStats();
    
    // Welcome message in Chatbot
    appendChatMessage('bot', translations[state.currentLang]["bot-welcome"]);
}

// Router function to handle SPA view switching
function switchView(viewId) {
    state.currentView = viewId;
    
    // Hide all view screens
    document.querySelectorAll('.page-view').forEach(view => {
        view.classList.remove('active');
    });
    
    // Show selected view screen
    const targetView = document.getElementById(`view-${viewId}`);
    if (targetView) {
        targetView.classList.add('active');
        targetView.classList.add('fade-in');
        window.scrollTo(0, 0);
    }
    
    // Keep header navigation links synchronized
    document.querySelectorAll('.nav-links a').forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('onclick') && link.getAttribute('onclick').includes(`'${viewId}'`)) {
            link.classList.add('active');
        }
    });
    
    // Dynamic updates for dashboards on navigation
    if (viewId === 'seeker-dashboard') {
        renderSeekerDashboard();
    } else if (viewId === 'company-dashboard') {
        renderCompanyDashboard();
    } else if (viewId === 'admin-dashboard') {
        renderAdminStats();
        renderAdminFakeAlerts();
    }
}

// Translate all elements with [data-i18n]
function translateUI() {
    const lang = state.currentLang;
    
    // Set HTML layout properties
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.lang = lang;
    
    // Find all elements with translation keys
    document.querySelectorAll('[data-i18n]').forEach(elem => {
        const key = elem.getAttribute('data-i18n');
        if (translations[lang][key]) {
            // Check if it's an input with placeholder
            if (elem.tagName === 'INPUT' && elem.hasAttribute('placeholder')) {
                elem.setAttribute('placeholder', translations[lang][key]);
            } else {
                elem.innerHTML = translations[lang][key];
            }
        }
    });
    
    // Redraw lists that rely on lang-specific titles/locations
    renderFeaturedJobs();
    renderSearchJobs();
    renderCompanyActiveJobs();
    renderCandidateMatches();
    
    // Synchronize chatbot labels
    const chatInput = document.getElementById('chat-input');
    if (chatInput) {
        chatInput.placeholder = translations[lang]["bot-placeholder"];
    }
}

// Render jobs on landing page
function renderFeaturedJobs() {
    const container = document.getElementById('landing-jobs-grid');
    if (!container) return;
    
    container.innerHTML = '';
    
    // Take first 3 non-flagged jobs
    const activeJobs = state.jobs.filter(j => !j.fakeFlag && !j.duplicateFlag).slice(0, 3);
    
    activeJobs.forEach(job => {
        const jobCard = document.createElement('div');
        jobCard.className = 'job-card';
        
        const title = state.currentLang === 'ar' ? job.title_ar : job.title_en;
        const company = state.currentLang === 'ar' ? job.company_ar : job.company_en;
        const location = state.currentLang === 'ar' ? job.location_ar : job.location_en;
        const type = state.currentLang === 'ar' ? job.type_ar : job.type_en;
        const applyText = state.currentLang === 'ar' ? "عرض التفاصيل" : "View Details";
        
        jobCard.innerHTML = `
            <div>
                <div class="job-card-header">
                    <div class="job-company-logo">${job.company_ar[0]}</div>
                    <div class="match-ring-badge">
                        <i class="fas fa-brain"></i>
                        <span>${job.matchScore}% ${state.currentLang === 'ar' ? 'تطابق' : 'Match'}</span>
                    </div>
                </div>
                <div class="job-card-title-group">
                    <h3>${title}</h3>
                    <p>${company}</p>
                </div>
                <div class="job-card-details">
                    <span class="job-detail-pill"><i class="fas fa-map-marker-alt"></i> ${location}</span>
                    <span class="job-detail-pill"><i class="fas fa-briefcase"></i> ${type}</span>
                </div>
            </div>
            <div class="job-card-footer">
                <span class="job-salary">${job.salary}</span>
                <button class="btn btn-primary" onclick="viewJobDetails(${job.id})">${applyText}</button>
            </div>
        `;
        container.appendChild(jobCard);
    });
}

// Render jobs list on Search page with filters
function renderSearchJobs() {
    const container = document.getElementById('search-jobs-list');
    if (!container) return;
    
    container.innerHTML = '';
    
    // Get search term and filters
    const searchVal = document.getElementById('search-job-input')?.value.toLowerCase() || '';
    const locFilter = document.getElementById('filter-loc-select')?.value || 'all';
    const typeFilter = document.getElementById('filter-type-select')?.value || 'all';
    const sectorFilter = document.getElementById('filter-sector-select')?.value || 'all';
    const matchFilter = document.getElementById('filter-match-range')?.value || 0;
    
    // Render match slider text
    const matchLabel = document.getElementById('match-range-label');
    if (matchLabel) {
        matchLabel.textContent = `${matchFilter}%`;
    }
    
    // Perform filtering
    const filteredJobs = state.jobs.filter(job => {
        // Exclude fake/duplicate posts unless we are admin
        if (state.currentRole !== 'admin' && (job.fakeFlag || job.duplicateFlag)) return false;
        
        const title = (state.currentLang === 'ar' ? job.title_ar : job.title_en).toLowerCase();
        const company = (state.currentLang === 'ar' ? job.company_ar : job.company_en).toLowerCase();
        const desc = (state.currentLang === 'ar' ? job.description_ar : job.description_en).toLowerCase();
        
        // Natural Language matching (basic parsing)
        const matchKeyword = title.includes(searchVal) || company.includes(searchVal) || desc.includes(searchVal);
        
        // Handle natural phrases
        let nlpMatch = true;
        if (searchVal.includes('بنغازي') || searchVal.includes('benghazi')) {
            nlpMatch = nlpMatch && (job.location_ar.includes('بنغازي') || job.location_en.includes('Benghazi'));
        }
        if (searchVal.includes('طرابلس') || searchVal.includes('tripoli')) {
            nlpMatch = nlpMatch && (job.location_ar.includes('طرابلس') || job.location_en.includes('Tripoli'));
        }
        if (searchVal.includes('عن بعد') || searchVal.includes('remote')) {
            nlpMatch = nlpMatch && (job.location_ar.includes('عن بعد') || job.location_en.includes('Remote'));
        }
        if (searchVal.includes('مبتدئ') || searchVal.includes('entry') || searchVal.includes('junior')) {
            nlpMatch = nlpMatch && (job.experience_ar.includes('1') || job.experience_en.includes('1') || job.experience_ar.includes('مبتدئ') || job.experience_en.includes('Junior'));
        }
        
        // Filter elements
        const matchLoc = locFilter === 'all' || job.location_en.toLowerCase().includes(locFilter.toLowerCase()) || job.location_ar.includes(locFilter);
        const matchType = typeFilter === 'all' || job.type_en.toLowerCase().includes(typeFilter.toLowerCase()) || job.type_ar.includes(typeFilter);
        const matchSector = sectorFilter === 'all' || job.field.toLowerCase() === sectorFilter.toLowerCase();
        const matchScoreVal = job.matchScore >= matchFilter;
        
        return (matchKeyword || nlpMatch) && matchLoc && matchType && matchSector && matchScoreVal;
    });
    
    if (filteredJobs.length === 0) {
        container.innerHTML = `
            <div class="card text-center" style="grid-column: 1/-1; padding: 40px;">
                <i class="fas fa-search-minus" style="font-size: 40px; color: var(--text-light); margin-bottom: 15px;"></i>
                <h4>${state.currentLang === 'ar' ? 'لا توجد وظائف تطابق خيارات البحث' : 'No jobs matches your search criteria'}</h4>
                <p style="color: var(--text-light);">${state.currentLang === 'ar' ? 'جرب البحث بكلمات أخرى أو تقليل الفلاتر.' : 'Try adjusting the filters or modifying your query.'}</p>
            </div>
        `;
        return;
    }
    
    filteredJobs.forEach(job => {
        const jobCard = document.createElement('div');
        jobCard.className = 'job-card';
        
        const title = state.currentLang === 'ar' ? job.title_ar : job.title_en;
        const company = state.currentLang === 'ar' ? job.company_ar : job.company_en;
        const location = state.currentLang === 'ar' ? job.location_ar : job.location_en;
        const type = state.currentLang === 'ar' ? job.type_ar : job.type_en;
        const viewText = state.currentLang === 'ar' ? "عرض التفاصيل والتقديم" : "View & Apply";
        
        // Highlight score color dynamically
        let scoreClass = 'badge-success';
        if (job.matchScore < 75 && job.matchScore >= 50) scoreClass = 'badge-warning';
        else if (job.matchScore < 50) scoreClass = 'badge-danger';
        
        jobCard.innerHTML = `
            <div>
                <div class="job-card-header">
                    <div class="job-company-logo">${job.company_ar[0]}</div>
                    <span class="badge ${scoreClass}">
                        <i class="fas fa-brain"></i>
                        <span>${job.matchScore}% ${state.currentLang === 'ar' ? 'تطابق' : 'Match'}</span>
                    </span>
                </div>
                <div class="job-card-title-group">
                    <h3>${title}</h3>
                    <p>${company}</p>
                </div>
                <div class="job-card-details">
                    <span class="job-detail-pill"><i class="fas fa-map-marker-alt"></i> ${location}</span>
                    <span class="job-detail-pill"><i class="fas fa-briefcase"></i> ${type}</span>
                    <span class="job-detail-pill"><i class="fas fa-history"></i> ${state.currentLang === 'ar' ? 'الخبرة: ' : 'Exp: '}${state.currentLang === 'ar' ? job.experience_ar : job.experience_en}</span>
                </div>
            </div>
            <div class="job-card-footer">
                <span class="job-salary">${job.salary}</span>
                <button class="btn btn-primary" onclick="viewJobDetails(${job.id})">${viewText}</button>
            </div>
        `;
        container.appendChild(jobCard);
    });
}

// Set up Natural language search tagging helper
function setNLPSearch(query) {
    const input = document.getElementById('search-job-input');
    if (input) {
        input.value = query;
        renderSearchJobs();
    }
}

// Display selected job details
let selectedJobId = 1;
function viewJobDetails(jobId) {
    selectedJobId = jobId;
    const job = state.jobs.find(j => j.id === jobId);
    if (!job) return;
    
    switchView('job-details');
    
    const title = state.currentLang === 'ar' ? job.title_ar : job.title_en;
    const company = state.currentLang === 'ar' ? job.company_ar : job.company_en;
    const location = state.currentLang === 'ar' ? job.location_ar : job.location_en;
    const type = state.currentLang === 'ar' ? job.type_ar : job.type_en;
    const desc = state.currentLang === 'ar' ? job.description_ar : job.description_en;
    const aiSummary = state.currentLang === 'ar' ? job.aiSummary_ar : job.aiSummary_en;
    
    document.getElementById('detail-title').textContent = title;
    document.getElementById('detail-company').textContent = company;
    document.getElementById('detail-location').innerHTML = `<i class="fas fa-map-marker-alt"></i> ${location}`;
    document.getElementById('detail-type').innerHTML = `<i class="fas fa-briefcase"></i> ${type}`;
    document.getElementById('detail-salary').innerHTML = `<i class="fas fa-money-bill-wave"></i> ${job.salary}`;
    document.getElementById('detail-exp').innerHTML = `<i class="fas fa-history"></i> ${state.currentLang === 'ar' ? job.experience_ar : job.experience_en}`;
    document.getElementById('detail-desc').textContent = desc;
    document.getElementById('detail-ai-summary').textContent = aiSummary;
    document.getElementById('detail-match-percent').textContent = `${job.matchScore}%`;
    document.getElementById('detail-match-fill').style.width = `${job.matchScore}%`;
    
    // Responsibilities list
    const respList = document.getElementById('detail-responsibilities');
    respList.innerHTML = '';
    const resps = state.currentLang === 'ar' ? job.responsibilities_ar : job.responsibilities_en;
    resps.forEach(r => {
        const li = document.createElement('li');
        li.textContent = r;
        respList.appendChild(li);
    });
    
    // Skills tags
    const skillsCont = document.getElementById('detail-skills');
    skillsCont.innerHTML = '';
    job.skills.forEach(s => {
        const span = document.createElement('span');
        span.className = 'skill-tag';
        span.textContent = s;
        skillsCont.appendChild(span);
    });
    
    // Dynamic match alignment breakdown
    const breakdownCont = document.getElementById('detail-match-breakdown');
    breakdownCont.innerHTML = '';
    
    // Simulating match details based on score
    if (state.seekerProfile) {
        const metSkills = job.skills.slice(0, Math.ceil(job.skills.length * (job.matchScore / 100)));
        const missedSkills = job.skills.slice(Math.ceil(job.skills.length * (job.matchScore / 100)));
        
        let breakdownHTML = `<p style="font-size: 13px; margin-bottom: 10px;">${state.currentLang === 'ar' ? 'المهارات المتطابقة المكتشفة بملفك:' : 'Matching skills detected in your profile:'}</p><div class="skills-container">`;
        metSkills.forEach(s => {
            breakdownHTML += `<span class="skill-tag" style="background-color: var(--success-bg); border-color: var(--success); color: var(--success);"><i class="fas fa-check-circle"></i> ${s}</span>`;
        });
        breakdownHTML += `</div>`;
        
        if (missedSkills.length > 0) {
            breakdownHTML += `<p style="font-size: 13px; margin-top: 15px; margin-bottom: 10px;">${state.currentLang === 'ar' ? 'المهارات المقترح تطويرها للوظيفة:' : 'Suggested skills to acquire for this role:'}</p><div class="skills-container">`;
            missedSkills.forEach(s => {
                breakdownHTML += `<span class="skill-tag missing"><i class="fas fa-exclamation-circle"></i> ${s}</span>`;
            });
            breakdownHTML += `</div>`;
        }
        breakdownCont.innerHTML = breakdownHTML;
    } else {
        breakdownCont.innerHTML = `<p style="font-size: 13px; color: var(--text-light); text-align: center;">${state.currentLang === 'ar' ? 'ارفع سيرتك الذاتية في صفحة "تحليل السيرة الذاتية" للحصول على تقرير مقارنة كامل.' : 'Upload your resume in the "CV Analysis" section to view full skills match insights.'}</p>`;
    }
    
    // Synchronize apply button state
    const applyBtn = document.getElementById('detail-apply-btn');
    if (state.seekerApplications.includes(jobId)) {
        applyBtn.className = 'btn btn-secondary';
        applyBtn.disabled = true;
        applyBtn.innerHTML = `<i class="fas fa-check"></i> ${translations[state.currentLang]["btn-applied-success"]}`;
    } else {
        applyBtn.className = 'btn btn-primary';
        applyBtn.disabled = false;
        applyBtn.innerHTML = `<i class="fas fa-paper-plane"></i> ${translations[state.currentLang]["btn-apply-now"]}`;
    }
}

// User role switching UI helper
function setRole(role) {
    state.currentRole = role;
    updateRoleSelectorUI();
    
    // Redirect contextually
    if (role === 'seeker') {
        if (state.seekerProfile) switchView('seeker-dashboard');
        else switchView('landing');
    } else if (role === 'company') {
        switchView('company-dashboard');
    } else if (role === 'admin') {
        switchView('admin-dashboard');
    }
    
    // Render menus
    updateNavigationMenu();
}

function updateRoleSelectorUI() {
    document.querySelectorAll('.role-btn').forEach(btn => {
        btn.classList.remove('active');
        if (btn.getAttribute('onclick').includes(`'${state.currentRole}'`)) {
            btn.classList.add('active');
        }
    });
}

// Show links according to active user role
function updateNavigationMenu() {
    const lang = state.currentLang;
    const linksContainer = document.getElementById('nav-links-list');
    if (!linksContainer) return;
    
    linksContainer.innerHTML = '';
    
    const menuItems = {
        seeker: [
            { view: 'landing', labelKey: 'nav-landing' },
            { view: 'seeker-dashboard', labelKey: 'nav-seeker-dash' },
            { view: 'search', labelKey: 'nav-search' },
            { view: 'cv-analysis', labelKey: 'nav-cv-analysis' }
        ],
        company: [
            { view: 'landing', labelKey: 'nav-landing' },
            { view: 'company-dashboard', labelKey: 'nav-company-dash' },
            { view: 'post-job', labelKey: 'nav-post-job' },
            { view: 'candidate-matching', labelKey: 'nav-matching' }
        ],
        admin: [
            { view: 'landing', labelKey: 'nav-landing' },
            { view: 'admin-dashboard', labelKey: 'nav-admin-dash' }
        ]
    };
    
    menuItems[state.currentRole].forEach(item => {
        const li = document.createElement('li');
        const isActive = state.currentView === item.view ? 'class="active"' : '';
        li.innerHTML = `<a href="#" ${isActive} onclick="switchView('${item.view}'); return false;" data-i18n="${item.labelKey}">${translations[lang][item.labelKey]}</a>`;
        linksContainer.appendChild(li);
    });
}

// Toggle language
function toggleLanguage() {
    state.currentLang = state.currentLang === 'ar' ? 'en' : 'ar';
    
    // Toggle selector text
    const toggleBtn = document.getElementById('lang-toggle-btn');
    if (toggleBtn) {
        toggleBtn.innerHTML = state.currentLang === 'ar' ? '<i class="fas fa-globe"></i> English' : '<i class="fas fa-globe"></i> العربية';
    }
    
    translateUI();
    updateNavigationMenu();
}

// CV Parsing Simulator
function simulateCVUpload(event) {
    const file = event.target.files[0];
    if (!file) return;
    
    // Show scanning state
    const uploadLabel = document.getElementById('cv-upload-card-label');
    const scanningState = document.getElementById('cv-analyzing-container');
    const resultsState = document.getElementById('cv-results-container');
    
    if (uploadLabel) uploadLabel.style.display = 'none';
    if (scanningState) scanningState.style.display = 'block';
    if (resultsState) resultsState.style.display = 'none';
    
    // Choose sector based on selection in seeker auth or randomize
    const selectField = document.getElementById('seeker-interest')?.value || 'IT';
    
    setTimeout(() => {
        // Stop scanning, populate results
        if (scanningState) scanningState.style.display = 'none';
        if (resultsState) resultsState.style.display = 'block';
        
        const parsed = mockCVParserResults[selectField][state.currentLang];
        
        // Save parsed details into global profile state
        state.seekerProfile = {
            name: parsed.name,
            title: parsed.title,
            skills: parsed.skills,
            missingSkills: parsed.missingSkills,
            education: parsed.education,
            experience: parsed.experience,
            strengths: parsed.strengths,
            suggestions: parsed.suggestions,
            score: parsed.score,
            field: selectField
        };
        
        // Match existing jobs dynamically using profile score adjustments
        state.jobs.forEach(job => {
            if (job.field === selectField) {
                job.matchScore = Math.min(100, Math.max(70, parsed.score + Math.floor(Math.random() * 15) - 5));
            } else {
                job.matchScore = Math.floor(Math.random() * 30) + 15;
            }
        });
        
        // Add parsed candidate dynamically into applicants dataset for employers to review
        state.candidates.push({
            id: 200,
            name: state.seekerProfile.name,
            name_en: selectField === 'IT' ? 'Omar K. Al-Zawi' : 'Rana A. Al-Sahli',
            title_ar: state.seekerProfile.title,
            title_en: selectField === 'IT' ? 'Frontend Web Developer' : 'Digital Marketing Specialist',
            field: selectField,
            email: "user.candidate@smarthire.ai",
            phone: "+218 91 0000000",
            skills: state.seekerProfile.skills,
            experience_ar: state.seekerProfile.experience,
            experience_en: parsed.experience,
            education_ar: state.seekerProfile.education,
            education_en: parsed.education,
            matchScore: state.seekerProfile.score + 10,
            matchReason_ar: `يمتلك المرشح ${state.seekerProfile.score}% من المهارات الجوهرية المطلوبة وخلفية دراسية تتلاءم مباشرة مع الشواغر المتاحة.`,
            matchReason_en: `Candidate possesses ${state.seekerProfile.score}% of key required competencies and direct academic background.`,
            status: "applied"
        });
        
        renderCVAnalysis();
        
        // Update user state dynamically
        const alertSuccess = state.currentLang === 'ar' ? 'تم تحليل سيرتك الذاتية وتحديث مطابقة الوظائف تلقائياً!' : 'CV analyzed successfully and matches computed!';
        alert(alertSuccess);
        
    }, 2500);
}

// Populate CV Analysis View
function renderCVAnalysis() {
    if (!state.seekerProfile) return;
    
    const prof = state.seekerProfile;
    
    document.getElementById('cv-analyzed-name').textContent = prof.name;
    document.getElementById('cv-analyzed-title').textContent = prof.title;
    document.getElementById('cv-health-score').textContent = prof.score;
    
    // Render Skills tags
    const skillsCont = document.getElementById('cv-parsed-skills');
    skillsCont.innerHTML = '';
    prof.skills.forEach(s => {
        const tag = document.createElement('span');
        tag.className = 'skill-tag';
        tag.textContent = s;
        skillsCont.appendChild(tag);
    });
    
    // Render missing skills tags
    const missingCont = document.getElementById('cv-parsed-missing');
    missingCont.innerHTML = '';
    prof.missingSkills.forEach(s => {
        const tag = document.createElement('span');
        tag.className = 'skill-tag missing';
        tag.textContent = s;
        missingCont.appendChild(tag);
    });
    
    // Education & Experience
    document.getElementById('cv-parsed-edu').textContent = prof.education;
    document.getElementById('cv-parsed-exp').textContent = prof.experience;
    
    // Strengths list
    const strengthsCont = document.getElementById('cv-parsed-strengths');
    strengthsCont.innerHTML = '';
    prof.strengths.forEach(st => {
        const li = document.createElement('li');
        li.textContent = st;
        strengthsCont.appendChild(li);
    });
    
    // Suggestions list
    const suggestionsCont = document.getElementById('cv-parsed-suggestions');
    suggestionsCont.innerHTML = '';
    prof.suggestions.forEach(sug => {
        const li = document.createElement('li');
        li.textContent = sug;
        suggestionsCont.appendChild(li);
    });
}

// Seeker Dashboard renderer
function renderSeekerDashboard() {
    const summaryCard = document.getElementById('seeker-profile-box');
    if (!summaryCard) return;
    
    if (state.seekerProfile) {
        const titleText = state.currentLang === 'ar' ? 'محلل بالكامل بالذكاء الاصطناعي' : 'AI Analyzed Profile';
        summaryCard.innerHTML = `
            <div class="profile-avatar-large">${state.seekerProfile.name[0]}</div>
            <h3>${state.seekerProfile.name}</h3>
            <p style="color: var(--text-slate); margin-bottom: 10px;">${state.seekerProfile.title}</p>
            <span class="badge badge-success"><i class="fas fa-check-circle"></i> ${titleText}</span>
        `;
        
        // Status text uploader
        document.getElementById('cv-status-badge').innerHTML = `<span class="badge badge-success"><i class="fas fa-check"></i> ${translations[state.currentLang]["seeker-cv-analyzed"]}</span>`;
        document.getElementById('dash-cv-score-section').style.display = 'block';
        document.getElementById('dash-cv-score-value').textContent = state.seekerProfile.score;
    } else {
        const defaultName = state.currentLang === 'ar' ? 'مستخدم زائر' : 'Guest Seeker';
        const defaultTitle = state.currentLang === 'ar' ? 'يرجى رفع السيرة الذاتية لتفعيل التحليل' : 'Upload CV to complete profile setup';
        summaryCard.innerHTML = `
            <div class="profile-avatar-large"><i class="fas fa-user-circle"></i></div>
            <h3>${defaultName}</h3>
            <p style="color: var(--text-slate); font-size: 13px;">${defaultTitle}</p>
        `;
        
        document.getElementById('cv-status-badge').innerHTML = `<span class="badge badge-danger"><i class="fas fa-exclamation-circle"></i> ${translations[state.currentLang]["seeker-cv-missing"]}</span>`;
        document.getElementById('dash-cv-score-section').style.display = 'none';
    }
    
    // Render Dashboard recommended jobs
    const container = document.getElementById('seeker-dash-recs-grid');
    container.innerHTML = '';
    
    const fieldInterest = state.seekerProfile ? state.seekerProfile.field : 'IT';
    const recJobs = state.jobs.filter(j => j.field === fieldInterest && !j.fakeFlag && !j.duplicateFlag).slice(0, 2);
    
    recJobs.forEach(job => {
        const card = document.createElement('div');
        card.className = 'job-card';
        
        const title = state.currentLang === 'ar' ? job.title_ar : job.title_en;
        const company = state.currentLang === 'ar' ? job.company_ar : job.company_en;
        
        card.innerHTML = `
            <div>
                <div class="job-card-header" style="margin-bottom: 10px;">
                    <div class="job-company-logo" style="width: 38px; height: 38px; font-size: 16px;">${job.company_ar[0]}</div>
                    <span class="badge badge-success" style="font-size: 11px;">${job.matchScore}% ${state.currentLang === 'ar' ? 'تطابق' : 'Match'}</span>
                </div>
                <h4 style="font-size: 15px; font-weight: 700; margin-bottom: 2px;">${title}</h4>
                <p style="font-size: 13px; color: var(--text-slate);">${company}</p>
            </div>
            <div class="job-card-footer" style="padding-top: 10px; margin-top: 10px;">
                <span style="font-size: 12px; font-weight: 700;">${job.salary}</span>
                <button class="btn btn-primary" style="padding: 5px 12px; font-size: 12px;" onclick="viewJobDetails(${job.id})">${state.currentLang === 'ar' ? 'عرض' : 'View'}</button>
            </div>
        `;
        container.appendChild(card);
    });
    
    // Render application totals
    document.getElementById('dash-count-applied').textContent = state.seekerApplications.length;
    document.getElementById('dash-count-saved').textContent = state.seekerSavedJobs.length;
    
    // Skill Suggestions List
    const skillList = document.getElementById('dash-skills-suggestions-list');
    skillList.innerHTML = '';
    if (state.seekerProfile) {
        state.seekerProfile.missingSkills.forEach(skill => {
            const li = document.createElement('li');
            li.style.display = 'inline-flex';
            li.style.margin = '4px';
            li.innerHTML = `<span class="skill-tag missing"><i class="fas fa-plus"></i> ${skill}</span>`;
            skillList.appendChild(li);
        });
    } else {
        const textPlaceholder = state.currentLang === 'ar' ? 'قم برفع سيرتك الذاتية للحصول على مهارات مقترحة.' : 'Upload resume to see custom recommendations.';
        skillList.innerHTML = `<li style="font-size: 13px; color: var(--text-light); list-style: none;">${textPlaceholder}</li>`;
    }
    
    // Render Invitations Panel
    const inviteCont = document.getElementById('dash-invitations-list');
    inviteCont.innerHTML = '';
    
    // Filter candidates to check if user has invited applicants
    const userApplicant = state.candidates.find(c => c.id === 200);
    if (userApplicant && userApplicant.status === 'invited') {
        const div = document.createElement('div');
        div.className = 'admin-fake-alert-box';
        div.style.backgroundColor = 'var(--success-bg)';
        div.style.borderColor = 'var(--success)';
        div.style.margin = '0';
        
        const inviteMsg = state.currentLang === 'ar' ? 
            `🎉 <strong>دعوة للمقابلة!</strong> قامت شركة <strong>تقنية الغد</strong> بدعوتك لمقابلة شخصية لوظيفة <strong>${state.seekerProfile.title}</strong>. تواصل عبر البريد المرفق أو الدردشة الذكية لجدولة الميعاد.` :
            `🎉 <strong>Interview Invitation!</strong> <strong>TechTomorrow</strong> has requested an interview for the <strong>${state.seekerProfile.title}</strong> vacancy. Check details in your inbox.`;
            
        div.innerHTML = `
            <div class="admin-alert-icon" style="color: var(--success);"><i class="fas fa-envelope-open-text"></i></div>
            <div class="admin-alert-content"><p>${inviteMsg}</p></div>
        `;
        inviteCont.appendChild(div);
    } else {
        const placeholderText = state.currentLang === 'ar' ? 'لا توجد دعوات مقابلات نشطة حالياً.' : 'No active interview invitations.';
        inviteCont.innerHTML = `<p style="font-size: 13px; color: var(--text-light); text-align: center; padding: 15px;">${placeholderText}</p>`;
    }
}

// Company Dashboard Renderer
function renderCompanyDashboard() {
    document.getElementById('company-stat-posts-val').textContent = state.jobs.filter(j => !j.fakeFlag && !j.duplicateFlag).length;
    document.getElementById('company-stat-applicants-val').textContent = state.candidates.length;
    document.getElementById('company-stat-shortlist-val').textContent = state.candidates.filter(c => c.status === 'shortlisted').length;
    
    renderCompanyActiveJobs();
    
    // Render Recommended Talent Carousel
    const container = document.getElementById('company-recs-carousel');
    container.innerHTML = '';
    
    // Take candidate profiles matched above 70%
    const qualifiedCandidates = state.candidates.filter(c => c.matchScore >= 70);
    
    qualifiedCandidates.forEach(cand => {
        const name = state.currentLang === 'ar' ? cand.name : cand.name_en;
        const title = state.currentLang === 'ar' ? cand.title_ar : cand.title_en;
        const card = document.createElement('div');
        card.className = 'job-card';
        card.style.minWidth = '240px';
        
        card.innerHTML = `
            <div>
                <div class="job-card-header" style="margin-bottom: 10px;">
                    <div class="candidate-avatar" style="width: 36px; height: 36px; font-size: 16px;">${name[0]}</div>
                    <span class="badge badge-success" style="font-size: 11px;">${cand.matchScore}% ${state.currentLang === 'ar' ? 'تطابق' : 'Match'}</span>
                </div>
                <h4 style="font-size: 14px; font-weight: 700; margin-bottom: 2px;">${name}</h4>
                <p style="font-size: 12px; color: var(--text-slate);">${title}</p>
            </div>
            <div style="margin-top: 15px;">
                <button class="btn btn-secondary btn-block" style="width:100%; font-size: 12px; padding: 6px;" onclick="viewCandidateMatching()">${state.currentLang === 'ar' ? 'عرض المطابقة' : 'Review Match'}</button>
            </div>
        `;
        container.appendChild(card);
    });
}

// Render active job postings inside company dashboard
function renderCompanyActiveJobs() {
    const list = document.getElementById('company-jobs-list-container');
    if (!list) return;
    
    list.innerHTML = '';
    
    const activeJobs = state.jobs.filter(j => !j.fakeFlag && !j.duplicateFlag);
    
    activeJobs.forEach(job => {
        const title = state.currentLang === 'ar' ? job.title_ar : job.title_en;
        const applicantsCount = state.candidates.length; // Simulated applicants
        const div = document.createElement('div');
        div.className = 'card';
        div.style.marginBottom = '15px';
        div.style.padding = '18px 24px';
        
        div.innerHTML = `
            <div style="display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 15px;">
                <div>
                    <h4 style="font-size: 16px; font-weight: 700; color: var(--dark-navy);">${title}</h4>
                    <p style="font-size: 13px; color: var(--text-light);"><i class="fas fa-map-marker-alt"></i> ${state.currentLang === 'ar' ? job.location_ar : job.location_en} | ${job.salary}</p>
                </div>
                <div style="display: flex; align-items: center; gap: 15px;">
                    <span class="badge badge-primary" style="font-size: 13px; font-weight: 700;">${applicantsCount} ${state.currentLang === 'ar' ? 'متقدمين' : 'Applicants'}</span>
                    <button class="btn btn-secondary" style="padding: 6px 14px; font-size: 12px;" onclick="viewCandidateMatching(${job.id})">
                        <i class="fas fa-users-cog"></i> ${state.currentLang === 'ar' ? 'فرز المرشحين' : 'Review Applicants'}
                    </button>
                </div>
            </div>
        `;
        list.appendChild(div);
    });
}

// Redirect and configure Candidate Matching view for selected job
let selectedJobMatchingId = 1;
function viewCandidateMatching(jobId = 1) {
    selectedJobMatchingId = jobId;
    switchView('candidate-matching');
    renderCandidateMatches();
}

function renderCandidateMatches() {
    const job = state.jobs.find(j => j.id === selectedJobMatchingId);
    if (!job) return;
    
    const title = state.currentLang === 'ar' ? job.title_ar : job.title_en;
    document.getElementById('matching-job-title').textContent = title;
    
    const container = document.getElementById('candidate-matching-list');
    if (!container) return;
    
    container.innerHTML = '';
    
    // Sort candidates by match rating descending
    const sorted = [...state.candidates].sort((a, b) => b.matchScore - a.matchScore);
    
    sorted.forEach(cand => {
        const name = state.currentLang === 'ar' ? cand.name : cand.name_en;
        const cTitle = state.currentLang === 'ar' ? cand.title_ar : cand.title_en;
        const exp = state.currentLang === 'ar' ? cand.experience_ar : cand.experience_en;
        const edu = state.currentLang === 'ar' ? cand.education_ar : cand.education_en;
        const reason = state.currentLang === 'ar' ? cand.matchReason_ar : cand.matchReason_en;
        
        const card = document.createElement('div');
        card.className = 'candidate-rank-card';
        
        let statusBadge = '';
        if (cand.status === 'shortlisted') {
            statusBadge = `<span class="badge badge-success"><i class="fas fa-star"></i> ${translations[state.currentLang]["candidate-status-shortlisted"]}</span>`;
        } else if (cand.status === 'rejected') {
            statusBadge = `<span class="badge badge-danger"><i class="fas fa-times"></i> ${translations[state.currentLang]["candidate-status-rejected"]}</span>`;
        } else if (cand.status === 'invited') {
            statusBadge = `<span class="badge badge-primary"><i class="fas fa-envelope"></i> ${translations[state.currentLang]["candidate-status-invited"]}</span>`;
        }
        
        // Match percentage badge color
        let scoreClass = 'badge-success';
        if (cand.matchScore < 80 && cand.matchScore >= 60) scoreClass = 'badge-warning';
        else if (cand.matchScore < 60) scoreClass = 'badge-danger';
        
        card.innerHTML = `
            <div class="candidate-avatar">${name[0]}</div>
            <div class="candidate-details">
                <div class="candidate-header-row">
                    <div class="candidate-name-group">
                        <div style="display:flex; align-items:center; gap: 10px;">
                            <h3>${name}</h3>
                            ${statusBadge}
                        </div>
                        <p>${cTitle}</p>
                    </div>
                    <span class="badge ${scoreClass}" style="font-size: 14px; font-weight:800; padding: 6px 14px;">
                        <i class="fas fa-brain"></i> ${cand.matchScore}%
                    </span>
                </div>
                
                <div style="font-size: 13px; color: var(--text-slate); display:flex; flex-direction:column; gap:4px; margin-top:8px;">
                    <div><strong>${state.currentLang === 'ar' ? 'التعليم: ' : 'Education: '}</strong> ${edu}</div>
                    <div><strong>${state.currentLang === 'ar' ? 'الخبرة: ' : 'Experience: '}</strong> ${exp}</div>
                </div>
                
                <div class="skills-container" style="margin-top: 10px;">
                    ${cand.skills.map(s => `<span class="skill-tag">${s}</span>`).join('')}
                </div>
                
                <div style="background-color: var(--bg-slate); border-left: 4px solid var(--primary); padding: 10px 14px; border-radius: var(--radius-sm); font-size: 12px; margin-top: 12px;">
                    <strong>${translations[state.currentLang]["candidate-reason-label"]}</strong> ${reason}
                </div>
                
                <div class="candidate-actions">
                    <button class="btn btn-secondary btn-sm" onclick="setCandidateStatus(${cand.id}, 'shortlisted')">
                        <i class="fas fa-star"></i> ${translations[state.currentLang]["btn-shortlist"]}
                    </button>
                    <button class="btn btn-primary btn-sm" onclick="setCandidateStatus(${cand.id}, 'invited')">
                        <i class="fas fa-envelope"></i> ${translations[state.currentLang]["btn-invite"]}
                    </button>
                    <button class="btn btn-secondary btn-sm" style="color:var(--danger); border-color:rgba(239,68,68,0.2);" onclick="setCandidateStatus(${cand.id}, 'rejected')">
                        <i class="fas fa-ban"></i> ${translations[state.currentLang]["btn-reject"]}
                    </button>
                </div>
            </div>
        `;
        container.appendChild(card);
    });
}

function setCandidateStatus(candId, newStatus) {
    const cand = state.candidates.find(c => c.id === candId);
    if (cand) {
        cand.status = newStatus;
        renderCandidateMatches();
        
        // Notify of state update
        const alertMsg = state.currentLang === 'ar' ? 'تم تحديث حالة المرشح وجدولة الإجراء بنجاح!' : 'Candidate status updated and synchronized!';
        console.log(alertMsg);
    }
}

// AI Job Description Generator
function triggerAIJobDescription() {
    const jobTitleInput = document.getElementById('post-title');
    if (!jobTitleInput || !jobTitleInput.value) {
        const errAlert = state.currentLang === 'ar' ? 'يرجى كتابة المسمى الوظيفي أولاً لتوليد التفاصيل.' : 'Please enter a job title first.';
        alert(errAlert);
        return;
    }
    
    const titleVal = jobTitleInput.value;
    
    // Simple template resolver matching keywords
    let templateKey = "Software Engineer";
    if (state.currentLang === 'ar') {
        if (titleVal.includes("برمجيات") || titleVal.includes("برمج") || titleVal.includes("مطور")) templateKey = "مهندس برمجيات";
        else if (titleVal.includes("مصمم") || titleVal.includes("تصميم") || titleVal.includes("واجهات")) templateKey = "مصمم واجهات";
        else if (titleVal.includes("مشروع") || titleVal.includes("مدير") || titleVal.includes("إدارة")) templateKey = "مدير مشاريع";
    } else {
        if (titleVal.toLowerCase().includes("engineer") || titleVal.toLowerCase().includes("developer") || titleVal.toLowerCase().includes("software")) templateKey = "Software Engineer";
        else if (titleVal.toLowerCase().includes("design") || titleVal.toLowerCase().includes("ui") || titleVal.toLowerCase().includes("ux")) templateKey = "UI/UX Designer";
        else if (titleVal.toLowerCase().includes("project") || titleVal.toLowerCase().includes("manager") || titleVal.toLowerCase().includes("management")) templateKey = "Project Manager";
    }
    
    const template = aiJDTemplates[state.currentLang][templateKey] || aiJDTemplates[state.currentLang]["Software Engineer"] || aiJDTemplates[state.currentLang]["مهندس برمجيات"];
    
    // Simulate generation with text-typewriter effect
    const descTextarea = document.getElementById('post-desc');
    const skillsInput = document.getElementById('post-skills');
    const expSelect = document.getElementById('post-exp');
    const locInput = document.getElementById('post-loc');
    const salaryInput = document.getElementById('post-salary');
    const typeSelect = document.getElementById('post-type');
    
    // UI indicator
    const btnGen = document.getElementById('post-ai-gen-btn');
    const origBtnHTML = btnGen.innerHTML;
    btnGen.disabled = true;
    btnGen.innerHTML = `<i class="fas fa-spinner fa-spin"></i> ${state.currentLang === 'ar' ? 'جاري صياغة البيانات...' : 'Drafting description...'}`;
    
    setTimeout(() => {
        descTextarea.value = template.desc;
        skillsInput.value = template.skills;
        expSelect.value = template.exp;
        locInput.value = template.location;
        salaryInput.value = template.salary;
        typeSelect.value = template.type;
        
        btnGen.disabled = false;
        btnGen.innerHTML = origBtnHTML;
        
        updateJobPreview();
    }, 1500);
}

// Live update of posted job preview
function updateJobPreview() {
    const title = document.getElementById('post-title')?.value || (state.currentLang === 'ar' ? 'عنوان الوظيفة' : 'Job Title');
    const desc = document.getElementById('post-desc')?.value || (state.currentLang === 'ar' ? 'سيتم عرض الوصف الوظيفي المكتوب هنا في لوحة المعاينة.' : 'Job description details will preview here.');
    const skills = document.getElementById('post-skills')?.value || '';
    const exp = document.getElementById('post-exp')?.value || '';
    const loc = document.getElementById('post-loc')?.value || '';
    const salary = document.getElementById('post-salary')?.value || '';
    
    document.getElementById('preview-title').textContent = title;
    document.getElementById('preview-company').textContent = state.companyProfile.name;
    document.getElementById('preview-desc').textContent = desc;
    document.getElementById('preview-salary').textContent = salary;
    document.getElementById('preview-loc').innerHTML = `<i class="fas fa-map-marker-alt"></i> ${loc}`;
    document.getElementById('preview-exp').innerHTML = `<i class="fas fa-history"></i> ${exp}`;
    
    const skillsCont = document.getElementById('preview-skills');
    skillsCont.innerHTML = '';
    if (skills) {
        skills.split(',').forEach(s => {
            const span = document.createElement('span');
            span.className = 'skill-tag';
            span.textContent = s.trim();
            skillsCont.appendChild(span);
        });
    }
}

// Submit a new job post and add it to lists
function submitNewJob() {
    const title = document.getElementById('post-title').value;
    const desc = document.getElementById('post-desc').value;
    const skills = document.getElementById('post-skills').value;
    const exp = document.getElementById('post-exp').value;
    const loc = document.getElementById('post-loc').value;
    const salary = document.getElementById('post-salary').value;
    const type = document.getElementById('post-type').value;
    
    if (!title || !desc) {
        const errorMsg = state.currentLang === 'ar' ? 'يرجى إدخال المسمى والوصف الوظيفي لحفظ الإعلان.' : 'Please enter a title and description.';
        alert(errorMsg);
        return;
    }
    
    // Add job to global state database
    const newId = state.jobs.length + 1;
    const newJob = {
        id: newId,
        title_ar: state.currentLang === 'ar' ? title : `مطور: ${title}`,
        title_en: state.currentLang === 'en' ? title : `Developer: ${title}`,
        company_ar: state.companyProfile.name,
        company_en: "TechTomorrow Corp",
        location_ar: state.currentLang === 'ar' ? loc : 'Tripoli - Hybrid',
        location_en: state.currentLang === 'en' ? loc : 'Tripoli - Hybrid',
        type_ar: state.currentLang === 'ar' ? type : 'Full-Time',
        type_en: state.currentLang === 'en' ? type : 'Full-Time',
        salary: salary || 'Negotiable',
        experience_ar: state.currentLang === 'ar' ? exp : '2 Years',
        experience_en: state.currentLang === 'en' ? exp : '2 Years',
        field: 'IT',
        matchScore: 75,
        description_ar: state.currentLang === 'ar' ? desc : 'Simulated translation description',
        description_en: state.currentLang === 'en' ? desc : 'Simulated translation description',
        responsibilities_ar: ["المهام المعتادة للدور الوظيفي المحدد"],
        responsibilities_en: ["Standard responsibilities for the specified role"],
        skills: skills.split(',').map(s => s.trim()),
        aiSummary_ar: "فرصة توظيف جديدة تمت إضافتها وتصنيفها حديثاً بالمنصة.",
        aiSummary_en: "Newly posted vacancy initialized and index-coded successfully.",
        fakeFlag: false,
        duplicateFlag: false
    };
    
    state.jobs.unshift(newJob);
    
    // Reset Form
    document.getElementById('post-title').value = '';
    document.getElementById('post-desc').value = '';
    document.getElementById('post-skills').value = '';
    document.getElementById('post-loc').value = '';
    document.getElementById('post-salary').value = '';
    
    // Notify
    const successMsg = state.currentLang === 'ar' ? 'تم نشر الوظيفة بنجاح وإتاحتها للتقديم الفوري بالمنصة!' : 'Job posted live successfully!';
    alert(successMsg);
    
    // Redirect to Dashboard
    switchView('company-dashboard');
}

// User Apply handler
function applyToSelectedJob() {
    if (!state.seekerApplications.includes(selectedJobId)) {
        state.seekerApplications.push(selectedJobId);
        
        // Notify
        const applyBtn = document.getElementById('detail-apply-btn');
        if (applyBtn) {
            applyBtn.className = 'btn btn-secondary';
            applyBtn.disabled = true;
            applyBtn.innerHTML = `<i class="fas fa-check"></i> ${translations[state.currentLang]["btn-applied-success"]}`;
        }
        
        // Add applicant relation to candidate matching
        if (state.seekerProfile) {
            // Seeker is Omar/Rana depending on interest
            const name = state.seekerProfile.name;
            const hasCand = state.candidates.find(c => c.name === name);
            if (hasCand) {
                hasCand.status = 'applied';
            }
        }
        
        setTimeout(() => {
            const successAlert = state.currentLang === 'ar' ? 'تم تقديم طلبك بنجاح! سيقوم الذكاء الاصطناعي للمنصة بفرز ملفك فوراً.' : 'Application submitted successfully! AI matching has queued your profile.';
            alert(successAlert);
        }, 300);
    }
}

// Admin Panel Stats
function renderAdminStats() {
    document.getElementById('admin-total-users').textContent = state.candidates.length + 1200; // Simulated scale
    document.getElementById('admin-total-companies').textContent = 850;
    document.getElementById('admin-total-jobs').textContent = state.jobs.length;
    document.getElementById('admin-pending-posts').textContent = 4;
}

// Populate Admin spam warning console
function renderAdminFakeAlerts() {
    const list = document.getElementById('admin-fake-alerts-list');
    if (!list) return;
    
    list.innerHTML = '';
    
    // Find all duplicate/fake flags in job database
    const reportedJobs = state.jobs.filter(j => j.fakeFlag || j.duplicateFlag);
    
    reportedJobs.forEach(job => {
        const title = state.currentLang === 'ar' ? job.title_ar : job.title_en;
        const company = state.currentLang === 'ar' ? job.company_ar : job.company_en;
        const div = document.createElement('div');
        div.className = `admin-fake-alert-box ${job.fakeFlag ? 'danger' : ''}`;
        
        let alertHTML = '';
        if (job.fakeFlag) {
            alertHTML = `
                <div class="admin-alert-icon"><i class="fas fa-exclamation-triangle"></i></div>
                <div class="admin-alert-content">
                    <h4>${translations[state.currentLang]["admin-fake-alert"]}</h4>
                    <p><strong>${state.currentLang === 'ar' ? 'الوظيفة: ' : 'Job: '}</strong> ${title} | <strong>${state.currentLang === 'ar' ? 'الشركة: ' : 'Company: '}</strong> ${company}</p>
                    <p style="margin-top: 5px;"><button class="btn btn-secondary" style="padding: 3px 8px; font-size:10px; color:var(--danger);" onclick="deleteJobFromAdmin(${job.id})">${state.currentLang === 'ar' ? 'حذف الإعلان والشركة' : 'Delete Listing & Ban'}</button></p>
                </div>
            `;
        } else {
            alertHTML = `
                <div class="admin-alert-icon"><i class="fas fa-copy"></i></div>
                <div class="admin-alert-content">
                    <h4>${translations[state.currentLang]["admin-duplicate-alert"]}</h4>
                    <p><strong>${state.currentLang === 'ar' ? 'الوظيفة المكررة: ' : 'Duplicate: '}</strong> ${title} | <strong>${state.currentLang === 'ar' ? 'الشركة: ' : 'Company: '}</strong> ${company}</p>
                    <p style="margin-top: 5px;"><button class="btn btn-secondary" style="padding: 3px 8px; font-size:10px;" onclick="deleteJobFromAdmin(${job.id})">${state.currentLang === 'ar' ? 'تأكيد الحذف' : 'Confirm Deletion'}</button></p>
                </div>
            `;
        }
        
        div.innerHTML = alertHTML;
        list.appendChild(div);
    });
}

function deleteJobFromAdmin(jobId) {
    state.jobs = state.jobs.filter(j => j.id !== jobId);
    renderAdminFakeAlerts();
    renderAdminStats();
    
    const delMsg = state.currentLang === 'ar' ? 'تم حذف الإعلان المريب وحماية سلامة المنصة تلقائياً.' : 'Suspicious listing deleted successfully.';
    alert(delMsg);
}

// Auth simulation
function submitSeekerAuth(event) {
    event.preventDefault();
    const name = document.getElementById('seeker-name').value;
    const interest = document.getElementById('seeker-interest').value;
    
    if (!name) return;
    
    // Choose parsed profile mock
    const parsed = mockCVParserResults[interest][state.currentLang];
    
    state.seekerProfile = {
        name: name,
        title: parsed.title,
        skills: parsed.skills,
        missingSkills: parsed.missingSkills,
        education: parsed.education,
        experience: parsed.experience,
        strengths: parsed.strengths,
        suggestions: parsed.suggestions,
        score: parsed.score,
        field: interest
    };
    
    // Redirect to Seeker Dashboard
    setRole('seeker');
    switchView('seeker-dashboard');
}

function submitCompanyAuth(event) {
    event.preventDefault();
    const name = document.getElementById('company-name').value;
    const field = document.getElementById('company-field').value;
    const loc = document.getElementById('company-loc').value;
    
    if (!name) return;
    
    state.companyProfile = {
        name: name,
        field: field,
        location: loc,
        logo: name[0]
    };
    
    // Redirect to Employer Dashboard
    setRole('company');
    switchView('company-dashboard');
}

// Chatbot Interactive widget
function toggleChatbot() {
    const chatWin = document.getElementById('chatbot-window-panel');
    if (chatWin) {
        chatWin.classList.toggle('active');
    }
}

function appendChatMessage(sender, text) {
    const container = document.getElementById('chatbot-messages-container');
    if (!container) return;
    
    const msg = document.createElement('div');
    msg.className = `chat-msg ${sender === 'user' ? 'sent' : 'received'}`;
    
    // Handle simple markdown-ish format (bullet lists, bold)
    let formattedText = text
        .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
        .replace(/\*(.*?)\*/g, '<em>$1</em>')
        .replace(/\n/g, '<br>');
        
    msg.innerHTML = formattedText;
    container.appendChild(msg);
    
    // Auto scroll to bottom
    container.scrollTop = container.scrollHeight;
}

function handleChatSend() {
    const input = document.getElementById('chat-input');
    if (!input || !input.value.trim()) return;
    
    const query = input.value.trim();
    appendChatMessage('user', query);
    input.value = '';
    
    // Process response based on keywords
    let responseKey = "default";
    const qLower = query.toLowerCase();
    
    if (state.currentLang === 'ar') {
        if (qLower.includes('سيرة') || qLower.includes('سيرتي') || qLower.includes('سي في') || qLower.includes('cv')) responseKey = "cv";
        else if (qLower.includes('وظائف') || qLower.includes('وظيفة') || qLower.includes('عمل')) responseKey = "jobs";
        else if (qLower.includes('مقابلة') || qLower.includes('المقابلة') || qLower.includes('استعد')) responseKey = "interview";
        else if (qLower.includes('وصف') || qLower.includes('وصفاً') || qLower.includes('مسمى')) responseKey = "jd";
        else if (qLower.includes('أسئلة') || qLower.includes('سؤال') || qLower.includes('اسئلة')) responseKey = "questions";
    } else {
        if (qLower.includes('cv') || qLower.includes('resume') || qLower.includes('improve')) responseKey = "cv";
        else if (qLower.includes('job') || qLower.includes('vacancy') || qLower.includes('role')) responseKey = "jobs";
        else if (qLower.includes('interview') || qLower.includes('prep') || qLower.includes('ready')) responseKey = "interview";
        else if (qLower.includes('jd') || qLower.includes('description') || qLower.includes('draft')) responseKey = "jd";
        else if (qLower.includes('question') || qLower.includes('ask') || qLower.includes('suggest')) responseKey = "questions";
    }
    
    // Simulate AI thinking and typing response
    const thinkingText = state.currentLang === 'ar' ? 'يفكر المساعد الفني...' : 'AI is composing response...';
    setTimeout(() => {
        const replyText = chatbotReplies[state.currentLang][responseKey];
        appendChatMessage('bot', replyText);
    }, 1000);
}

// Submit message with keyboard enter key
function handleChatKey(event) {
    if (event.key === 'Enter') {
        handleChatSend();
    }
}

// Preset button handlers
function sendChatPreset(type) {
    const queryMap = {
        cv: state.currentLang === 'ar' ? "كيف يمكنني تحسين سيرتي الذاتية؟" : "How can I improve my CV?",
        jobs: state.currentLang === 'ar' ? "ما هي الوظائف المناسبة لملفي الحالي؟" : "What jobs are suitable for me?",
        interview: state.currentLang === 'ar' ? "كيف أستعد للمقابلة الشخصية للتوظيف؟" : "How do I prepare for an interview?",
        jd: state.currentLang === 'ar' ? "صغ لي وصفاً وظيفياً لمهندس برمجيات واجهات" : "Draft a React developer job description",
        questions: state.currentLang === 'ar' ? "اقترح أسئلة مقابلة لوظائف المبرمجين" : "Suggest software developer interview questions"
    };
    
    const query = queryMap[type];
    if (query) {
        appendChatMessage('user', query);
        
        setTimeout(() => {
            const replyText = chatbotReplies[state.currentLang][type];
            appendChatMessage('bot', replyText);
        }, 800);
    }
}

// Event bindings
function setupEventListeners() {
    // Post job form live listener
    document.getElementById('post-title')?.addEventListener('input', updateJobPreview);
    document.getElementById('post-desc')?.addEventListener('input', updateJobPreview);
    document.getElementById('post-skills')?.addEventListener('input', updateJobPreview);
    document.getElementById('post-loc')?.addEventListener('input', updateJobPreview);
    document.getElementById('post-salary')?.addEventListener('input', updateJobPreview);
}
