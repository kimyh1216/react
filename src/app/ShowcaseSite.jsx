"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import {
  ArrowRight,
  Monitor,
  Smartphone,
  Layers,
  Sparkles,
  MousePointer2,
  ChevronDown,
  Play,
  BadgeCheck,
  PanelTop,
  MoveRight,
  Menu,
  X,
} from "lucide-react";


const showcaseCards = [
  {
    icon: Monitor,
    title: "Scroll-driven storytelling",
    text: "스크롤 위치에 따라 텍스트와 카드, 시각 요소가 단계적으로 등장하는 고급형 랜딩 UI",
  },
  {
    icon: Layers,
    title: "Component-first layout",
    text: "재사용 가능한 UI 단위로 쪼개고, 실무에 가까운 구조로 설계하는 방식",
  },
  {
    icon: Smartphone,
    title: "Responsive by default",
    text: "모바일부터 데스크톱까지 자연스럽게 이어지는 반응형 인터페이스 구성",
  },
  {
    icon: MousePointer2,
    title: "Elegant interactions",
    text: "호버, 전환, 패럴랙스, 레이어 모션으로 완성도를 끌어올리는 실전형 UX",
  },
];

const curriculum = [
  {
    step: "01",
    title: "Visual foundation",
    subtitle: "UI 감각 + JS 흐름",
    bullets: ["HTML/CSS 구조", "이벤트 흐름", "보이는 결과 중심"],
  },
  {
    step: "02",
    title: "React flow",
    subtitle: "컴포넌트 & 상태",
    bullets: ["state / props", "컴포넌트 분리", "UI 패턴"],
  },
  {
    step: "03",
    title: "Data driven UI",
    subtitle: "API + MongoDB",
    bullets: ["Express", "CRUD", "실전 결과물"],
  },
];

const results = [
  "실무형 React UI 구현 역량",
  "스크롤·호버 인터랙션 설계 감각",
  "반응형 퍼블리싱 완성도",
  "API와 데이터 흐름 연결 경험",
];

const navItems = [
  { id: "showcase", label: "Showcase" },
  { id: "curriculum", label: "Curriculum" },
  { id: "results", label: "Outcome" },
];

function GlowButton({ children, variant = "solid", className = "" }) {
  const base =
    "group relative overflow-hidden rounded-2xl transition duration-300 active:scale-95";

  const styles =
    variant === "outline"
      ? "border border-white/15 bg-white/6 text-white hover:scale-[1.03] hover:bg-white/10"
      : "bg-white text-slate-950 hover:scale-[1.03] hover:shadow-[0_12px_36px_rgba(255,255,255,0.20)]";

  return (
    <button className={`${base} ${styles} ${className}`}>
      <span className="relative z-10 flex items-center">{children}</span>
      <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/35 to-transparent transition duration-700 group-hover:translate-x-full" />
    </button>
  );
}

