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

  return (
    <section
      id="achievements"
      className="py-24 bg-transparent relative snap-start scroll-mt-[88px] transition-colors duration-300"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <SectionHeader
          index="05"
          eyebrow={copy.eyebrow}
          title={copy.sectionTitle}
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
          <ScrollReveal>
            <div className="h-full p-7 md:p-9 border border-border bg-bg-elevated/90 rounded-xl hover:border-border-strong transition-all duration-300 shadow-xs flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between gap-3 mb-5">
                  <div className="w-11 h-11 rounded-lg border border-accent/30 bg-accent-soft flex items-center justify-center text-accent shrink-0">
                    <IconTrophy size={21} />
                  </div>
                  <span className="font-mono text-[10px] text-accent px-2.5 py-1 rounded bg-accent-soft border border-accent/25 font-semibold">
                    {copy.hackathon.badge}
                  </span>
                </div>

                <h3 className="font-sans text-xl md:text-2xl font-extrabold text-fg mb-1.5 tracking-tight">
                  {copy.hackathon.title}
                </h3>
                <h4 className="font-mono text-xs text-accent font-bold mb-3 uppercase tracking-wide">
                  {copy.hackathon.subtitle}
                </h4>
                <p className="font-sans text-xs sm:text-sm text-fg-muted leading-relaxed">
                  {copy.hackathon.desc}
                </p>
              </div>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={0.08}>
            <div className="h-full p-7 md:p-9 border border-border bg-bg-elevated/90 rounded-xl hover:border-border-strong transition-all duration-300 shadow-xs flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between gap-3 mb-5">
                  <div className="w-11 h-11 rounded-lg border border-emerald-500/30 bg-emerald-500/10 flex items-center justify-center text-emerald-500 shrink-0">
                    <IconBook size={21} />
                  </div>
                  <span className="font-mono text-[10px] text-emerald-500 px-2.5 py-1 rounded bg-emerald-500/10 border border-emerald-500/25 font-semibold">
                    {copy.paper.badge}
                  </span>
                </div>

                <h3 className="font-sans text-xl md:text-2xl font-extrabold text-fg mb-1.5 tracking-tight">
                  {copy.paper.title}
                </h3>
                <h4 className="font-mono text-xs text-emerald-500 font-bold mb-3 uppercase tracking-wide">
                  {copy.paper.subtitle}
                </h4>
                <p className="font-sans text-xs sm:text-sm text-fg-muted leading-relaxed">
                  {copy.paper.desc}
                </p>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
