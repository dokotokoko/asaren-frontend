// ========================================
// Day 1 追加練習: ボタンアニメーション
// 学ぶこと: hover/active時のインタラクション表現
// ========================================

import { useState } from "react";

// --- 1. Scale（押すと縮む） ---
function ScaleButton({ children }) {
  return (
    <button
      className="
        px-4 py-2
        text-sm font-medium
        rounded-md
        bg-zinc-900 text-white
        transition-transform duration-150
        hover:scale-105
        active:scale-95
      "
    >
      {children}
    </button>
  );
}

// --- 2. Shadow Lift（ホバーで浮き上がる） ---
function ShadowLiftButton({ children }) {
  return (
    <button
      className="
        px-4 py-2
        text-sm font-medium
        rounded-md
        bg-zinc-900 text-white
        shadow-md
        transition-all duration-200
        hover:shadow-xl
        hover:-translate-y-1
        active:shadow-md
        active:translate-y-0
      "
    >
      {children}
    </button>
  );
}

// --- 3. Background Sweep（背景が横からスライド） ---
function BackgroundSweepButton({ children }) {
  return (
    <button
      className="
        relative
        px-4 py-2
        text-sm font-medium
        rounded-md
        text-zinc-900
        border border-zinc-900
        overflow-hidden
        group
      "
    >
      {/* スライドする背景 */}
      <span
        className="
          absolute inset-0
          bg-zinc-900
          translate-x-[-100%]
          transition-transform duration-300
          group-hover:translate-x-0
        "
      />
      {/* テキスト */}
      <span
        className="
          relative
          transition-colors duration-300
          group-hover:text-white
        "
      >
        {children}
      </span>
    </button>
  );
}

// --- 4. Border Glow（ホバーで枠が光る） ---
function BorderGlowButton({ children }) {
  return (
    <button
      className="
        px-4 py-2
        text-sm font-medium
        rounded-md
        bg-zinc-900 text-white
        border-2 border-transparent
        transition-all duration-300
        hover:border-zinc-400
        hover:shadow-[0_0_15px_rgba(161,161,170,0.5)]
      "
    >
      {children}
    </button>
  );
}

// --- 5. Underline Slide（下線がスライドイン） ---
function UnderlineSlideButton({ children }) {
  return (
    <button
      className="
        relative
        px-4 py-2
        text-sm font-medium
        text-zinc-900
        group
      "
    >
      {children}
      {/* 下線 */}
      <span
        className="
          absolute bottom-1 left-4 right-4
          h-0.5
          bg-zinc-900
          scale-x-0
          origin-left
          transition-transform duration-300
          group-hover:scale-x-100
        "
      />
    </button>
  );
}

// --- 6. Ripple Effect（波紋エフェクト） ---
function RippleButton({ children }) {
  const [ripples, setRipples] = useState([]);

  const handleClick = (e) => {
    const button = e.currentTarget;
    const rect = button.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const id = Date.now();

    setRipples((prev) => [...prev, { x, y, id }]);

    // アニメーション後に削除
    setTimeout(() => {
      setRipples((prev) => prev.filter((r) => r.id !== id));
    }, 600);
  };

  return (
    <button
      onClick={handleClick}
      className="
        relative
        px-4 py-2
        text-sm font-medium
        rounded-md
        bg-zinc-900 text-white
        overflow-hidden
      "
    >
      {children}
      {ripples.map((ripple) => (
        <span
          key={ripple.id}
          className="
            absolute
            rounded-full
            bg-white/30
            animate-[ripple_0.6s_ease-out]
          "
          style={{
            left: ripple.x - 50,
            top: ripple.y - 50,
            width: 100,
            height: 100,
          }}
        />
      ))}
    </button>
  );
}

// --- 7. Gradient Shift（グラデーションが動く） ---
function GradientShiftButton({ children }) {
  return (
    <button
      className="
        px-4 py-2
        text-sm font-medium
        rounded-md
        text-white
        bg-gradient-to-r from-purple-500 via-pink-500 to-red-500
        bg-[length:200%_100%]
        bg-left
        transition-all duration-500
        hover:bg-right
      "
    >
      {children}
    </button>
  );
}

// --- 8. Bounce（ホバーで跳ねる） ---
function BounceButton({ children }) {
  return (
    <button
      className="
        px-4 py-2
        text-sm font-medium
        rounded-md
        bg-zinc-900 text-white
        transition-transform
        hover:animate-bounce
      "
    >
      {children}
    </button>
  );
}

// --- 9. Rotate Icon（アイコンが回転） ---
function RotateIconButton({ children }) {
  return (
    <button
      className="
        inline-flex items-center gap-2
        px-4 py-2
        text-sm font-medium
        rounded-md
        bg-zinc-900 text-white
        group
      "
    >
      {children}
      <svg
        className="
          w-4 h-4
          transition-transform duration-300
          group-hover:rotate-90
        "
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M9 5l7 7-7 7"
        />
      </svg>
    </button>
  );
}

