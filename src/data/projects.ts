import type { ImageMetadata } from 'astro';
import type { L } from './i18n';

import ela1 from '../assets/projects/reservation-assistant-1.png';
import ela2 from '../assets/projects/reservation-assistant-2.png';
import teknofest from '../assets/projects/teknofest_new.png';
import teknofestCert from '../assets/certificates/teknofest-2025-finalist.png';
import rag from '../assets/projects/rag.png';
import vr from '../assets/projects/vr.jpg';
import zombi from '../assets/projects/zombi.png';
import brewing from '../assets/projects/brewing_bad.png';
import brewingCounter from '../assets/projects/brewing-counter.jpg';
import brewingOrders from '../assets/projects/brewing-orders.jpg';
import brewingMenu from '../assets/projects/brewing-menu.jpg';
import teaPour from '../assets/projects/golden-hour-tea-pour.png';
import teaClay from '../assets/projects/golden-hour-tea-clay.png';
import injection from '../assets/projects/injection-machine.jpg';
import guideRoi from '../assets/projects/guide-roi.jpg';
import piyasaHub from '../assets/projects/piyasa-hub.jpg';
import ucusDashboard from '../assets/projects/ucus-dashboard.jpg';
import ucusMap from '../assets/projects/ucus-map.jpg';
import ucusFr19 from '../assets/projects/ucus-fr19.jpg';
import ucusUavForm from '../assets/projects/ucus-uav-form.jpg';
import piyasaChart from '../assets/projects/piyasa-chart.jpg';
import piyasaAssistant from '../assets/projects/piyasa-assistant.jpg';
import piyasaScenarios from '../assets/projects/piyasa-scenarios.jpg';
import piyasaSimulation from '../assets/projects/piyasa-simulation.jpg';
import guideApproach from '../assets/projects/guide-approach.jpg';
import guideWalkway from '../assets/projects/guide-walkway.jpg';
import guideClose from '../assets/projects/guide-close.jpg';
import guidePark from '../assets/projects/guide-park.jpg';
import twinMachine from '../assets/projects/twin-machine.jpg';
import twinFactory from '../assets/projects/twin-factory.jpg';
import twinPpe from '../assets/projects/twin-ppe-guide.jpg';
import twinTasks from '../assets/projects/twin-tasks.jpg';
import twinMold from '../assets/projects/twin-mold-zone.jpg';

export type Category = 'ai' | 'xr' | 'games' | '3d' | 'fullstack';

export const categories: { id: Category; label: L }[] = [
  { id: 'ai', label: { tr: 'Yapay Zekâ', en: 'AI' } },
  { id: 'fullstack', label: { tr: 'Full-Stack', en: 'Full-Stack' } },
  { id: 'xr', label: { tr: 'XR & Simülasyon', en: 'XR & Simulation' } },
  { id: 'games', label: { tr: 'Oyun', en: 'Games' } },
  { id: '3d', label: { tr: '3B', en: '3D' } },
];

export type Shot = { src: ImageMetadata; alt: L; kind?: 'ui' | 'scene' };
export type ProjectLink = { kind: 'github' | 'youtube' | 'itch' | 'artstation' | 'sketchfab'; href: string; label: L };

export type Project = {
  slug: string;
  name: L; // short name for chips & navigation
  title: L;
  short: L; // one-liner for cards
  summary: L; // overview paragraph
  context?: L; // where/why it was built
  period?: L;
  org?: string;
  categories: Category[];
  badge?: L;
  stack: string[];
  role: L[]; // what I did — bullet points
  highlights?: { value: string; label: L }[];
  cover?: Shot;
  gallery?: Shot[];
  /** Award or completion certificate shown on the case study. */
  certificate?: { src: ImageMetadata; alt: L; caption: L };
  video?: { type: 'youtube'; id: string } | { type: 'file'; src: string; poster: ImageMetadata };
  embed?: { type: 'sketchfab'; id: string; title: string };
  links: ProjectLink[];
  /** Typographic cover motif for projects without published visuals. */
  motif?: 'grid' | 'radar' | 'route' | 'twin';
  featured?: boolean;
};

const gh = (repo: string): ProjectLink => ({
  kind: 'github',
  href: `https://github.com/duygusezr/${repo}`,
  label: { tr: 'Kaynak kodu', en: 'Source code' },
});
const yt = (id: string): ProjectLink => ({
  kind: 'youtube',
  href: `https://www.youtube.com/watch?v=${id}`,
  label: { tr: 'YouTube’da izle', en: 'Watch on YouTube' },
});