function MeshBackground() {
  const [mouse, setMouse] = useState({ x: 50, y: 18 });
  const [parallax, setParallax] = useState({ x: 0, y: 0 });

  useEffect(() => {
    let frameId = null;

    const handleMove = (e) => {
      const x = (e.clientX / window.innerWidth) * 100;
      const y = (e.clientY / window.innerHeight) * 100;

      if (frameId) cancelAnimationFrame(frameId);
      frameId = requestAnimationFrame(() => {
        setMouse({ x, y });
        setParallax({
          x: (e.clientX / window.innerWidth - 0.5) * 24,
          y: (e.clientY / window.innerHeight - 0.5) * 18,
        });
      });
    };

    window.addEventListener("mousemove", handleMove);
    return () => {
      window.removeEventListener("mousemove", handleMove);
      if (frameId) cancelAnimationFrame(frameId);
    };
  }, []);

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      <motion.div
        className="absolute inset-0 opacity-90"
        animate={{
          background: `radial-gradient(circle at ${mouse.x}% ${mouse.y}%, rgba(140,220,255,0.14), transparent 0%, transparent 18%), radial-gradient(circle at top left, rgba(97,210,255,0.18), transparent 24%), radial-gradient(circle at 80% 10%, rgba(169,120,255,0.16), transparent 22%), radial-gradient(circle at 50% 100%, rgba(255,255,255,0.08), transparent 26%)`,
        }}
        transition={{ type: "spring", stiffness: 22, damping: 22, mass: 1.1 }}
      />

      <div className="absolute inset-0 opacity-[0.08] [background-image:linear-gradient(rgba(255,255,255,0.55)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.55)_1px,transparent_1px)] [background-size:90px_90px] sm:[background-size:110px_110px]" />

      <motion.div
        animate={{ x: [0, 24, 0], y: [0, -18, 0] }}
        transition={{ duration: 9, repeat: Infinity }}
        style={{ x: parallax.x * -0.35, y: parallax.y * -0.35 }}
        className="absolute left-[7%] top-24 h-40 w-40 rounded-full bg-cyan-300/15 blur-3xl sm:h-56 sm:w-56"
      />

      <motion.div
        animate={{ x: [0, -28, 0], y: [0, 22, 0] }}
        transition={{ duration: 11, repeat: Infinity }}
        style={{ x: parallax.x * 0.45, y: parallax.y * 0.4 }}
        className="absolute right-[8%] top-24 h-52 w-52 rounded-full bg-violet-300/15 blur-3xl sm:h-72 sm:w-72"
      />

      <motion.div
        animate={{ y: [0, -26, 0] }}
        transition={{ duration: 8, repeat: Infinity }}
        style={{ x: parallax.x * 0.18, y: parallax.y * 0.3 }}
        className="absolute bottom-16 left-1/3 h-44 w-44 rounded-full bg-white/10 blur-3xl sm:h-64 sm:w-64"
      />

      <motion.div
        animate={{ x: [0, 18, 0], y: [0, 14, 0] }}
        transition={{ duration: 14, repeat: Infinity }}
        style={{ x: parallax.x * -0.6, y: parallax.y * -0.45 }}
        className="absolute left-1/2 top-[18%] h-36 w-36 -translate-x-1/2 rounded-full border border-white/8 bg-white/5 blur-2xl sm:h-52 sm:w-52"
      />

      <motion.div
        animate={{ rotate: [0, 8, 0] }}
        transition={{ duration: 16, repeat: Infinity }}
        style={{ x: parallax.x * 0.12, y: parallax.y * -0.12 }}
        className="absolute left-[18%] top-[12%] h-64 w-64 rounded-full border border-cyan-200/8 bg-cyan-200/5 blur-3xl sm:h-80 sm:w-80"
      />
    </div>
  );
}

function SectionHeader({ label, title, desc }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: -20 }}
      viewport={{ once: true, amount: 0.35 }}
      transition={{ duration: 0.6 }}
      className="mx-auto mb-6 max-w-3xl text-center sm:mb-8"
    >
      <div className="mb-4 inline-flex items-center rounded-full border border-white/12 bg-white/6 px-4 py-1.5 text-[10px] font-medium uppercase tracking-[0.24em] text-white/60 backdrop-blur-xl sm:text-[11px]">
        {label}
      </div>
      <h2 className="text-3xl font-semibold tracking-[-0.04em] text-white sm:text-4xl md:text-5xl">
        {title}
      </h2>
      <p className="mt-4 text-sm leading-7 text-white/60 md:mt-5 md:text-base">{desc}</p>
    </motion.div>
  );
}

