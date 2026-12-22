import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import Certifications from './Certifications';

vi.mock('react-i18next', () => ({
  useTranslation: () => ({ i18n: { language: 'en' } }),
}));

vi.mock('../components/LazyCertificateModal', () => ({
  default: ({ certificateUrl, trigger }: { certificateUrl: string; trigger: React.ReactNode }) => (
    <div data-testid="cert-modal" data-url={certificateUrl}>{trigger}</div>
  ),
}));

describe('Certifications page', () => {
  it('renders the current certifications heading and featured credentials', () => {
    render(<Certifications />);
    expect(screen.getByRole('heading', { name: 'Certifications' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Featured credentials' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Educational Leadership License' })).toBeInTheDocument();
  });

  it('provides Vercel Blob URLs for hosted certificate previews', () => {
    render(<Certifications />);
    const urls = screen.getAllByTestId('cert-modal').map(modal => modal.getAttribute('data-url'));
    expect(urls.some(url => url?.startsWith('https://yvuaka9diyhj4flq.public.blob.vercel-storage.com/'))).toBe(true);
    fireEvent.click(screen.getByRole('button', { name: 'Licences' }));
    expect(screen.getByRole('button', { name: 'Licences' })).toHaveAttribute('aria-pressed', 'true');
    expect(screen.getAllByTestId('cert-modal').length).toBeGreaterThan(0);
  });
});
