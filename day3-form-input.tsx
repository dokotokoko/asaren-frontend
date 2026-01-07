// ========================================
// Day 3: フォーム入力欄
// 学ぶこと: focus時の挙動、フィードバックの基本
// ========================================

import { useState } from "react";

// --- 基本のInput ---
function Input({ type = "text", placeholder, disabled = false }) {
  return (
    <input
      type={type}
      placeholder={placeholder}
      disabled={disabled}
      className="
        w-full
        px-3 py-2
        text-sm
        rounded-md
        border border-zinc-300
        bg-white
        placeholder:text-zinc-400
        transition-colors duration-200
        focus:outline-none
        focus:ring-2 focus:ring-zinc-400 focus:ring-offset-1
        focus:border-zinc-400
        disabled:bg-zinc-50 disabled:text-zinc-500 disabled:cursor-not-allowed
      "
    />
  );
}

// --- ラベル付きInput ---
function LabeledInput({ label, id, required = false, ...props }) {
  return (
    <div className="space-y-2">
      <label
        htmlFor={id}
        className="text-sm font-medium text-zinc-700"
      >
        {label}
        {required && <span className="text-red-500 ml-1">*</span>}
      </label>
      <input
        id={id}
        className="
          w-full
          px-3 py-2
          text-sm
          rounded-md
          border border-zinc-300
          bg-white
          placeholder:text-zinc-400
          transition-colors duration-200
          focus:outline-none
          focus:ring-2 focus:ring-zinc-400 focus:ring-offset-1
          focus:border-zinc-400
        "
        {...props}
      />
    </div>
  );
}

// --- エラー状態のInput ---
function InputWithError({ error, ...props }) {
  return (
    <div className="space-y-1.5">
      <input
        className={`
          w-full
          px-3 py-2
          text-sm
          rounded-md
          border
          bg-white
          placeholder:text-zinc-400
          transition-colors duration-200
          focus:outline-none
          focus:ring-2 focus:ring-offset-1
          ${
            error
              ? "border-red-500 focus:ring-red-400 focus:border-red-500"
              : "border-zinc-300 focus:ring-zinc-400 focus:border-zinc-400"
          }
        `}
        {...props}
      />
      {error && (
        <p className="text-sm text-red-600">{error}</p>
      )}
    </div>
  );
}

// --- ヘルパーテキスト付きInput ---
function InputWithHelper({ helper, ...props }) {
  return (
    <div className="space-y-1.5">
      <input
        className="
          w-full
          px-3 py-2
          text-sm
          rounded-md
          border border-zinc-300
          bg-white
          placeholder:text-zinc-400
          transition-colors duration-200
          focus:outline-none
          focus:ring-2 focus:ring-zinc-400 focus:ring-offset-1
        "
        {...props}
      />
      <p className="text-sm text-zinc-500">{helper}</p>
    </div>
  );
}

// --- Textarea ---
function Textarea({ placeholder, rows = 4 }) {
  return (
    <textarea
      placeholder={placeholder}
      rows={rows}
      className="
        w-full
        px-3 py-2
        text-sm
        rounded-md
        border border-zinc-300
        bg-white
        placeholder:text-zinc-400
        resize-none
        transition-colors duration-200
        focus:outline-none
        focus:ring-2 focus:ring-zinc-400 focus:ring-offset-1
        focus:border-zinc-400
      "
    />
  );
}

// --- Select ---
function Select({ options, placeholder }) {
  return (
    <select
      className="
        w-full
        px-3 py-2
        text-sm
        rounded-md
        border border-zinc-300
        bg-white
        text-zinc-700
        transition-colors duration-200
        focus:outline-none
        focus:ring-2 focus:ring-zinc-400 focus:ring-offset-1
        focus:border-zinc-400
        cursor-pointer
      "
      defaultValue=""
    >
      <option value="" disabled className="text-zinc-400">
        {placeholder}
      </option>
      {options.map((opt) => (
        <option key={opt.value} value={opt.value}>
          {opt.label}
        </option>
      ))}
    </select>
  );
}

// --- 使用例 ---
export default function Day3FormShowcase() {
  const [email, setEmail] = useState("");
  const emailError =
    email && !email.includes("@") ? "有効なメールアドレスを入力してください" : "";

  return (
    <div className="p-8 bg-white min-h-screen">
      <div className="max-w-md mx-auto space-y-8">
        {/* 基本のInput */}
        <section>
          <h2 className="text-lg font-semibold mb-4 text-zinc-800">
            基本のInput
          </h2>
          <div className="space-y-3">
            <Input placeholder="テキストを入力..." />
            <Input type="email" placeholder="メールアドレス" />
            <Input type="password" placeholder="パスワード" />
          </div>
        </section>

        {/* ラベル付き */}
        <section>
          <h2 className="text-lg font-semibold mb-4 text-zinc-800">
            ラベル付きInput
          </h2>
          <div className="space-y-4">
            <LabeledInput
              label="ユーザー名"
              id="username"
              placeholder="your-username"
              required
            />
            <LabeledInput
              label="メールアドレス"
              id="email"
              type="email"
              placeholder="you@example.com"
            />
          </div>
        </section>

        {/* エラー状態 */}
        <section>
          <h2 className="text-lg font-semibold mb-4 text-zinc-800">
            エラー状態
          </h2>
          <InputWithError
            type="email"
            placeholder="メールアドレスを入力"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            error={emailError}
          />
          <p className="mt-2 text-xs text-zinc-400">
            ↑ @なしで入力するとエラー表示
          </p>
        </section>

        {/* ヘルパーテキスト */}
        <section>
          <h2 className="text-lg font-semibold mb-4 text-zinc-800">
            ヘルパーテキスト
          </h2>
          <InputWithHelper
            placeholder="https://example.com"
            helper="あなたのWebサイトのURLを入力してください"
          />
        </section>

        {/* Disabled状態 */}
        <section>
          <h2 className="text-lg font-semibold mb-4 text-zinc-800">
            Disabled状態
          </h2>
          <Input placeholder="入力できません" disabled />
        </section>

        {/* Textarea */}
        <section>
          <h2 className="text-lg font-semibold mb-4 text-zinc-800">
            Textarea
          </h2>
          <Textarea placeholder="メッセージを入力..." rows={4} />
        </section>

        {/* Select */}
        <section>
          <h2 className="text-lg font-semibold mb-4 text-zinc-800">
            Select
          </h2>
          <Select
            placeholder="カテゴリを選択"
            options={[
              { value: "design", label: "デザイン" },
              { value: "dev", label: "開発" },
              { value: "marketing", label: "マーケティング" },
            ]}
          />
        </section>
      </div>
    </div>
  );
}
