export interface ArchitectureStep {
  layer: string;
  title: string;
  detail: string;
}

export interface TechLayer {
  category: string;
  items: string[];
}

export interface FlagshipProfileCopy {
  badge: string;
  title: string;
  subtitle: string;
  role: string;
  summary: string;
  problem: string;
  solution: string;
  highlights: string[];
  metrics: { label: string; value: string }[];
  architectureFlow: ArchitectureStep[];
  techLayers: TechLayer[];
}

export interface FlagshipProfile {
  id: "kltn" | "cinema";
  repoName: string;
  code: string;
  stars: number;
  timeline: string;
  githubUrl: string;
  liveDemoUrl?: string;
  accentColor: "cyan" | "emerald";
  technologies: string[];
  vi: FlagshipProfileCopy;
  en: FlagshipProfileCopy;
  ru: FlagshipProfileCopy;
}

export interface SecondaryRepo {
  name: string;
  code: string;
  language: string;
  url: string;
  badge?: { vi: string; en: string; ru: string };
  vi: { title: string; desc: string };
  en: { title: string; desc: string };
  ru: { title: string; desc: string };
  tech: string[];
}

export const FLAGSHIP_PROFILES: FlagshipProfile[] = [
  {
    id: "kltn",
    repoName: "duc19092005/KLTN",
    code: "PROFILE-01 · BLOCKCHAIN + AI",
    stars: 2,
    timeline: "04/2026 - 08/2026",
    githubUrl: "https://github.com/duc19092005/KLTN",
    accentColor: "cyan",
    technologies: [
      "NestJS 10",
      "TypeScript",
      "Solidity 0.8",
      "Hardhat",
      "PostgreSQL",
      "Prisma",
      "Merkle Tree",
      "IPFS",
      "React + Vite",
      "Expo Mobile",
      "Docker",
      "Multi-AI Gateway",
    ],
    vi: {
      badge: "Khóa luận tốt nghiệp · Flagship #1",
      title: "Hệ Thống Lưu Trữ Kết Quả Chẩn Đoán AI Kiểm Chứng Bằng Blockchain",
      subtitle: "Blockchain-Verifiable AI Diagnostic Storage & Self-Healing Audit Platform",
      role: "Backend & Blockchain Architect",
      summary:
        "Lưu trữ và kiểm chứng tính toàn vẹn của kết quả chẩn đoán y tế có sự tham vấn AI (Claude, GPT, Gemini) bằng Hash Chain, Merkle Tree, IPFS và Smart Contract Solidity.",
      problem:
        "Nếu kết quả chẩn đoán và gợi ý AI chỉ lưu trong CSDL nội bộ, dữ liệu có thể bị sửa/xóa mà không để lại bằng chứng độc lập; đồng thời lưu toàn bộ hồ sơ bệnh án trực tiếp on-chain lại tốn gas và vi phạm quyền riêng tư.",
      solution:
        "Đóng gói dữ liệu thành chuỗi băm mật mã học (Hash Chain), gom lô bằng Merkle Tree để neo Checkpoint lên Blockchain, lưu bản mã hóa trên IPFS và hỗ trợ tự phát hiện sai lệch + phục hồi dữ liệu (Self-Healing).",
      highlights: [
        "Ngăn sửa xóa lén dữ liệu lâm sàng & AI bằng NestJS 10, PostgreSQL audit triggers, EntityIntegrityGuard, biometric face step-up guard và 308/308 Jest Unit Tests Passed (100%).",
        "Giảm 99.87% chi phí gas on-chain (gom 1.000 log vào 1 Merkle checkpoint trên AuditAnchor.sol: ~300k so với ~236.6M raw gas) và giữ Zero PII on-chain.",
        "Benchmark phát hiện can thiệp (sửa 1 trường, xóa log, tráo thứ tự) bằng Merkle Proof đạt ~5ms với 1 RPC call (nhanh hơn 57x-92x so với quét raw), tự phục hồi qua IPFS.",
        "Mô phỏng quy trình bệnh viện tinh gọn gồm Web (React + Vite) & Mobile (Expo).",
      ],
      metrics: [
        { label: "Unit Tests", value: "308 / 308 (100%)" },
        { label: "Gas Savings", value: "99.87% (Merkle)" },
        { label: "Tamper Check", value: "~5ms (57x-92x)" },
      ],
      architectureFlow: [
        {
          layer: "01 · Client & Mobile",
          title: "React + Vite Web & Expo Mobile",
          detail: "Đặt khám, tiếp đón QR, chỉ định xét nghiệm và giao diện bác sĩ duyệt kết luận.",
        },
        {
          layer: "02 · Core API & AI",
          title: "NestJS 10 + Multi-AI Gateway",
          detail: "Điều phối gợi ý chẩn đoán từ Claude/GPT/Gemini, tạo Hash Chain cho từng phiên bản.",
        },
        {
          layer: "03 · Off-Chain Storage",
          title: "PostgreSQL (Prisma) + IPFS",
          detail: "Lưu trữ dữ liệu vận hành và bản sao bất biến phục vụ đối soát & Self-Healing.",
        },
        {
          layer: "04 · On-Chain Proof",
          title: "Solidity 0.8 + Merkle Tree Checkpoint",
          detail: "Neo Merkle Root lên Smart Contract để bất kỳ bên thứ ba nào cũng kiểm chứng được.",
        },
      ],
      techLayers: [
        { category: "Frontend & Mobile", items: ["React", "Vite", "TypeScript", "Expo React Native"] },
        { category: "Backend & Data", items: ["NestJS 10", "PostgreSQL", "Prisma", "Multi-AI Gateway"] },
        { category: "Blockchain & Crypto", items: ["Solidity 0.8", "Hardhat", "Merkle Tree", "IPFS"] },
        { category: "Quality & DevOps", items: ["308 Unit Tests", "Docker", "Hash Chain Audit"] },
      ],
    },
    en: {
      badge: "Graduation Thesis · Flagship #1",
      title: "Blockchain-Verifiable AI Diagnostic Storage Platform",
      subtitle: "Tamper-evident medical AI audit trail with Merkle Proofs & IPFS Self-Healing",
      role: "Backend & Blockchain Architect",
      summary:
        "Stores and cryptographically verifies AI-assisted medical diagnoses (Claude, GPT, Gemini) using Hash Chains, Merkle Trees, IPFS, and Solidity smart contracts.",
      problem:
        "Storing AI suggestions and clinical approvals only in a private database leaves no independent proof against silent edits, while putting raw medical records on-chain leaks PII and incurs high gas costs.",
      solution:
        "Batches diagnostic hash chains into Merkle Trees anchored as on-chain Checkpoints, encrypts off-chain payloads on IPFS, and enables tamper detection with automated Self-Healing recovery.",
      highlights: [
        "Prevented silent clinical & AI record tampering with NestJS 10, PostgreSQL audit triggers, EntityIntegrityGuard, face step-up guards, and 308/308 passing Jest unit tests (100%).",
        "Cut on-chain audit gas by 99.87% (1,000 logs batched into 1 Merkle checkpoint on AuditAnchor.sol: 300k vs. 236.6M raw gas) with zero PII exposed on-chain.",
        "Benchmarked Merkle Proof tamper detection (single-field edit, deletion, reorder) in ~5ms with 1 RPC call (57x-92x faster than raw scan) plus encrypted IPFS self-healing recovery.",
        "Full experimental hospital workflow spanning React + Vite web and Expo React Native mobile.",
      ],
      metrics: [
        { label: "Unit Tests", value: "308 / 308 (100%)" },
        { label: "Gas Savings", value: "99.87% (Merkle)" },
        { label: "Tamper Check", value: "~5ms (57x-92x)" },
      ],
      architectureFlow: [
        {
          layer: "01 · Client & Mobile",
          title: "React + Vite Web & Expo Mobile",
          detail: "Appointment booking, QR check-in, lab orders, and physician diagnostic sign-off.",
        },
        {
          layer: "02 · Core API & AI",
          title: "NestJS 10 + Multi-AI Gateway",
          detail: "Orchestrates AI suggestions (Claude/GPT/Gemini) and builds cryptographic hash chains.",
        },
        {
          layer: "03 · Off-Chain Storage",
          title: "PostgreSQL (Prisma) + IPFS",
          detail: "Operational database paired with immutable IPFS snapshots for self-healing recovery.",
        },
        {
          layer: "04 · On-Chain Proof",
          title: "Solidity 0.8 + Merkle Tree Checkpoint",
          detail: "Anchors Merkle Roots on-chain for trustless, third-party integrity verification.",
        },
      ],
      techLayers: [
        { category: "Frontend & Mobile", items: ["React", "Vite", "TypeScript", "Expo React Native"] },
        { category: "Backend & Data", items: ["NestJS 10", "PostgreSQL", "Prisma", "Multi-AI Gateway"] },
        { category: "Blockchain & Crypto", items: ["Solidity 0.8", "Hardhat", "Merkle Tree", "IPFS"] },
        { category: "Quality & DevOps", items: ["308 Unit Tests", "Docker", "Hash Chain Audit"] },
      ],
    },
    ru: {
      badge: "Дипломная работа · Флагман #1",
      title: "Платформа хранения ИИ-диагнозов с верификацией в Блокчейне",
      subtitle: "Криптографический аудит ИИ-заключений на базе Merkle Proof и IPFS Self-Healing",
      role: "Backend & Blockchain Архитектор",
      summary:
        "Сохраняет и криптографически подтверждает целостность медицинских диагнозов с участием ИИ (Claude, GPT, Gemini) с помощью Hash Chain, Merkle Tree, IPFS и смарт-контрактов Solidity.",
      problem:
        "Хранение подсказок ИИ и решений врачей только во внутренней БД не дает независимых доказательств от скрытых правок, а запись всех данных в блокчейн дорога и нарушает приватность.",
      solution:
        "Хеш-цепочки диагнозов объединяются в Merkle Tree с фиксацией Checkpoint в блокчейне, шифруются в IPFS и поддерживают автоматическое восстановление (Self-Healing).",
      highlights: [
        "Защита медицинских и ИИ-записей через NestJS 10, триггеры PostgreSQL, EntityIntegrityGuard, face step-up и 308/308 Jest-тестов (100%).",
        "Снижение затрат газа на 99.87% (1000 логов в 1 Merkle checkpoint в AuditAnchor.sol: 300k против 236.6M raw gas) и Zero PII в сети.",
        "Бенчмарк обнаружения подмены через Merkle Proof за ~5мс с 1 RPC-вызовом (в 57x-92x быстрее raw-скана) и авто-восстановление из IPFS.",
        "Полный цикл работы клиники: веб-портал (React + Vite) и мобильное приложение (Expo).",
      ],
      metrics: [
        { label: "Unit-тесты", value: "308 / 308 (100%)" },
        { label: "Экономия газа", value: "99.87% (Merkle)" },
        { label: "Аудит подмены", value: "~5ms (57x-92x)" },
      ],
      architectureFlow: [
        {
          layer: "01 · Web & Mobile",
          title: "React + Vite & Expo Mobile",
          detail: "Запись на прием, QR-регистрация, назначения и подпись диагноза врачом.",
        },
        {
          layer: "02 · Core API & AI",
          title: "NestJS 10 + Multi-AI Gateway",
          detail: "Оркестрация подсказок Claude/GPT/Gemini и построение хеш-цепочек.",
        },
        {
          layer: "03 · Off-Chain",
          title: "PostgreSQL (Prisma) + IPFS",
          detail: "Операционная БД и неизменяемые снимки IPFS для Self-Healing восстановления.",
        },
        {
          layer: "04 · On-Chain Proof",
          title: "Solidity 0.8 + Merkle Checkpoint",
          detail: "Фиксация Merkle Root в смарт-контракте для независимой верификации.",
        },
      ],
      techLayers: [
        { category: "Frontend & Mobile", items: ["React", "Vite", "TypeScript", "Expo React Native"] },
        { category: "Backend & Data", items: ["NestJS 10", "PostgreSQL", "Prisma", "Multi-AI Gateway"] },
        { category: "Blockchain & Crypto", items: ["Solidity 0.8", "Hardhat", "Merkle Tree", "IPFS"] },
        { category: "Quality & DevOps", items: ["308 Unit Tests", "Docker", "Hash Chain Audit"] },
      ],
    },
  },
  {
    id: "cinema",
    repoName: "duc19092005/galaxiad-cinema-core",
    code: "PROFILE-02 · .NET 8 + AI AGENT",
    stars: 2,
    timeline: "02/2026 - 07/2026",
    githubUrl: "https://github.com/duc19092005/galaxiad-cinema-core",
    liveDemoUrl: "https://galaxiad-cinema-core-gamma.vercel.app/",
    accentColor: "emerald",
    technologies: [
      "ASP.NET Core 8",
      "C#",
      "React + Vite",
      "TypeScript",
      "FastAPI",
      "LangChain",
      "DeepSeek LLM",
      "gRPC",
      "WebSocket",
      "SQL Server",
      "Redis",
      "Qdrant",
      "VNPay",
      "Docker",
    ],
    vi: {
      badge: "Full-Stack + AI Agent · Flagship #2",
      title: "Galaxiad Cinema Core — Nền Tảng Quản Lý Rạp Chiếu Phim & AI",
      subtitle: "All-in-one Cinema Operations, Real-time Seat Locking & LangChain AI Assistant",
      role: "Full-Stack & System Architect",
      summary:
        "Nền tảng quản lý rạp chiếu phim toàn diện cho 6 vai trò (Khách hàng, Thu ngân POS, Quản lý cơ sở, Quản lý phim, Quản lý rạp, Admin) kết hợp WebSocket giữ ghế real-time và AI Agent.",
      problem:
        "Vận hành rạp phim đòi hỏi đồng bộ tức thời sơ đồ ghế để tránh đặt trùng, tích hợp thanh toán VNPay, quản lý ca/chấm công nhân viên và hỗ trợ khách hàng tìm lịch chiếu nhanh chóng.",
      solution:
        "Xây dựng lõi ASP.NET Core 8 giao tiếp gRPC với Python FastAPI (LangChain + DeepSeek + Qdrant), đồng bộ trạng thái ghế real-time qua WebSocket + Redis và thanh toán qua VNPay.",
      highlights: [
        "Chống đặt trùng ghế khi nhiều người chọn đồng thời bằng Redis TTL locks (RedisLockService/SeatLockService), SQL Server unique indexes và SignalR (CinemaHub).",
        "Đặt vé nhóm 2-8 người có gia hạn giữ ghế live, xác thực chữ ký/số tiền callback VNPay HMAC và Hangfire job tự động hủy đơn quá hạn.",
        "Tách dịch vụ AI Python FastAPI / LangChain (DeepSeek LLM) & Qdrant Vector DB qua gRPC (ai_service.proto), kèm SignalR integration tests và Docker Compose.",
        "Đã triển khai bản Live Demo trên Vercel cho giao diện React + TypeScript (6 vai trò + POS).",
      ],
      metrics: [
        { label: "Role Portals", value: "6 Roles + POS" },
        { label: "AI Pipeline", value: "gRPC + LangChain" },
        { label: "Real-Time", value: "WebSocket + Redis" },
      ],
      architectureFlow: [
        {
          layer: "01 · Web & POS UI",
          title: "React (Vite + TypeScript)",
          detail: "Giao diện đặt vé khách hàng, sơ đồ ghế real-time và màn hình POS bán vé tại quầy.",
        },
        {
          layer: "02 · Core Backend",
          title: "ASP.NET Core 8 + WebSocket",
          detail: "Use Cases, Tool Registry, khóa ghế tạm thời real-time và tích hợp cổng VNPay.",
        },
        {
          layer: "03 · AI Microservice",
          title: "FastAPI + LangChain + DeepSeek",
          detail: "Giao tiếp gRPC từ .NET sang Python để chạy AI Agent, tìm kiếm ngữ nghĩa với Qdrant.",
        },
        {
          layer: "04 · Data & Cache",
          title: "SQL Server + Redis + Qdrant",
          detail: "Lưu dữ liệu giao dịch chính, cache tốc độ cao, lịch sử chat và vector embeddings.",
        },
      ],
      techLayers: [
        { category: "Frontend & POS", items: ["React", "TypeScript", "Vite", "WebSocket Client"] },
        { category: "Core Backend (.NET)", items: ["C#", "ASP.NET Core 8", "gRPC", "VNPay"] },
        { category: "AI Service (Python)", items: ["FastAPI", "LangChain", "DeepSeek LLM", "Qdrant"] },
        { category: "Storage & Infra", items: ["SQL Server", "Redis", "Docker", "Vercel"] },
      ],
    },
    en: {
      badge: "Full-Stack + AI Agent · Flagship #2",
      title: "Galaxiad Cinema Core — Cinema Operations & AI Platform",
      subtitle: "6-Role Cinema Management, Real-Time Seat Locking & LangChain AI Concierge",
      role: "Full-Stack & System Architect",
      summary:
        "Comprehensive cinema platform serving 6 operational roles (Customer, POS Cashier, Facilities, Movie, Theater Manager, Admin) with WebSocket seat locking and a LangChain AI Agent.",
      problem:
        "Cinema operations require conflict-free real-time seat locking, VNPay checkout, multi-role staff & shift management, and an intelligent assistant for movie discovery and booking.",
      solution:
        "Engineered an ASP.NET Core 8 backend communicating via gRPC with a Python FastAPI AI service (LangChain + DeepSeek + Qdrant), backed by SQL Server, Redis, and WebSockets.",
      highlights: [
        "Eliminated concurrent seat double-booking via distributed Redis TTL locks (RedisLockService/SeatLockService), SQL Server unique indexes, and SignalR broadcasts (CinemaHub).",
        "Engineered 2-8 user group booking with live seat-lock renewal, VNPay HMAC callback signature/amount validation, and Hangfire auto-cancellation jobs.",
        "Decoupled a Python FastAPI / LangChain (DeepSeek LLM) & Qdrant vector search AI service over gRPC (ai_service.proto) with SignalR integration tests and Docker Compose.",
        "Live 6-role + POS React/TypeScript frontend deployed on Vercel.",
      ],
      metrics: [
        { label: "Role Portals", value: "6 Roles + POS" },
        { label: "AI Pipeline", value: "gRPC + LangChain" },
        { label: "Real-Time", value: "WebSocket + Redis" },
      ],
      architectureFlow: [
        {
          layer: "01 · Web & POS UI",
          title: "React (Vite + TypeScript)",
          detail: "Customer booking portal, live seat map, and counter POS interface.",
        },
        {
          layer: "02 · Core Backend",
          title: "ASP.NET Core 8 + WebSocket",
          detail: "Use cases, tool registry, real-time seat locking hubs, and VNPay integration.",
        },
        {
          layer: "03 · AI Microservice",
          title: "FastAPI + LangChain + DeepSeek",
          detail: "gRPC bridge from .NET to Python for automated booking agent & Qdrant semantic search.",
        },
        {
          layer: "04 · Data & Cache",
          title: "SQL Server + Redis + Qdrant",
          detail: "Transactional SQL storage, Redis chat/session cache, and Qdrant vector DB.",
        },
      ],
      techLayers: [
        { category: "Frontend & POS", items: ["React", "TypeScript", "Vite", "WebSocket Client"] },
        { category: "Core Backend (.NET)", items: ["C#", "ASP.NET Core 8", "gRPC", "VNPay"] },
        { category: "AI Service (Python)", items: ["FastAPI", "LangChain", "DeepSeek LLM", "Qdrant"] },
        { category: "Storage & Infra", items: ["SQL Server", "Redis", "Docker", "Vercel"] },
      ],
    },
    ru: {
      badge: "Full-Stack + AI Агент · Флагман #2",
      title: "Galaxiad Cinema Core — Платформа управления кинотеатром и ИИ",
      subtitle: "6 ролей, блокировка мест в реальном времени и LangChain AI-консьерж",
      role: "Full-Stack & Системный архитектор",
      summary:
        "Комплексная платформа для 6 ролей (Клиент, Кассир POS, Менеджер залов, Контент-менеджер, Управляющий, Админ) с WebSocket-бронированием мест и ИИ-агентом.",
      problem:
        "Работа кинотеатра требует мгновенной синхронизации схемы мест без двойных броней, оплаты VNPay, управления сменами и быстрого поиска сеансов для зрителей.",
      solution:
        "Бэкенд на ASP.NET Core 8 общается по gRPC с Python FastAPI (LangChain + DeepSeek + Qdrant), синхронизируя места через WebSocket + Redis и принимая оплату VNPay.",
      highlights: [
        "Защита от двойного бронирования мест через распределенные Redis TTL-блокировки (RedisLockService), уникальные индексы SQL Server и SignalR (CinemaHub).",
        "Групповая бронь на 2-8 человек с продлением удержания мест, проверкой подписи VNPay HMAC и фоновой отменой неоплаченных заказов через Hangfire.",
        "Выделенный ИИ-сервис (FastAPI + LangChain + DeepSeek + Qdrant) по gRPC (ai_service.proto) с интеграционными тестами SignalR и Docker Compose.",
        "Живое демо интерфейса (6 ролей + POS) на React + TypeScript развернуто на Vercel.",
      ],
      metrics: [
        { label: "Роли системы", value: "6 Roles + POS" },
        { label: "AI-пайплайн", value: "gRPC + LangChain" },
        { label: "Real-Time", value: "WebSocket + Redis" },
      ],
      architectureFlow: [
        {
          layer: "01 · Web & POS UI",
          title: "React (Vite + TypeScript)",
          detail: "Портал зрителя, живая карта зала и интерфейс кассира POS.",
        },
        {
          layer: "02 · Core Backend",
          title: "ASP.NET Core 8 + WebSocket",
          detail: "Use cases, хабы блокировки мест в реальном времени и интеграция VNPay.",
        },
        {
          layer: "03 · AI Microservice",
          title: "FastAPI + LangChain + DeepSeek",
          detail: "gRPC-мост из .NET в Python для ИИ-агента и семантического поиска Qdrant.",
        },
        {
          layer: "04 · Data & Cache",
          title: "SQL Server + Redis + Qdrant",
          detail: "Транзакционная БД, кэш сессий и чата в Redis и векторная БД Qdrant.",
        },
      ],
      techLayers: [
        { category: "Frontend & POS", items: ["React", "TypeScript", "Vite", "WebSocket Client"] },
        { category: "Core Backend (.NET)", items: ["C#", "ASP.NET Core 8", "gRPC", "VNPay"] },
        { category: "AI Service (Python)", items: ["FastAPI", "LangChain", "DeepSeek LLM", "Qdrant"] },
        { category: "Storage & Infra", items: ["SQL Server", "Redis", "Docker", "Vercel"] },
      ],
    },
  },
];

