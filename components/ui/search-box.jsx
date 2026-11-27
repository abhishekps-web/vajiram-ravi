'use client';

export default function SearchBox({ value, onChange, label, className = '' }) {
  return (
    <form className={`cf-search ${className}`} role="search" onSubmit={e => e.preventDefault()}>
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="7" /><path d="M20 20l-3.5-3.5" /></svg>
      <input type="search" value={value} onChange={e => onChange(e.target.value)} placeholder={label} aria-label={label} autoComplete="off" />
      {value && <button type="button" className="cf-search__x" aria-label="Clear search" onClick={() => onChange('')}>×</button>}
    </form>
  );
}
