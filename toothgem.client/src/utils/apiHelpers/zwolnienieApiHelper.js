export async function getZwolnienie() {
  const res = await fetch(`https://localhost:7098/api/zwolnienie`);
  if(!res.ok) throw new Error(`Nie udało się pobrać zwolnienie`);
  return res.json();
}

export async function createZwolnienie(zwolnienieRequestDto) {
  const res = await fetch(`https://localhost:7098/api/zabieg`, {
    method: "POST",
    headers: {"Content-Type": "application/json; charset=utf-8"},
    body: JSON.stringify({
      "datawystawienia": zwolnienieRequestDto.datawystawienia,
      "dataod": zwolnienieRequestDto.dataod,
      "datado": zwolnienieRequestDto.datado,
      "opis": zwolnienieRequestDto.opis,
      "pacjentid": zwolnienieRequestDto.pacjentid,
      "pracownikid": zwolnienieRequestDto.pracownikid,
    })
  });
  if(!res.ok) throw new Error(`Nie udało się stworzyć nowego zwolnienia`);
  return await res.json();
}

export async function getZwolnienieById(id) {
  const res = await fetch(`https://localhost:7098/api/zwolnienie/${id}`);
  if(!res.ok) throw new Error(`Nie udało się pobrać zwolnienia o id: ${id}`);
  const data = await res.json();
  return Array.isArray(data) ? data[0] : data;
}

export async function updateZwolnienieById(id, zwolnienieRequestDto) {
  const res = await fetch(`https://localhost:7098/api/zwolnienie/${id}`, {
    method: "PUT",
    headers: {"Content-Type": "application/json; charset=utf-8"},
    body: JSON.stringify({
      "datawystawienia": zwolnienieRequestDto.datawystawienia,
      "dataod": zwolnienieRequestDto.dataod,
      "datado": zwolnienieRequestDto.datado,
      "opis": zwolnienieRequestDto.opis,
      "pacjentid": zwolnienieRequestDto.pacjentid,
      "pracownikid": zwolnienieRequestDto.pracownikid,
    })
  });
  if(!res.ok) throw new Error(`Nie udało się zaktualizować zwolnienia o id: ${id}`);
  return await res.json();
}

export async function deleteZwolnienieById(id) {
  const res = await fetch(`https://localhost:7098/api/zwolnienie/${id}`, {
    method: "DELETE",
  });
  if(!res.ok) throw new Error(`Nie udało się usunąć zwolnienia o id: ${id}`);
  return await res.json();
}