import { Instagram, Mail, ExternalLink } from "lucide-react";
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-400">
      <div className="mx-auto max-w-7xl px-6 py-12 sm:py-16">
        <div className="flex flex-col gap-8 sm:flex-row sm:items-start sm:justify-between">
          {/* Left: Logo & Copyright */}
          <div className="flex flex-col gap-3">
            <span className="text-xl font-extrabold tracking-tight text-white">
              GoalWith
            </span>
            <p className="text-sm text-gray-500">
              목표 달성을 게임처럼 즐겁게.
            </p>
            <p className="text-sm text-gray-500">이메일: lyc2004y@gmail.com</p>
            <p className="text-xs text-gray-600">
              © 2026 GoalWith. All rights reserved.
            </p>
          </div>

          {/* Right: Links & Social */}
          <div className="flex flex-col gap-6 sm:items-end">
            {/* Legal Links */}
            <div className="flex flex-wrap gap-6 text-sm">
              <Link
                href="/terms"
                className="transition-colors hover:text-white"
              >
                이용약관
              </Link>
              <Link
                href="/privacy"
                className="transition-colors hover:text-white"
              >
                개인정보처리방침
              </Link>
            </div>

            {/* Social & Contact */}
            <div className="flex items-center gap-4">
              <a
                href="https://www.instagram.com/goalwith_official/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="flex h-10 w-10 items-center justify-center rounded-full bg-gray-800 transition-colors hover:bg-gray-700 hover:text-white"
              >
                <Instagram size={18} />
              </a>
              <a
                href="mailto:lyc2004y@gmail.com"
                aria-label="이메일 문의"
                className="flex h-10 w-10 items-center justify-center rounded-full bg-gray-800 transition-colors hover:bg-gray-700 hover:text-white"
              >
                <Mail size={18} />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom divider */}
        <div className="mt-10 border-t border-gray-800 pt-6 text-center">
          <p className="text-xs text-gray-600">
            GoalWith는 더 나은 내일을 위한 당신의 여정을 응원합니다 💪
          </p>
        </div>
      </div>
    </footer>
  );
}
