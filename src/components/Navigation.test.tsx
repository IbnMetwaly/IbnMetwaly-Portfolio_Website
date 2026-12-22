import { render, screen, fireEvent } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import Navigation from './Navigation';
import { ThemeProvider } from '../context/ThemeContext';

const { changeLanguage } = vi.hoisted(() => ({ changeLanguage: vi.fn() }));
vi.mock('react-i18next', () => ({
  useTranslation: () => ({ i18n: { language: 'en', changeLanguage } }),
}));

function renderNavigation() {
  return render(
    <BrowserRouter>
      <ThemeProvider><Navigation /></ThemeProvider>
    </BrowserRouter>
  );
}

describe('Navigation component', () => {
  beforeEach(() => {
    localStorage.clear();
    changeLanguage.mockClear();
    window.matchMedia = vi.fn().mockReturnValue({ matches: false });
  });

  it('links to the English CV download', () => {
    renderNavigation();
    const link = screen.getByRole('link', { name: 'Download CV' });
    expect(link).toHaveAttribute('href', '/cv/en.pdf');
    expect(link).toHaveAttribute('download', 'Khalid Metwaly_2026.pdf');
  });

  it('toggles the menu and closes it with Escape', () => {
    renderNavigation();
    const menu = screen.getByRole('button', { name: 'Menu' });
    const links = document.getElementById('site-links');
    expect(menu).toHaveAttribute('aria-expanded', 'false');
    fireEvent.click(menu);
    expect(menu).toHaveAttribute('aria-expanded', 'true');
    expect(links).toHaveAttribute('data-open', 'true');
    menu.focus();
    fireEvent.keyDown(menu, { key: 'Escape' });
    expect(menu).toHaveAttribute('aria-expanded', 'false');
    expect(menu).toHaveFocus();
  });

  it('provides accessible language and theme controls', () => {
    renderNavigation();
    fireEvent.click(screen.getByRole('button', { name: 'العربية' }));
    expect(changeLanguage).toHaveBeenCalledWith('ar');
    expect(localStorage.getItem('language')).toBe('ar');
    const theme = screen.getByRole('button', { name: 'Dark mode' });
    expect(theme).toHaveAttribute('aria-pressed', 'false');
    fireEvent.click(theme);
    expect(theme).toHaveAttribute('aria-pressed', 'true');
    expect(document.documentElement).toHaveClass('dark');
  });
});
