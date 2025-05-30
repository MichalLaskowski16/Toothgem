export async function getReceptas() {
  const res = await fetch(`https://localhost:7098/api/recepta`);
  if(!res.ok) throw new Error(`Nie udało się pobrać recept`);
  return res.json();
}

export async function createRecepta(receptaRequestDto) {
  const res = await fetch(`https://localhost:7098/api/recepta`, {
    method: "POST",
    headers: {"Content-Type": "application/json; charset=utf-8"},
    body: JSON.stringify({
      "data": receptaRequestDto.data,
      "lek": receptaRequestDto.lek,
      "opis": receptaRequestDto.opis,
      "pacjentid": receptaRequestDto.pacjentid,
      "pracownikid": receptaRequestDto.pracownikid,
    })
  });
  if(!res.ok) throw new Error(`Nie udało się stworzyć nowej recepty`);
  return await res.json();
}

export async function getReceptaById(id) {
  const res = await fetch(`https://localhost:7098/api/recepta/${id}`);
  if(!res.ok) throw new Error(`Nie udało się pobrać recepta o id: ${id}`);
  const data = await res.json();
  return Array.isArray(data) ? data[0] : data;
}

export async function updateReceptaById(id, receptaRequestDto) {
  const res = await fetch(`https://localhost:7098/api/recepta/${id}`, {
    method: "PUT",
    headers: {"Content-Type": "application/json; charset=utf-8"},
    body: JSON.stringify({
      "data": receptaRequestDto.data,
      "lek": receptaRequestDto.lek,
      "opis": receptaRequestDto.opis,
      "pacjentid": receptaRequestDto.pacjentid,
      "pracownikid": receptaRequestDto.pracownikid,
    })
  });
  if(!res.ok) throw new Error(`Nie udało się zaktualizować recepty o id: ${id}`);
  return await res.json();
}

export async function deleteReceptaById(id) {
  const res = await fetch(`https://localhost:7098/api/recepta/${id}`, {
    method: "DELETE",
  });
  if(!res.ok) throw new Error(`Nie udało się usunąć recepty o id: ${id}`);
  return await res.json();
}