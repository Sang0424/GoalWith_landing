"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Apple, PlayCircle, Menu, X } from "lucide-react";
import Image from "next/image";
import logo from "../public/Logo.png";

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollTo = (id: string) => {
    setMobileOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? "bg-white/80 backdrop-blur-md shadow-sm" : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        {/* Logo */}
        <a href="/" className="flex items-center gap-2">
          <Image src={logo} alt="Logo" width={32} height={32} />
          <span className="text-xl font-extrabold tracking-tight text-brand">
            GoalWith
          </span>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-8 md:flex">
          <button
            onClick={() => scrollTo("features")}
            className="text-sm font-medium text-foreground/70 transition-colors hover:text-brand cursor-pointer"
          >
            기능 소개
          </button>
          <button
            onClick={() => scrollTo("pico-story")}
            className="text-sm font-medium text-foreground/70 transition-colors hover:text-brand cursor-pointer"
          >
            피코 이야기
          </button>
        </nav>

        {/* Desktop CTA */}
        <div className="hidden items-center gap-3 md:flex">
          <motion.a
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            href="https://apps.apple.com/kr/app/goalwith-%EC%B7%A8%EC%A4%80%EC%83%9D-%EB%AA%A9%ED%91%9C-%EB%A3%A8%ED%8B%B4-%EC%B1%8C%EB%A6%B0%EC%A7%80-%EC%9D%B8%EC%A6%9D-%EA%B2%8C%EC%9E%84/id6756700186"
            className="inline-flex items-center gap-2 rounded-full bg-foreground px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-brand-dark"
          >
            <Apple size={16} />
            App Store
          </motion.a>
          <motion.a
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            href="https://play.google.com/store/apps/details?id=com.goalwith"
            className="inline-flex items-center gap-2 rounded-full border-2 border-foreground px-5 py-2.5 text-sm font-semibold text-foreground transition-colors hover:bg-foreground hover:text-white"
          >
            <PlayCircle size={16} />
            Google Play
          </motion.a>
        </div>

        {/* Mobile Hamburger */}
        <button
          className="text-foreground md:hidden cursor-pointer"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="메뉴 열기"
        >
          {mobileOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden bg-white/95 backdrop-blur-md md:hidden"
          >
            <div className="flex flex-col gap-4 px-6 py-6">
              <button
                onClick={() => scrollTo("features")}
                className="text-left text-base font-medium text-foreground/80 hover:text-brand cursor-pointer"
              >
                기능 소개
              </button>
              <button
                onClick={() => scrollTo("pico-story")}
                className="text-left text-base font-medium text-foreground/80 hover:text-brand cursor-pointer"
              >
                피코 이야기
              </button>
              <div className="flex flex-col gap-3 pt-2">
                <a
                  href="https://apps.apple.com/kr/app/goalwith-%EC%B7%A8%EC%A4%80%EC%83%9D-%EB%AA%A9%ED%91%9C-%EB%A3%A8%ED%8B%B4-%EC%B1%8C%EB%A6%B0%EC%A7%80-%EC%9D%B8%EC%A6%9D-%EA%B2%8C%EC%9E%84/id6756700186"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-foreground px-5 py-3 text-sm font-semibold text-white"
                >
                  <Apple size={16} />
                  App Store
                </a>
                <a
                  href="https://play.google.com/store/apps/details?id=com.goalwith"
                  className="inline-flex items-center justify-center gap-2 rounded-full border-2 border-foreground px-5 py-3 text-sm font-semibold text-foreground"
                >
                  <PlayCircle size={16} />
                  Google Play
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
