
import React from 'react';
import { render, screen, waitFor } from '@testing-library/react';
import GenericListView from '../src/utils/GenericListView';
import { BrowserRouter } from 'react-router-dom';
import { describe, it, expect, vi } from 'vitest';


vi.mock('../src/utils/GenericTable', () => ({
  default: ({data}) => <div data-testid="generic-table">{data?.length} rows</div>
}));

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
  it('sprawdzenie wyświetlania elementów interfejsu użytkownika - etykietę "Wyszukiwana fraza" oraz tabelę z danymi lekarza', async () => {
    render(
      <BrowserRouter>
        <GenericListView endpoint="pracownik/lekarze" columns={[]} />
      </BrowserRouter>
    );

    expect(screen.getByPlaceholderText(/wyszukiwana fraza/i)).toBeInTheDocument();

    await waitFor(() => {
      expect(screen.getByTestId('generic-table')).toHaveTextContent('2 rows');
      const url = new URL(fetch.mock.calls[0][0]);
      const [calledUrl] = fetch.mock.calls[0];
      expect(calledUrl).toContain('/api/pracownik/lekarze');
    });
  });
});