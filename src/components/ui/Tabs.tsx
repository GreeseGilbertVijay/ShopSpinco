'use client';

export default function Tabs<T extends string>({
  tabs,
  active,
  onChange,
  className = '',
  variant = 'underline',
}: {
  tabs: { key: T; label: string }[];
  active: T;
  onChange: (key: T) => void;
  className?: string;
  // 'pill' = the filled, boxed tabs used inside the dashboard portal.
  variant?: 'underline' | 'pill';
}) {
  if (variant === 'pill') {
    return (
      <div className={`flex flex-wrap gap-2 border-b-2 border-orange-600 ${className}`}>
        {tabs.map((tab) => (
          <button
            type="button"
            key={tab.key}
            className={`px-5 py-2.5 rounded-t-lg border-2 border-b-0 cursor-pointer text-sm font-semibold transition-colors ${
              active === tab.key
                ? 'bg-orange-600 border-orange-600 text-white!'
                : 'bg-white border-gray-200 text-gray-700 hover:border-orange-300 hover:text-gray-900'
            }`}
            onClick={() => onChange(tab.key)}
          >
            {tab.label}
          </button>
        ))}
      </div>
    );
  }

  return (
    <div className={`flex flex-wrap gap-1 border-b border-gray-200 ${className}`}>
      {tabs.map((tab) => (
        <button
          type="button"
          key={tab.key}
          className={`px-4 py-2.5 -mb-px border-0 border-b-2 bg-transparent cursor-pointer text-sm font-medium transition-colors ${
            active === tab.key
              ? 'border-accent text-gray-900!'
              : 'border-transparent text-gray-500 hover:text-gray-800'
          }`}
          onClick={() => onChange(tab.key)}
        >
          {tab.label}
        </button>
      ))}
    </div>
  );
}
