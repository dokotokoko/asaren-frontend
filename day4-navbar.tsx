// ========================================
// Day 4: ナビゲーションバー
// 学ぶこと: 横並び、レスポンシブ、flexbox
// ========================================

import { useState } from "react";

// --- シンプルなNavbar ---
function SimpleNavbar() {
  return (
    <nav className="border-b border-zinc-200 bg-white">
      <div className="max-w-6xl mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* ロゴ */}
          <a href="#" className="text-xl font-bold text-zinc-900">
            Logo
          </a>

          {/* ナビリンク */}
          <div className="flex items-center gap-8">
            <a
              href="#"
              className="text-sm font-medium text-zinc-600 hover:text-zinc-900 transition-colors"
            >
              ホーム
            </a>
            <a
              href="#"
              className="text-sm font-medium text-zinc-600 hover:text-zinc-900 transition-colors"
            >
              機能
            </a>
            <a
              href="#"
              className="text-sm font-medium text-zinc-600 hover:text-zinc-900 transition-colors"
            >
              料金
            </a>
            <a
              href="#"
              className="text-sm font-medium text-zinc-600 hover:text-zinc-900 transition-colors"
            >
              お問い合わせ
            </a>
          </div>

          {/* CTA */}
          <button className="px-4 py-2 text-sm font-medium rounded-md bg-zinc-900 text-white hover:bg-zinc-700 transition-colors">
            始める
          </button>
        </div>
      </div>
    </nav>
  );
}

// --- アクティブ状態付きNavbar ---
function NavbarWithActive({ currentPath = "/" }) {
  const links = [
    { href: "/", label: "ホーム" },
    { href: "/features", label: "機能" },
    { href: "/pricing", label: "料金" },
    { href: "/about", label: "会社概要" },
  ];

  return (
    <nav className="border-b border-zinc-200 bg-white">
      <div className="max-w-6xl mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          <a href="#" className="text-xl font-bold text-zinc-900">
            Logo
          </a>

          <div className="flex items-center gap-1">
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className={`
                  px-3 py-2 rounded-md text-sm font-medium transition-colors
                  ${
                    currentPath === link.href
                      ? "bg-zinc-100 text-zinc-900"
                      : "text-zinc-600 hover:text-zinc-900 hover:bg-zinc-50"
                  }
                `}
              >
                {link.label}
              </a>
            ))}
          </div>

          <button className="px-4 py-2 text-sm font-medium rounded-md bg-zinc-900 text-white hover:bg-zinc-700 transition-colors">
            ログイン
          </button>
        </div>
      </div>
    </nav>
  );
}

// --- レスポンシブNavbar（モバイルメニュー付き） ---
function ResponsiveNavbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="border-b border-zinc-200 bg-white">
      <div className="max-w-6xl mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* ロゴ */}
          <a href="#" className="text-xl font-bold text-zinc-900">
            Logo
          </a>

          {/* デスクトップメニュー */}
          <div className="hidden md:flex items-center gap-8">
            <a href="#" className="text-sm font-medium text-zinc-600 hover:text-zinc-900 transition-colors">
              ホーム
            </a>
            <a href="#" className="text-sm font-medium text-zinc-600 hover:text-zinc-900 transition-colors">
              機能
            </a>
            <a href="#" className="text-sm font-medium text-zinc-600 hover:text-zinc-900 transition-colors">
              料金
            </a>
          </div>

          {/* デスクトップCTA */}
          <button className="hidden md:block px-4 py-2 text-sm font-medium rounded-md bg-zinc-900 text-white hover:bg-zinc-700 transition-colors">
            始める
          </button>

          {/* モバイルハンバーガー */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-2 rounded-md text-zinc-600 hover:bg-zinc-100 transition-colors"
          >
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              {isOpen ? (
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

        {/* モバイルメニュー */}
        {isOpen && (
          <div className="md:hidden py-4 border-t border-zinc-100">
            <div className="flex flex-col gap-2">
              <a href="#" className="px-3 py-2 rounded-md text-sm font-medium text-zinc-600 hover:bg-zinc-50">
                ホーム
              </a>
              <a href="#" className="px-3 py-2 rounded-md text-sm font-medium text-zinc-600 hover:bg-zinc-50">
                機能
              </a>
              <a href="#" className="px-3 py-2 rounded-md text-sm font-medium text-zinc-600 hover:bg-zinc-50">
                料金
              </a>
              <button className="mt-2 w-full px-4 py-2 text-sm font-medium rounded-md bg-zinc-900 text-white hover:bg-zinc-700 transition-colors">
                始める
              </button>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}

// --- 透明背景Navbar ---
function TransparentNavbar() {
  return (
    <nav className="absolute top-0 left-0 right-0 z-50">
      <div className="max-w-6xl mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          <a href="#" className="text-xl font-bold text-white">
            Logo
          </a>

          <div className="flex items-center gap-8">
            <a href="#" className="text-sm font-medium text-white/80 hover:text-white transition-colors">
              ホーム
            </a>
            <a href="#" className="text-sm font-medium text-white/80 hover:text-white transition-colors">
              機能
            </a>
            <a href="#" className="text-sm font-medium text-white/80 hover:text-white transition-colors">
              料金
            </a>
          </div>

          <button className="px-4 py-2 text-sm font-medium rounded-md bg-white text-zinc-900 hover:bg-zinc-100 transition-colors">
            始める
          </button>
        </div>
      </div>
    </nav>
  );
}

// --- 使用例 ---
export default function Day4NavbarShowcase() {
  return (
    <div className="min-h-screen bg-zinc-50">
      {/* シンプル */}
      <section className="mb-8">
        <p className="p-4 text-sm font-medium text-zinc-500 bg-white">
          1. シンプルなNavbar
        </p>
        <SimpleNavbar />
      </section>

      {/* アクティブ状態 */}
      <section className="mb-8">
        <p className="p-4 text-sm font-medium text-zinc-500 bg-white">
          2. アクティブ状態付き（"ホーム"がアクティブ）
        </p>
        <NavbarWithActive currentPath="/" />
      </section>

      {/* レスポンシブ */}
      <section className="mb-8">
        <p className="p-4 text-sm font-medium text-zinc-500 bg-white">
          3. レスポンシブ（画面を狭くするとハンバーガーに）
        </p>
        <ResponsiveNavbar />
      </section>

      {/* 透明背景 */}
      <section className="relative h-64 bg-gradient-to-br from-zinc-800 to-zinc-900">
        <TransparentNavbar />
        <div className="flex items-center justify-center h-full">
          <p className="text-white/60 text-sm">
            4. 透明背景Navbar（ヒーローセクション向け）
          </p>
        </div>
      </section>
    </div>
  );
}