function NavBar({ activeSection }) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const close = () => setMenuOpen(false);
    window.addEventListener("resize", close);
    return () => window.removeEventListener("resize", close);
  }, []);

  return (
    <div className="fixed inset-x-0 top-0 z-50 px-4 pt-4">
      <motion.div
        animate={{
          backgroundColor: scrolled ? "rgba(8, 12, 24, 0.78)" : "rgba(8, 12, 24, 0.38)",
          borderColor: scrolled ? "rgba(255,255,255,0.14)" : "rgba(255,255,255,0.08)",
          boxShadow: scrolled
            ? "0 20px 80px rgba(0,0,0,0.34)"
            : "0 14px 48px rgba(0,0,0,0.16)",
        }}
        className="mx-auto max-w-7xl rounded-[24px] border backdrop-blur-2xl"
      >
        <div className="flex items-center justify-between px-4 py-3 sm:px-5">
          <a href="#top" className="flex min-w-0 items-center gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl border border-white/15 bg-white text-slate-950 shadow-xl sm:h-11 sm:w-11">
              <Sparkles className="h-5 w-5" />
            </div>
            <div className="min-w-0">
              <div className="truncate text-sm font-semibold tracking-tight text-white">김용희 · Frontend Instructor</div>
              <div className="truncate text-xs text-white/45">18년차 퍼블리셔 · React · UI/UX</div>
            </div>
          </a>

          <div className="hidden items-center gap-2 md:flex">
            {navItems.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <div key={item.id} className="relative">
                  {isActive && (
                    <motion.span
                      layoutId="nav-pill"
                      className="absolute inset-0 rounded-xl border border-white/12 bg-white/10"
                      transition={{ type: "spring", stiffness: 280, damping: 26 }}
                    />
                  )}
                  <a
                    href={`#${item.id}`}
                    className={`relative z-10 inline-flex h-10 items-center justify-center rounded-xl px-4 text-sm transition ${
                      isActive ? "text-white" : "text-white/65 hover:text-white"
                    }`}
                  >
                    {item.label}
                  </a>
                </div>
              );
            })}
          </div>

          <div className="hidden md:block">
            <GlowButton className="px-5 py-2.5">제안서 느낌 보기</GlowButton>
          </div>

          <button
            type="button"
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/6 text-white md:hidden"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label="Toggle menu"
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        {menuOpen && (
          <div className="border-t border-white/10 px-4 py-4 md:hidden">
            <div className="flex flex-col gap-2 text-sm text-white/70">
              {navItems.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    onClick={() => setMenuOpen(false)}
                    className={`rounded-xl px-3 py-2 transition ${
                      isActive ? "bg-white/10 text-white" : "hover:bg-white/8"
                    }`}
                  >
                    {item.label}
                  </a>
                );
              })}
            </div>
            <GlowButton className="mt-4 w-full justify-center px-5 py-3">제안서 느낌 보기</GlowButton>
          </div>
        )}
      </motion.div>
    </div>
  );
}

