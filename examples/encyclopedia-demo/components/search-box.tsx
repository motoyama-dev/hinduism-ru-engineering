'use client';

import { useEffect, useId, useRef, useState } from 'react';
import type { KeyboardEvent } from 'react';
import { useRouter } from 'next/navigation';
import type { SearchHit, SearchResponse } from '../lib/model';
import { isValidQuery, normalizeQuery } from '../lib/search';

type ResultState = { key: string; data?: SearchResponse; error?: string };
const limit = 5;

export function SearchBox() {
  const id = useId();
  const router = useRouter();
  const inputRef = useRef<HTMLInputElement>(null);
  const [query, setQuery] = useState('');
  const [mode, setMode] = useState<SearchResponse['mode']>('suggestions');
  const [page, setPage] = useState(1);
  const [active, setActive] = useState(-1);
  const [open, setOpen] = useState(false);
  const [result, setResult] = useState<ResultState | null>(null);
  const normalized = normalizeQuery(query);
  const valid = isValidQuery(normalized);
  const key = JSON.stringify([normalized, mode, page]);
  const current = result?.key === key ? result : null;
  const data = valid ? current?.data : undefined;
  const hits = data?.results ?? [];
  const expanded = open && valid && hits.length > 0;

  useEffect(() => {
    if (!valid) return;
    const controller = new AbortController();
    const timer = window.setTimeout(async () => {
      try {
        const params = new URLSearchParams({ q: normalized, mode, page: String(page), limit: String(limit) });
        const response = await fetch('/api/search?' + params.toString(), { signal: controller.signal });
        if (!response.ok) throw new Error('Search failed');
        const data: SearchResponse = await response.json();
        if (!controller.signal.aborted) setResult({ key, data });
      } catch {
        if (!controller.signal.aborted) setResult({ key, error: 'Search unavailable. Change your query to retry.' });
      }
    }, 200);
    return () => { window.clearTimeout(timer); controller.abort(); };
  }, [key, mode, normalized, page, valid]);

  function choose(hit: SearchHit) {
    setOpen(false);
    router.push('/term/' + encodeURIComponent(hit.slug));
  }

  function handleKey(event: KeyboardEvent<HTMLInputElement>) {
    if (event.key === 'Escape') { setOpen(false); setActive(-1); return; }
    if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
      if (!hits.length) return;
      event.preventDefault();
      setOpen(true);
      const step = event.key === 'ArrowDown' ? 1 : -1;
      setActive(index => index < 0 ? (step > 0 ? 0 : hits.length - 1) : (index + step + hits.length) % hits.length);
    } else if (event.key === 'Enter' && expanded && hits[active]) {
      event.preventDefault();
      choose(hits[active]);
    }
  }

  function changePage(step: number) {
    inputRef.current?.focus();
    setPage(p => p + step);
    setActive(-1);
    setOpen(true);
  }

  return <div className="search-panel" onBlur={event => {
    if (!event.currentTarget.contains(event.relatedTarget)) { setOpen(false); setActive(-1); }
  }}>
    <div className="search-row">
      <label className="visually-hidden" htmlFor={id}>Search terms</label>
      <input ref={inputRef} id={id} role="combobox" aria-autocomplete="list" aria-expanded={expanded}
        aria-controls={expanded ? id + '-list' : undefined}
        aria-activedescendant={expanded && hits[active] ? id + '-option-' + active : undefined}
        aria-describedby={id + '-hint'} autoComplete="off" placeholder="Search in three scripts…"
        value={query} onChange={event => { setQuery(event.target.value); setPage(1); setActive(-1); setOpen(true); }}
        onFocus={() => setOpen(true)} onKeyDown={handleKey}/>
      <label className="visually-hidden" htmlFor={id + '-mode'}>Search mode</label>
      <select id={id + '-mode'} value={mode} onChange={event => { setMode(event.target.value as SearchResponse['mode']); setPage(1); setActive(-1); setOpen(true); }}>
        <option value="suggestions">Labels &amp; aliases</option>
        <option value="expanded">Include article text</option>
      </select>
    </div>
    <p id={id + '-hint'} className="search-hint">Try Aru, Ару, अरु or anchor-sample. At least two characters.</p>
    <div className="result-state" role="status" aria-live="polite">
      {valid ? !current ? 'Searching…' : current.error ?? (data?.total ? `${data.total} matching ${data.total === 1 ? 'entry' : 'entries'}` : 'No matching entries.') : 'Enter a query to search the catalogue.'}
    </div>
    {expanded && <ul id={id + '-list'} role="listbox" aria-label="Search results" className="results">
      {hits.map((hit, index) => <li key={hit.slug} id={id + '-option-' + index} role="option" aria-selected={index === active}
        className="result" onMouseDown={event => event.preventDefault()} onClick={() => choose(hit)}>
        <span><strong>{hit.labels.latin} · {hit.labels.cyrillic}</strong><small>{hit.matchedLabel}</small></span><span>{hit.match}</span>
      </li>)}
    </ul>}
    {data && data.total > limit && <div className="pagination">
      <button disabled={page === 1} onClick={() => changePage(-1)}>Previous</button>
      <span>Page {page} of {Math.ceil(data.total / limit)}</span>
      <button disabled={page * limit >= data.total} onClick={() => changePage(1)}>Next</button>
    </div>}
  </div>;
}
