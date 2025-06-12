import React from "react";
import { render, screen, waitFor } from '@testing-library/react';
import { describe, it, vi, expect, beforeEach } from "vitest";
import { BrowserRouter } from "react-router-dom";
import Kalendarz from '../src/Kalendarz';
import { IoMdAdd } from "react-icons/io";
import { wait } from "@testing-library/user-event/dist/cjs/utils/index.js";
import userEvent from "@testing-library/user-event";

vi.mock('react-icons/io', () => ({
  IoMdAdd: () => <span>AddIcon</span>
}));

// Mock fetch pacjenta and czasPracy
beforeEach(() => {
  vi.stubGlobal('fetch', vi.fn((url) => {

    if(url.includes('pacjent')) {
      return Promise.resolve({
          json: () => Promise.resolve([{ id: 1, imie: 'Jan', nazwisko: 'Kowalski'}])
      });
    }

    if (url.includes('czasPracy')) {
      return Promise.resolve({
        json: () => Promise.resolve([])
      });
    }

    return Promise.resolve({
      json: () => Promise.resolve({ results: [{ id: 2, imie: 'Anna', nazwisko: 'Nowak'}]})
    });
  }));
});

// Checks if text 'Typ wyszukiwania', radio button Pacjent and radio button Lekarz are available in the site
describe('Kalendarz', () => {
  it('sprawdzenie wyświetlania element interfejsu umożliwające wybór typu wyszukiwania – przyciski radio dla pacjenta i lekarza oraz etykietę "Typ wyszukiwania"', async () => {
    render(
      <BrowserRouter>
        <Kalendarz />
      </BrowserRouter>
    );

    await waitFor(() => {
      expect(screen.getByText('Typ wyszukiwania')).toBeInTheDocument();
      expect(screen.getByRole('radio', { name: /Pacjent/i })).toBeInTheDocument();
      expect(screen.getByRole('radio', { name: /Lekarz/i })).toBeInTheDocument();
    });
  });
});

// Mocks 
beforeEach(() => {
  global.fetch = vi.fn((url) => {
    if (url.includes('/pacjent')) {
      return Promise.resolve({
        ok: true,
        json: () => Promise.resolve({ results: [{ id: 1, imie: 'Jan', nazwisko: 'Kowalski'}]})
      });
    } else if (url.includes('/pracownik') && !url.includes('/api/pracownik/2')) {
      return Promise.resolve({
        ok: true,
        json: () => Promise.resolve({ results: [{ id: 2, imie: 'Anna', nazwisko: 'Nowak'}]})
      });
    } else if (url.includes('/czasPracy')) {
      return Promise.resolve({
        ok: true,
        json: () => Promise.resolve([]),
      });
    } else if(url.includes('/api/pracownik/2')) {
      return Promise.resolve({
        ok: true,
        json: () => Promise.resolve({ wizyty: []}),
      });
    }

    return Promise.resolve({ ok: true, json: () => Promise.resolve({})});
  });
});

describe('Kalendarz', () => {
  it('pozwala wybrać lekarza i kliknąć "Wyszukaj"', async () => {
    render(
      <BrowserRouter>
        <Kalendarz />
      </BrowserRouter>
      
    );

    // Kliknij radio "Lekarz"
    const lekarzButton = await screen.findByText(/lekarz/i);
    await userEvent.click(lekarzButton);

    // oczekiwanie aż select się pojawi
    const select = await screen.findByRole('combobox');
    await userEvent.click(select);

    // oczekiwanie aż opcje się załadują i kliknij jedną
    const option = await screen.findByText(/Anna Nowak/i);
    await userEvent.click(option);

    // kliknij wyszukaj
    const searchButton = await screen.findByRole('button', { name: /wyszukaj/i });
    await userEvent.click(searchButton);

    await waitFor(() => {
      const wasCalled = fetch.mock.calls.some(
        ([url]) => url.includes('/api/pracownik/2')
      );
      expect(wasCalled).toBe(true);
    });
  });
});

