export async function getSpecjalizacje(){
  const res = await fetch(`https://localhost:7098/api/specjalizacje`);
  if(!res.ok) throw new Error(`Nie udało się pobrać recept`);
  return res.json();
}

export async function createSpecjalizacja(specjalizacjaRequestDto){
  const res = await fetch(`https://localhost:7098/api/specjalizacje`, {
    method: "POST",
    headers: {"Content-Type": "application/json; charset=utf-8"},
    body: JSON.stringify({
      "nazwa": specjalizacjaRequestDto.nazwa,
    })
  });
  if(!res.ok) throw new Error(`Nie udało się stworzyć nowej specjalizacji`);
  return await res.json();
}

export async function getSpecjalizacjaById(id) {
  const res = await fetch(`https://localhost:7098/api/specjalizacje/${id}`);
  if(!res.ok) throw new Error(`Nie udało się pobrać specjalizacji o id: ${id}`);
  const data = await res.json();
  return Array.isArray(data) ? data[0] : data;
}

export async function deleteSpecjalizacjaById(id) {
  const res = await fetch(`https://localhost:7098/api/specjalizacje/${id}`, {
    method: "DELETE",
  });
  if(!res.ok) throw new Error(`Nie udało się usunąć specjalizacji o id: ${id}`);
  return await res.json();
}

export async function updateSpecjalizacjaById(id, specjalizacjaRequestDto) {
  const res = await fetch(`https://localhost:7098/api/specjalizacje/${id}`, {
    method: "PUT",
    headers: {"Content-Type": "application/json; charset=utf-8"},
    body: JSON.stringify({
      "nazwa": specjalizacjaRequestDto.nazwa,
    })
  });
  if(!res.ok) throw new Error(`Nie udało się zaktualizować specjalizacji o id: ${id}`);
  return await res.json();
}