export const translations = {
  "en": {
    "nav": {
      "about": "About",
      "skills": "Skills",
      "projects": "Projects",
      "awards": "Awards",
      "contact": "Contact",
      "btnContact": "Get in touch",
      "themeLight": "Light mode",
      "themeDark": "Dark mode",
      "btnCV": "CV (PDF)"
    },
    "hero": {
      "statusPill": "Looking for Backend Developer Intern opportunities",
      "title": "TRẦN ANH ĐỨC",
      "subtitle": "Software Engineering Student · Backend",
      "subtext": "I am a 3rd-year student who enjoys backend programming, writing clean APIs, and working with databases. Always eager to learn, improve code quality, and gain hands-on experience in a real-world team.",
      "btnProjects": "View My Projects",
      "btnContact": "Send a Message",
      "cardFocusTitle": "Focus Area",
      "cardFocusDesc": "Learning and building backend services with C# (ASP.NET Core), TypeScript (NestJS), SQL databases, and smart contract basics.",
      "stat1Value": "308",
      "stat1Label": "Project test cases",
      "stat2Value": "99.8%",
      "stat2Label": "Storage optimization",
      "stat3Value": "Zero PII",
      "stat3Label": "Data privacy on-chain",
      "badgeArchitecture": "Clean Code Structure",
      "badgePerformance": "APIs & Databases",
      "badgeSecurity": "Testing & Fundamentals",
      "btnDownloadCV": "Download CV (PDF)"
    },
    "about": {
      "eyebrow": "A BIT ABOUT ME",
      "title": "Hi, I am Duc",
      "bioParagraphs": [
        "I am currently a 3rd-year Software Engineering student at HUFLIT University in Ho Chi Minh City. I am genuinely interested in backend development—especially understanding how APIs communicate and how to structure database queries efficiently.",
        "In my coursework and personal projects, I mostly work with C# (ASP.NET Core), TypeScript (NestJS / Node.js), and databases like SQL Server and PostgreSQL. I try my best to write clean, understandable code with proper modularization and unit tests.",
        "Through working on university projects, my graduation thesis, and student hackathons, I have developed good self-learning habits, team collaboration skills, and a practical mindset toward solving technical problems."
      ],
      "philosophyTitle": "My Approach",
      "philosophyDesc": "Prioritize clarity, honesty, and practicality. Code should be readable for teammates, straightforward to debug, and backed by clear automated tests.",
      "timelineTitle": "Education & Learning Journey",
      "timelineItems": [
        {
          "date": "10/2026 - Present",
          "title": "Intern Developer - Bitelle Co., Ltd",
          "desc": "Engineered end-to-end Next.js (SSR/CSR) and TypeScript UI for core fintech modules (Fund Lookup & Insurance Portfolio), reusable custom hooks, mock JSON APIs, and multi-theme providers."
        },
        {
          "date": "04/2026 - 08/2026",
          "title": "Blockchain-Verifiable AI Diagnostic Storage (Graduation Thesis)",
          "desc": "Built a backend system in NestJS to log and verify AI diagnostic suggestions and doctor approvals, using Merkle Trees to batch logs and IPFS with encryption for patient privacy."
        },
        {
          "date": "02/2026 - 07/2026",
          "title": "Galaxiad Cinema - Ticket Booking Project",
          "desc": "A full-stack cinema booking project using ASP.NET Core 8, React, SQL Server, Redis, WebSocket for real-time seat locking, and an experimental AI chatbot for movie suggestions."
        },
        {
          "date": "10/2025 - 12/2025",
          "title": "Drug Traceability Project (Hackathon)",
          "desc": "Won 3rd place at Pione Hackathon 2025 with a student team. I helped write and test Solidity smart contracts (ERC-1155) to track drug batches across supply chain steps."
        },
        {
          "date": "2023 - 2027",
          "title": "Software Engineering Major",
          "desc": "HUFLIT University (141/141 credits completed): Learning fundamental computer science topics including Data Structures, Algorithms, OOP, Database Systems, and Software Design."
        }
      ]
    },
    "skills": {
      "eyebrow": "SKILLS & TOOLS",
      "title": "What I have Been Learning",
      "cardBackendTitle": "Backend & Core Languages",
      "cardBackendDesc": "Writing backend APIs and business logic mainly using C# (.NET) and TypeScript (NestJS / Node.js).",
      "cardDatabaseTitle": "Databases & Caching",
      "cardDatabaseDesc": "Designing database tables, writing SQL queries in SQL Server and PostgreSQL, and using Redis for temporary caching.",
      "cardBlockchainTitle": "Blockchain Exploration",
      "cardBlockchainDesc": "Writing basic Solidity smart contracts for academic projects, learning Merkle Trees, and testing with Hardhat.",
      "cardToolsTitle": "Tools & Workflow",
      "cardToolsDesc": "Using Docker for basic containerization, Git for version control, JWT authentication, and writing unit tests.",
      "certificateTitle": "Certificates & Languages",
      "certificateSubtitle": "Language proficiency and continuous learning roadmap",
      "ieltsCurrentLabel": "Current Band Score · Validated",
      "ieltsStrengthsTitle": "Key Strengths in Skills",
      "ieltsStrengthsNote": "Stronger performance in Listening, Reading, and Speaking (reading technical documentation and daily communication).",
      "ieltsTargetTitle": "Learning Goal: IELTS 7.0",
      "ieltsProgressLabel": "Roadmap Progress (Target: May 2027)",
      "ieltsTargetNote": "Although my current IELTS score is modest (5.5), I am actively studying each day by reading technical documentation, communicating, and preparing to reach Band 7.0 by May 2027. I genuinely hope for an opportunity to intern, learn, and contribute to your team.",
      "groups": {
        "languages": "Programming Languages",
        "frameworks": "Frameworks & Libraries",
        "databases": "Databases & Storage",
        "tools": "Tools & Workflow",
        "spoken": "Spoken Languages"
      },
      "spokenItems": [
        {
          "name": "Vietnamese (Native)",
          "level": 100
        },
        {
          "name": "English (IELTS 5.5)",
          "level": 75
        }
      ]
    },
    "projects": {
      "eyebrow": "MY PROJECTS",
      "title": "Selected Academic & Personal Projects",
      "badgeFeatured": "Graduation Thesis",
      "badgeThesis": "Graduation Thesis",
      "badgeSolo": "Personal Project",
      "badgeHackathon": "3rd Place Hackathon",
      "repoLink": "GitHub Repo",
      "contractLink": "Smart Contracts",
      "liveLink": "Live Demo",
      "videoLink": "Demo Video",
      "items": {
        "kltn": {
          "title": "BLOCKCHAIN-VERIFIABLE AI DIAGNOSTIC STORAGE PLATFORM",
          "role": "Backend & Blockchain Developer (Graduation Thesis)",
          "desc": [
            "Built a backend system for my university thesis to keep an immutable audit log of AI-assisted clinical diagnoses and doctor approvals.",
            "Implemented a Merkle Tree structure in NestJS 10 to batch audit logs into a single 32-byte hash stored on a Solidity smart contract to save gas fees.",
            "Encrypted patient records with AES-256-GCM before uploading to IPFS (keeping Zero PII on-chain), completing the API, Web, and Mobile app with 308 unit tests."
          ]
        },
        "cinema": {
          "title": "GALAXIAD CINEMA CORE",
          "role": "Backend / Full-Stack Developer",
          "desc": [
            "Developed a full-stack cinema booking application: showtime management, real-time seat selection, shift management, and basic revenue analytics.",
            "Backend built with ASP.NET Core 8, SQL Server database, Redis caching, and WebSockets for real-time seat locking.",
            "Integrated a chatbot assistant (FastAPI + LangChain + DeepSeek LLM) for movie recommendations, with a React + TypeScript frontend."
          ]
        },
        "traceability": {
          "title": "DRUG TRACEABILITY CONTRACTS",
          "role": "Smart Contract Developer",
          "desc": [
            "Wrote Solidity smart contracts based on OpenZeppelin ERC-1155 to manage drug batch information for a student hackathon.",
            "Implemented transfer functions between manufacturers, distributors, and pharmacies with role-based access control.",
            "Wrote automated test suites and deployment scripts using Hardhat, TypeScript, and Ethers.js."
          ]
        }
      }
    },
    "achievements": {
      "eyebrow": "ACHIEVEMENT",
      "title": "Pione Hackathon 2025",
      "subtitle": "3rd Place · Team: Dev Chicken HUFLIT",
      "desc": "Won 3rd place with university teammates for a drug traceability dApp. I was responsible for writing and testing the Solidity smart contracts for batch transfers."
    },
    "contact": {
      "eyebrow": "CONTACT",
      "title": "Send Me a Message",
      "subtext": "I am actively looking for a Backend Developer Internship to learn and gain real-world experience. If you have an open opportunity or advice to share, I would love to connect!",
      "address": "Binh Thanh District, Ho Chi Minh City, Vietnam",
      "labelName": "Your Name",
      "labelEmail": "Your Email",
      "labelMessage": "Your Message",
      "placeholderName": "Enter your name...",
      "placeholderEmail": "email@example.com",
      "placeholderMessage": "Tell me about your team, project, or open internship...",
      "btnSend": "Send Message",
      "btnSending": "Sending...",
      "btnSuccess": "Message Sent!",
      "msgSuccess": "Thank you for reaching out! I will get back to you as soon as I can.",
      "msgError": "Please fill in all required fields.",
      "btnDownloadCV": "Download CV (PDF)"
    },
    "footer": {
      "about": "About",
      "projects": "Projects",
      "github": "GitHub",
      "rights": "Personal portfolio of Trần Anh Đức."
    },
    "sidenav": {
      "hero": "Hero",
      "about": "About",
      "skills": "Skills",
      "projects": "Projects",
      "awards": "Awards",
      "contact": "Contact"
    }
  },
  "vi": {
    "nav": {
      "about": "Về mình",
      "skills": "Kỹ năng",
      "projects": "Dự án",
      "awards": "Thành tựu",
      "contact": "Liên hệ",
      "btnContact": "Gửi lời nhắn",
      "themeLight": "Giao diện sáng",
      "themeDark": "Giao diện tối",
      "btnCV": "CV (PDF)"
    },
    "hero": {
      "statusPill": "Đang tìm kiếm cơ hội thực tập Backend Developer",
      "title": "TRẦN ANH ĐỨC",
      "subtitle": "Sinh viên ngành Kỹ thuật Phần mềm · Backend",
      "subtext": "Mình là sinh viên năm 3 yêu thích lập trình backend. Mình thường viết API với ASP.NET Core, NestJS và làm việc với CSDL SQL Server, PostgreSQL. Luôn cố gắng học hỏi mỗi ngày để viết code gọn gàng, rõ ràng và dễ bảo trì.",
      "btnProjects": "Xem các dự án của mình",
      "btnContact": "Gửi tin nhắn cho mình",
      "cardFocusTitle": "Hướng phát triển",
      "cardFocusDesc": "Tập trung vào lập trình backend với C# (.NET) và Node.js/TypeScript, học hỏi thêm về cơ sở dữ liệu và smart contract.",
      "stat1Value": "308",
      "stat1Label": "Test cases trong đồ án",
      "stat2Value": "99.8%",
      "stat2Label": "Tối ưu chi phí lưu trữ",
      "stat3Value": "Zero PII",
      "stat3Label": "Mã hóa dữ liệu bệnh nhân",
      "badgeArchitecture": "Cấu trúc code rõ ràng",
      "badgePerformance": "API & Cơ sở dữ liệu",
      "badgeSecurity": "Kiểm thử & Bảo mật cơ bản",
      "btnDownloadCV": "Tải CV (PDF)"
    },
    "about": {
      "eyebrow": "ĐÔI NÉT VỀ MÌNH",
      "title": "Chào bạn, mình là Đức",
      "bioParagraphs": [
        "Mình hiện là sinh viên năm 3 ngành Kỹ thuật Phần mềm tại Đại học Ngoại ngữ - Tin học TP.HCM (HUFLIT). Mình thích tìm hiểu cách xây dựng các dịch vụ backend, xử lý dữ liệu và kết nối các thành phần hệ thống qua API.",
        "Trong quá trình học và làm dự án, mình chủ yếu sử dụng C# (ASP.NET Core), TypeScript (NestJS) cùng SQL Server và PostgreSQL. Mình luôn cố gắng viết code dễ hiểu, chia nhỏ module hợp lý và tự viết test để hạn chế lỗi.",
        "Thông qua các đồ án môn học, đồ án tốt nghiệp và một vài cuộc thi hackathon sinh viên, mình đã rèn luyện được tinh thần tự học, kỹ năng làm việc nhóm và cách tiếp cận vấn đề một cách thực tế."
      ],
      "philosophyTitle": "Cách mình học và làm việc",
      "philosophyDesc": "Ưu tiên sự đơn giản và thực chất. Code viết ra trước hết phải dễ đọc, dễ hiểu cho đồng đội và có kiểm thử rõ ràng để bảo đảm hoạt động đúng.",
      "timelineTitle": "Hành trình học tập",
      "timelineItems": [
        {
          "date": "10/2026 - Hiện tại",
          "title": "Intern Developer - Bitelle Co., Ltd",
          "desc": "Phát triển giao diện end-to-end cho 2 phân hệ tài chính (Fund Lookup & Insurance Portfolio) bằng Next.js (SSR/CSR), TypeScript, styled-components, custom hooks và hệ thống multi-theme."
        },
        {
          "date": "04/2026 - 08/2026",
          "title": "Đồ án tốt nghiệp: Hệ Thống Lưu Trữ Kết Quả Chẩn Đoán AI Có Khả Năng Kiểm Chứng Bằng Blockchain",
          "desc": "Xây dựng backend bằng NestJS và thử nghiệm dùng smart contract Solidity, cây Merkle để gom log chẩn đoán và mã hóa IPFS bảo vệ dữ liệu bệnh nhân."
        },
        {
          "date": "02/2026 - 07/2026",
          "title": "Galaxiad Cinema: Đồ án website đặt vé xem phim",
          "desc": "Xây dựng ứng dụng đặt vé full-stack: backend ASP.NET Core 8, CSDL SQL Server, cache Redis, giữ ghế realtime qua WebSocket và thử nghiệm tích hợp chatbot AI."
        },
        {
          "date": "10/2025 - 12/2025",
          "title": "Pione Hackathon 2025: Ứng dụng theo dõi lô thuốc",
          "desc": "Cùng nhóm bạn tham gia cuộc thi, phụ trách viết smart contract Solidity (ERC-1155) để theo dõi các đợt chuyển giao thuốc."
        },
        {
          "date": "2023 - 2027",
          "title": "Đại học HUFLIT (2023 - 2027)",
          "desc": "Đã hoàn thành 141/141 tín chỉ. Học các kiến thức nền tảng về cấu trúc dữ liệu, giải thuật, lập trình hướng đối tượng và cơ sở dữ liệu."
        }
      ]
    },
    "skills": {
      "eyebrow": "KỸ NĂNG & CÔNG CỤ",
      "title": "Những gì mình đã và đang học",
      "cardBackendTitle": "Backend & Ngôn ngữ chính",
      "cardBackendDesc": "Chủ yếu sử dụng C# (.NET) và TypeScript (NestJS / Node.js) để xây dựng API và xử lý logic.",
      "cardDatabaseTitle": "Cơ sở dữ liệu & Caching",
      "cardDatabaseDesc": "Thiết kế bảng, viết query trong SQL Server, PostgreSQL và dùng Redis để lưu cache tạm thời.",
      "cardBlockchainTitle": "Tìm hiểu Blockchain",
      "cardBlockchainDesc": "Viết smart contract Solidity cơ bản cho đồ án, thử nghiệm cây Merkle và kiểm thử với Hardhat.",
      "cardToolsTitle": "Công cụ & Kỹ năng khác",
      "cardToolsDesc": "Sử dụng Docker cơ bản, Git quản lý mã nguồn, cơ chế phân quyền JWT/RBAC và viết unit test.",
      "certificateTitle": "Chứng Chỉ & Ngoại Ngữ",
      "certificateSubtitle": "Trình độ ngoại ngữ và lộ trình nâng cao band điểm",
      "ieltsCurrentLabel": "Điểm hiện tại · Đã có chứng chỉ",
      "ieltsStrengthsTitle": "Kỹ Năng Thế Mạnh",
      "ieltsStrengthsNote": "Điểm mạnh nằm ở Listening, Reading và Speaking (đọc hiểu tài liệu kỹ thuật và giao tiếp tốt).",
      "ieltsTargetTitle": "Mục Tiêu Học Tập: IELTS 7.0",
      "ieltsProgressLabel": "Lộ trình ôn luyện (Dự kiến thi: Tháng 05/2027)",
      "ieltsTargetNote": "Mặc dù hiện tại điểm IELTS của mình chưa cao (5.5), nhưng mình vẫn đang cố gắng tiếp tục học và rèn luyện mỗi ngày qua việc đọc tài liệu kỹ thuật, giao tiếp và ôn luyện với mục tiêu nâng band lên IELTS 7.0 (dự kiến thi vào tháng 05/2027). Mình rất hi vọng sẽ có cơ hội được học hỏi và cọ xát trong môi trường làm việc thực tế ạ.",
      "groups": {
        "languages": "Ngôn ngữ lập trình",
        "frameworks": "Frameworks & Thư viện",
        "databases": "CSDL & Lưu trữ",
        "tools": "Công cụ & Quy trình",
        "spoken": "Ngôn ngữ giao tiếp"
      },
      "spokenItems": [
        {
          "name": "Tiếng Việt (Bản ngữ)",
          "level": 100
        },
        {
          "name": "Tiếng Anh (IELTS 5.5)",
          "level": 75
        }
      ]
    },
    "projects": {
      "eyebrow": "DỰ ÁN CỦA MÌNH",
      "title": "Một số đồ án tiêu biểu",
      "badgeFeatured": "Đồ án tốt nghiệp",
      "badgeThesis": "Đồ án tốt nghiệp",
      "badgeSolo": "Đồ án cá nhân",
      "badgeHackathon": "Giải Ba Hackathon",
      "repoLink": "Mã nguồn (GitHub)",
      "contractLink": "Smart Contracts",
      "liveLink": "Xem trang web",
      "videoLink": "Xem video demo",
      "items": {
        "kltn": {
          "title": "HỆ THỐNG LƯU TRỮ KẾT QUẢ CHẨN ĐOÁN AI CÓ KHẢ NĂNG KIỂM CHỨNG BẰNG BLOCKCHAIN",
          "role": "Lập trình viên Backend & Blockchain (Đồ án tốt nghiệp)",
          "desc": [
            "Xây dựng backend cho đồ án tốt nghiệp giúp ghi lại lịch sử chẩn đoán y tế có AI hỗ trợ và xác nhận của bác sĩ.",
            "Thử nghiệm dùng cấu trúc cây Merkle trên NestJS để gom các bản ghi log thành một mã hash đưa lên smart contract, giúp giảm chi phí lưu trữ.",
            "Mã hóa dữ liệu bệnh nhân bằng AES-256-GCM trước khi lưu lên IPFS để bảo mật, hoàn thiện API cùng giao diện Web và Mobile."
          ]
        },
        "cinema": {
          "title": "GALAXIAD CINEMA CORE",
          "role": "Lập trình viên Backend / Full-Stack",
          "desc": [
            "Phát triển đồ án website đặt vé xem phim với các chức năng cơ bản: xem lịch chiếu, chọn ghế trực tiếp, quản trị nhân viên và xem thống kê.",
            "Sử dụng ASP.NET Core 8 làm backend, SQL Server lưu dữ liệu, Redis để lưu tạm trạng thái và WebSocket để giữ ghế theo thời gian thực.",
            "Thử nghiệm tích hợp trợ lý chatbot gợi ý phim bằng FastAPI và LangChain. Giao diện người dùng viết bằng React và TypeScript."
          ]
        },
        "traceability": {
          "title": "DRUG TRACEABILITY CONTRACTS",
          "role": "Lập trình viên Smart Contract",
          "desc": [
            "Viết smart contract Solidity (chuẩn ERC-1155) để quản lý thông tin các lô thuốc trong khuôn khổ cuộc thi Hackathon.",
            "Xây dựng các hàm ghi nhận việc chuyển giao giữa nhà sản xuất, nhà phân phối và nhà thuốc với phân quyền cơ bản.",
            "Viết kịch bản deploy và các bài test tự động bằng Hardhat, TypeScript và Ethers.js."
          ]
        }
      }
    },
    "achievements": {
      "eyebrow": "THÀNH TỰU NHỎ",
      "title": "Pione Hackathon 2025",
      "subtitle": "Giải Ba · Đội Dev Chicken HUFLIT",
      "desc": "Đạt giải Ba cùng nhóm bạn tại trường với ứng dụng theo dõi chuỗi cung ứng thuốc. Mình đóng góp phần viết và kiểm thử smart contract Solidity."
    },
    "contact": {
      "eyebrow": "LIÊN HỆ",
      "title": "Gửi lời nhắn cho mình",
      "subtext": "Mình đang tìm kiếm cơ hội thực tập Backend Developer để được học hỏi và cọ xát trong môi trường làm việc thực tế. Rất mong có cơ hội được trao đổi cùng anh/chị và các bạn!",
      "address": "Quận Bình Thạnh, TP. Hồ Chí Minh, Việt Nam",
      "labelName": "Tên của bạn",
      "labelEmail": "Email",
      "labelMessage": "Nội dung lời nhắn",
      "placeholderName": "Nhập tên của bạn...",
      "placeholderEmail": "email@example.com",
      "placeholderMessage": "Chia sẻ về cơ hội thực tập hoặc góp ý cho mình nhé...",
      "btnSend": "Gửi tin nhắn",
      "btnSending": "Đang gửi...",
      "btnSuccess": "Đã gửi thành công!",
      "msgSuccess": "Cảm ơn bạn đã nhắn tin! Mình sẽ kiểm tra và phản hồi sớm.",
      "msgError": "Bạn vui lòng điền đủ thông tin giúp mình nhé.",
      "btnDownloadCV": "Tải CV (PDF)"
    },
    "footer": {
      "about": "Về mình",
      "projects": "Dự án",
      "github": "GitHub",
      "rights": "Portfolio cá nhân của Trần Anh Đức."
    },
    "sidenav": {
      "hero": "Trang đầu",
      "about": "Về mình",
      "skills": "Kỹ năng",
      "projects": "Dự án",
      "awards": "Giải thưởng",
      "contact": "Liên hệ"
    }
  },
  "ru": {
    "nav": {
      "about": "Обо мне",
      "skills": "Навыки",
      "projects": "Проекты",
      "awards": "Достижения",
      "contact": "Контакты",
      "btnContact": "Написать мне",
      "themeLight": "Светлая тема",
      "themeDark": "Тёмная тема",
      "btnCV": "Резюме (PDF)"
    },
    "hero": {
      "statusPill": "Ищу стажировку на позицию Backend-разработчика",
      "title": "TRẦN ANH ĐỨC",
      "subtitle": "Студент программной инженерии · Backend",
      "subtext": "Я студент 3-го курса, увлекаюсь разработкой backend-сервисов, проектированием API и работой с базами данных. Стремлюсь писать понятный код, учиться новому и получить опыт в реальной команде.",
      "btnProjects": "Посмотреть мои проекты",
      "btnContact": "Написать мне",
      "cardFocusTitle": "Направление",
      "cardFocusDesc": "Изучение и разработка backend на C# (ASP.NET Core), TypeScript (NestJS), реляционные базы данных и основы смарт-контрактов.",
      "stat1Value": "308",
      "stat1Label": "Тестов в проекте",
      "stat2Value": "99.8%",
      "stat2Label": "Оптимизация хранения",
      "stat3Value": "Zero PII",
      "stat3Label": "Защита данных на блокчейне",
      "badgeArchitecture": "Понятная структура кода",
      "badgePerformance": "API и базы данных",
      "badgeSecurity": "Тестирование и основы",
      "btnDownloadCV": "Скачать резюме (PDF)"
    },
    "about": {
      "eyebrow": "НЕМНОГО О СЕБЕ",
      "title": "Привет, я Дык",
      "bioParagraphs": [
        "Сейчас я учусь на 3-м курсе по специальности «Программная инженерия» в Университете HUFLIT в Хошимине. Мне искренне интересна backend-разработка: как взаимодействуют сервисы через API и как проектировать базы данных.",
        "В учебе и учебных проектах я в основном использую C# (ASP.NET Core), TypeScript (NestJS / Node.js), а также SQL Server и PostgreSQL. Стараюсь писать структурированный, читаемый код и покрывать его тестами.",
        "Благодаря учебным проектам, работе над дипломом и участию в студенческих хакатонах я научился самостоятельно разбираться в технологиях, работать в команде и подходить к задачам практически."
      ],
      "philosophyTitle": "Мой подход",
      "philosophyDesc": "Простота, честность и практичность. Код должен быть понятным для коллег, простым в отладке и подтвержденным автоматическими тестами.",
      "timelineTitle": "Учеба и проекты",
      "timelineItems": [
        {
          "date": "10/2026 - Настоящее время",
          "title": "Intern Developer - Bitelle Co., Ltd",
          "desc": "Разработка интерфейсов Next.js (SSR/CSR) и TypeScript для финтех-модулей (Fund Lookup и Insurance Portfolio), переиспользуемых хуков, mock JSON API и multi-theme."
        },
        {
          "date": "04/2026 - 08/2026",
          "title": "Хранение результатов ИИ-диагностики с верификацией на блокчейне (Диплом)",
          "desc": "Разработка backend на NestJS для фиксации результатов диагностики и решений врачей с использованием деревьев Меркла для объединения записей и шифрования IPFS."
        },
        {
          "date": "02/2026 - 07/2026",
          "title": "Galaxiad Cinema - Проект бронирования билетов",
          "desc": "Учебный проект онлайн-кинотеатра: ASP.NET Core 8, React, SQL Server, Redis, онлайн-фиксация мест через WebSocket и чат-бот для рекомендаций фильмов."
        },
        {
          "date": "10/2025 - 12/2025",
          "title": "Отслеживание лекарств (Хакатон)",
          "desc": "3-е место на Pione Hackathon 2025 в составе студенческой команды. Написал и протестировал смарт-контракты Solidity (ERC-1155) для учета партий медикаментов."
        },
        {
          "date": "2023 - 2027",
          "title": "Программная инженерия",
          "desc": "Университет HUFLIT (завершено 141/141 кредитов): Изучение алгоритмов, структур данных, ООП, проектирования баз данных и архитектуры ПО."
        }
      ]
    },
    "skills": {
      "eyebrow": "НАВЫКИ И ИНСТРУМЕНТЫ",
      "title": "Что я изучаю и использую",
      "cardBackendTitle": "Backend и основные языки",
      "cardBackendDesc": "Разработка API и логики в основном на C# (.NET) и TypeScript (NestJS / Node.js).",
      "cardDatabaseTitle": "Базы данных и кэш",
      "cardDatabaseDesc": "Проектирование таблиц, написание SQL-запросов в SQL Server, PostgreSQL и кэширование в Redis.",
      "cardBlockchainTitle": "Изучение блокчейна",
      "cardBlockchainDesc": "Написание базовых смарт-контрактов на Solidity для проектов, изучение деревьев Меркла и тесты на Hardhat.",
      "cardToolsTitle": "Инструменты и процессы",
      "cardToolsDesc": "Базовая работа с Docker, контроль версий Git, авторизация JWT/RBAC и написание unit-тестов.",
      "certificateTitle": "Сертификаты и Языки",
      "certificateSubtitle": "Уровень владения языками и план развития",
      "ieltsCurrentLabel": "Текущий балл · Подтвержден",
      "ieltsStrengthsTitle": "Сильные стороны в навыках",
      "ieltsStrengthsNote": "Сильные стороны: Listening, Reading и Speaking (уверенное чтение технической документации и общение).",
      "ieltsTargetTitle": "Цель обучения: IELTS 7.0",
      "ieltsProgressLabel": "План подготовки (Экзамен: Май 2027)",
      "ieltsTargetNote": "Хотя мой текущий балл IELTS пока скромный (5.5), я стараюсь ежедневно учиться, читать техническую документацию и готовиться к сдаче на 7.0 в мае 2027 года. Очень надеюсь получить возможность пройти стажировку и учиться в реальной команде.",
      "groups": {
        "languages": "Языки программирования",
        "frameworks": "Фреймворки и библиотеки",
        "databases": "Базы данных и хранилища",
        "tools": "Инструменты и процессы",
        "spoken": "Иностранные языки"
      },
      "spokenItems": [
        {
          "name": "Вьетнамский (Родной)",
          "level": 100
        },
        {
          "name": "Английский (IELTS 5.5)",
          "level": 75
        }
      ]
    },
    "projects": {
      "eyebrow": "МОИ ПРОЕКТЫ",
      "title": "Учебные и личные проекты",
      "badgeFeatured": "Дипломный проект",
      "badgeThesis": "Дипломный проект",
      "badgeSolo": "Личный проект",
      "badgeHackathon": "3-е место на хакатоне",
      "repoLink": "GitHub",
      "contractLink": "Смарт-контракты",
      "liveLink": "Демо-сайт",
      "videoLink": "Видео-демо",
      "items": {
        "kltn": {
          "title": "ПЛАТФОРМА ХРАНЕНИЯ РЕЗУЛЬТАТОВ ИИ-ДИАГНОСТИКИ С ВЕРИФИКАЦИЕЙ НА БЛОКЧЕЙНЕ",
          "role": "Backend & Blockchain разработчик (Дипломный проект)",
          "desc": [
            "Разработал backend для дипломного проекта для сохранения истории диагнозов с участием ИИ и подтверждений врачей.",
            "Использовал структуру деревьев Меркла на NestJS 10 для объединения записей в единый хэш в смарт-контракте Solidity для снижения затрат на газ.",
            "Настроил шифрование данных пациентов AES-256-GCM перед сохранением в IPFS, реализовал API, веб- и мобильный интерфейс с 308 unit-тестами."
          ]
        },
        "cinema": {
          "title": "GALAXIAD CINEMA CORE",
          "role": "Backend / Full-Stack разработчик",
          "desc": [
            "Разработал учебный проект для кинотеатра: просмотр сеансов, выбор мест, учет смен и базовая статистика.",
            "Backend на ASP.NET Core 8, база данных SQL Server, кэш Redis и WebSocket для фиксации мест в реальном времени.",
            "Интегрировал чат-бота для рекомендаций фильмов (FastAPI + LangChain + DeepSeek LLM), фронтенд на React + TypeScript."
          ]
        },
        "traceability": {
          "title": "DRUG TRACEABILITY CONTRACTS",
          "role": "Разработчик смарт-контрактов",
          "desc": [
            "Написал смарт-контракты Solidity (ERC-1155) для учета партий медикаментов в рамках студенческого хакатона.",
            "Реализовал функции передачи прав между участниками цепочки поставок с разделением ролей доступа.",
            "Подготовил скрипты развертывания и автоматические тесты на Hardhat, TypeScript и Ethers.js."
          ]
        }
      }
    },
    "achievements": {
      "eyebrow": "ДОСТИЖЕНИЕ",
      "title": "Pione Hackathon 2025",
      "subtitle": "3-е место · Команда: Dev Chicken HUFLIT",
      "desc": "Занял 3-е место вместе с университетской командой с проектом отслеживания лекарств. Отвечал за написание и тестирование смарт-контрактов Solidity."
    },
    "contact": {
      "eyebrow": "КОНТАКТЫ",
      "title": "Напишите мне",
      "subtext": "Я ищу возможность пройти стажировку на позиции Backend-разработчика, чтобы учиться и получать практический опыт. Буду рад пообщаться!",
      "address": "Район Биньтхань, Хошимин, Вьетнам",
      "labelName": "Ваше имя",
      "labelEmail": "Ваш Email",
      "labelMessage": "Сообщение",
      "placeholderName": "Введите ваше имя...",
      "placeholderEmail": "email@example.com",
      "placeholderMessage": "Расскажите о вашей команде или открытой позиции...",
      "btnSend": "Отправить сообщение",
      "btnSending": "Отправка...",
      "btnSuccess": "Отправлено!",
      "msgSuccess": "Спасибо за сообщение! Я постараюсь ответить в ближайшее время.",
      "msgError": "Пожалуйста, заполните все обязательные поля.",
      "btnDownloadCV": "Скачать резюме (PDF)"
    },
    "footer": {
      "about": "Обо мне",
      "projects": "Проекты",
      "github": "GitHub",
      "rights": "Личное портфолио Чан Ань Дыка."
    },
    "sidenav": {
      "hero": "Главная",
      "about": "Обо мне",
      "skills": "Навыки",
      "projects": "Проекты",
      "awards": "Награды",
      "contact": "Контакты"
    }
  }
};
