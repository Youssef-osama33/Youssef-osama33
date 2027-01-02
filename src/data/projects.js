export const stack = ['Python', 'TypeScript', 'Next.js', 'FastAPI', 'SQL', 'LangChain', 'Docker']

export const projects = [
  {
    id: 'qiraat-data',
    name: { ar: 'Quran (qiraat-data)', en: 'Quran (qiraat-data)' },
    desc: {
      ar: 'مجموعة بيانات مفتوحة وموثّقة للقراءات العشر (٢٠ رواية)، مبنية على أساس كلمي لحفص مع فروق (diffs) وتحقق صارم بـ Pydantic/Unicode',
      en: 'An open, documented dataset for the Ten Qira’at (20 transmissions), built on a word-level Hafs baseline with diffs and strict Pydantic/Unicode validation.',
    },
    tag: 'Dataset',
    category: 'data',
    url: 'https://github.com/Youssef-osama33/Quran',
  },
  {
    id: 'invoice-audit-engine',
    name: { ar: 'Invoice Audit Engine', en: 'Invoice Audit Engine' },
    desc: {
      ar: 'محرك قائم على قواعد لتدقيق الفواتير آلياً',
      en: 'A rule-based engine for automated invoice auditing.',
    },
    tag: 'Automation',
    category: 'automation',
    url: 'https://github.com/Youssef-osama33/invoice-audit-engine',
  },
  {
    id: 'life-index',
    name: { ar: 'Life Index', en: 'Life Index' },
    desc: {
      ar: 'أداة لتتبّع وفهرسة جوانب الحياة',
      en: 'A personal tool for tracking and indexing life domains.',
    },
    tag: 'Tool',
    category: 'web',
    url: 'https://github.com/Youssef-osama33/life-index',
  },
  {
    id: 'palestine-ui',
    name: { ar: 'Palestine UI', en: 'Palestine UI' },
    desc: {
      ar: 'نظام تصميم فلسطيني — ألوان، أيقونات SVG، ومولّد نقشة كوفية برمجياً',
      en: 'A Palestinian design system — color tokens, SVG icons, and a programmatic keffiyeh pattern generator.',
    },
    tag: 'Design System',
    category: 'web',
    url: 'https://github.com/Youssef-osama33/palestine-ui',
  },
  {
    id: 'llm-promptvc',
    name: { ar: 'llm-promptvc', en: 'llm-promptvc' },
    desc: {
      ar: 'نظام تحكم إصدارات Git-like مخصص لبرومبتات الـ LLM — منشور على PyPI',
      en: 'A Git-like version control system built for LLM prompts — published on PyPI.',
    },
    tag: 'PyPI Package',
    category: 'ai',
    url: '#',
  },
  {
    id: 'tibyan',
    name: { ar: 'تبيان (Tibyan)', en: 'Tibyan (تبيان)' },
    desc: {
      ar: 'تطبيق ويب شخصي لحفظ القرآن بالتكرار المتباعد، فلاش كاردز، تحليلات، وتلعيب',
      en: 'A personal web app for Quran memorization featuring spaced repetition, flashcards, analytics, and gamification.',
    },
    tag: 'AI · Product',
    category: 'ai',
    url: '#',
  },
  {
    id: 'mimar-ai',
    name: { ar: 'معمار AI (Mimar AI)', en: 'Mimar AI (معمار AI)' },
    desc: {
      ar: 'منصة تحليل استراتيجي عربية — نظام اشتراكات وبنية أبحاث كاملة',
      en: 'An Arabic strategic analysis platform with subscriptions and a full research publishing architecture.',
    },
    tag: 'AI · Platform',
    category: 'ai',
    url: '#',
  },
  {
    id: 'al-athar',
    name: { ar: 'الأثر الطيب', en: 'Al-Athar Al-Tayyib' },
    desc: {
      ar: 'منصة لعرض وتنظيم الحديث النبوي برمجياً',
      en: 'A platform for presenting and structuring Prophetic Hadith programmatically.',
    },
    tag: 'Data Platform',
    category: 'data',
    url: '#',
  },
  {
    id: 'mena-atlas',
    name: { ar: 'MENA Atlas', en: 'MENA Atlas' },
    desc: {
      ar: 'موقع تفاعلي لتاريخ الوطن العربي',
      en: 'An interactive web atlas exploring Arab world history.',
    },
    tag: 'Interactive Web',
    category: 'web',
    url: '#',
  },
]

