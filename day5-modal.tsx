// ========================================
// Day 5: モーダル
// 学ぶこと: オーバーレイ、z-index、フォーカス管理
// ========================================

import { useState, useEffect } from "react";

// --- 基本のモーダル ---
function Modal({ isOpen, onClose, children }) {
  // ESCキーで閉じる
  useEffect(() => {
    const handleEsc = (e) => {
      if (e.key === "Escape") onClose();
    };
    if (isOpen) {
      document.addEventListener("keydown", handleEsc);
      // スクロール無効化
      document.body.style.overflow = "hidden";
    }
    return () => {
      document.removeEventListener("keydown", handleEsc);
      document.body.style.overflow = "unset";
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50">
      {/* オーバーレイ */}
      <div
        className="fixed inset-0 bg-black/50"
        onClick={onClose}
      />

      {/* モーダル本体 */}
      <div className="fixed inset-0 flex items-center justify-center p-4">
        <div
          className="
            relative
            w-full max-w-md
            bg-white
            rounded-lg
            shadow-xl
          "
          onClick={(e) => e.stopPropagation()}
        >
          {children}
        </div>
      </div>
    </div>
  );
}

function ModalHeader({ children, onClose }) {
  return (
    <div className="flex items-center justify-between p-6 pb-0">
      <h2 className="text-lg font-semibold text-zinc-900">{children}</h2>
      <button
        onClick={onClose}
        className="p-1 rounded-md text-zinc-400 hover:text-zinc-600 hover:bg-zinc-100 transition-colors"
      >
        <svg
          className="w-5 h-5"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M6 18L18 6M6 6l12 12"
          />
        </svg>
      </button>
    </div>
  );
}

function ModalBody({ children }) {
  return <div className="p-6">{children}</div>;
}

function ModalFooter({ children }) {
  return (
    <div className="flex items-center justify-end gap-3 p-6 pt-0">
      {children}
    </div>
  );
}

// --- 確認ダイアログ ---
function ConfirmDialog({ isOpen, onClose, onConfirm, title, message }) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50">
      <div
        className="fixed inset-0 bg-black/50"
        onClick={onClose}
      />
      <div className="fixed inset-0 flex items-center justify-center p-4">
        <div className="relative w-full max-w-sm bg-white rounded-lg shadow-xl">
          <div className="p-6">
            <h3 className="text-lg font-semibold text-zinc-900">{title}</h3>
            <p className="mt-2 text-sm text-zinc-600">{message}</p>
          </div>
          <div className="flex items-center justify-end gap-3 p-6 pt-0">
            <button
              onClick={onClose}
              className="px-4 py-2 text-sm font-medium rounded-md text-zinc-700 hover:bg-zinc-100 transition-colors"
            >
              キャンセル
            </button>
            <button
              onClick={() => {
                onConfirm();
                onClose();
              }}
              className="px-4 py-2 text-sm font-medium rounded-md bg-red-600 text-white hover:bg-red-500 transition-colors"
            >
              削除する
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

// --- サイズバリエーション ---
function SizedModal({ isOpen, onClose, size = "md", children }) {
  const sizes = {
    sm: "max-w-sm",
    md: "max-w-md",
    lg: "max-w-lg",
    xl: "max-w-xl",
    full: "max-w-4xl",
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50">
      <div
        className="fixed inset-0 bg-black/50"
        onClick={onClose}
      />
      <div className="fixed inset-0 flex items-center justify-center p-4">
        <div
          className={`
            relative w-full ${sizes[size]}
            bg-white rounded-lg shadow-xl
          `}
        >
          {children}
        </div>
      </div>
    </div>
  );
}

// --- 使用例 ---
export default function Day5ModalShowcase() {
  const [basicOpen, setBasicOpen] = useState(false);
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [formOpen, setFormOpen] = useState(false);

  return (
    <div className="p-8 bg-zinc-50 min-h-screen">
      <div className="max-w-md mx-auto space-y-6">
        <h1 className="text-2xl font-bold text-zinc-900">
          モーダルの写経
        </h1>

        {/* トリガーボタン */}
        <div className="space-y-3">
          <button
            onClick={() => setBasicOpen(true)}
            className="w-full px-4 py-2 text-sm font-medium rounded-md bg-zinc-900 text-white hover:bg-zinc-700 transition-colors"
          >
            基本のモーダルを開く
          </button>

          <button
            onClick={() => setConfirmOpen(true)}
            className="w-full px-4 py-2 text-sm font-medium rounded-md bg-red-600 text-white hover:bg-red-500 transition-colors"
          >
            確認ダイアログを開く
          </button>

          <button
            onClick={() => setFormOpen(true)}
            className="w-full px-4 py-2 text-sm font-medium rounded-md border border-zinc-300 text-zinc-700 hover:bg-zinc-50 transition-colors"
          >
            フォームモーダルを開く
          </button>
        </div>

        {/* 学習ポイント */}
        <div className="p-4 rounded-lg bg-white border border-zinc-200">
          <h3 className="font-medium text-zinc-900 mb-2">学習ポイント</h3>
          <ul className="text-sm text-zinc-600 space-y-1">
            <li>• fixed + inset-0 で全画面カバー</li>
            <li>• z-50 で最前面に</li>
            <li>• bg-black/50 で半透明オーバーレイ</li>
            <li>• ESCキーで閉じる実装</li>
            <li>• body の overflow: hidden でスクロール防止</li>
            <li>• stopPropagation でモーダル内クリックを無視</li>
          </ul>
        </div>
      </div>

      {/* 基本のモーダル */}
      <Modal isOpen={basicOpen} onClose={() => setBasicOpen(false)}>
        <ModalHeader onClose={() => setBasicOpen(false)}>
          基本のモーダル
        </ModalHeader>
        <ModalBody>
          <p className="text-sm text-zinc-600">
            これは基本的なモーダルです。オーバーレイをクリックするか、
            ESCキーを押すか、✕ボタンで閉じることができます。
          </p>
        </ModalBody>
        <ModalFooter>
          <button
            onClick={() => setBasicOpen(false)}
            className="px-4 py-2 text-sm font-medium rounded-md text-zinc-700 hover:bg-zinc-100 transition-colors"
          >
            キャンセル
          </button>
          <button
            onClick={() => setBasicOpen(false)}
            className="px-4 py-2 text-sm font-medium rounded-md bg-zinc-900 text-white hover:bg-zinc-700 transition-colors"
          >
            確認
          </button>
        </ModalFooter>
      </Modal>

      {/* 確認ダイアログ */}
      <ConfirmDialog
        isOpen={confirmOpen}
        onClose={() => setConfirmOpen(false)}
        onConfirm={() => console.log("削除実行")}
        title="本当に削除しますか？"
        message="この操作は取り消せません。すべてのデータが完全に削除されます。"
      />

      {/* フォームモーダル */}
      <Modal isOpen={formOpen} onClose={() => setFormOpen(false)}>
        <ModalHeader onClose={() => setFormOpen(false)}>
          新規プロジェクト
        </ModalHeader>
        <ModalBody>
          <div className="space-y-4">
            <div className="space-y-2">
              <label className="text-sm font-medium text-zinc-700">
                プロジェクト名
              </label>
              <input
                type="text"
                placeholder="My Project"
                className="w-full px-3 py-2 text-sm rounded-md border border-zinc-300 focus:outline-none focus:ring-2 focus:ring-zinc-400"
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium text-zinc-700">
                説明
              </label>
              <textarea
                rows={3}
                placeholder="プロジェクトの説明..."
                className="w-full px-3 py-2 text-sm rounded-md border border-zinc-300 resize-none focus:outline-none focus:ring-2 focus:ring-zinc-400"
              />
            </div>
          </div>
        </ModalBody>
        <ModalFooter>
          <button
            onClick={() => setFormOpen(false)}
            className="px-4 py-2 text-sm font-medium rounded-md text-zinc-700 hover:bg-zinc-100 transition-colors"
          >
            キャンセル
          </button>
          <button
            onClick={() => setFormOpen(false)}
            className="px-4 py-2 text-sm font-medium rounded-md bg-zinc-900 text-white hover:bg-zinc-700 transition-colors"
          >
            作成する
          </button>
        </ModalFooter>
      </Modal>
    </div>
  );
}
