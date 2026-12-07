/**
 * All visible copy lives here, in one place per language.
 * Sections are addressed by the same keys in both languages so the UI can
 * switch without conditionals. Arrays keep repeated content (skills, timeline,
 * services, projects) easy to update without touching components.
 */

export const translations = {
  ar: {
    meta: {
      title: 'عمرو عبد الله · مهندس سحابة و DevOps',
      description:
        'عمرو عبد الله، مهندس سحابة و DevOps من اليمن، معتمد من AWS كـ Solutions Architect و DevOps Engineer. أبني وأؤتمت البنية التحتية السحابية ومسارات CI/CD.',
      ogLocale: 'ar_AR',
    },
    brand: {
      name: 'عمرو عبد الله',
      meta: 'AWS / DEVOPS',
    },
    nav: {
      about: 'نبذة',
      skills: 'المهارات',
      services: 'الخدمات',
      projects: 'الأعمال',
      contact: 'تواصل',
      aria: 'التنقل الرئيسي',
    },
    hero: {
      status: 'متاح للتعاون · اليمن',
      titleLine1: 'مهندس سحابة',
      titleLine2: 'و DevOps.',
      lead:
        'من اليمن، خريج بكالوريوس تطبيقات الحاسوب (BCA) ومهندس سحابة و DevOps معتمد من AWS. أبني وأؤتمت البنية التحتية السحابية، وأدير الحاويات ومسارات الـ CI/CD لتعمل الأنظمة بسرعة وأمان واستقرار.',
      ctaPrimary: 'تصفّح الأعمال',
      ctaSecondary: 'أو راسلني مباشرة',
      socialAria: 'روابط التواصل',
      portraitAlt: 'صورة عمرو عبد الله',
      portraitCaption: 'YEMEN · 2026',
      portraitNote: 'صورة شخصية، لا صورة مخزنة.',
      certBadge: 'معتمد من AWS ×2',
      scrollHint: 'مرّر للاستكشاف',
    },
    about: {
      index: '01',
      label: 'نبذة',
      title: 'من أنا، وكيف أعمل',
      lead:
        'لا أبدأ بالتعقيد. أبدأ بفهم المعمارية والنظام، ثم أؤتمت البنية التحتية لتعمل بثبات وأمان وقابلية للتوسع.',
      paragraphs: [
        'اسمي عمرو عبد الله، مهندس حوسبة سحابية (AWS) و DevOps من اليمن. أتممت درجة البكالوريوس في تطبيقات الحاسوب (BCA)، وتعمّقت بعدها عبر مسارات ودورات متخصصة في الحوسبة السحابية وهندسة الـ DevOps.',
        'أحمل شهادتين معتمدتين من Amazon Web Services: شهادة AWS Certified Solutions Architect – Associate، والشهادة الاحترافية AWS Certified DevOps Engineer – Professional (DOP-C02).',
        'يركّز عملي اليومي على تصميم البنية التحتية على AWS، إدارة خوادم Linux، تشغيل الحاويات عبر Docker و Kubernetes، وأتمتة مسارات النشر باستخدام GitHub Actions و Jenkins و Ansible.',
        'أحب فهم كيف تعمل الأنظمة من الداخل وبناء بيئات تشغيل موثوقة وسهلة الصيانة. إن كان لديك مشروع أو فرصة تعاون في مجال السحابة أو الـ DevOps، يسعدني تواصلك.',
      ],
      factsAria: 'معلومات سريعة',
      facts: [
        { label: 'الموقع', value: 'اليمن' },
        { label: 'التعليم', value: 'بكالوريوس تطبيقات الحاسوب (BCA) — خريج' },
        { label: 'التخصص الأساسي', value: 'AWS · Docker · Kubernetes · CI/CD · Linux' },
        { label: 'اللغات', value: 'العربية، الإنجليزية' },
        { label: 'حالة العمل', value: 'متاح لفرص عمل ومشاريع Cloud & DevOps' },
      ],
      certificationsLabel: 'الشهادات المعتمدة',
      certifications: [
        {
          title: 'AWS Certified Solutions Architect – Associate',
          issuer: 'Amazon Web Services',
        },
        {
          title: 'AWS Certified DevOps Engineer – Professional (DOP-C02)',
          issuer: 'Amazon Web Services',
        },
      ],
    },
    skills: {
      index: '02',
      label: 'المهارات',
      title: 'ما أستخدمه فعلًا',
      lead: '',
      groups: [
        {
          title: 'الحوسبة السحابية (AWS)',
          items: [
            'EC2 · VPC · S3 · IAM',
            'RDS · Route 53 · CloudWatch',
            'Cloud Architecture & Security',
            'AWS Solutions Architect (Associate)',
            'AWS DevOps Engineer (Professional)',
          ],
        },
        {
          title: 'الـ DevOps والحاويات',
          items: [
            'Docker',
            'Kubernetes (kubectl · Minikube)',
            'GitHub Actions (CI/CD Workflows)',
            'Jenkins',
            'Ansible',
          ],
        },
        {
          title: 'الأنظمة والبرمجة',
          items: [
            'Linux Administration',
            'Bash / Shell Scripting',
            'Python',
            'SQL (MySQL / SQLAlchemy)',
          ],
        },
        {
          title: 'التطوير وأدوات العمل',
          items: [
            'Git · GitHub',
            'React · JavaScript (ES6+)',
            'FastAPI · Flask',
            'HTML5 · CSS3',
          ],
        },
      ],
    },
    timeline: {
      index: '03',
      label: 'المسار',
      title: 'الخط الزمني',
      items: [
        {
          year: '2026',
          title: 'التخصص في AWS و DevOps والشهادات المعتمدة',
          description:
            'إتمام دورات متقدمة وتطبيق عملي في الحوسبة السحابية والأتمتة، والحصول على شهادتي AWS Certified Solutions Architect – Associate و AWS Certified DevOps Engineer – Professional (DOP-C02).',
        },
        {
          year: '2026',
          title: 'مشروع التخرج: منصة Epi-Signal',
          description:
            'تطوير منصة متكاملة لمراقبة الأوبئة وتحليل البيانات الصحية العالمية وبناء نماذج التنبؤ باستخدام Python و FastAPI و Pandas.',
        },
        {
          year: '2021 – 2026',
          title: 'بكالوريوس تطبيقات الحاسوب (BCA)',
          description:
            'إتمام درجة البكالوريوس في تطبيقات الحاسوب (هندسة البرمجيات، قواعد البيانات، الشبكات، الأمن السيبراني، والذكاء الاصطناعي).',
        },
        {
          year: '2020',
          title: 'بداية الرحلة التقنية',
          description:
            'بداية تعلّم أساسيات البرمجة وتطوير الويب وبناء الأساس البرمجي عبر دورات ومشاريع عملية.',
        },
      ],
    },
    services: {
      index: '04',
      label: 'الخدمات',
      title: 'ما يمكنني إنجازه',
      lead: 'أربعة أشياء أُتقنها الآن فعلًا، وليس قائمة طويلة من الوعود.',
      items: [
        {
          title: 'هندسة وإدارة البنية السحابية (AWS Cloud Architecture)',
          description:
            'تصميم وبناء بيئات سحابية آمنة، عالية التوافر، وقابلة للتوسع على AWS (EC2, VPC, S3, IAM, RDS) مع ضبط الأداء والتكلفة.',
        },
        {
          title: 'أتمتة النشر والتكامل المستمر (CI/CD Pipelines)',
          description:
            'بناء مسارات بناء واختبار ونشر تلقائية باستخدام GitHub Actions و Jenkins لتسريع الإطلاق وتقليل الأخطاء البشرية.',
        },
        {
          title: 'الحاويات وإدارتها (Containers & Orchestration)',
          description:
            'تحزيم التطبيقات في حاويات Docker وإدارتها وتشغيلها بكفاءة واستقرار عبر Kubernetes لتعمل بنفس السلاسة في كل بيئة.',
        },
        {
          title: 'إدارة خوادم لينكس والأتمتة (Linux & Infrastructure Automation)',
          description:
            'إدارة وتأمين خوادم Linux، وأتمتة تهيئة الأنظمة والمراقبة باستخدام Ansible و Bash و Python و CloudWatch.',
        },
      ],
    },
    projects: {
      index: '05',
      label: 'الأعمال',
      title: 'أبرز المشاريع',
      lead:
        'مشاريع حقيقية قمت ببنائها وتشغيلها، تركز على حل مشكلات فعلية وهندسة برمجيات وبنية تحتية متينة.',
      note: 'أرفع التجارب الجديدة على GitHub أولًا بأول.',
      noteLink: 'زيارة الملف الشخصي',
      noteHref: 'https://github.com/amr1188',
      featuredLabel: 'مشروع بارز',
      viewRepo: 'عرض المستودع',
      items: [
        {
          year: '2026',
          kind: 'مشروع تخرج / Full-Stack',
          title: 'Epi-Signal',
          description:
            'منصة متكاملة (Full-Stack) لمراقبة الأوبئة تستقبل بيانات تفشّي الأمراض من منظمة الصحة العالمية (WHO) وقواعد بيانات Kaggle و Johns Hopkins، وتطبّق نموذجاً وبائياً لحساب مؤشرات الخطورة (CFR، و R₀، وسرعة الانتشار)، وتعرض لوحة تحكم حية تتضمن خريطة مخاطر عالمية، تحليلات متقدمة، سجل حالات التفشّي، تحليلاً لكل مرض، وتوقعات للحالات لمدة 30 يوماً.',
          tags: ['Python', 'FastAPI', 'SQLAlchemy', 'Pandas', 'JavaScript', 'HTML/CSS'],
          href: 'https://github.com/amr1188/epi-signal-epidemic-surveillance',
        },
        {
          year: '2026',
          kind: 'شخصي',
          title: 'هذا الموقع',
          description:
            'بورتفوليو شخصي ثنائي اللغة مبني بـ React مع تأثيرات 3D Scrolling، ووضعان فاتح وداكن، مع أتمتة مستمرة للتحديثات.',
          tags: ['React', '3D Scroll', 'CSS', 'GitHub'],
          href: 'https://github.com/amr1188/mysite',
        },
      ],
    },
    quote: {
      aria: 'مبدأ العمل',
      text: 'أبدأ بالقراءة والتنظيم، ثم أكتب أقل قدر من الكود الذي يحل المشكلة.',
      author: 'عمرو عبد الله',
      label: '· مبدأ العمل',
    },
    contact: {
      index: '06',
      label: 'تواصل',
      title: 'لنتحدث عن الفكرة',
      lead:
        'اكتب تفاصيل قصيرة عمّا تريد بناءه، وسأرد خلال يوم أو يومين. البريد والهاتف أسرع من نموذج الموقع.',
      infoAria: 'بيانات التواصل',
      emailLabel: 'البريد',
      phoneLabel: 'الهاتف',
      locationLabel: 'الموقع',
      hoursLabel: 'أوقات الرد',
      location: 'اليمن',
      hours: 'الأحد إلى الخميس، 9 ص – 5 م بتوقيت اليمن (GMT+3)',
      note: 'النموذج يفتح تطبيق البريد على جهازك؛ لا يُرسل شيئًا إلى خادم.',
      form: {
        name: 'الاسم',
        namePlaceholder: 'اسمك الكامل',
        email: 'البريد الإلكتروني',
        emailPlaceholder: 'name@example.com',
        message: 'الرسالة',
        messagePlaceholder: 'ما الذي تريد بناءه؟',
        submit: 'افتح رسالة بريد جاهزة',
      },
      status: 'يفتح تطبيق البريد الآن. لم تُرسل الرسالة تلقائيًا.',
      errors: {
        required: 'هذا الحقل مطلوب.',
        email: 'أدخل بريدًا إلكترونيًا صحيحًا، مثل name@example.com.',
      },
      subjectPrefix: 'رسالة من الموقع من',
    },
    footer: {
      tagline: 'مهندس سحابة و DevOps من اليمن.',
      navAria: 'روابط التذييل',
      source: 'الكود المصدري',
      updated: 'آخر تحديث: ديسمبر 2026',
    },
    ui: {
      skip: 'تجاوز إلى المحتوى',
      homeAria: 'عمرو عبد الله، الصفحة الرئيسية',
      langButton: 'EN',
      langAria: 'التبديل إلى الإنجليزية',
      themeToDark: 'تفعيل الوضع الداكن',
      themeToLight: 'تفعيل الوضع الفاتح',
      menuOpen: 'فتح القائمة',
      menuClose: 'إغلاق القائمة',
      top: 'العودة إلى أعلى الصفحة',
      socialAria: 'روابط التواصل الاجتماعي',
    },
  },

  en: {
    meta: {
      title: 'Amr Abdullah · Cloud & DevOps Engineer',
      description:
        'Amr Abdullah, a Cloud & DevOps Engineer from Yemen, AWS-certified as Solutions Architect and DevOps Engineer. I build and automate cloud infrastructure and CI/CD pipelines.',
      ogLocale: 'en_US',
    },
    brand: {
      name: 'Amr Abdullah',
      meta: 'AWS / DEVOPS',
    },
    nav: {
      about: 'About',
      skills: 'Skills',
      services: 'Services',
      projects: 'Work',
      contact: 'Contact',
      aria: 'Main navigation',
    },
    hero: {
      status: 'Available for work · Yemen',
      titleLine1: 'Cloud &',
      titleLine2: 'DevOps Engineer.',
      lead:
        'From Yemen, a BCA graduate and AWS-certified Cloud & DevOps Engineer. I build and automate cloud infrastructure, run containers, and manage CI/CD pipelines so systems stay fast, secure and reliable.',
      ctaPrimary: 'See the work',
      ctaSecondary: 'Or email me directly',
      socialAria: 'Social links',
      portraitAlt: 'Portrait of Amr Abdullah',
      portraitCaption: 'YEMEN · 2026',
      portraitNote: 'A real portrait, not a stock photo.',
      certBadge: 'AWS Certified ×2',
      scrollHint: 'Scroll to explore',
    },
    about: {
      index: '01',
      label: 'About',
      title: 'Who I am, and how I work',
      lead:
        "I don't start with complexity. I start by understanding the architecture and the system, then automate the infrastructure so it runs reliably, securely and at scale.",
      paragraphs: [
        'My name is Amr Abdullah, a Cloud (AWS) and DevOps engineer from Yemen. I completed a Bachelor of Computer Applications (BCA), then went deeper through specialised tracks and courses in cloud computing and DevOps engineering.',
        'I hold two Amazon Web Services certifications: AWS Certified Solutions Architect – Associate, and the professional AWS Certified DevOps Engineer – Professional (DOP-C02).',
        'My day-to-day work focuses on designing AWS infrastructure, administering Linux servers, running containers with Docker and Kubernetes, and automating deployment pipelines with GitHub Actions, Jenkins and Ansible.',
        "I like understanding how systems work underneath and building reliable, maintainable environments. If you have a project or a collaboration opportunity in cloud or DevOps, I'd be glad to hear from you.",
      ],
      factsAria: 'Quick facts',
      facts: [
        { label: 'Location', value: 'Yemen' },
        { label: 'Education', value: 'Bachelor of Computer Applications (BCA) — graduate' },
        { label: 'Core focus', value: 'AWS · Docker · Kubernetes · CI/CD · Linux' },
        { label: 'Languages', value: 'Arabic, English' },
        { label: 'Availability', value: 'Open to Cloud & DevOps roles and projects' },
      ],
      certificationsLabel: 'Certifications',
      certifications: [
        {
          title: 'AWS Certified Solutions Architect – Associate',
          issuer: 'Amazon Web Services',
        },
        {
          title: 'AWS Certified DevOps Engineer – Professional (DOP-C02)',
          issuer: 'Amazon Web Services',
        },
      ],
    },
    skills: {
      index: '02',
      label: 'Skills',
      title: 'What I actually use',
      lead: '',
      groups: [
        {
          title: 'Cloud computing (AWS)',
          items: [
            'EC2 · VPC · S3 · IAM',
            'RDS · Route 53 · CloudWatch',
            'Cloud Architecture & Security',
            'AWS Solutions Architect (Associate)',
            'AWS DevOps Engineer (Professional)',
          ],
        },
        {
          title: 'DevOps & containers',
          items: [
            'Docker',
            'Kubernetes (kubectl · Minikube)',
            'GitHub Actions (CI/CD Workflows)',
            'Jenkins',
            'Ansible',
          ],
        },
        {
          title: 'Systems & programming',
          items: [
            'Linux Administration',
            'Bash / Shell Scripting',
            'Python',
            'SQL (MySQL / SQLAlchemy)',
          ],
        },
        {
          title: 'Development & tools',
          items: [
            'Git · GitHub',
            'React · JavaScript (ES6+)',
            'FastAPI · Flask',
            'HTML5 · CSS3',
          ],
        },
      ],
    },
    timeline: {
      index: '03',
      label: 'Path',
      title: 'Timeline',
      items: [
        {
          year: '2026',
          title: 'Specialising in AWS, DevOps and certifications',
          description:
            'Completed advanced courses and hands-on work in cloud computing and automation, and earned AWS Certified Solutions Architect – Associate and AWS Certified DevOps Engineer – Professional (DOP-C02).',
        },
        {
          year: '2026',
          title: 'Graduation project: Epi-Signal',
          description:
            'Built a full-stack epidemic surveillance platform for global health data analysis and forecasting models using Python, FastAPI and Pandas.',
        },
        {
          year: '2021 – 2026',
          title: 'Bachelor of Computer Applications (BCA)',
          description:
            'Completed a BCA covering software engineering, databases, networking, cybersecurity and artificial intelligence.',
        },
        {
          year: '2020',
          title: 'Starting the technical journey',
          description:
            'Began learning programming fundamentals and web development through courses and practical projects.',
        },
      ],
    },
    services: {
      index: '04',
      label: 'Services',
      title: 'What I can do',
      lead: 'Four things I can genuinely do today, not a long list of promises.',
      items: [
        {
          title: 'AWS cloud architecture',
          description:
            'Design and build secure, highly available, scalable cloud environments on AWS (EC2, VPC, S3, IAM, RDS), tuned for performance and cost.',
        },
        {
          title: 'CI/CD pipelines',
          description:
            'Build automated build, test and deployment pipelines with GitHub Actions and Jenkins to ship faster and reduce human error.',
        },
        {
          title: 'Containers & orchestration',
          description:
            'Package applications in Docker containers and run them efficiently and reliably on Kubernetes, so they behave the same in every environment.',
        },
        {
          title: 'Linux & infrastructure automation',
          description:
            'Administer and secure Linux servers, and automate provisioning and monitoring with Ansible, Bash, Python and CloudWatch.',
        },
      ],
    },
    projects: {
      index: '05',
      label: 'Work',
      title: 'Selected Projects',
      lead:
        'Real projects I have built and run, focused on solving concrete problems with solid software and infrastructure engineering.',
      note: 'I publish new experiments on GitHub as I go.',
      noteLink: 'Visit my profile',
      noteHref: 'https://github.com/amr1188',
      featuredLabel: 'Featured project',
      viewRepo: 'View repository',
      items: [
        {
          year: '2026',
          kind: 'Graduation project / Full-Stack',
          title: 'Epi-Signal',
          description:
            'Epi-Signal is a full-stack epidemic surveillance platform that ingests disease-outbreak data from the WHO and public Kaggle/Johns Hopkins datasets, applies an epidemiological model (CFR, R₀, growth velocity), and presents a live dashboard with a global risk map, analytics, outbreak registry, per-disease analysis, and 30-day case projections.',
          tags: ['Python', 'FastAPI', 'SQLAlchemy', 'Pandas', 'JavaScript', 'HTML/CSS'],
          href: 'https://github.com/amr1188/epi-signal-epidemic-surveillance',
        },
        {
          year: '2026',
          kind: 'Personal',
          title: 'This website',
          description:
            'A bilingual personal portfolio built with React, 3D scrolling effects, light and dark themes, and a continuous deployment pipeline for updates.',
          tags: ['React', '3D Scroll', 'CSS', 'GitHub'],
          href: 'https://github.com/amr1188/mysite',
        },
      ],
    },
    quote: {
      aria: 'How I work',
      text: 'I start by reading and ordering, then write the least code that solves the problem.',
      author: 'Amr Abdullah',
      label: '· How I work',
    },
    contact: {
      index: '06',
      label: 'Contact',
      title: "Let's talk about the idea",
      lead:
        "Write a short note about what you want to build, and I'll reply within a day or two. Email and phone are faster than the form.",
      infoAria: 'Contact details',
      emailLabel: 'Email',
      phoneLabel: 'Phone',
      locationLabel: 'Location',
      hoursLabel: 'Reply hours',
      location: 'Yemen',
      hours: 'Sunday to Thursday, 9 am – 5 pm Yemen time (GMT+3)',
      note: 'The form opens your email app; it does not send anything to a server.',
      form: {
        name: 'Name',
        namePlaceholder: 'Your full name',
        email: 'Email',
        emailPlaceholder: 'name@example.com',
        message: 'Message',
        messagePlaceholder: 'What do you want to build?',
        submit: 'Open a ready email',
      },
      status: 'Opening your email app now. Nothing was sent automatically.',
      errors: {
        required: 'This field is required.',
        email: 'Enter a valid email address, such as name@example.com.',
      },
      subjectPrefix: 'Website message from',
    },
    footer: {
      tagline: 'Cloud & DevOps Engineer from Yemen.',
      navAria: 'Footer links',
      source: 'Source code',
      updated: 'Last updated: December 2026',
    },
    ui: {
      skip: 'Skip to content',
      homeAria: 'Amr Abdullah, home',
      langButton: 'AR',
      langAria: 'Switch to Arabic',
      themeToDark: 'Activate dark theme',
      themeToLight: 'Activate light theme',
      menuOpen: 'Open menu',
      menuClose: 'Close menu',
      top: 'Back to top',
      socialAria: 'Social links',
    },
  },
};
