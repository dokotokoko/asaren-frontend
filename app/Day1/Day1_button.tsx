function Button({ children, variant = "primary", disabled = false})
{
    const baseStyles = `
      inline-flex itmes-center justify-center
      px-4 py-2
      text-sm font-medium
      rounded-md
      transition-colors duration-200
      focus:outline-none focus:ring-2 focus:ring-offset-2
      disabled:opacity-50 disablede:pointer-events-none
      `;

    const variants = 
    {
        primary: `
          bg-zinc-900 text-white
          hover:bg-zinc-700
          ative:bg-zinc-700
          focus:ring-zinc-500
        `,
        secondary: `
          bg-zinc-100 text-zinc-900
          hover:bg-zinc-200
          active:bg-zinc-150
          focus:ring-zinc-400
        `,
        outline: `
          border border-zinc-300 bg-transparent text-zinc-700
          hover:bg-zinc-50
          active:bg-zinc-100
          focus:ring-zinc-400
        `,
        ghost: `
          bg-transparent text-zinc-700
          hover:bg-zinc-100
          active:bg-zinc-200
          focus:ring-zinc-400
        `,
        destructive: `
          bg-red-600 text-white
          hover:bg-red-500
          active:bg-red-700
          focus-ring-red-500
        `,
    };

    return (
        <button
          className={`${baseStyles} ${variants[variant]}`}
          disabled={disabled}
        >
            {children}
        </button>
    );
}

// --- サイズバリエーション ---
function ButtonWithSize({ children, size = "md"})
{
  const sizes = {
    sm : "px-3 py-1.5 text-xs",
    md : "px-4 py-2 text-sm",
    lg: "px-6 py-3 text-base",
  };

  return (
    <button 
      className={`
        inine-flext items-center justify-center
        font-medium rounded-md
        bg-zinc-900 text-white
        hover:bg-zinc-700
        transition-colors duration-200
        ${sizes[size]}
      `}
    >
      {children}
    </button>
  );
}

// --- アイコン付きボタン ---
function ButtonWithIcon({ children, icon})
{
  return (
    <button
      className="
        inline-flex items-center gap-2
        px-4 py-2
        text-sm font-medium
        rounded-md
        bg-blue-500 text-white
        hover:bg-zinc-700
        transition-colors duration-200
      "
    >
      <span className="w-4 h-4">{icon}</span>
      {children}
    </button>
  )
}

export default function Day1ButtonShowcase()
{
    return (
        <div className="p-8 space-y-8 bg-white min-h-screen">
          <section>
            <h2 className="text-lg font-semibold mb-4 text-zinc-800">
              バリエーション
            </h2>
            <div className="flex flex-wrap gap-3">
              <Button variant="primary">Primary</Button>
              <Button variant="secondary">Secondary</Button>
              <Button variant="outline">Outline</Button>
              <Button variant="ghost">Ghost</Button>
              <Button variant="destructive">Delete</Button>
            </div>
          </section>

        <section>
          <h2 className="text-lg font-semibold mb-4 text-zinc-800">状態</h2>
          <div className="flex gap-3">
            <Button variant="primary">通常</Button>
            <Button variant="primary" disabled>
              Disabled
            </Button>
          </div>
        </section>

        <section>
          <h2 className="text-lg font-semibold mb-4 text-zinc-800">サイズ</h2>
          <div className="flex items-center gap-3">
            <ButtonWithSize size="sm">Small</ButtonWithSize>
            <ButtonWithSize size="md">Medium</ButtonWithSize>
            <ButtonWithSize size="lg">Large</ButtonWithSize>
          </div>
        </section>

        <section>
          <h2 className="text-lg font-semibold mb-4 text-zinc-800">アイコン付き</h2>
          <div className="flex gap-3">
            <ButtonWithIcon icon="🔍">Search</ButtonWithIcon>
            <ButtonWithIcon icon="🚀">Launch</ButtonWithIcon>
            <ButtonWithIcon icon="💾">Save</ButtonWithIcon> 
          </div>
        </section>
        </div>
    );
}