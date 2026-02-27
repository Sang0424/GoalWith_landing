"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import picoHello from "../public/pico_hello_nobackground.png";

export default function PicoStorySection() {
  return (
    <section
      id="pico-story"
      className="relative overflow-hidden py-24 sm:py-32"
      style={{ backgroundColor: "#F5F0EB" }}
    >
      {/* Decorative shapes */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -top-20 -left-20 h-[300px] w-[300px] rounded-full bg-accent-light/50 blur-3xl" />
        <div className="absolute -bottom-20 -right-20 h-[300px] w-[300px] rounded-full bg-brand-light/50 blur-3xl" />
      </div>

      <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-6 lg:grid-cols-2 lg:gap-16">
        {/* Left: Pico Visual */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7 }}
          className="flex items-center justify-center"
        >
          <motion.div
            animate={{
              y: [0, -12, 0],
            }}
            transition={{
              duration: 3.5,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="relative"
          >
            {/* Pico character placeholder — replace with Lottie */}
            <div className="flex h-64 w-64 items-center justify-center rounded-full bg-white shadow-2xl sm:h-80 sm:w-80">
              {/* <Lottie animationData={picoWaveData} loop /> */}
              <Image
                src={picoHello}
                alt="Pico Hello"
                width={200}
                height={200}
              />
            </div>

            {/* Decorative sparkles */}
            <motion.div
              animate={{ scale: [1, 1.3, 1], opacity: [0.5, 1, 0.5] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="absolute -top-4 -right-4 text-3xl"
            >
              ✨
            </motion.div>
            <motion.div
              animate={{ scale: [1, 1.2, 1], opacity: [0.6, 1, 0.6] }}
              transition={{ duration: 2.5, repeat: Infinity, delay: 0.5 }}
              className="absolute -bottom-2 -left-6 text-2xl"
            >
              💫
            </motion.div>
          </motion.div>
        </motion.div>

        {/* Right: Text */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7, delay: 0.15 }}
          className="flex flex-col items-center text-center lg:items-start lg:text-left"
        >
          <span className="inline-block rounded-full bg-white px-4 py-1.5 text-sm font-semibold text-brand-dark shadow-sm">
            피코 소개
          </span>

          <h2 className="mt-6 text-3xl font-extrabold leading-tight tracking-tight text-foreground sm:text-4xl lg:text-5xl">
            여러분의 가장 든든한
            <br />
            페이스메이커,{" "}
            <span className="bg-gradient-to-r from-brand to-accent bg-clip-text text-transparent">
              피코!
            </span>{" "}
          </h2>

          {/* Speech Bubble */}
          <div className="relative mt-8 max-w-lg">
            <div className="rounded-3xl rounded-bl-lg bg-white px-8 py-6 shadow-lg">
              <p className="text-base leading-relaxed text-foreground sm:text-lg">
                가끔은 침대의 유혹에 빠지고 싶지만, 여러분이 퀘스트를 깰 때마다
                저도 힘이 솟는답니다! 🔥
                <br />
                <br />
                혼자 하면 외로운 목표 달성,
                <br />
                이제 저랑 같이{" "}
                <span className="font-bold text-brand">신나게 달려볼까요?</span>
              </p>
            </div>
            {/* Speech bubble tail */}
            <div className="ml-8 h-0 w-0 border-l-[16px] border-t-[16px] border-l-transparent border-t-white" />
          </div>

          {/* Stats */}
          <div className="mt-8 flex flex-wrap gap-6">
            <div className="text-center">
              <p className="text-2xl font-extrabold text-brand sm:text-3xl">
                24/7
              </p>
              <p className="mt-1 text-xs text-foreground/50">항상 함께</p>
            </div>
            <div className="text-center">
              <p className="text-2xl font-extrabold text-brand sm:text-3xl">
                ♾️
              </p>
              <p className="mt-1 text-xs text-foreground/50">무한 응원</p>
            </div>
            <div className="text-center">
              <p className="text-2xl font-extrabold text-brand sm:text-3xl">
                100%
              </p>
              <p className="mt-1 text-xs text-foreground/50">든든한 파트너</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