export const projects: Project[] = [
  {
    slug: 'ela-avatar-assistant',
    name: { tr: '3B Avatar Asistanı', en: '3D Avatar Assistant' },
    featured: true,
    title: { tr: 'Gerçek Zamanlı 3B Avatarlı Rezervasyon Asistanı', en: 'Real-Time 3D Avatar Reservation Assistant' },
    short: {
      tr: 'Sesli ve yazılı konuşan, 3B avatarlı, uçtan uca otobüs bileti rezervasyon asistanı.',
      en: 'An end-to-end bus-ticket booking assistant that talks by voice or text through a 3D avatar.',
    },
    summary: {
      tr: 'Çok adımlı rezervasyon formlarını doğal bir konuşmaya dönüştüren sistem. Kullanıcı “Yarın Ankara’dan İstanbul’a gitmek istiyorum” dediğinde asistan şehirleri ve tarihi algılar, seferleri arar, boş koltukları listeler, yolcu bilgilerini toplayıp doğrular ve onay alarak rezervasyonu oluşturur. Tüm akış, konuşmayla senkronize hareket eden bir VRM avatar üzerinden sesli ya da yazılı yürütülebilir.',
      en: 'A system that turns multi-step booking forms into a natural conversation. When the user says “I want to go from Ankara to Istanbul tomorrow”, the assistant detects the cities and date, searches trips, lists free seats, collects and validates passenger details and creates the booking after confirmation. The whole flow runs by voice or text through a VRM avatar that moves in sync with speech.',
    },
    context: { tr: 'Bitirme projesi', en: 'Graduation project' },
    period: { tr: 'Mar 2026 – Haz 2026', en: 'Mar 2026 – Jun 2026' },
    categories: ['ai', 'fullstack'],
    stack: ['GPT-4.1 mini', 'Tool calling', 'FastAPI', 'WebSocket', 'PostgreSQL', 'ElevenLabs Scribe v2', 'Edge-TTS', 'Three.js', 'VRM', 'Web Audio API'],
    role: [
      {
        tr: 'GPT-4.1-mini ile tool calling tabanlı, çok turlu, gerçek zamanlı bir AI asistan geliştirdim; niyet ve parametreleri backend’de doğrulayarak halüsinasyon riskini azalttım.',
        en: 'Built a multi-turn, real-time AI assistant on GPT-4.1-mini with tool calling, validating intents and parameters on the backend to reduce hallucination risk.',
      },
      {
        tr: 'ElevenLabs Scribe v2 ile konuşma tanıma, Edge-TTS ile ses sentezi ve Three.js/VRM avatarda dudak senkronizasyonu kurdum.',
        en: 'Set up speech recognition with ElevenLabs Scribe v2, speech synthesis with Edge-TTS and lip-sync on a Three.js/VRM avatar.',
      },
      {
        tr: 'Backend’i FastAPI, WebSocket streaming ve PostgreSQL ile geliştirdim.',
        en: 'Developed the backend with FastAPI, WebSocket streaming and PostgreSQL.',
      },
    ],
    highlights: [
      { value: 'Absolute System Truth', label: { tr: 'rezervasyon verisinde halüsinasyonu azaltan mekanizma', en: 'mechanism that reduces hallucination in booking data' } },
      { value: 'Push-to-talk', label: { tr: 'bas-konuş mikrofon modu ve yedek STT', en: 'microphone mode with a fallback STT' } },
      { value: 'TR / EN', label: { tr: 'çok dilli konuşma desteği', en: 'multilingual conversation' } },
      { value: 'Lip-sync', label: { tr: 'Web Audio API ile dudak senkronu, göz kırpma, idle', en: 'Web Audio API lip-sync, blinking and idle motion' } },
    ],
    cover: { src: ela1, kind: 'ui', alt: { tr: 'Asistan arayüzü: sol tarafta sohbet, sağda kadın 3B avatar', en: 'Assistant UI: chat on the left, female 3D avatar on the right' } },
    gallery: [
      { src: ela1, kind: 'ui', alt: { tr: 'Kadın avatar ile rezervasyon sohbeti', en: 'Booking conversation with the female avatar' } },
      { src: ela2, kind: 'ui', alt: { tr: 'Erkek avatar ile rezervasyon sohbeti', en: 'Booking conversation with the male avatar' } },
    ],
    links: [gh('Bus-Ticket-Booking-Agent')],
  },
  {
    slug: 'rag-document-analyzer',
    name: { tr: 'RAG Doküman Asistanı', en: 'RAG Document Assistant' },
    featured: true,
    title: { tr: 'Doğal Dil Tabanlı Doküman Analiz Sistemi (RAG)', en: 'Offline Document Analysis Assistant (RAG)' },
    short: {
      tr: 'Türkçe PDF’leri OCR ile okuyup soruları belgeye sadık kalarak yanıtlayan çevrimdışı RAG asistanı.',
      en: 'An offline RAG assistant that reads Turkish PDFs with OCR and answers questions faithfully to the document.',
    },
    summary: {
      tr: 'Tamamen yerel çalışan, yapay zekâ destekli bir doküman analiz sistemi. Türkçe PDF’leri — taranmış olanlar dahil — OCR ile metne çevirir, anlamsal parçalara bölerek vektör veritabanına indeksler ve soruları doküman içeriğine sadık kalarak yanıtlar. İnternet gerektirmez; veriler makineden çıkmaz.',
      en: 'A fully local, AI-powered document analysis system. It converts Turkish PDFs — scanned ones included — to text with OCR, splits them into semantic chunks, indexes them in a vector database and answers questions faithfully to the content. No internet required; data never leaves the machine.',
    },
    period: { tr: 'Eki 2025 – Oca 2026', en: 'Oct 2025 – Jan 2026' },
    categories: ['ai'],
    stack: ['Python', 'Tesseract OCR', 'PyMuPDF', 'ChromaDB', 'FastEmbed (BGE)', 'Llama.cpp', 'Gradio', 'Docker'],
    role: [
      { tr: 'Türkçe PDF’lerden bağlama uygun cevap üreten, OCR destekli, çevrimdışı bir RAG sistemi geliştirdim.', en: 'Built an offline, OCR-enabled RAG system that produces context-grounded answers from Turkish PDFs.' },
      { tr: 'Tesseract, ChromaDB ve Gradio ile uçtan uca bir yapı kurdum; yerel, OpenAI uyumlu bir LLM sunucusuna bağladım.', en: 'Built the end-to-end pipeline with Tesseract, ChromaDB and Gradio, connected to a local OpenAI-compatible LLM server.' },
      { tr: 'Cevabın hangi kaynaklardan ve hangi benzerlik skorlarıyla üretildiğini gösteren bir debug modu ve otomatik özetleme ekledim.', en: 'Added a debug mode that shows which sources and similarity scores an answer came from, plus automatic summarization.' },
    ],
    highlights: [
      { value: 'Offline', label: { tr: 'yerel çalışma — veriler makinede kalır', en: 'local — data stays on the machine' } },
      { value: 'OCR', label: { tr: 'taranmış PDF desteği', en: 'scanned PDF support' } },
    ],
    cover: { src: rag, kind: 'ui', alt: { tr: 'RAG uygulamasının Gradio arayüzü', en: 'Gradio interface of the RAG app' } },
    video: { type: 'youtube', id: 'gpgWwUZe2bg' },
    links: [gh('dogal-dil-tabanli-dokuman-analiz-sistemi'), yt('gpgWwUZe2bg')],
  },
  {
    slug: 'piyasa-nabzi-ai',
    name: { tr: 'Piyasa Nabzı AI', en: 'Piyasa Nabzı AI' },
    title: { tr: 'Piyasa Nabzı AI — Çok Ajanlı Finansal Analiz', en: 'Piyasa Nabzı AI — Multi-Agent Financial Analysis' },
    short: {
      tr: 'Altı yapay zekâ ajanının canlı piyasa verisi ve haberlerden Türkçe portföy senaryoları ürettiği karar destek sistemi.',
      en: 'A decision-support system where six AI agents turn live market data and news into portfolio scenarios.',
    },
    summary: {
      tr: 'Kullanıcının Türkçe yazdığı finansal hedefi anlayan, Binance, Yahoo Finance ve TCMB gibi kaynaklardan canlı piyasa verisi çeken, küresel haberleri NLP ile sınıflandıran ve Gemini 2.5 Flash ile kişiselleştirilmiş portföy senaryoları üreten çok ajanlı bir karar destek platformu. Gerçek fiyatlarla sanal portföy simülasyonu da içerir; eğitim ve simülasyon amaçlıdır, yatırım tavsiyesi vermez.',
      en: 'A multi-agent decision-support platform that understands a financial goal written in plain Turkish, pulls live market data from sources such as Binance, Yahoo Finance and the Turkish central bank, classifies global news with NLP and uses Gemini 2.5 Flash to produce personalised portfolio scenarios. It also includes a paper-trading simulation at real prices; it is built for education and simulation, not investment advice.',
    },
    period: { tr: 'May 2026', en: 'May 2026' },
    categories: ['ai', 'fullstack'],
    stack: ['Gemini 2.5 Flash', 'Multi-agent', 'FastAPI', 'Server-Sent Events', 'React', 'TypeScript', 'Tailwind CSS', 'SQLite', 'JWT', 'Docker'],
    role: [
      { tr: 'Hedef ayrıştırma, piyasa verisi, haber sinyali, portföy, risk ve uyumluluk için altı ayrı ajan tasarladım; ajanlar paralel çalışıyor ve sonuç SSE ile canlı akıyor.', en: 'Designed six agents for goal parsing, market data, news signals, portfolio, risk and compliance; they run in parallel and stream the result live over SSE.' },
      { tr: 'Haberleri Gemini ile yön, risk ve etkilenen varlık bazında sınıflandıran NLP hattını kurdum.', en: 'Built the NLP pipeline that uses Gemini to classify news by direction, risk and affected assets.' },
      { tr: 'FastAPI backend’ini ve React + TypeScript arayüzünü geliştirdim; JWT ile oturum yönetimi ve gerçek fiyatlarla sanal portföy simülasyonu ekledim.', en: 'Built the FastAPI backend and the React + TypeScript interface, with JWT sessions and a paper-trading simulation at real prices.' },
    ],
    highlights: [
      { value: '6', label: { tr: 'paralel çalışan yapay zekâ ajanı', en: 'AI agents running in parallel' } },
      { value: '5+', label: { tr: 'canlı veri kaynağı', en: 'live data sources' } },
    ],
    cover: { src: piyasaHub, kind: 'ui', alt: { tr: 'Intelligence Hub ekranı: altı ajan, piyasa özeti ve NLP haber sinyalleri', en: 'Intelligence Hub screen: six agents, market snapshot and NLP news signals' } },
    gallery: [
      { src: piyasaChart, kind: 'ui', alt: { tr: 'Piyasa ekranında gram altın için mum grafiği', en: 'Candlestick chart for gold on the market screen' } },
      { src: piyasaAssistant, kind: 'ui', alt: { tr: 'AI asistanın net görüşü ve portföy bazlı analizi', en: 'The AI assistant’s overall view and portfolio analysis' } },
      { src: piyasaScenarios, kind: 'ui', alt: { tr: 'Dengeli, agresif ve koruyucu senaryolar ile riskler', en: 'Balanced, aggressive and defensive scenarios with risks' } },
      { src: piyasaSimulation, kind: 'ui', alt: { tr: 'Gerçek fiyatlarla çalışan sanal portföy simülasyonu', en: 'Paper-trading portfolio simulation at real prices' } },
    ],
    video: { type: 'youtube', id: 'p8og5baPe-k' },
    links: [gh('piyasa-nabzi-ai'), yt('p8og5baPe-k')],
  },
  {
    slug: 'teknofest-autonomous-assistant',
    name: { tr: 'Otonom Müşteri Asistanı', en: 'Autonomous Assistant' },
    title: { tr: 'Otonom Müşteri Asistanı', en: 'Autonomous Customer Assistant' },
    short: {
      tr: 'Fatura analizi, paket değişimi ve ödemeyi kendi başına yürüten LLM tabanlı çağrı merkezi asistanı.',
      en: 'An LLM-based call-centre assistant that handles billing analysis, plan changes and payments on its own.',
    },
    summary: {
      tr: 'TEKNOFEST 2025 Türkçe Doğal Dil İşleme Yarışması için telekom sektörüne yönelik geliştirilen otonom asistan. Dinamik araç kullanımı ve durum yönetimiyle karmaşık müşteri taleplerini uçtan uca yönetir; sesli ve yazılı etkileşimi destekler.',
      en: 'An autonomous assistant for the telecom sector, built for the TEKNOFEST 2025 Turkish NLP Competition. It manages complex customer requests end to end with dynamic tool use and state management, and supports both voice and text.',
    },
    context: { tr: 'TEKNOFEST 2025 · Türkçe Doğal Dil İşleme Yarışması', en: 'TEKNOFEST 2025 · Turkish NLP Competition' },
    period: { tr: 'Nis 2025 – Ağu 2025', en: 'Apr 2025 – Aug 2025' },
    categories: ['ai', 'fullstack'],
    badge: { tr: 'Finalist', en: 'Finalist' },
    stack: ['Gemini 2.0 Flash', 'Tool calling', 'FastAPI', 'Pydantic', 'Flask', 'Web Speech API', 'gTTS', 'Python'],
    role: [
      {
        tr: 'Gemini 2.0 Flash ve tool calling ile fatura analizi, paket değişimi ve ödeme işlemlerini yürüten LLM tabanlı çağrı merkezi asistanı geliştirdim.',
        en: 'Built an LLM-based call-centre assistant on Gemini 2.0 Flash with tool calling for billing analysis, plan changes and payments.',
      },
      {
        tr: 'Çok turlu diyalog hafızası kurdum; FastAPI ve Pydantic ile mock bir telekom backend’i geliştirdim.',
        en: 'Implemented multi-turn dialogue memory and a mock telecom backend with FastAPI and Pydantic.',
      },
      {
        tr: 'Web Speech API ve gTTS ile sesli/yazılı etkileşimi destekleyen bir Flask arayüzü geliştirdim.',
        en: 'Built a Flask interface supporting voice and text interaction with the Web Speech API and gTTS.',
      },
    ],
    highlights: [
      { value: 'Finalist', label: { tr: 'TEKNOFEST 2025 Türkçe NLP', en: 'TEKNOFEST 2025 Turkish NLP' } },
      { value: 'Agentic', label: { tr: 'dinamik araç kullanımı ve durum yönetimi', en: 'dynamic tool use and state management' } },
    ],
    cover: { src: teknofest, kind: 'ui', alt: { tr: 'Çağrı merkezi asistanının sohbet arayüzü', en: 'Chat interface of the call-centre assistant' } },
    certificate: {
      src: teknofestCert,
      alt: { tr: 'Duygu Sezer adına düzenlenen TEKNOFEST 2025 finalist sertifikası', en: 'TEKNOFEST 2025 finalist certificate issued to Duygu Sezer' },
      caption: { tr: '2025 Türkçe Doğal Dil İşleme Yarışması · Senaryo Kategorisi · Finalist', en: '2025 Turkish Natural Language Processing Competition · Scenario Category · Finalist' },
    },
    links: [],
  },
  {
    slug: 'vr-disaster-training',
    name: { tr: 'VR Afet Eğitimi', en: 'VR Disaster Training' },
    featured: true,
    title: { tr: 'VR Afet Eğitimi Simülasyonu', en: 'VR Disaster Training Simulation' },
    short: {
      tr: 'Deprem, yangın ve sel senaryolarıyla doğru davranışı güvenle öğreten VR eğitim simülasyonu.',
      en: 'A VR training simulation that teaches safe behaviour through earthquake, fire and flood scenarios.',
    },
    summary: {
      tr: 'Kullanıcıların afet anında doğru davranışları risk almadan, güvenli bir sanal ortamda deneyimleyerek öğrenmesini amaçlayan VR simülasyonu. Projede deprem senaryosunu geliştirdim.',
      en: 'A VR simulation that lets people learn the right behaviour during disasters by experiencing it safely in a virtual space. I built the earthquake scenario.',
    },
    context: {
      tr: 'Bursa Uludağ Üniversitesi · Sanal ve Artırılmış Gerçeklik dersi',
      en: 'Bursa Uludağ University · Virtual & Augmented Reality course',
    },
    period: { tr: 'Eyl 2025 – Oca 2026', en: 'Sep 2025 – Jan 2026' },
    categories: ['xr', 'games'],
    stack: ['Unity 6', 'C#', 'XR Interaction Toolkit', 'OpenXR', 'Meta Quest', 'Spatial audio'],
    role: [
      {
        tr: 'Deprem senaryosunu geliştirdim: kullanıcıyı adım adım yönlendiren sesli asistan, devrilme riski taşıyan eşyaları bulup sabitleme görevi, deprem çantası hazırlığı, “Çök – Kapan – Tutun” anı ve güvenli toplanma alanına tahliye.',
        en: 'Built the earthquake scenario: a voice guide that walks the user through each step, a hazard hunt to find and secure furniture that could tip over, packing an emergency kit, the “Drop – Cover – Hold on” moment and evacuation to a safe assembly area.',
      },
      {
        tr: 'XR Interaction Toolkit ile tutma ve ışınlanma etkileşimlerini, fizik tabanlı VR mekaniklerini uyguladım.',
        en: 'Implemented grab and teleport interactions and physics-based VR mechanics with the XR Interaction Toolkit.',
      },
      {
        tr: 'Bağımsız VR gözlüklerinde akıcı çalışması için performans optimizasyonu yaptım.',
        en: 'Optimized performance to run smoothly on standalone VR headsets.',
      },
    ],
    highlights: [
      { value: '3', label: { tr: 'afet senaryosu: deprem, yangın, sel', en: 'scenarios: earthquake, fire, flood' } },
      { value: '5', label: { tr: 'adımlı deprem eğitimi akışı', en: 'step earthquake training flow' } },
    ],
    cover: { src: vr, kind: 'scene', alt: { tr: 'VR sahnesinde yatak odası; sabitlenecek eşyalar vurgulanmış', en: 'Bedroom in the VR scene with furniture to secure highlighted' } },
    video: { type: 'youtube', id: 'yyv5Vn0qmk8' },
    links: [
      gh('AfetEgitimSimulasyonu'),
      yt('yyv5Vn0qmk8'),
      { kind: 'itch', href: 'https://duygusezrr.itch.io/afet-eitim-simlasyonu', label: { tr: 'itch.io’da dene', en: 'Try on itch.io' } },
    ],
  },
  {
    slug: 'factory-digital-twin',
    name: { tr: 'Fabrika Dijital İkizi', en: 'Factory Digital Twin' },
    title: { tr: 'Fabrika Dijital İkizi & VR Eğitim Uygulaması', en: 'Factory Digital Twin & VR Training App' },
    short: {
      tr: 'Bir makinenin dijital ikizi ile İSG eğitimi ve sanal fabrika gezisi sunan VR uygulaması.',
      en: 'A VR app offering safety training and a virtual factory tour built around a machine’s digital twin.',
    },
    summary: {
      tr: 'TREX’teki stajım sırasında bir makinenin dijital ikizini oluşturup 3B modelini Unity’ye aktardım ve bunun üzerine İSG eğitimleri ile sanal fabrika gezisi için etkileşimli bir VR uygulaması geliştirdim.',
      en: 'During my internship at TREX I created a digital twin of a machine, brought its 3D model into Unity and built an interactive VR app on top of it for occupational-safety training and a virtual factory tour.',
    },
    context: { tr: 'TREX · Yazılım stajı', en: 'TREX · Software internship' },
    org: 'TREX',
    period: { tr: 'Tem 2026 – Ağu 2026', en: 'Jul 2026 – Aug 2026' },
    categories: ['xr', '3d'],
    stack: ['Unity', 'C#', 'VR', 'Digital twin', '3D modeling'],
    role: [
      { tr: 'Bir makinenin dijital ikizini oluşturup 3B modelini Unity’ye aktardım.', en: 'Created a machine’s digital twin and brought its 3D model into Unity.' },
      { tr: 'İSG eğitimleri ve sanal fabrika gezisi için VR tabanlı interaktif bir uygulama geliştirdim.', en: 'Built an interactive VR app for occupational-safety training and a virtual factory tour.' },
    ],
    cover: { src: twinMachine, kind: 'scene', alt: { tr: 'Sanal fabrikada plastik enjeksiyon makinesinin dijital ikizi; parçaları numaralı etiketlerle işaretli, arkada depo rafları', en: 'Digital twin of the plastic injection machine in the virtual factory, parts marked with numbered labels and storage racks behind' } },
    gallery: [
      { src: twinFactory, kind: 'scene', alt: { tr: 'Sanal fabrika gezisi: üretim hattı ve robot hücresi', en: 'Virtual factory tour: production line and robot cell' } },
      { src: twinPpe, kind: 'scene', alt: { tr: 'Kişisel koruyucu donanım kullanımını adım adım anlatan eğitim panosu', en: 'Training board explaining personal protective equipment step by step' } },
      { src: twinTasks, kind: 'scene', alt: { tr: 'Elde tutulan tablette İSG görev listesi: baret, gözlük, kulak koruyucu, yelek', en: 'Handheld tablet with the safety task list: helmet, goggles, ear protection, vest' } },
      { src: twinMold, kind: 'scene', alt: { tr: 'Makinenin kalıp ve kilitleme bölgesini anlatan bilgi kartı', en: 'Info card explaining the machine’s mould and clamping zone' } },
    ],
    links: [],
  },
  {
    slug: 'uav-flight-logbook',
    name: { tr: 'Uçuş Seyir Defteri', en: 'Flight Logbook' },
    title: { tr: 'Uçuş Seyir Defteri — İHA Uçuş İzin Sistemi', en: 'Flight Logbook — UAV Flight Permit System' },
    short: {
      tr: 'İHA uçuş izin ve kayıt süreçlerini dijitalleştiren, harita tabanlı takip sistemi.',
      en: 'A map-based tracking system that digitizes UAV flight permits and registration.',
    },
    summary: {
      tr: 'Bursa Büyükşehir Belediyesi CBS Şube Müdürlüğü’ndeki stajımda, İHA uçuş izin ve kayıt süreçlerini dijitalleştiren “Uçuş Seyir Defteri” sistemini geliştirdim. Coğrafi veriler üzerinde rota, irtifa ve bölge analizi yapılır; harita üzerinde takip ve anlık hava durumu sunulur.',
      en: 'During my internship at the Bursa Metropolitan Municipality GIS Directorate I built “Flight Logbook”, a system that digitizes UAV flight permits and registration. It analyses routes, altitude and regions on spatial data and offers map-based tracking with live weather.',
    },
    context: { tr: 'Bursa Büyükşehir Belediyesi · CBS Şube Müdürlüğü · Staj', en: 'Bursa Metropolitan Municipality · GIS Directorate · Internship' },
    period: { tr: 'Tem 2025 – Ağu 2025', en: 'Jul 2025 – Aug 2025' },
    categories: ['fullstack'],
    stack: ['.NET 9', 'React', 'PostgreSQL', 'PostGIS', 'Leaflet', 'OpenWeatherMap API'],
    role: [
      { tr: '.NET 9 ve React ile İHA uçuş izin ve kayıt sistemini geliştirdim.', en: 'Built the UAV flight permit and registration system with .NET 9 and React.' },
      { tr: 'PostGIS ile coğrafi veriler üzerinde rota, irtifa ve bölge analizi gerçekleştirdim.', en: 'Performed route, altitude and region analysis on spatial data with PostGIS.' },
      { tr: 'Leaflet ve OpenWeatherMap API ile harita tabanlı takip ve anlık hava durumu entegrasyonu kurdum.', en: 'Integrated map-based tracking and live weather with Leaflet and the OpenWeatherMap API.' },
    ],
    cover: { src: ucusDashboard, kind: 'ui', alt: { tr: 'Uçuş Seyir Defteri ana paneli: araç tanım, form yönetimi, FR.19 formu, harita, uçuş kayıtları ve hava durumu modülleri', en: 'Flight Logbook dashboard: aircraft, forms, FR.19 permit form, map, flight records and weather modules' } },
    gallery: [
      { src: ucusMap, kind: 'ui', alt: { tr: 'Bursa haritası üzerinde uçuş filtreleriyle harita görünümü', en: 'Map view of Bursa with flight filters' } },
      { src: ucusFr19, kind: 'ui', alt: { tr: 'FR.19 İHA uçuş izni talep formu', en: 'FR.19 UAV flight permit request form' } },
      { src: ucusUavForm, kind: 'ui', alt: { tr: 'İHA ekleme formu: temel bilgiler ve SHGM kayıt alanları', en: 'Add-UAV form: basic details and SHGM registration fields' } },
    ],
    links: [],
  },
  {
    slug: 'zombie-fps',
    name: { tr: 'Zombi FPS', en: 'Zombie FPS' },
    title: { tr: 'Zombi FPS — UE5 Hayatta Kalma Oyunu', en: 'Zombie FPS — UE5 Survival Game' },
    short: {
      tr: 'Behavior Tree’lerle akıllı düşmanlar içeren, Unreal Engine 5 ve C++ ile yazılmış hayatta kalma FPS’i.',
      en: 'A survival FPS in Unreal Engine 5 and C++ with Behavior-Tree-driven enemies.',
    },
    summary: {
      tr: 'Unreal Engine 5 ve C++ ile geliştirilen, dalgalar halinde gelen zombilere karşı hayatta kalmaya dayalı bir FPS. Özel hareket ve ateş etme mekanikleri ile Behavior Tree ve Blackboard tabanlı düşman yapay zekâsı içerir.',
      en: 'A wave-based survival FPS built in Unreal Engine 5 and C++. It features custom movement and shooting mechanics and enemy AI driven by Behavior Trees and Blackboards.',
    },
    period: { tr: 'Kas 2024 – Ara 2024', en: 'Nov 2024 – Dec 2024' },
    categories: ['games'],
    stack: ['Unreal Engine 5', 'C++', 'Behavior Trees', 'Blackboards'],
    role: [
      { tr: 'C++ ile özel hareket ve ateş etme mekaniklerini geliştirdim.', en: 'Developed custom movement and shooting mechanics in C++.' },
      { tr: 'Behavior Tree ve Blackboard’larla düşmanların yol bulma ve saldırı davranışlarını kurguladım ve motor içinde optimize ettim.', en: 'Designed enemy pathfinding and attack behaviour with Behavior Trees and Blackboards, optimized in-engine.' },
    ],
    cover: { src: zombi, kind: 'scene', alt: { tr: 'Birinci şahıs görünümde zombilere nişan alan oyuncu; ekranda dalga sayacı', en: 'First-person view aiming at zombies, with the wave counter on screen' } },
    video: { type: 'youtube', id: 'khJbdWV_m3I' },
    links: [yt('khJbdWV_m3I')],
  },
  {
    slug: 'brewing-bad',
    name: { tr: 'Brewing Bad', en: 'Brewing Bad' },
    featured: true,
    title: { tr: 'Brewing Bad — Kafe Simülasyonu', en: 'Brewing Bad — Café Simulation' },
    short: {
      tr: 'Her sipariş için 60 saniyenin olduğu, fizik tabanlı bir kafe simülasyon oyunu.',
      en: 'A physics-based café simulation where you get 60 seconds per order.',
    },
    summary: {
      tr: 'Dikkati ve hızı test eden bir kafe simülasyonu. Oyuncu müşterilerin karmaşık siparişlerini raflardan toplayıp teslimat kutusuna bırakır; her sipariş için 60 saniye vardır, iki yanlış teslimat ya da süre bitimi “iflas” demektir.',
      en: 'A café simulation that tests focus and speed. The player picks customers’ complex orders from the shelves and drops them into the delivery box — 60 seconds per order; two wrong deliveries or running out of time means “bankruptcy”.',
    },
    period: { tr: 'Oca 2024 – May 2024', en: 'Jan 2024 – May 2024' },
    categories: ['games'],
    stack: ['Unity', 'C#', 'Physics', 'UI'],
    role: [
      { tr: 'C# ve Unity ile ekonomik denge algoritmaları ve karmaşık sipariş yönetimi sistemleri geliştirdim.', en: 'Developed economic balance algorithms and complex order management in C# and Unity.' },
      { tr: 'Modüler UI bileşenleri ve durum odaklı (state-driven) oyun mantığı uyguladım.', en: 'Implemented modular UI components and state-driven game logic.' },
    ],
    highlights: [
      { value: '60 sn', label: { tr: 'her sipariş için süre', en: 'per order' } },
      { value: '2', label: { tr: 'hata hakkı — sonra iflas', en: 'mistakes allowed before bankruptcy' } },
    ],
    cover: { src: brewing, kind: 'scene', alt: { tr: 'Renkli kafe iç mekânı, sayaç ve raflar', en: 'Colourful café interior with counter and shelves' } },
    gallery: [
      { src: brewingCounter, kind: 'scene', alt: { tr: 'Pizza ve hamburgerlerin dizildiği tezgâh', en: 'Counter with pizzas and burgers' } },
      { src: brewingOrders, kind: 'scene', alt: { tr: 'Sipariş panosu: Cola x2, Pizza x2, Hamburger x1', en: 'Order clipboard: Cola x2, Pizza x2, Burger x1' } },
      { src: brewingMenu, kind: 'scene', alt: { tr: 'Ana menü: “Yeni kafe satın al”', en: 'Main menu: “Buy a new café”' } },
    ],
    links: [gh('BrewingBadGame'), { kind: 'itch', href: 'https://duygusezrr.itch.io/brewing-bad', label: { tr: 'itch.io’da oyna', en: 'Play on itch.io' } }],
  },
  {
    slug: 'visually-impaired-guide',
    name: { tr: 'Görme Engelliler Rehberi', en: 'Accessibility Guide' },
    title: { tr: 'Görme Engelliler İçin Rehber Uygulaması', en: 'Guide App for Visually Impaired People' },
    short: {
      tr: 'YOLOv8 ile tanımlı bir ilgi alanındaki nesneleri gerçek zamanlı algılayıp sesli uyarı veren IoT tabanlı erişilebilirlik asistanı.',
      en: 'An IoT accessibility assistant that uses YOLOv8 to detect objects in a region of interest in real time and give audible alerts.',
    },
    summary: {
      tr: 'Görme engelli bireylerin güvenle hareket edebilmesine yardımcı olmak için tasarlanan, IoT tabanlı bir rehber asistan. YOLOv8 nesne algılama modeliyle kamera görüntüsündeki kişi ve nesneleri gerçek zamanlı algılar; önceden tanımlanmış ilgi alanına (ROI) giren olası tehlikeler için sesli uyarı verir.',
      en: 'An IoT-based guide assistant designed to help visually impaired people move around safely. Using the YOLOv8 object-detection model, it detects people and objects in the camera feed in real time and gives audible alerts for potential hazards entering a predefined region of interest (ROI).',
    },
    period: { tr: 'Oca 2024 – Haz 2024', en: 'Jan 2024 – Jun 2024' },
    categories: ['ai'],
    stack: ['Python', 'YOLOv8', 'OpenCV', 'Object detection', 'ROI', 'IoT', 'Text-to-speech alerts'],
    role: [
      { tr: 'YOLOv8 ile gerçek zamanlı nesne algılama ve ROI tabanlı sesli uyarı sistemini geliştirdim.', en: 'Built real-time object detection with YOLOv8 and the ROI-based audible alert system.' },
      { tr: 'IoT tabanlı, erişilebilirlik odaklı bir rehber asistan tasarladım.', en: 'Designed an IoT-based, accessibility-focused guide assistant.' },
    ],
    cover: { src: guideRoi, kind: 'scene', alt: { tr: 'Yaya yolunda yeşil ve kırmızı ilgi alanı içinde yürüyen, “person” kutusuyla algılanmış kişi', en: 'A person detected with a “person” box while walking inside the green and red regions of interest on a footpath' } },
    gallery: [
      { src: guideApproach, kind: 'scene', alt: { tr: 'Karşıdan gelen kişi algılanıyor; ilgi alanına girmek üzere', en: 'An approaching person is detected just before entering the region of interest' } },
      { src: guideWalkway, kind: 'scene', alt: { tr: 'Ağaçlı yolda telefonuna bakarak yürüyen kişi ilgi alanının içinde algılanıyor', en: 'A person looking at their phone is detected inside the region of interest on a tree-lined path' } },
      { src: guideClose, kind: 'scene', alt: { tr: 'Kameranın hemen yanından geçen kişi büyük bir algılama kutusuyla işaretleniyor', en: 'A person passing right next to the camera is marked with a large detection box' } },
      { src: guidePark, kind: 'scene', alt: { tr: 'Parkta aynı anda birden çok kişi algılanıyor', en: 'Several people detected at once in a park' } },
    ],
    links: [gh('Guide-application-for-visually-impaired-individuals-')],
  },
  {
    slug: 'golden-hour-tea',
    name: { tr: 'Golden Hour Tea', en: 'Golden Hour Tea' },
    title: { tr: 'Golden Hour Tea', en: 'Golden Hour Tea' },
    short: {
      tr: 'Modellemeden akışkan simülasyonuna ve ses tasarımına, tek başıma ürettiğim ilk 3B projem.',
      en: 'My first 3D project, made solo — from modeling to fluid simulation and sound design.',
    },
    summary: {
      tr: 'Blender’da uçtan uca kendi başıma gerçekleştirdiğim ilk 3B projem: geleneksel bir çay bardağı ve tabağının modellenmesinden karmaşık sıvı ve duman simülasyonlarına, son olarak da özgün ses tasarımına kadar her aşamayı tek başıma tamamladım.',
      en: 'My first end-to-end 3D project, made entirely solo in Blender: from modeling a traditional Turkish tea glass and saucer, through complex fluid and smoke simulations, to original sound design.',
    },
    categories: ['3d'],
    stack: ['Blender', 'Fluid simulation', 'Smoke simulation', 'Sound design'],
    role: [
      { tr: 'Çay bardağı ve tabağını modelledim; sahneyi ışıklandırıp render aldım.', en: 'Modeled the tea glass and saucer; lit and rendered the scene.' },
      { tr: 'Cam kırılmaları, ışık yolları ve akışkan dinamiklerini yöneterek buharın kırılgan cam malzemenin hem içinde hem dışında gerçekçi davranmasını sağladım.', en: 'Managed glass refraction, light paths and fluid dynamics so the steam behaves realistically both inside and outside the refractive glass.' },
      { tr: 'Animasyonun özgün ses tasarımını yaptım.', en: 'Created original sound design for the animation.' },
    ],
    cover: { src: teaPour, kind: 'scene', alt: { tr: 'Gün batımında ince belli bardağa dökülen çay', en: 'Tea being poured into a tulip glass at golden hour' } },
    gallery: [
      { src: teaPour, kind: 'scene', alt: { tr: 'Final render', en: 'Final render' } },
      { src: teaClay, kind: 'scene', alt: { tr: 'Clay render — modelleme aşaması', en: 'Clay render — modeling stage' } },
    ],
    video: { type: 'file', src: '/media/golden-hour-tea.mp4', poster: teaPour },
    links: [{ kind: 'artstation', href: 'https://www.artstation.com/artwork/a0v8Q0', label: { tr: 'ArtStation’da gör', en: 'View on ArtStation' } }],
  },
  {
    slug: 'injection-molding-machine',
    name: { tr: 'Enjeksiyon Makinesi', en: 'Injection Molding Machine' },
    title: { tr: 'Plastik Enjeksiyon Makinesi', en: 'Plastic Injection Molding Machine' },
    short: {
      tr: 'VR operatör eğitimi için ~2.1K üçgene optimize edilmiş endüstriyel makine modeli.',
      en: 'An industrial machine model for VR operator training, optimized to ~2.1K triangles.',
    },
    summary: {
      tr: 'VR tabanlı bir operatör eğitim uygulaması için hazırlanan endüstriyel plastik enjeksiyon kalıplama makinesinin 3B modeli. Gerçekçi simülasyon ve eğitim kullanımı için makinenin gerçek bileşenlerini doğru biçimde yansıtması hedeflendi; VR’da performanslı çalışması için yalnızca ~2.1K üçgenle optimize edildi.',
      en: 'A 3D model of an industrial plastic injection molding machine, made for a VR-based operator training app. It aims to accurately represent the real machine’s components for realistic simulation and training, optimized to just ~2.1K triangles for smooth VR performance.',
    },
    categories: ['3d', 'xr'],
    stack: ['Blender', 'Low poly', 'VR training', 'Digital twin'],
    role: [
      { tr: 'Makinenin gerçek bileşenlerini referans alarak modelledim.', en: 'Modeled the machine with its real components as reference.' },
      { tr: 'Modeli VR’da akıcı çalışacak şekilde ~2.1K üçgene optimize ettim.', en: 'Optimized the model to ~2.1K triangles for smooth VR performance.' },
    ],
    highlights: [{ value: '~2.1K', label: { tr: 'üçgen — VR için optimize', en: 'triangles — optimized for VR' } }],
    cover: { src: injection, kind: 'scene', alt: { tr: 'Plastik enjeksiyon makinesinin 3B modeli', en: '3D model of the plastic injection molding machine' } },
    embed: { type: 'sketchfab', id: '7f7ad1772c10446f9b01f601ed9e3f5f', title: 'Plastic Injection Molding Machine' },
    links: [
      {
        kind: 'sketchfab',
        href: 'https://sketchfab.com/3d-models/plastic-injection-molding-machine-7f7ad1772c10446f9b01f601ed9e3f5f',
        label: { tr: 'Sketchfab’da gör', en: 'View on Sketchfab' },
      },
    ],
  },
];

export const getProject = (slug: string) => projects.find((p) => p.slug === slug);
