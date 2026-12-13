// @vitest-environment jsdom
import { afterEach, expect, test, vi } from 'vitest';
import { cleanup, fireEvent, render, screen, within } from '@testing-library/react';
import Certifications from './Certifications';
import inventory from '../data/certificate-assets.json';

vi.mock('react-i18next', () => ({
  useTranslation: () => ({
    t: (key: string) => key,
    i18n: { language: 'en' },
  }),
}));

vi.mock('../components/SEO', () => ({ default: () => null }));

afterEach(cleanup);

test('38 files, no duplicate TAFL, and zoom starts at full view', async () => {
  render(<Certifications />);
  const allAssets = Object.values(inventory).flat();
  expect(new Set(allAssets.map(({ path }) => path)).size).toBe(38);
  const grid = within(screen.getByTestId('credential-grid'));
  expect(grid.getAllByRole('button', { name: /^View full size:/ })).toHaveLength(38);
  expect(grid.getAllByRole('img')).toHaveLength(38);
  expect(grid.getAllByRole('img').every(img => img.getAttribute('loading') === 'lazy')).toBe(true);
  expect(grid.getAllByRole('button', { name: /Teaching Arabic as a Foreign Language/i })).toHaveLength(1);
  const inquirers = screen.getByRole('button', { name: /Local and Global Inquirers/i });
  fireEvent.click(inquirers);
  const image = await screen.findByRole('img', { name: 'Certificate scan' });
  expect(image.getAttribute('src')).toContain('/IB%20-%20PYP/Local%20%26%20Global%20Inquirers_CAT2_2022.png');
  expect((image as HTMLImageElement).style.width).toBe('100%');
  fireEvent.click(screen.getByRole('button', { name: 'Zoom in' }));
  expect((image as HTMLImageElement).style.width).toBe('175%');
  fireEvent.error(image);
  expect(within(screen.getByRole('dialog')).getByRole('status').textContent).toBe('Certificate preview unavailable.');
});

test('filters the gallery, displays badges without a click and uses redacted licence scans', async () => {
  render(<Certifications />);
  const grid = within(screen.getByTestId('credential-grid'));
  const badges = screen.getByRole('button', { name: 'Badges' });
  fireEvent.click(badges);
  expect(badges.getAttribute('aria-pressed')).toBe('true');
  expect(grid.getAllByRole('img')).toHaveLength(3);
  expect(grid.getByRole('img', { name: /Canva Teacher Essentials Badge/ })).toBeTruthy();
  expect(screen.getByRole('status').textContent).toBe('3 items');
  fireEvent.click(screen.getByRole('button', { name: 'Licences' }));
  expect(grid.getAllByRole('img')).toHaveLength(2);
  expect(grid.getAllByRole('img').every(img => img.getAttribute('src')?.endsWith('-redacted.webp'))).toBe(true);
  fireEvent.click(grid.getByRole('button', { name: /Educational Leadership License/ }));
  expect((await screen.findByRole('img', { name: 'Certificate scan' })).getAttribute('src')).toMatch(/leader-redacted\.webp$/);
});
