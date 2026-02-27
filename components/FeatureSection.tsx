"use client";

import { motion, Variants } from "framer-motion";
import { Swords, TrendingUp, UserCheck } from "lucide-react";

const features = [
  {
    icon: Swords,
    title: "목표가 아닌 '퀘스트'",
    description:
      "거창한 목표 대신, 당장 해낼 수 있는 작은 단위의 퀘스트부터. 게임처럼 하나씩 클리어하며 성취감을 쌓아가세요.",
    gradient: "from-orange-400 to-rose-400",
    bgLight: "bg-orange-50",
  },
  {
    icon: TrendingUp,
    title: "성장이 보이는 '경험치'",
    description:
      "완료할 때마다 오르는 실행력 점수와 EXP. 눈에 보이는 성장이 당신의 동기를 불태웁니다.",
    gradient: "from-emerald-400 to-teal-400",
    bgLight: "bg-emerald-50",
  },
  {
    icon: UserCheck,
    title: "나의 퀘스트를 인증받기",
    description:
      "나의 퀘스트를 다른 사용자들에게 인증받고, 경험치를 쌓아나가세요.",
    gradient: "from-violet-400 to-purple-400",
    bgLight: "bg-violet-50",
  },
];

const containerVariants: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.15,
    },
  },
};

const cardVariants: Variants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" },
  },
};

export default function FeatureSection() {
  return (
    <section id="features" className="relative py-24 sm:py-32">
      {/* Decorative bg */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute top-0 left-1/2 h-[600px] w-[600px] -translate-x-1/2 rounded-full bg-brand-light/30 blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-7xl px-6">
        {/* Title */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="mb-16 text-center"
        >
          <span className="inline-block rounded-full bg-brand-light px-4 py-1.5 text-sm font-semibold text-brand-dark">
            ✨ 핵심 기능
          </span>
          <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl lg:text-5xl">
            왜{" "}
            <span className="bg-gradient-to-r from-brand to-accent bg-clip-text text-transparent">
              GoalWith
            </span>
            를 선택해야 할까요?
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-base text-foreground/50 sm:text-lg">
            세 가지 핵심 기능으로 당신의 목표 달성 여정을 완전히 바꿔드립니다.
          </p>
        </motion.div>

        {/* Cards */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="grid gap-6 sm:gap-8 lg:grid-cols-3"
        >
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <motion.div
                key={index}
                variants={cardVariants}
                whileHover={{ y: -8, transition: { duration: 0.3 } }}
                className="group relative overflow-hidden rounded-3xl border border-foreground/5 bg-white p-8 shadow-sm transition-shadow hover:shadow-xl sm:p-10"
              >
                {/* Gradient accent top bar */}
                <div
                  className={`absolute inset-x-0 top-0 h-1 bg-gradient-to-r ${feature.gradient}`}
                />

                {/* Icon */}
                <div
                  className={`mb-6 inline-flex h-14 w-14 items-center justify-center rounded-2xl ${feature.bgLight}`}
                >
                  <Icon
                    size={28}
                    className="text-foreground/70 transition-colors group-hover:text-brand"
                  />
                </div>

                {/* Text */}
                <h3 className="mb-3 text-xl font-bold text-foreground">
                  {feature.title}
                </h3>
                <p className="text-sm leading-relaxed text-foreground/55">
                  {feature.description}
                </p>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
