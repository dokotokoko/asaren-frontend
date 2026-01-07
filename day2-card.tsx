// ========================================
// Day 2: カード
// 学ぶこと: 影、角丸、余白のバランス
// ========================================

// --- 基本のカード ---
function Card({ children }) {
  return (
    <div
      className="
        rounded-lg
        border border-zinc-200
        bg-white
        shadow-sm
      "
    >
      {children}
    </div>
  );
}

function CardHeader({ children }) {
  return <div className="p-6 pb-0">{children}</div>;
}

function CardTitle({ children }) {
  return (
    <h3 className="text-lg font-semibold leading-none tracking-tight text-zinc-900">
      {children}
    </h3>
  );
}

function CardDescription({ children }) {
  return <p className="mt-1.5 text-sm text-zinc-500">{children}</p>;
}

function CardContent({ children }) {
  return <div className="p-6">{children}</div>;
}

function CardFooter({ children }) {
  return (
    <div className="flex items-center p-6 pt-0">{children}</div>
  );
}

// --- 影のバリエーション ---
function CardWithShadow({ shadow = "sm", children }) {
  const shadows = {
    none: "shadow-none",
    sm: "shadow-sm",
    md: "shadow-md",
    lg: "shadow-lg",
    xl: "shadow-xl",
  };

  return (
    <div
      className={`
        rounded-lg
        border border-zinc-200
        bg-white
        ${shadows[shadow]}
      `}
    >
      {children}
    </div>
  );
}

// --- インタラクティブカード ---
function InteractiveCard({ children }) {
  return (
    <div
      className="
        rounded-lg
        border border-zinc-200
        bg-white
        shadow-sm
        transition-all duration-200
        hover:shadow-md
        hover:border-zinc-300
        cursor-pointer
      "
    >
      {children}
    </div>
  );
}

// --- 使用例 ---
export default function Day2CardShowcase() {
  return (
    <div className="p-8 bg-zinc-50 min-h-screen">
      <div className="max-w-4xl mx-auto space-y-8">
        {/* 基本のカード */}
        <section>
          <h2 className="text-lg font-semibold mb-4 text-zinc-800">
            基本のカード
          </h2>
          <Card>
            <CardHeader>
              <CardTitle>プロジェクト設定</CardTitle>
              <CardDescription>
                プロジェクトの基本情報を設定します
              </CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-zinc-600">
                ここにコンテンツが入ります。余白のバランスに注目してください。
              </p>
            </CardContent>
            <CardFooter>
              <button className="px-4 py-2 text-sm font-medium rounded-md bg-zinc-900 text-white hover:bg-zinc-700 transition-colors">
                保存する
              </button>
            </CardFooter>
          </Card>
        </section>

        {/* 影のバリエーション */}
        <section>
          <h2 className="text-lg font-semibold mb-4 text-zinc-800">
            影のバリエーション
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {["none", "sm", "md", "lg"].map((shadow) => (
              <CardWithShadow key={shadow} shadow={shadow}>
                <div className="p-4 text-center">
                  <p className="text-sm font-medium text-zinc-700">
                    shadow-{shadow}
                  </p>
                </div>
              </CardWithShadow>
            ))}
          </div>
        </section>

        {/* インタラクティブカード */}
        <section>
          <h2 className="text-lg font-semibold mb-4 text-zinc-800">
            ホバーで変化するカード
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {[1, 2, 3].map((i) => (
              <InteractiveCard key={i}>
                <div className="p-6">
                  <div className="w-10 h-10 rounded-full bg-zinc-100 mb-4" />
                  <h3 className="font-medium text-zinc-900">
                    カード {i}
                  </h3>
                  <p className="mt-1 text-sm text-zinc-500">
                    ホバーして影の変化を確認
                  </p>
                </div>
              </InteractiveCard>
            ))}
          </div>
        </section>

        {/* 余白の比較 */}
        <section>
          <h2 className="text-lg font-semibold mb-4 text-zinc-800">
            余白の比較
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="rounded-lg border border-zinc-200 bg-white p-2">
              <div className="bg-zinc-100 h-20 rounded flex items-center justify-center text-xs text-zinc-500">
                p-2（窮屈）
              </div>
            </div>
            <div className="rounded-lg border border-zinc-200 bg-white p-4">
              <div className="bg-zinc-100 h-20 rounded flex items-center justify-center text-xs text-zinc-500">
                p-4（標準）
              </div>
            </div>
            <div className="rounded-lg border border-zinc-200 bg-white p-6">
              <div className="bg-zinc-100 h-20 rounded flex items-center justify-center text-xs text-zinc-500">
                p-6（ゆったり）
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
