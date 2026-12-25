'use client';

import { useState, useEffect, useRef, useCallback } from 'react';
import Link from 'next/link';
import { cleanTitle } from '@/lib/scenario';

interface SearchHit {
  id: string;
  href: string;
  track: string;
  title: string;
  difficulty: number;
  meta: string;
  tags: string[];
}

const TRACK_ICONS: Record<string, string> = {
  'case-studies': 'history_edu',
  'mental-models': 'neurology',
};

export default function SearchBar() {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<SearchHit[]>([]);
  const [isOpen, setIsOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const debounceRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  /* ── Debounced fetch ─────────────────────────────── */
  const fetchResults = useCallback(async (q: string) => {
    if (!q.trim()) {
      setResults([]);
      setIsOpen(false);
      return;
    }

    setIsLoading(true);
    try {
      const res = await fetch(`/api/search?q=${encodeURIComponent(q)}`);
      const data: SearchHit[] = await res.json();
      setResults(data);
      setIsOpen(true);
    } catch {
      setResults([]);
    } finally {
      setIsLoading(false);
    }
  }, []);

  const handleChange = (value: string) => {
    setQuery(value);

    if (debounceRef.current) clearTimeout(debounceRef.current);

    debounceRef.current = setTimeout(() => {
      fetchResults(value);
    }, 300);
  };

  /* ── Close on outside click ──────────────────────── */
  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (
        containerRef.current &&
        !containerRef.current.contains(e.target as Node)
      ) {
        setIsOpen(false);
      }
    }

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  /* ── Cleanup debounce on unmount ─────────────────── */
  useEffect(() => {
    return () => {
      if (debounceRef.current) clearTimeout(debounceRef.current);
    };
  }, []);

  return (
    <div ref={containerRef} className="relative w-full max-w-md">
      {/* ── Input ─────────────────────────────────────── */}
      <div className="relative flex items-center">
        <span className="material-symbols-outlined absolute left-3 text-on-surface-variant text-[20px] pointer-events-none">
          search
        </span>
        <input
          type="text"
          value={query}
          onChange={(e) => handleChange(e.target.value)}
          onFocus={() => {
            if (results.length > 0 || (query.trim() && !isLoading)) {
              setIsOpen(true);
            }
          }}
          placeholder="Search cases, models, epochs, or domains..."
          className="w-full bg-parchment-surface border border-subtle rounded-lg py-2 pl-10 pr-4 font-ui-label-md text-ui-label-md text-primary placeholder:text-outline focus:ring-2 focus:ring-cobalt-accent/40 focus:border-cobalt-accent focus:bg-white transition-all outline-none"
        />
        {isLoading && (
          <span className="material-symbols-outlined absolute right-3 text-on-surface-variant text-[18px] animate-spin">
            progress_activity
          </span>
        )}
      </div>

      {/* ── Dropdown ──────────────────────────────────── */}
      {isOpen && (
        <div className="absolute top-full left-0 right-0 mt-1 bg-parchment-surface border border-subtle rounded-lg shadow-lg overflow-hidden z-50 max-h-80 overflow-y-auto">
          {results.length === 0 ? (
            <div className="px-4 py-6 text-center">
              <span className="material-symbols-outlined text-on-surface-variant text-3xl mb-1 block">
                search_off
              </span>
              <p className="font-ui-label-md text-ui-label-md text-on-surface-variant">
                No results found
              </p>
            </div>
          ) : (
            <ul>
              {results.map((hit) => (
                <li key={hit.id}>
                  <Link
                    href={hit.href}
                    onClick={() => setIsOpen(false)}
                    className="flex items-start gap-3 px-4 py-3 hover:bg-parchment-base transition-colors group border-b border-subtle last:border-b-0"
                  >
                    <span className="material-symbols-outlined text-cobalt-accent text-[20px] mt-0.5 shrink-0">
                      {TRACK_ICONS[hit.track] ?? 'article'}
                    </span>

                    <div className="flex-1 min-w-0">
                      <p className="font-headline-sm text-headline-sm text-primary truncate group-hover:text-cobalt-accent transition-colors">
                        {cleanTitle(hit.title)}
                      </p>

                      <div className="flex items-center gap-2 mt-1">
                        <span className="font-ui-label-sm text-ui-label-sm text-on-surface-variant">
                          {hit.meta}
                        </span>
                        {hit.difficulty > 0 && (
                          <span className="font-ui-label-sm text-ui-label-sm text-on-surface-variant">
                            {'★'.repeat(hit.difficulty)}
                          </span>
                        )}
                      </div>

                      {hit.tags.length > 0 && (
                        <div className="flex flex-wrap gap-1 mt-1.5">
                          {hit.tags.slice(0, 3).map((tag) => (
                            <span
                              key={tag}
                              className="font-ui-label-sm text-[11px] px-1.5 py-0.5 rounded bg-cobalt-accent/10 text-cobalt-accent"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </div>
      )}
    </div>
  );
}
