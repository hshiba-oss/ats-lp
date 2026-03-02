"use client";

import { useState } from "react";

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white/90 backdrop-blur-md border-b border-gray-100">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
        <a href="#" className="text-xl font-bold text-primary tracking-tight">
          Opinio <span className="text-secondary">ATS</span>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8">
          <a
            href="#benefits"
            className="text-sm text-gray-600 hover:text-primary transition"
          >
            ベネフィット
          </a>
          <a
            href="#story"
            className="text-sm text-gray-600 hover:text-primary transition"
          >
            活用イメージ
          </a>
          <a
            href="#voices"
            className="text-sm text-gray-600 hover:text-primary transition"
          >
            導入者の声
          </a>
          <a
            href="#flow"
            className="text-sm text-gray-600 hover:text-primary transition"
          >
            導入の流れ
          </a>
          <a
            href="#faq"
            className="text-sm text-gray-600 hover:text-primary transition"
          >
            FAQ
          </a>
          <a
            href="#contact"
            className="inline-flex items-center px-5 py-2 bg-accent text-white text-sm font-medium rounded-lg hover:bg-accent-light transition"
          >
            資料請求
          </a>
        </nav>

        {/* Mobile Hamburger */}
        <button
          className="md:hidden p-2"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="メニュー"
        >
          <svg
            className="w-6 h-6 text-primary"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            {menuOpen ? (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M6 18L18 6M6 6l12 12"
              />
            ) : (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4 6h16M4 12h16M4 18h16"
              />
            )}
          </svg>
        </button>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="md:hidden bg-white border-t border-gray-100 px-4 py-4 space-y-3">
          <a
            href="#benefits"
            className="block text-sm text-gray-600"
            onClick={() => setMenuOpen(false)}
          >
            ベネフィット
          </a>
          <a
            href="#story"
            className="block text-sm text-gray-600"
            onClick={() => setMenuOpen(false)}
          >
            活用イメージ
          </a>
          <a
            href="#voices"
            className="block text-sm text-gray-600"
            onClick={() => setMenuOpen(false)}
          >
            導入者の声
          </a>
          <a
            href="#flow"
            className="block text-sm text-gray-600"
            onClick={() => setMenuOpen(false)}
          >
            導入の流れ
          </a>
          <a
            href="#faq"
            className="block text-sm text-gray-600"
            onClick={() => setMenuOpen(false)}
          >
            FAQ
          </a>
          <a
            href="#contact"
            className="block text-center px-5 py-2 bg-accent text-white text-sm font-medium rounded-lg"
            onClick={() => setMenuOpen(false)}
          >
            資料請求
          </a>
        </div>
      )}
    </header>
  );
}
