export async function fetchPacjentById(id) {
  const res = await fetch(`https://localhost:7098/api/pacjent/${id}`);
  if (!res.ok) throw new Error("Nie udało się pobrać pacjenta");
  return await res.json();
}

export async function fetchPracownikById(id) {
  const res = await fetch(`https://localhost:7098/api/pracownik/${id}`);
  if (!res.ok) throw new Error("Nie udało się pobrać pracownika");
  return await res.json();
}

export async function fetchReceptaById(id) {
  const res = await fetch(`https://localhost:7098/api/recepta/${id}`);
  if (!res.ok) throw new Error(`Nie udało się pobrać recepty o id ${id}`);
  const data = await res.json();
  return Array.isArray(data) ? data[0] : data;
}


export async function fetchReceptas() {
  const res = await fetch('https://localhost:7098/api/recepta');
  if (!res.ok) throw new Error('Nie udało się pobrać listy recept');
  return await res.json();
}
