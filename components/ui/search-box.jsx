'use client';

// `placeholder`: a shorter visible prompt where the box is narrow; `label` stays its accessible name (opt-in, /fee-structure on phones)
export default function SearchBox({ value, onChange, label, placeholder = label, className = '' }) {
  return (
    <form className={`cf-search ${className}`} role="search" onSubmit={e => e.preventDefault()}>
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="7" /><path d="M20 20l-3.5-3.5" /></svg>
      <input type="search" value={value} onChange={e => onChange(e.target.value)} placeholder={placeholder} aria-label={label} autoComplete="off" />
      {value && <button type="button" className="cf-search__x" aria-label="Clear search" onClick={() => onChange('')}>×</button>}
    </form>
  );
}