// --- 10. Fill Up（下から塗りつぶし） ---
function FillUpButton({ children }) {
  return (
    <button
      className="
        relative
        px-4 py-2
        text-sm font-medium
        rounded-md
        text-zinc-900
        border border-zinc-900
        overflow-hidden
        group
      "
    >
      {/* 下から上がる背景 */}
      <span
        className="
          absolute inset-0
          bg-zinc-900
          translate-y-full
          transition-transform duration-300
          group-hover:translate-y-0
        "
      />
      <span
        className="
          relative
          transition-colors duration-300
          group-hover:text-white
        "
      >
        {children}
      </span>
    </button>
  );
}

// --- 使用例 ---
export default function Day1ButtonAnimationsShowcase() {
  return (
    <div className="p-8 bg-white min-h-screen">
      <style>{`
        @keyframes ripple {
          0% {
            transform: scale(0);
            opacity: 1;
          }
          100% {
            transform: scale(4);
            opacity: 0;
          }
        }
      `}</style>

      <div className="max-w-2xl mx-auto space-y-8">
        <h1 className="text-2xl font-bold text-zinc-900">
          ボタンアニメーション集
        </h1>

        {/* Scale */}
        <section>
          <h2 className="text-sm font-medium text-zinc-500 mb-3">
            1. Scale（押すと縮む）
          </h2>
          <ScaleButton>Click me</ScaleButton>
          <p className="mt-2 text-xs text-zinc-400">
            hover:scale-105 / active:scale-95
          </p>
        </section>

        {/* Shadow Lift */}
        <section>
          <h2 className="text-sm font-medium text-zinc-500 mb-3">
            2. Shadow Lift（浮き上がる）
          </h2>
          <ShadowLiftButton>Hover me</ShadowLiftButton>
          <p className="mt-2 text-xs text-zinc-400">
            hover:shadow-xl / hover:-translate-y-1
          </p>
        </section>

        {/* Background Sweep */}
        <section>
          <h2 className="text-sm font-medium text-zinc-500 mb-3">
            3. Background Sweep（横スライド）
          </h2>
          <BackgroundSweepButton>Hover me</BackgroundSweepButton>
          <p className="mt-2 text-xs text-zinc-400">
            translate-x + group-hover
          </p>
        </section>

        {/* Border Glow */}
        <section>
          <h2 className="text-sm font-medium text-zinc-500 mb-3">
            4. Border Glow（枠が光る）
          </h2>
          <BorderGlowButton>Hover me</BorderGlowButton>
          <p className="mt-2 text-xs text-zinc-400">
            hover:shadow-[カスタム値]
          </p>
        </section>

        {/* Underline Slide */}
        <section>
          <h2 className="text-sm font-medium text-zinc-500 mb-3">
            5. Underline Slide（下線スライド）
          </h2>
          <UnderlineSlideButton>Hover me</UnderlineSlideButton>
          <p className="mt-2 text-xs text-zinc-400">
            scale-x-0 → scale-x-100 / origin-left
          </p>
        </section>

        {/* Ripple */}
        <section>
          <h2 className="text-sm font-medium text-zinc-500 mb-3">
            6. Ripple Effect（波紋）
          </h2>
          <RippleButton>Click me</RippleButton>
          <p className="mt-2 text-xs text-zinc-400">
            クリック位置から波紋が広がる / useState + keyframes
          </p>
        </section>

        {/* Gradient Shift */}
        <section>
          <h2 className="text-sm font-medium text-zinc-500 mb-3">
            7. Gradient Shift（グラデーション移動）
          </h2>
          <GradientShiftButton>Hover me</GradientShiftButton>
          <p className="mt-2 text-xs text-zinc-400">
            bg-[length:200%] + bg-left → bg-right
          </p>
        </section>

        {/* Bounce */}
        <section>
          <h2 className="text-sm font-medium text-zinc-500 mb-3">
            8. Bounce（跳ねる）
          </h2>
          <BounceButton>Hover me</BounceButton>
          <p className="mt-2 text-xs text-zinc-400">
            hover:animate-bounce（Tailwind組み込み）
          </p>
        </section>

        {/* Rotate Icon */}
        <section>
          <h2 className="text-sm font-medium text-zinc-500 mb-3">
            9. Rotate Icon（アイコン回転）
          </h2>
          <RotateIconButton>Next</RotateIconButton>
          <p className="mt-2 text-xs text-zinc-400">
            group-hover:rotate-90
          </p>
        </section>

        {/* Fill Up */}
        <section>
          <h2 className="text-sm font-medium text-zinc-500 mb-3">
            10. Fill Up（下から塗りつぶし）
          </h2>
          <FillUpButton>Hover me</FillUpButton>
          <p className="mt-2 text-xs text-zinc-400">
            translate-y-full → translate-y-0
          </p>
        </section>
      </div>
    </div>
  );
}