export const projectCategories = [
  { key: 'all', label: { ar: 'الكل', en: 'All' } },
  { key: 'ai', label: { ar: 'الذكاء الاصطناعي', en: 'AI' } },
  { key: 'data', label: { ar: 'البيانات', en: 'Data' } },
  { key: 'automation', label: { ar: 'الأتمتة', en: 'Automation' } },
  { key: 'web', label: { ar: 'الويب والتصميم', en: 'Web & UI' } },
]

export const research = [
  {
    id: 'tajweed-compiler',
    name: { ar: 'Tajweed Rule Formalization', en: 'Tajweed Rule Formalization' },
    desc: {
      ar: 'محرك برمجي (Python + JSON) لصياغة أحكام التجويد للقراءات العشر صياغة حوسبية صارمة — الورقة البحثية الأولى',
      en: 'A Python + JSON compiler formally encoding Tajweed rules across the Ten Qira’at — research paper #1.',
    },
    tag: { ar: 'ورقة ١ · قيد العمل', en: 'Paper 1 · In Progress' },
    url: 'https://github.com/Youssef-osama33/tajweed-compiler',
  },
  {
    id: 'research-roadmap',
    name: { ar: 'خطة الأبحاث الكاملة', en: 'Full Research Roadmap' },
    desc: {
      ar: 'خطة لكتابة ٢٠ ورقة بحثية على مدى ٦ سنوات (٢٠٢٦–٢٠٣٢)، في تقاطع الذكاء الاصطناعي وعلوم القرآن والحوسبة الكمية',
      en: 'A 6-year roadmap (2026–2032) targeting 20 papers at the intersection of AI, Quranic sciences, and quantum computing.',
    },
    tag: { ar: 'خطة ٦ سنوات', en: '6-Year Plan' },
    url: '#',
  },
]

export const trackTabs = [
  {
    key: 'ai',
    label: { ar: 'الذكاء الاصطناعي', en: 'Artificial Intelligence' },
    items: {
      ar: [
        'رياضيات تأسيسية: Linear Algebra + Calculus (مكتملة) + Probability',
        'Machine Learning Fundamentals — Andrew Ng',
        'Deep Learning — Karpathy (Neural Networks Zero to Hero) + Attention/Transformers',
        'PyTorch & Hugging Face Ecosystem',
        'MLOps & Deployment — FastAPI + Docker + Azure',
      ],
      en: [
        'Foundational Math: Linear Algebra + Calculus (Completed) + Probability',
        'Machine Learning Fundamentals — Andrew Ng',
        'Deep Learning — Karpathy (Neural Networks: Zero to Hero) + Attention/Transformers',
        'PyTorch & Hugging Face Ecosystem',
        'MLOps & Deployment — FastAPI + Docker + Azure',
      ],
    },
  },
  {
    key: 'quantum',
    label: { ar: 'الحوسبة الكمية', en: 'Quantum Computing' },
    items: {
      ar: [
        'IBM Quantum Foundational — مكتمل ✓',
        'IBM Quantum ML Specialization (QML, Variational Algorithms)',
        'ماجستير الحوسبة الكمية — الإسكندرية أو الخارج',
        'تخصص Quantum Machine Learning',
      ],
      en: [
        'IBM Quantum Foundational — Completed ✓',
        'IBM Quantum ML Specialization (QML, Variational Algorithms)',
        'Master’s in Quantum Computing — Alexandria or abroad',
        'Specialization in Quantum Machine Learning',
      ],
    },
  },
  {
    key: 'physics',
    label: { ar: 'ما بعد الماجستير', en: 'Post-Master’s' },
    items: {
      ar: [
        'الفيزياء الكلاسيكية التأسيسية (MIT 8.01, 8.02, 8.223)',
        'الجسر الرياضي للفيزياء (Linear Algebra, ODEs, Complex & Real Analysis)',
        'ميكانيكا الكم النظرية — MIT 8.04 → 8.05 → 8.06',
        'نظرية المعلومات الكمية — Nielsen & Chuang + Preskill',
      ],
      en: [
        'Core Classical Physics (MIT 8.01, 8.02, 8.223)',
        'Mathematical Bridge for Physics (Linear Algebra, ODEs, Complex & Real Analysis)',
        'Theoretical Quantum Mechanics — MIT 8.04 → 8.05 → 8.06',
        'Quantum Information Theory — Nielsen & Chuang + Preskill',
      ],
    },
  },
]