function Hero({ resetKey }) {
  const { scrollYProgress } = useScroll();
  const heroY = useTransform(scrollYProgress, [0, 1], [0, -120]);
  const cardY = useTransform(scrollYProgress, [0, 1], [0, -60]);
  const badgeY = useTransform(scrollYProgress, [0, 1], [0, -30]);
  const previewScale = useTransform(scrollYProgress, [0, 0.35], [1, 0.965]);
    const glowShift = useTransform(scrollYProgress, [0, 0.35], [0, 24]);

  return (
    <section className="relative min-h-screen overflow-hidden px-4 pb-16 pt-28 sm:pt-32">
      <MeshBackground />
      <div className="mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-[1.08fr_0.92fr]">
        <motion.div key={resetKey} style={{ y: heroY }}>
          <motion.div
            style={{ y: badgeY }}
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="inline-flex items-center gap-2 rounded-full border border-white/12 bg-white/6 px-4 py-2 text-xs text-white/65 backdrop-blur-xl sm:text-sm"
          >
            <BadgeCheck className="h-4 w-4" />
            프론트엔드 강사 포지션 지원을 위한 포트폴리오
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 26 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.08 }}
            className="mt-6 text-4xl font-semibold leading-[0.98] tracking-[-0.06em] text-white sm:text-5xl md:mt-7 md:text-7xl xl:text-[88px]"
          >
            결과물로 증명하는
            <br className="hidden sm:block" />
            <span className="bg-[linear-gradient(135deg,#ffffff_0%,#c8f1ff_35%,#cbb7ff_70%,#ffffff_100%)] bg-clip-text text-transparent">
              프론트엔드 실무 중심 강의
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.16 }}
            className="mt-6 max-w-2xl text-sm leading-7 text-white/62 sm:text-base md:mt-7 md:text-lg md:leading-8"
          >
            18년 이상의 퍼블리싱 실무 경험을 바탕으로, 단순한 문법 전달이 아닌 실제 서비스에서 사용하는 UI 설계 방식과 구현 흐름을 중심으로 강의를 진행합니다. 수강생이 직접 결과물을 완성하며 실무 감각을 체득할 수 있도록 설계하는 것이 핵심입니다.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.24 }}
            className="mt-8 flex flex-col gap-3 sm:mt-9 sm:flex-row sm:flex-wrap"
          >
            <a href="#curriculum">
              <GlowButton className="px-6 py-3 sm:px-6">
                커리큘럼 보기
                <MoveRight className="ml-2 h-4 w-4" />
              </GlowButton>
            </a>
            <a href="#results">
              <GlowButton variant="outline" className="px-6 py-3">
                <Play className="mr-2 h-4 w-4" />
                결과물 예시 보기
              </GlowButton>
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.32 }}
            className="mt-10 grid max-w-2xl grid-cols-2 gap-3 sm:mt-12 sm:gap-4 md:grid-cols-4"
          >
            {[
              ["18+", "퍼블리싱 경력"],
              ["React", "실무 UI 구현"],
              ["Next.js", "현업 구조 이해"],
              ["Motion", "스크롤 인터랙션"],
            ].map(([num, label], index) => (
              <motion.div
                key={label}
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.38 + index * 0.06 }}
                className="rounded-[20px] border border-white/10 bg-white/6 p-4 shadow-[inset_0_1px_0_rgba(255,255,255,0.06)] backdrop-blur-xl sm:rounded-[22px]"
              >
                <div className="text-xl font-semibold tracking-tight text-white sm:text-2xl">{num}</div>
                <div className="mt-1 text-[11px] text-white/48 sm:text-xs">{label}</div>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>

        <motion.div
          style={{ y: cardY, scale: previewScale }}
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.85, delay: 0.18 }}
          className="relative"
        >
          <motion.div
            style={{ x: glowShift, y: glowShift }}
            className="absolute -inset-5 rounded-[28px] bg-[radial-gradient(circle_at_top_left,rgba(97,210,255,0.18),transparent_32%),radial-gradient(circle_at_bottom_right,rgba(174,120,255,0.18),transparent_28%)] blur-2xl sm:-inset-8 sm:rounded-[36px]"
          />

          <div className="relative overflow-hidden rounded-[28px] border border-white/10 bg-[linear-gradient(180deg,rgba(255,255,255,0.10),rgba(255,255,255,0.04))] shadow-[0_40px_120px_rgba(0,0,0,0.34)] backdrop-blur-2xl sm:rounded-[32px] before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-white/20 before:content-['']">
            <div className="flex items-center justify-between border-b border-white/10 px-5 py-4 sm:px-6 sm:py-5">
              <div className="flex items-center gap-2">
                <div className="h-3 w-3 rounded-full bg-white/70" />
                <div className="h-3 w-3 rounded-full bg-white/35" />
                <div className="h-3 w-3 rounded-full bg-white/20" />
              </div>
              <div className="hidden text-xs uppercase tracking-[0.24em] text-white/35 sm:block">Live preview style</div>
            </div>

            <div className="p-4 sm:p-6">
              <div className="rounded-[24px] border border-white/10 bg-slate-950/35 p-4 sm:rounded-[28px] sm:p-5">
                <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between sm:gap-4">
                  <div>
                    <div className="text-[11px] uppercase tracking-[0.2em] text-white/35 sm:text-xs">Instructor value</div>
                    <div className="mt-2 text-xl font-semibold tracking-tight text-white sm:text-2xl md:text-3xl">
                      실무형 UI를 수업 경쟁력으로
                    </div>
                  </div>
                  <div className="w-fit rounded-2xl border border-white/10 bg-white/6 px-3 py-2 text-xs text-white/60">
                    Premium visual
                  </div>
                </div>

                <div className="mt-6 grid gap-4 md:grid-cols-2">
                  <motion.div
                    whileHover={{ y: -4, scale: 1.01 }}
                    className="rounded-[22px] border border-cyan-200/10 bg-[linear-gradient(180deg,rgba(125,225,255,0.14),rgba(255,255,255,0.04))] p-4 sm:rounded-[24px]"
                  >
                    <PanelTop className="h-5 w-5 text-cyan-100" />
                    <div className="mt-5 text-lg font-medium text-white">High-end landing feel</div>
                    <p className="mt-2 text-sm leading-6 text-white/58">
                      최근 트렌드에 맞는 랜딩 스타일, 시각 계층, 여백 설계, 타이포그래피 흐름까지 함께 설명할 수 있습니다.
                    </p>
                  </motion.div>
                  <motion.div
                    whileHover={{ y: -4, scale: 1.01 }}
                    className="rounded-[22px] border border-white/10 bg-white/6 p-4 sm:rounded-[24px]"
                  >
                    <Sparkles className="h-5 w-5 text-white" />
                    <div className="mt-5 text-lg font-medium text-white">Interaction-forward section</div>
                    <p className="mt-2 text-sm leading-6 text-white/58">
                      카드 등장, 스크롤 리듬, 전환 속도처럼 수강생이 흥미를 느끼는 포인트를 결과물에 녹여낼 수 있습니다.
                    </p>
                  </motion.div>
                </div>

                <motion.div whileHover={{ y: -3 }} className="mt-5 rounded-[22px] border border-white/10 bg-white/5 p-4 sm:rounded-[24px]">
                  <div className="flex items-center justify-between gap-4">
                    <div>
                      <div className="text-sm font-medium text-white">수강생이 실제로 만들게 되는 결과물</div>
                      <div className="mt-1 text-xs text-white/52 sm:text-sm">랜딩 페이지 · 인터랙션 섹션 · 컴포넌트 UI</div>
                    </div>
                    <ArrowRight className="h-4 w-4 shrink-0 text-white/55" />
                  </div>
                  <div className="mt-4 h-28 rounded-[18px] bg-[linear-gradient(135deg,rgba(255,255,255,0.14),rgba(255,255,255,0.03))] p-3 sm:h-32 sm:rounded-[20px] sm:p-4">
                    <div className="grid h-full grid-cols-3 gap-2 sm:gap-3">
                      {[1, 2, 3].map((n) => (
                        <motion.div
                          key={n}
                          initial={{ opacity: 0, y: 18 }}
                          whileInView={{ opacity: 1, y: 0 }}
                          viewport={{ once: true }}
                          transition={{ delay: 0.12 * n }}
                          whileHover={{ scale: 1.03 }}
                          className="rounded-2xl border border-white/10 bg-white/8"
                        />
                      ))}
                    </div>
                  </div>                </motion.div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      <motion.a
        href="#showcase"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center text-white/45 sm:flex"
      >
        <span className="text-[11px] uppercase tracking-[0.26em]">Scroll down</span>
        <ChevronDown className="mt-2 h-5 w-5 animate-bounce" />
      </motion.a>
    </section>
  );
}

