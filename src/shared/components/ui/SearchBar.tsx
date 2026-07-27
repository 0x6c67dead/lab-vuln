'use client';

import { useState, useRef, useEffect } from 'react';
import { Search, X, Loader2 } from 'lucide-react';

interface SearchBarProps {
  placeholder?: string;
  value?: string;
  onChange?: (value: string) => void;
  onSearch?: (value: string) => void;
  onClear?: () => void;
  loading?: boolean;
  suggestions?: string[];
  fullWidth?: boolean;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

const sizeClasses = {
  sm: 'h-9 text-sm',
  md: 'h-11 text-sm',
  lg: 'h-12 text-base',
};

const SearchBar = ({
  placeholder = 'Buscar produtos, lojas...',
  value,
  onChange,
  onSearch,
  onClear,
  loading = false,
  suggestions = [],
  fullWidth = true,
  size = 'md',
  className = '',
}: SearchBarProps) => {
  const [internal, setInternal] = useState(value ?? '');
  const [showSuggestions, setShowSuggestions] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const controlled = value !== undefined;
  const current = controlled ? value : internal;

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setShowSuggestions(false);
      }
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  const handleChange = (v: string) => {
    if (!controlled) setInternal(v);
    onChange?.(v);
    setShowSuggestions(v.length > 0 && suggestions.length > 0);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSearch?.(current);
    setShowSuggestions(false);
  };

  const handleClear = () => {
    if (!controlled) setInternal('');
    onChange?.('');
    onClear?.();
    setShowSuggestions(false);
  };

  const filtered = suggestions.filter((s) =>
    s.toLowerCase().includes(current.toLowerCase())
  );

  return (
    <div ref={ref} className={`relative ${fullWidth ? 'w-full' : ''} ${className}`}>
      <form onSubmit={handleSubmit} role="search">
        <div className={`relative flex items-center ${sizeClasses[size]}`}>
          <div className="absolute left-3.5 flex items-center pointer-events-none text-[#9CA3AF]">
            {loading ? (
              <Loader2 size={16} className="animate-spin" />
            ) : (
              <Search size={16} />
            )}
          </div>

          <input
            type="search"
            role="searchbox"
            aria-label={placeholder}
            value={current}
            onChange={(e) => handleChange(e.target.value)}
            onFocus={() => setShowSuggestions(current.length > 0 && filtered.length > 0)}
            placeholder={placeholder}
            className={[
              'w-full h-full bg-white border border-[#E5E7EB] rounded-[10px]',
              'pl-10 pr-10 text-[#1F2937] placeholder:text-[#9CA3AF]',
              'focus:outline-none focus:ring-2 focus:ring-[#007C91]/20 focus:border-[#007C91]',
              'transition-all duration-200',
            ].join(' ')}
          />

          {current && (
            <button
              type="button"
              onClick={handleClear}
              aria-label="Limpar busca"
              className="absolute right-3.5 text-[#9CA3AF] hover:text-[#6B7280] transition-colors"
            >
              <X size={15} />
            </button>
          )}
        </div>
      </form>

      {showSuggestions && filtered.length > 0 && (
        <div className="absolute top-full left-0 right-0 mt-1 z-50 bg-white border
          border-[#E5E7EB] rounded-[12px] shadow-xl overflow-hidden">
          {filtered.slice(0, 6).map((s, i) => (
            <button
              key={i}
              type="button"
              onClick={() => {
                handleChange(s);
                onSearch?.(s);
                setShowSuggestions(false);
              }}
              className="w-full flex items-center gap-2.5 px-4 py-2.5 text-sm text-[#1F2937]
                hover:bg-[#F4F6F8] transition-colors text-left"
            >
              <Search size={13} className="text-[#9CA3AF] shrink-0" />
              {s}
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

export { SearchBar };
