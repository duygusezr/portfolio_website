import type { L } from './i18n';

export const person = {
  name: 'Duygu Sezer',
  email: 'sezerduygu465@gmail.com',
  url: 'https://duygusezer.com',
  title: { tr: 'Bilgisayar Mühendisi · Yazılım Geliştirici', en: 'Computer Engineer · Software Developer' } as L,
  socials: [
    { id: 'github', label: 'GitHub', href: 'https://github.com/duygusezr', handle: 'duygusezr' },
    { id: 'linkedin', label: 'LinkedIn', href: 'https://linkedin.com/in/duygusezrr', handle: 'duygusezrr' },
    { id: 'itch', label: 'itch.io', href: 'https://duygusezrr.itch.io', handle: 'duygusezrr' },
  ],
};

export type Experience = {
  org: string;
  role: L;
  place: L;
  start: L;
  end?: L;
  current?: boolean;
  points: L[];
  tags: string[];
};

export const experience: Experience[] = [
  {
    org: 'XRealm Bilişim Teknolojileri',
    role: { tr: 'Software Developer', en: 'Software Developer' },
    place: { tr: 'Bursa, Türkiye', en: 'Bursa, Türkiye' },
    start: { tr: 'Kas 2026', en: 'Nov 2026' },
    current: true,
    points: [],
    tags: ['Flutter', 'VR', 'Unity'],
  },
  {
    org: 'TREX',
    role: { tr: 'Yazılım Stajyeri', en: 'Software Intern' },
    place: { tr: 'Bursa, Türkiye', en: 'Bursa, Türkiye' },
    start: { tr: 'Tem 2026', en: 'Jul 2026' },
    end: { tr: 'Ağu 2026', en: 'Aug 2026' },
    points: [
      { tr: 'Bir makinenin dijital ikizi oluşturularak 3B modeli geliştirildi ve Unity ortamına aktarıldı.', en: 'Created a digital twin of a machine: built its 3D model and brought it into Unity.' },
      { tr: 'İSG eğitimleri ve sanal fabrika gezisi için VR tabanlı interaktif bir uygulama geliştirildi.', en: 'Developed an interactive VR app for occupational-safety training and a virtual factory tour.' },
    ],
    tags: ['Digital Twin', 'Unity', 'VR'],
  },
  {
    org: 'Bursa Büyükşehir Belediyesi — CBS Şube Müdürlüğü',
    role: { tr: 'Yazılım Mühendisliği Stajyeri', en: 'Software Engineering Intern' },
    place: { tr: 'Bursa, Türkiye', en: 'Bursa, Türkiye' },
    start: { tr: 'Tem 2025', en: 'Jul 2025' },
    end: { tr: 'Ağu 2025', en: 'Aug 2025' },
    points: [
      { tr: '.NET 9 ve React ile İHA uçuş izin ve kayıt süreçlerini dijitalleştiren “Uçuş Seyir Defteri” sistemini geliştirdim.', en: 'Built the “Flight Logbook” system with .NET 9 and React to digitize UAV flight permission and registration.' },
      { tr: 'PostGIS, Leaflet ve OpenWeatherMap API ile harita tabanlı takip ve anlık hava durumu entegrasyonu kurdum.', en: 'Integrated map-based tracking and live weather with PostGIS, Leaflet and the OpenWeatherMap API.' },
    ],
    tags: ['.NET 9', 'React', 'PostGIS'],
  },
  {
    org: 'Spell Factory A.Ş. — The Infected Soul',
    role: { tr: 'Gönüllü Pazarlama Yöneticisi', en: 'Volunteer Marketing Manager' },
    place: { tr: 'Bursa, Türkiye', en: 'Bursa, Türkiye' },
    start: { tr: 'Eyl 2025', en: 'Sep 2025' },
    end: { tr: 'Haz 2026', en: 'Jun 2026' },
    points: [
      { tr: 'Sosyal medya, topluluk yönetimi ve influencer iş birlikleriyle oyunun tanıtımını yönettim.', en: 'Led the game’s promotion through social media, community management and influencer partnerships.' },
    ],
    tags: ['Game Marketing', 'Community'],
  },
  {
    org: 'Uludağ Üniversitesi Dijital Oyun Tasarım Topluluğu',
    role: { tr: 'Yönetim Kurulu Üyesi & Sayman', en: 'Board Member & Treasurer' },
    place: { tr: 'Bursa, Türkiye', en: 'Bursa, Türkiye' },
    start: { tr: 'Oca 2024', en: 'Jan 2024' },
    end: { tr: 'Haz 2026', en: 'Jun 2026' },
    points: [
      { tr: 'Bütçe ve sponsorluk süreçlerini yönettim; Game Jam’ler ve teknik etkinlikler organize ettim.', en: 'Managed budget and sponsorships; organized game jams and technical events.' },
    ],
    tags: ['Leadership', 'Events'],
  },
];

