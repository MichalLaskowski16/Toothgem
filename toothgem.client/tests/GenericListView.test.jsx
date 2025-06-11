import React from 'react';
import { render, screen, waitFor } from '@testing-library/react';
import GenericListView from '../src/utils/GenericListView';
import { BrowserRouter } from 'react-router-dom';
import { describe, it, expect, vi } from 'vitest';

// Mock tabeli
vi.mock('../src/utils/GenericTable', () => ({
  default: ({data}) => <div data-testid="generic-table">{data?.length} rows</div>
}));

// Mock fetch
global.fetch = vi.fn(() =>
  Promise.resolve({
    ok: true,
    json: () =>
      Promise.resolve({
        results: [{ id: 1, name: 'Jan Kowalski'}, { id: 2, name: 'Anna Nowak'}],
        meta: { totalRecords: 2, totalPages: 1},
      }),
  }),
);

describe('GenericListView', () => {
  it('renders search input and table', async () => {
    render(
      <BrowserRouter>
        <GenericListView endpoint="pracownik/lekarze" columns={[]} />
      </BrowserRouter>
    );

    expect(screen.getByPlaceholderText(/input search/i)).toBeInTheDocument();

    await waitFor(() => {
      expect(screen.getByTestId('generic-table')).toHaveTextContent('2 rows');
      expect(fetch).toHaveBeenCalledWith(
        expect.stringContaining('/api/pracownik/lekarze'),
        expect.any(Object)
      );
    });
  });
});