import { IconTrophy, IconBook } from "@tabler/icons-react";
import { useLanguage } from "../context/LanguageContext";
import ScrollReveal from "./ScrollReveal";
import SectionHeader from "./SectionHeader";

const ACHIEVEMENTS_I18N = {
  vi: {
    eyebrow: "THÀNH TỰU & CÔNG BỐ KHOA HỌC",
    sectionTitle: "Giải Thưởng & Bài Báo Khoa Học",
    hackathon: {
      badge: "08/KT-2026 · Giấy khen Hiệu trưởng HUFLIT",
      title: "Pione Dream Hackathon AI & Blockchain 2025",
      subtitle: "Giải Ba · Đội tuyển Khoa CNTT (Dev Chicken HUFLIT)",
      desc: "Phát triển smart contract Solidity (ERC-1155) cho hệ thống truy xuất nguồn gốc dược phẩm minh bạch trên chuỗi cung ứng.",
    },
    paper: {
      badge: "577/ĐNT-TCKH · Tập 10, Số 4 (2026) · Mã bài #398",
      title: "Tạp chí Khoa học Đại học HUFLIT",
      subtitle: "Đồng tác giả · Công bố khoa học (11/2026)",
      desc: "Đánh giá không gian Embedding của các mô hình nền tảng cho ảnh da liễu nhiễm trùng nhằm định hướng lựa chọn backbone cho pipeline fine-tuning.",
    },
  },
  en: {
    eyebrow: "HONORS & PUBLICATIONS",
    sectionTitle: "Awards & Scientific Publication",
    hackathon: {
      badge: "08/KT-2026 · HUFLIT Rector Commendation",
      title: "Pione Dream Hackathon AI & Blockchain 2025",
      subtitle: "3rd Place · Team Dev Chicken HUFLIT",
      desc: "Built and tested Solidity ERC-1155 smart contracts for verifiable pharmaceutical supply-chain batch traceability.",
    },
    paper: {
      badge: "577/DNT-TCKH · Vol. 10, No. 4 (2026) · Paper #398",
      title: "HUFLIT Journal of Science",
      subtitle: "Published Co-Author · Peer-Reviewed Paper (11/2026)",
      desc: "Evaluated foundation model embedding spaces for infectious dermatology imaging to guide backbone selection in fine-tuning pipelines.",
    },
  },
  ru: {
    eyebrow: "ДОСТИЖЕНИЯ И ПУБЛИКАЦИИ",
    sectionTitle: "Награды и Научная Публикация",
    hackathon: {
      badge: "08/KT-2026 · Грамота ректора HUFLIT",
      title: "Pione Dream Hackathon AI & Blockchain 2025",
      subtitle: "3-е место · Команда Dev Chicken HUFLIT",
      desc: "Разработка и тестирование смарт-контрактов Solidity (ERC-1155) для прозрачного отслеживания партий лекарств.",
    },
    paper: {
      badge: "577/DNT-TCKH · Том 10, № 4 (2026) · Статья #398",
      title: "Научный журнал HUFLIT",
      subtitle: "Соавтор · Научная публикация (11/2026)",
      desc: "Оценка пространства эмбеддингов базовых моделей для изображений инфекционной дерматологии при выборе backbone для fine-tuning.",
    },
  },
} as const;

export default function Achievements() {
  const { language } = useLanguage();
  const copy = ACHIEVEMENTS_I18N[language];

  const items = [
    {
      key: "hackathon",
      icon: IconTrophy,
      accentClass: "text-accent",
      ...copy.hackathon,
    },
    {
      key: "paper",
      icon: IconBook,
      accentClass: "text-emerald-600 dark:text-emerald-400",
      ...copy.paper,
    },
  ];

  return (
    <section
      id="achievements"
      className="py-16 md:py-20 bg-transparent border-b border-border/70 scroll-mt-20 transition-colors duration-300"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <SectionHeader
          index="05"
          eyebrow={copy.eyebrow}
          title={copy.sectionTitle}
        />

        <div className="divide-y divide-border border-y border-border">
          {items.map((item, idx) => {
            const Icon = item.icon;
            return (
              <ScrollReveal key={item.key} delay={idx * 0.06}>
                <div className="py-6 md:py-7 grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-6 items-baseline">
                  <div className="md:col-span-4 flex items-start gap-2.5">
                    <Icon
                      size={17}
                      className={`${item.accentClass} shrink-0 mt-0.5`}
                    />
                    <span className="font-mono text-xs text-fg-subtle leading-relaxed">
                      {item.badge}
                    </span>
                  </div>

                  <div className="md:col-span-8">
                    <h3 className="font-sans text-lg sm:text-xl font-bold text-fg tracking-tight">
                      {item.title}
                    </h3>
                    <p
                      className={`font-mono text-xs font-medium mt-1 mb-2 ${item.accentClass}`}
                    >
                      {item.subtitle}
                    </p>
                    <p className="font-sans text-xs sm:text-sm text-fg-muted leading-relaxed max-w-2xl">
                      {item.desc}
                    </p>
                  </div>
                </div>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