export const education = [
  {
    school: { tr: 'Bursa Uludağ Üniversitesi', en: 'Bursa Uludağ University' } as L,
    degree: { tr: 'Bilgisayar Mühendisliği', en: 'Computer Engineering' } as L,
    period: { tr: 'Eyl 2022 – Ağu 2026', en: 'Sep 2022 – Aug 2026' } as L,
    gpa: '3.11',
  },
  {
    school: { tr: 'Özel Rasim Şahinkaya Fen Lisesi', en: 'Rasim Şahinkaya Science High School' } as L,
    degree: { tr: 'Lise', en: 'High school' } as L,
    period: { tr: 'Eyl 2017 – Haz 2021', en: 'Sep 2017 – Jun 2021' } as L,
  },
];

export const award = {
  title: { tr: 'TEKNOFEST 2025 · Türkçe Doğal Dil İşleme Yarışması', en: 'TEKNOFEST 2025 · Turkish NLP Competition' } as L,
  badge: { tr: 'Finalist', en: 'Finalist' } as L,
  date: { tr: 'Ağu 2025', en: 'Aug 2025' } as L,
  body: {
    tr: 'Telekom sektörü için LLM ve agentic framework tabanlı, dinamik araç kullanımıyla karmaşık müşteri taleplerini uçtan uca yöneten otonom asistan.',
    en: 'An LLM and agentic-framework based autonomous assistant for telecom that handles complex customer requests end to end with dynamic tool use.',
  } as L,
  project: 'teknofest-autonomous-assistant',
};

export const training = [
  {
    title: { tr: 'YÖK Veri Analizi Okulu', en: 'YÖK Data Analysis School' } as L,
    sub: { tr: 'Hesaplamalı Sosyal Bilimler & Yapay Zekâ', en: 'Computational Social Sciences & AI' } as L,
    period: { tr: 'Eki 2025 – May 2026', en: 'Oct 2025 – May 2026' } as L,
    body: {
      tr: 'Python, R ve SPSS ile istatistiksel analiz, NLP ve makine öğrenmesi uygulamaları.',
      en: 'Statistical analysis, NLP and machine-learning work with Python, R and SPSS.',
    } as L,
  },
  {
    title: { tr: 'Google Cloud Learning Services', en: 'Google Cloud Learning Services' } as L,
    sub: { tr: 'Data Analytics Bootcamp', en: 'Data Analytics Bootcamp' } as L,
    period: { tr: 'Tem 2023 – Ağu 2023', en: 'Jul 2023 – Aug 2023' } as L,
    body: {
      tr: 'Excel, SQL ve Python ile veri analizi; Tableau ile görselleştirme.',
      en: 'Data analysis with Excel, SQL and Python; visualization with Tableau.',
    } as L,
    href: 'https://istdatascience.com/certificate/DABDS083.pdf',
  },
  {
    title: { tr: 'DIGIAGE 12. Oyun Geliştirme Kampı', en: 'DIGIAGE 12th Game Development Camp' } as L,
    sub: { tr: '& Global Indie Game Summit — İzmir', en: '& Global Indie Game Summit — İzmir' } as L,
    period: { tr: '', en: '' } as L,
    body: {
      tr: 'Mentorluk, Demo Day sunumu ve yayıncılarla B2B görüşmeler içeren program.',
      en: 'A program with mentoring, a Demo Day pitch and B2B meetings with publishers.',
    } as L,
  },
];

export const toolbox: { group: L; items: string[] }[] = [
  { group: { tr: 'Diller', en: 'Languages' }, items: ['Python', 'C#', 'C++', 'JavaScript', 'TypeScript', 'Dart', 'SQL'] },
  { group: { tr: 'Yapay zekâ & LLM', en: 'AI & LLM' }, items: ['LLM', 'RAG', 'NLP', 'Gemini API', 'OpenAI API', 'Hugging Face Transformers', 'Diffusers', 'LangChain', 'PyTorch', 'TensorFlow', 'Scikit-learn', 'ChromaDB', 'Llama.cpp'] },
  { group: { tr: 'Görüntü işleme', en: 'Computer vision' }, items: ['YOLOv8', 'OpenCV', 'Object detection', 'ROI', 'Tesseract OCR', 'ArUco / AprilTag', 'Camera calibration', '6-DoF pose estimation'] },
  { group: { tr: 'Konuşma & ses', en: 'Speech & voice' }, items: ['Whisper', 'ElevenLabs', 'Edge-TTS', 'gTTS', 'Web Speech API'] },
  { group: { tr: 'Agent & otomasyon', en: 'Agents & automation' }, items: ['Tool calling', 'Multi-agent', 'Orchestrator / sub-agent', 'MCP', 'n8n', 'Prompt engineering', 'API integrations'] },
  { group: { tr: 'Backend, web & mobil', en: 'Backend, web & mobile' }, items: ['FastAPI', '.NET / ASP.NET Core', 'Node.js', 'React', 'Flutter', 'REST API', 'WebSocket', 'Three.js', 'Gradio', 'Streamlit'] },
  { group: { tr: 'XR & oyun', en: 'XR & games' }, items: ['Unity', 'Unreal Engine 5', 'XR Interaction Toolkit', 'OpenXR', 'Meta Quest 3', 'Physics-based interaction', 'Blender'] },
  { group: { tr: 'Veri & araçlar', en: 'Data & tools' }, items: ['PostgreSQL', 'PostGIS', 'Pandas', 'Docker', 'Git', 'GitHub', 'Agile', 'Scrum'] },
];

