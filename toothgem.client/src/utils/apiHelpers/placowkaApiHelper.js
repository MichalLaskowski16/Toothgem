export async function getPlacowkas() {
  const res = await fetch(`https://localhost:7098/api/placowka`);
  if(!res.ok) throw new Error('Nie udało się pobrać placówek');
  return await res.json();
}

export async function createPlacowka(placowkaRequestDto) {
  const res = await fetch(`https://localhost:7098/api/placowka`, {
    method: "POST",
    headers: {"Content-Type": "application/json; charset=utf-8"},
    body: JSON.stringify({
      "nazwa": placowkaRequestDto.nazwa,
    })
  });
  if(!res.ok) throw new Error('Nie udało się stworzyć nowej placówki');
  return await res.json();
}

export async function getPlacowkaById(id) {
  const res = await fetch(`https://localhost:7098/api/placowka/${id}`);
  if(!res.ok) throw new Error(`Nie udało się pobrać placówki o id: ${id}`);
  const data = await res.json();
  return Array.isArray(data) ? data[0] : data;
}

export async function deletePlacowkaById(id) {
  const res = await fetch(`https://localhost:7098/api/placowka/${id}`, {
    method: "DELETE"
  });
  if(!res.ok) throw new Error(`Nie udało się usunąć placówki o id: ${id}`);
  return await res.json();
}

export async function updatePlacowkaById(id, placowkaRequestDto) {
  const res = await fetch(`https://localhost:7098/api/placowka/${id}`, {
    method: "PUT",
    headers: {"Content-Type": "application/json; charset=utf-8"},
    body: JSON.stringify({
      "nazwa": placowkaRequestDto.nazwa,
    })
  });
  if(!res.ok) throw new Error(`Nie udało się zaktualizować placówki o id: ${id}`);
  return await res.json();
}