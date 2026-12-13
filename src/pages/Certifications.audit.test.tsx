// @vitest-environment jsdom
import { afterEach, expect, test, vi } from 'vitest';
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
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
  expect(screen.getAllByRole('button', { name: /^certifications.viewCertificate:/ })).toHaveLength(38);
  expect(screen.getAllByRole('button', { name: /Teaching Arabic as a Foreign Language/i })).toHaveLength(1);
  const inquirers = screen.getByRole('button', { name: /Local and Global Inquirers/i });
  fireEvent.click(inquirers);
  const image = await screen.findByRole('img', { name: 'Certificate scan' });
  expect(image.getAttribute('src')).toContain('/IB%20-%20PYP/Local%20%26%20Global%20Inquirers_CAT2_2022.png');
  expect((image as HTMLImageElement).style.width).toBe('100%');
  fireEvent.click(screen.getByRole('button', { name: 'Zoom in' }));
  expect((image as HTMLImageElement).style.width).toBe('175%');
  fireEvent.error(image);
  expect(screen.getByRole('status').textContent).toBe('Certificate preview unavailable.');
});