function ShowcaseSection() {
  return (
    <section id="showcase" className="scroll-mt-28 px-4 pt-12 pb-20 sm:scroll-mt-32 sm:pt-16 sm:pb-24">
      <SectionHeader
        label="Showcase"
        title="실제 서비스 수준의 UI/UX 방향을 반영했습니다"
        desc="단순한 CRUD 결과물이 아니라, 채용 담당자와 수강생 모두가 직관적으로 수준을 느낄 수 있는 모던 SaaS 스타일을 기준으로 구성했습니다. 타이포그래피, 시각 리듬, 카드 밀도, 반응형 여백까지 실무형 기준으로 설계했습니다."
      />

      <div className="mx-auto grid max-w-7xl gap-5 md:grid-cols-2 xl:grid-cols-4">
        {showcaseCards.map((card, index) => {
          const Icon = card.icon;
          return (
            <motion.div
              key={card.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.55, delay: index * 0.07 }}
            >
              <div className="group h-full overflow-hidden rounded-[26px] border-white/10 bg-white/6 shadow-[inset_0_1px_0_rgba(255,255,255,0.05)] backdrop-blur-xl transition duration-300 hover:-translate-y-1 hover:bg-white/10 sm:rounded-[28px]">
                <div className="relative p-5 sm:p-6">
                  <div className="absolute right-0 top-0 h-20 w-20 rounded-full bg-white/6 blur-2xl transition duration-300 group-hover:scale-125" />
                  <div className="relative flex h-14 w-14 items-center justify-center rounded-[18px] border border-white/10 bg-white text-slate-950 shadow-lg transition group-hover:scale-105 group-hover:rotate-3">
                    <Icon className="h-6 w-6" />
                  </div>
                  <h3 className="mt-6 text-xl font-semibold tracking-tight text-white">{card.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-white/58">{card.text}</p>
                  <div className="mt-6 flex items-center gap-2 text-sm text-white/45">
                    <span>디테일 포인트</span>
                    <span className="h-px flex-1 bg-white/10" />
                    <ArrowRight className="h-4 w-4" />
                  </div>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}

function CurriculumSection() {
  return (
    <section id="curriculum" className="scroll-mt-28 px-4 pt-12 pb-20 sm:scroll-mt-32 sm:pt-16 sm:pb-24">
      <SectionHeader
        label="Curriculum"
        title="초보부터 실무 결과물까지 이어지는 수업 구조"
        desc="초보자는 구조를 이해하고, 경험자는 완성도를 끌어올릴 수 있도록 하나의 제품을 완성해가는 흐름으로 구성했습니다."
      />

      <div className="mx-auto flex max-w-6xl flex-col gap-8 sm:gap-10">
        {curriculum.map((item, index) => (
          <motion.div
            key={item.step}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false }}
            transition={{ duration: 0.6, delay: index * 0.1 }}
            className="group relative"
          >
            {index !== curriculum.length - 1 && (
              <div className="absolute left-5 top-16 hidden h-[calc(100%+1.5rem)] w-px bg-gradient-to-b from-white/20 via-cyan-200/20 to-transparent sm:left-6 sm:top-20 sm:block sm:h-[calc(100%+2rem)]" />
            )}

            <div className="flex items-start gap-4 sm:gap-6">
              <motion.div
                whileHover={{ scale: 1.06 }}
                className="relative z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-white text-sm font-semibold text-black shadow-xl sm:h-12 sm:w-12 sm:text-base"
              >
                {item.step}
              </motion.div>

              <div className="flex-1 rounded-[24px] border border-white/10 bg-white/5 p-5 backdrop-blur-xl transition duration-300 group-hover:bg-white/10 group-hover:shadow-[0_20px_60px_rgba(0,0,0,0.18)] sm:rounded-[28px] sm:p-6">
                <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                  <div>
                    <div className="text-[11px] uppercase tracking-[0.22em] text-white/40 sm:text-xs">
                      {item.subtitle}
                    </div>
                    <h3 className="mt-2 text-xl font-semibold tracking-tight text-white sm:text-2xl">
                      {item.title}
                    </h3>
                  </div>
                  <div className="hidden rounded-full border border-white/10 bg-white/6 px-3 py-1 text-[11px] text-white/55 sm:block">
                    Step {item.step}
                  </div>
                </div>

                <div className="mt-4 flex flex-wrap gap-2">
                  {item.bullets.map((bullet) => (
                    <span
                      key={bullet}
                      className="rounded-full border border-white/10 bg-white/10 px-3 py-1.5 text-[11px] text-white/70 transition hover:bg-white/14 sm:text-xs"
                    >
                      {bullet}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

function ResultsSection() {
  const items = useMemo(() => results.map((text, i) => ({ id: i + 1, text })), []);

  return (
    <section id="results" className="scroll-mt-28 px-4 py-20 sm:scroll-mt-32 sm:py-24">
      <div className="mx-auto max-w-7xl overflow-hidden rounded-[28px] border border-white/10 bg-[linear-gradient(180deg,rgba(255,255,255,0.08),rgba(255,255,255,0.03))] p-6 shadow-[0_40px_120px_rgba(0,0,0,0.24)] backdrop-blur-2xl sm:rounded-[36px] sm:p-8 md:p-12">
        <div className="grid items-center gap-10 lg:grid-cols-[0.94fr_1.06fr]">
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center rounded-full border border-white/12 bg-white/6 px-4 py-1.5 text-[10px] uppercase tracking-[0.22em] text-white/58 sm:text-[11px]">
              Outcome design
            </div>
            <h2 className="mt-5 text-3xl font-semibold tracking-[-0.04em] text-white sm:text-4xl md:text-5xl">
              좋은 강의는 설명에서 끝나지 않고
              <br />
              결과물로 완성되어야 합니다
            </h2>
            <p className="mt-5 max-w-xl text-sm leading-7 text-white/60 md:text-base">
              교육기관 입장에서는 강사가 무엇을 설명할 수 있는지보다, 어떤 수준의 결과물을 학생에게 끌어낼 수 있는지가 더 중요합니다. 이 섹션은 수강생이 최종적으로 가져가게 될 역량과 결과물의 수준을 한눈에 보여주기 위한 구성입니다.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <GlowButton className="px-6 py-3">강의 경쟁력 강조</GlowButton>
              <GlowButton variant="outline" className="px-6 py-3">실무 결과물 강조</GlowButton>
            </div>
          </motion.div>

          <div className="grid gap-4">
            {items.map((item, index) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.35 }}
                transition={{ duration: 0.5, delay: index * 0.08 }}
                whileHover={{ y: -3 }}
                className="rounded-[22px] border border-white/10 bg-slate-950/28 px-4 py-4 backdrop-blur-xl transition sm:rounded-[24px] sm:px-5 sm:py-5"
              >
                <div className="flex items-center gap-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-white text-sm font-semibold text-slate-950 shadow-lg sm:h-11 sm:w-11">
                    0{item.id}
                  </div>
                  <div className="text-sm font-medium tracking-tight text-white sm:text-base md:text-lg">{item.text}</div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="px-4 pb-10 pt-4">
      <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-4 rounded-[24px] border border-white/10 bg-white/6 px-5 py-5 text-sm text-white/48 backdrop-blur-xl sm:rounded-[28px] sm:px-6 sm:py-6 md:flex-row md:items-center md:text-left">
        <div>
          <div className="font-medium tracking-tight text-white/76">김용희 · Frontend Instructor Portfolio</div>
          <div className="mt-1">React · Publishing · Interaction · Modern visual direction</div>
        </div>
        <div className="max-w-xl text-white/42">
          프론트엔드 강사로서의 실무 역량과 결과물 중심 교육 방향을 보여주기 위한 포트폴리오입니다.
        </div>
      </div>
    </footer>
  );
}

function InstructorSection() {
  return (
    <section className="px-4 py-20 sm:py-24">
      <div className="mx-auto max-w-6xl rounded-[28px] border border-white/10 bg-white/5 p-6 backdrop-blur-xl sm:p-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false }}
          transition={{ duration: 0.6 }}
          className="grid gap-8 md:grid-cols-2"
        >
          <div>
            <h2 className="text-3xl font-semibold text-white md:text-4xl">
              18년 실무 경험을 기반으로 가르치는 프론트엔드 강사
            </h2>
            <p className="mt-4 text-sm leading-7 text-white/60 md:text-base">
              실제 프로젝트 경험을 기반으로, UI 설계 방식과 컴포넌트 구조를 실무 기준으로 설명합니다. 수강생이 단순히 코드를 따라치는 것이 아니라, 결과물을 완성하며 이해할 수 있도록 강의를 구성합니다.
            </p>
          </div>

          <div className="grid gap-4">
            {[
              "18년 이상 웹 퍼블리싱 실무 경험",
              "React · Next.js 기반 실무 UI 구현",
              "스크롤/호버 중심 인터랙션 설계",
              "반응형 웹 구조 및 컴포넌트 분리",
            ].map((item, index) => (
              <motion.div
                key={item}
                initial={{ opacity: 0, x: 18 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: false }}
                transition={{ duration: 0.45, delay: index * 0.06 }}
                className="rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white/70 transition hover:bg-white/8"
              >
                {item}
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export default function ShowcaseSite() {
  const [activeSection, setActiveSection] = useState("showcase");
  const isAutoScrollingRef = useRef(false);
  const autoScrollTimerRef = useRef(null);
  const [heroResetKey, setHeroResetKey] = useState(0);

  useEffect(() => {
    const sections = ["showcase", "curriculum", "results"];

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (!isAutoScrollingRef.current && visible[0]?.target?.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: "-25% 0px -45% 0px",
        threshold: [0.2, 0.35, 0.55],
      }
    );

    sections.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const handleClick = (e) => {
      const link = e.target.closest('a[href^="#"]');
      if (!link) return;

      const id = link.getAttribute("href");

      if (id === "#top") {
        e.preventDefault();
        window.scrollTo({ top: 0, behavior: "smooth" });
        setActiveSection("showcase");
        setHeroResetKey((k) => k + 1);
        return;
      }

      if (!id || id === "#") return;

      const el = document.querySelector(id);
      if (!el) return;

      e.preventDefault();
      const targetId = id.replace("#", "");
      setActiveSection(targetId);

      isAutoScrollingRef.current = true;
      if (autoScrollTimerRef.current) {
        window.clearTimeout(autoScrollTimerRef.current);
      }

      el.scrollIntoView({ behavior: "smooth", block: "start" });

      autoScrollTimerRef.current = window.setTimeout(() => {
        isAutoScrollingRef.current = false;
      }, 900);
    };

    document.addEventListener("click", handleClick);

    return () => {
      document.removeEventListener("click", handleClick);
      if (autoScrollTimerRef.current) {
        window.clearTimeout(autoScrollTimerRef.current);
      }
    };
  }, []);

  return (
    <>
      <div id="top" className="min-h-screen overflow-x-hidden bg-[#070b16] text-white">
        <NavBar activeSection={activeSection} />
        <Hero resetKey={heroResetKey} />
        <ShowcaseSection />
        <InstructorSection />
        <CurriculumSection />
        <ResultsSection />
        <Footer />
      </div>

      <button
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        className="fixed bottom-6 right-6 z-50 rounded-full border border-white/10 bg-white/10 px-4 py-3 text-sm text-white backdrop-blur hover:bg-white/20"
      >
        ↑ Top
      </button>
    </>
  );
}