/** Areas of expertise. `projects` are project slugs; `evidence` are non-project facts (experience). */
export const disciplines: { id: string; name: L; blurb: L; projects: string[]; evidence?: L[] }[] = [
  {
    id: 'ai',
    name: { tr: 'Yapay Zekâ', en: 'Artificial Intelligence' },
    blurb: { tr: 'LLM, RAG, tool calling, agent mimarileri ve yapay zekâ modelleri.', en: 'LLMs, RAG, tool calling, agent architectures and AI models.' },
    projects: ['ela-avatar-assistant', 'piyasa-nabzi-ai', 'teknofest-autonomous-assistant', 'rag-document-analyzer', 'visually-impaired-guide'],
  },
  {
    id: 'vision',
    name: { tr: 'Görüntü İşleme', en: 'Computer Vision' },
    blurb: { tr: 'YOLOv8 ile gerçek zamanlı nesne algılama, OpenCV ile görüntü işleme ve Tesseract ile OCR.', en: 'Real-time object detection with YOLOv8, image processing with OpenCV and OCR with Tesseract.' },
    projects: ['rag-document-analyzer', 'visually-impaired-guide'],
  },
  {
    id: 'fullstack',
    name: { tr: 'Full-Stack Geliştirme', en: 'Full-Stack Development' },
    blurb: { tr: 'Backend servisleri, API’ler ve web arayüzleri: FastAPI, .NET, React, PostgreSQL.', en: 'Backend services, APIs and web interfaces: FastAPI, .NET, React, PostgreSQL.' },
    projects: ['ela-avatar-assistant', 'piyasa-nabzi-ai', 'uav-flight-logbook', 'teknofest-autonomous-assistant'],
  },
  {
    id: 'mobile',
    name: { tr: 'Mobil Geliştirme', en: 'Mobile Development' },
    blurb: { tr: 'Flutter ile iOS ve Android uygulamaları.', en: 'iOS and Android apps with Flutter.' },
    projects: [],
  },
  {
    id: 'software',
    name: { tr: 'Yazılım Mühendisliği', en: 'Software Engineering' },
    blurb: { tr: 'Doğrulanabilir, bakımı kolay, uçtan uca sistemler.', en: 'Verifiable, maintainable, end-to-end systems.' },
    projects: ['ela-avatar-assistant', 'uav-flight-logbook', 'teknofest-autonomous-assistant'],
  },
  {
    id: 'xr',
    name: { tr: 'XR / VR / AR', en: 'XR / VR / AR' },
    blurb: { tr: 'Meta Quest için fizik tabanlı, eğitici deneyimler.', en: 'Physics-based training experiences for Meta Quest.' },
    projects: ['vr-disaster-training', 'factory-digital-twin', 'injection-molding-machine'],
  },
  {
    id: 'games',
    name: { tr: 'Oyun Geliştirme', en: 'Game Development' },
    blurb: { tr: 'Unity ve Unreal Engine 5 ile oynanış sistemleri.', en: 'Gameplay systems in Unity and Unreal Engine 5.' },
    projects: ['zombie-fps', 'brewing-bad', 'vr-disaster-training'],
  },
  {
    id: 'twin',
    name: { tr: 'Dijital İkiz & Simülasyon', en: 'Digital Twin & Simulation' },
    blurb: { tr: 'Endüstriyel makineler ve eğitim senaryoları.', en: 'Industrial machines and training scenarios.' },
    projects: ['factory-digital-twin', 'injection-molding-machine', 'vr-disaster-training'],
  },
  {
    id: 'venture',
    name: { tr: 'Girişimcilik', en: 'Entrepreneurship' },
    blurb: { tr: 'Ürünü pazara, topluluğa ve yayıncıya taşımak.', en: 'Taking products to market, community and publishers.' },
    projects: [],
    evidence: [
      { tr: 'DIGIAGE — Demo Day ve yayıncı B2B görüşmeleri', en: 'DIGIAGE — Demo Day and publisher B2B meetings' },
      { tr: 'The Infected Soul — oyun pazarlaması', en: 'The Infected Soul — game marketing' },
      { tr: 'Oyun topluluğu — bütçe & sponsorluk', en: 'Game society — budget & sponsorships' },
    ],
  },
];
