import { useEffect, useRef, useState } from 'react';
import { useLanguage, type LanguageCode } from '../i18n';

interface Props {
  variant?: 'pill' | 'select' | 'compact';
  className?: string;
}

export function LanguageSelector({ variant = 'pill', className = '' }: Props) {
  const { language, setLanguage, languages, t } = useLanguage();
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isOpen) return;
    const handleClickOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    };
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsOpen(false);
    };
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen]);

  const fallbackLang = languages[0] ?? { code: 'en' as const, name: 'English', nativeName: 'English', flag: '🇺🇸' };
  const currentLang = languages.find((l) => l.code === language) ?? fallbackLang;

  if (variant === 'select') {
    return (
      <div className={`google-lang-select-wrap ${className}`} style={{ display: 'inline-flex', alignItems: 'center', gap: '8px' }}>
        <span aria-hidden="true" style={{ fontSize: '1.1rem' }}>🌐</span>
        <select
          value={language}
          onChange={(e) => setLanguage(e.target.value as LanguageCode)}
          className="google-select"
          aria-label={t('languagePreference')}
          style={{
            padding: '6px 12px',
            borderRadius: '8px',
            border: '1.5px solid var(--border, #dadce0)',
            background: 'var(--surface, #fff)',
            color: 'var(--foreground, #202124)',
            fontSize: '0.88rem',
            fontWeight: 500,
            cursor: 'pointer',
          }}
        >
          {languages.map((l) => (
            <option key={l.code} value={l.code}>
              {l.flag} {l.nativeName} ({l.name})
            </option>
          ))}
        </select>
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      className={`google-lang-picker ${className}`}
      style={{ position: 'relative', display: 'inline-block' }}
    >
      <button
        type="button"
        className="google-lang-btn"
        onClick={() => setIsOpen(!isOpen)}
        aria-label={`${t('language')}: ${currentLang.name}`}
        aria-expanded={isOpen}
        title={`Change Language (${currentLang.nativeName})`}
        style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: '6px',
          padding: variant === 'compact' ? '4px 8px' : '6px 12px',
          borderRadius: '20px',
          border: '1px solid var(--border, #dadce0)',
          background: isOpen ? 'var(--surface-2, #e8f0fe)' : 'var(--surface, #ffffff)',
          color: 'var(--foreground, #3c4043)',
          fontSize: variant === 'compact' ? '0.82rem' : '0.86rem',
          fontWeight: 600,
          cursor: 'pointer',
          transition: 'all 0.15s ease',
        }}
      >
        <span aria-hidden="true" style={{ fontSize: '0.95rem' }}>🌐</span>
        <span>{currentLang.flag}</span>
        <span className="google-lang-label" style={{ letterSpacing: '0.01em' }}>
          {variant === 'compact' ? currentLang.code.toUpperCase() : currentLang.nativeName}
        </span>
        <span style={{ fontSize: '0.65rem', opacity: 0.7, transform: isOpen ? 'rotate(180deg)' : 'none', transition: 'transform 0.15s' }}>
          ▼
        </span>
      </button>

      {isOpen && (
        <div
          className="google-lang-menu"
          role="menu"
          aria-label={t('languagePreference')}
          style={{
            position: 'absolute',
            top: 'calc(100% + 6px)',
            right: 0,
            zIndex: 9999,
            minWidth: '180px',
            background: 'var(--surface, #ffffff)',
            borderRadius: '10px',
            border: '1px solid var(--border, #dadce0)',
            boxShadow: '0 8px 24px rgba(0, 0, 0, 0.15)',
            padding: '6px 0',
            animation: 'fadeIn 0.15s ease-out',
          }}
        >
          <div style={{ padding: '6px 14px', fontSize: '0.75rem', fontWeight: 700, color: 'var(--muted, #5f6368)', textTransform: 'uppercase', letterSpacing: '0.04em' }}>
            {t('language')}
          </div>
          {languages.map((l) => {
            const isSelected = l.code === language;
            return (
              <button
                key={l.code}
                type="button"
                role="menuitem"
                onClick={() => {
                  setLanguage(l.code);
                  setIsOpen(false);
                }}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '10px',
                  width: '100%',
                  padding: '8px 14px',
                  border: 'none',
                  background: isSelected ? 'var(--surface-2, #e8f0fe)' : 'transparent',
                  color: isSelected ? 'var(--primary, #1a73e8)' : 'var(--foreground, #202124)',
                  fontWeight: isSelected ? 700 : 500,
                  fontSize: '0.86rem',
                  textAlign: 'left',
                  cursor: 'pointer',
                  transition: 'background 0.12s',
                }}
              >
                <span style={{ fontSize: '1.1rem' }}>{l.flag}</span>
                <span style={{ flex: 1 }}>{l.nativeName}</span>
                <span style={{ fontSize: '0.75rem', color: 'var(--muted, #70757a)' }}>{l.code.toUpperCase()}</span>
                {isSelected && <span style={{ color: 'var(--primary, #1a73e8)', fontWeight: 700 }}>✓</span>}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
