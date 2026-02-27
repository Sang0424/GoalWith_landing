"use client";

import { motion } from "framer-motion";
import { Apple, PlayCircle } from "lucide-react";
import Image from "next/image";
import picoHello from "../public/pico_hello_nobackground.png";

export default function HeroSection() {
  return (
    <section className="relative min-h-screen overflow-hidden pt-20">
      {/* Background decorative gradient */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 h-[500px] w-[500px] rounded-full bg-accent-light/60 blur-3xl" />
        <div className="absolute -bottom-20 -left-20 h-[400px] w-[400px] rounded-full bg-brand-light/40 blur-3xl" />
      </div>

      <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-6 py-16 lg:grid-cols-2 lg:gap-16 lg:py-24">
        {/* Left: Text */}
        <div className="flex flex-col items-center text-center lg:items-start lg:text-left">
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <span className="inline-block rounded-full bg-accent-light px-4 py-1.5 text-sm font-semibold text-brand-dark">
              🎯 지루했던 오늘 하루, 통쾌한 퀘스트가 되다!
            </span>
          </motion.div>

          {/* H1 */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="mt-6 text-4xl font-extrabold leading-tight tracking-tight text-foreground sm:text-5xl lg:text-6xl"
          >
            목표 달성,
            <br />
            이제 게임처럼
            <br />
            <span className="bg-gradient-to-r from-brand to-accent bg-clip-text text-transparent">
              즐겨보세요
            </span>
          </motion.h1>

          {/* Description */}
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="mt-6 max-w-md text-base leading-relaxed text-foreground/60 sm:text-lg"
          >
            매일 실패하는 투두리스트는 이제 그만.
            <br className="hidden sm:block" />
            마스코트 피코와 함께 경험치를 쌓고 레벨업하세요.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.45 }}
            className="mt-8 flex flex-wrap items-center gap-4"
          >
            <motion.a
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.95 }}
              href="https://apps.apple.com/kr/app/goalwith-%EC%B7%A8%EC%A4%80%EC%83%9D-%EB%AA%A9%ED%91%9C-%EB%A3%A8%ED%8B%B4-%EC%B1%8C%EB%A6%B0%EC%A7%80-%EC%9D%B8%EC%A6%9D-%EA%B2%8C%EC%9E%84/id6756700186"
              className="inline-flex items-center gap-2.5 rounded-full bg-foreground px-7 py-3.5 text-sm font-bold text-white shadow-lg shadow-foreground/20 transition-colors hover:bg-brand-dark"
            >
              <Apple size={20} />
              App Store
            </motion.a>
            <motion.a
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.95 }}
              href="https://play.google.com/store/apps/details?id=com.goalwith"
              className="inline-flex items-center gap-2.5 rounded-full border-2 border-foreground/20 bg-white px-7 py-3.5 text-sm font-bold text-foreground shadow-lg shadow-foreground/5 transition-colors hover:border-brand hover:text-brand"
            >
              <PlayCircle size={20} />
              Google Play
            </motion.a>
          </motion.div>
        </div>

        {/* Right: Visual */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="relative flex items-center justify-center"
        >
          {/* Phone Mockup Placeholder */}
          <div className="relative flex flex-col items-center justify-center gap-8 sm:flex-row sm:gap-4 lg:gap-8">
            <div className="relative h-[380px] w-[190px] overflow-hidden rounded-[2rem] border-[6px] border-foreground/10 bg-white shadow-2xl transition-all duration-500 hover:-translate-y-2 sm:h-[480px] sm:w-[240px] lg:h-[540px] lg:w-[270px]">
              <Image
                src="/Home.png"
                alt="Phone Mockup 1"
                fill
                className="object-cover"
              />
            </div>
            <div className="relative h-[380px] w-[190px] overflow-hidden rounded-[2rem] border-[6px] border-foreground/10 bg-white shadow-2xl transition-all duration-500 hover:-translate-y-2 sm:mt-12 sm:h-[480px] sm:w-[240px] lg:h-[540px] lg:w-[270px]">
              <Image
                src="/Verification.png"
                alt="Phone Mockup 2"
                fill
                className="object-cover"
              />
            </div>

            {/* Floating Pico mascot placeholder */}
            <div className="absolute -bottom-6 -right-6 z-20 sm:-right-10">
              <motion.div
                animate={{
                  y: [0, -10, 0],
                  rotate: [0, 5, -5, 0],
                }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="flex h-20 w-20 items-center justify-center rounded-full bg-white shadow-xl sm:h-24 sm:w-24"
              >
                <Image
                  src={picoHello}
                  alt="Pico Hello"
                  width={100}
                  height={100}
                  className="p-2"
                />
              </motion.div>
            </div>
          </div>
          {/* Decorative floating badges */}
          <motion.div
            animate={{ y: [0, -8, 0] }}
            transition={{
              duration: 2.5,
              repeat: Infinity,
              ease: "easeInOut",
              delay: 0.5,
            }}
            className="absolute -left-6 top-16 rounded-2xl bg-white px-4 py-2.5 shadow-lg sm:-left-10"
          >
            <div className="flex items-center gap-2">
              <span className="text-lg">⚡</span>
              <div>
                <p className="text-xs font-bold text-foreground">+50 EXP</p>
                <p className="text-[10px] text-foreground/50">퀘스트 완료!</p>
              </div>
            </div>
          </motion.div>

          <motion.div
            animate={{ y: [0, -6, 0] }}
            transition={{
              duration: 3,
              repeat: Infinity,
              ease: "easeInOut",
              delay: 1,
            }}
            className="absolute -left-4 top-32 rounded-2xl bg-white px-4 py-2.5 shadow-lg sm:-left-8"
          >
            <div className="flex items-center gap-2">
              <span className="text-lg">🔥</span>
              <div>
                <p className="text-xs font-bold text-foreground">Level Up!</p>
                <p className="text-[10px] text-foreground/50">Lv.12 달성</p>
              </div>
            </div>
          </motion.div>

          <motion.div
            animate={{ y: [10, -8, 10] }}
            transition={{
              duration: 2.5,
              repeat: Infinity,
              ease: "easeInOut",
              delay: 0.5,
            }}
            className="absolute -right-6 top-16 rounded-2xl bg-white px-4 py-2.5 shadow-lg sm:-right-10"
          >
            <div className="flex items-center gap-2">
              <span className="text-lg"> 📸</span>
              <div>
                <p className="text-xs font-bold text-foreground">인증 완료!</p>
                <p className="text-[10px] text-foreground/50">인증 완료!</p>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