export const SECONDARY_REPOS: SecondaryRepo[] = [
  {
    name: "Celesnity_Internship",
    code: "REPO-03",
    language: "TypeScript",
    url: "https://github.com/duc19092005/Celesnity_Internship",
    badge: { vi: "Clean Architecture", en: "Clean Architecture", ru: "Clean Architecture" },
    vi: {
      title: "Factory Data & Production Line Platform",
      desc: "Pipeline NestJS 11 (Clean Architecture) khử trùng lặp dữ liệu nhà máy bằng Bloom Filter + Fingerprint Cache, mã hóa AES-256 và auto-sync vào PostgreSQL, kèm Next.js 16 & Docker Compose.",
    },
    en: {
      title: "Factory Data & Production Line Platform",
      desc: "Clean Architecture NestJS 11 ingestion pipeline using a Bloom Filter and Fingerprint Cache for deduplication, AES-256 encryption, and PostgreSQL auto-sync, paired with Next.js 16 & Docker Compose.",
    },
    ru: {
      title: "Factory Data & Production Line Platform",
      desc: "Конвейер на NestJS 11 (Clean Architecture) с Bloom Filter, Fingerprint Cache и шифрованием AES-256 для синхронизации данных завода в PostgreSQL, с Next.js 16 и Docker Compose.",
    },
    tech: ["NestJS 11", "Bloom Filter", "AES-256", "PostgreSQL", "Next.js 16", "Docker"],
  },
  {
    name: "Chat-application-design-pattern",
    code: "REPO-04",
    language: "TypeScript",
    url: "https://github.com/duc19092005/Chat-application-design-pattern",
    badge: { vi: "Design Patterns", en: "Design Patterns", ru: "Паттерны проектирования" },
    vi: {
      title: "Real-Time Chat & Software Design Patterns",
      desc: "Ứng dụng chat thời gian thực xây dựng trên NestJS, áp dụng các Design Pattern chuẩn mực để tách lớp và mở rộng module.",
    },
    en: {
      title: "Real-Time Chat & Software Design Patterns",
      desc: "Real-time messaging backend in NestJS applying classic software design patterns for clean decoupling and extensibility.",
    },
    ru: {
      title: "Real-Time Chat & Software Design Patterns",
      desc: "Бэкенд чата реального времени на NestJS с применением классических паттернов проектирования для модульности и масштабирования.",
    },
    tech: ["NestJS", "TypeScript", "WebSocket", "Design Patterns"],
  },
  {
    name: "drug-traceability-contracts",
    code: "REPO-05",
    language: "Solidity",
    url: "https://github.com/thuphamfintechtai/drug-traceability-contracts",
    badge: { vi: "Giải Ba Hackathon 2025", en: "3rd Place Hackathon", ru: "3-е место Хакатон 2025" },
    vi: {
      title: "Truy Xuất Nguồn Gốc Dược Phẩm (ERC-1155)",
      desc: "Smart Contract Solidity (ERC-1155) đạt Giải Ba Pione Hackathon 2025, theo dõi lô thuốc minh bạch trên chuỗi cung ứng.",
    },
    en: {
      title: "Drug Supply-Chain Traceability (ERC-1155)",
      desc: "3rd-place Pione Hackathon 2025 Solidity smart contracts (ERC-1155) for verifiable pharmaceutical batch tracking.",
    },
    ru: {
      title: "Отслеживание фармацевтики (ERC-1155)",
      desc: "Смарт-контракты Solidity (ERC-1155), занявшие 3-е место на Pione Hackathon 2025 для прозрачного контроля партий лекарств.",
    },
    tech: ["Solidity 0.8", "Hardhat", "ERC-1155", "OpenZeppelin", "Ethers.js"],
  },
  {
    name: "LearnNextJS",
    code: "REPO-06",
    language: "TypeScript",
    url: "https://github.com/duc19092005/LearnNextJS",
    badge: { vi: "Frontend Lab", en: "Frontend Lab", ru: "Frontend-лаборатория" },
    vi: {
      title: "Next.js App Router & SSR Lab",
      desc: "Dự án thực hành Next.js App Router, Server Components, routing và tối ưu hiệu năng giao diện hiện đại.",
    },
    en: {
      title: "Next.js App Router & SSR Lab",
      desc: "Hands-on exploration of Next.js App Router, Server Components, modern routing, and frontend performance.",
    },
    ru: {
      title: "Next.js App Router & SSR Lab",
      desc: "Практический проект по Next.js App Router, Server Components, маршрутизации и оптимизации производительности.",
    },
    tech: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
  },
];
