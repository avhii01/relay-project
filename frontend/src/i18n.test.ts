import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import {
  LANGUAGE_STORAGE_KEY,
  SUPPORTED_LANGUAGES,
  getStoredLanguage,
  persistLanguage,
  translate,
} from './i18n';

describe('i18n Internationalization System', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  afterEach(() => {
    localStorage.clear();
  });

  it('exposes all 8 supported languages', () => {
    const codes = SUPPORTED_LANGUAGES.map((l) => l.code);
    expect(codes).toContain('en');
    expect(codes).toContain('es');
    expect(codes).toContain('fr');
    expect(codes).toContain('de');
    expect(codes).toContain('hi');
    expect(codes).toContain('ja');
    expect(codes).toContain('zh');
    expect(codes).toContain('pt');
    expect(SUPPORTED_LANGUAGES.length).toBe(8);
  });

  it('translates core UI keys in English', () => {
    expect(translate('totalTickets', 'en')).toBe('Total tickets');
    expect(translate('totalTicketsTitle', 'en')).toBe('Total Tickets');
    expect(translate('kpiTotal', 'en')).toBe('TOTAL TICKETS');
  });

  it('translates core UI keys across multiple languages', () => {
    expect(translate('totalTicketsTitle', 'es')).toBe('Total de Tickets');
    expect(translate('totalTicketsTitle', 'fr')).toBe('Total des Tickets');
    expect(translate('totalTicketsTitle', 'hi')).toBe('कुल टिकट (Total Tickets)');
    expect(translate('totalTicketsTitle', 'ja')).toBe('総チケット (Total Tickets)');
    expect(translate('totalTicketsTitle', 'zh')).toBe('工单总览 (Total Tickets)');
    expect(translate('totalTicketsTitle', 'de')).toBe('Gesamte Tickets');
    expect(translate('totalTicketsTitle', 'pt')).toBe('Total de Chamados');
  });

  it('handles parameterized string interpolation', () => {
    const result = translate('totalTicketsTitle', 'en', { count: 5 });
    expect(result).toBe('Total Tickets');
  });

  it('reads and writes preferred language to localStorage', () => {
    expect(getStoredLanguage()).toBe('en');
    persistLanguage('es');
    expect(localStorage.getItem(LANGUAGE_STORAGE_KEY)).toBe('es');
    expect(getStoredLanguage()).toBe('es');

    persistLanguage('hi');
    expect(getStoredLanguage()).toBe('hi');
  });
});
