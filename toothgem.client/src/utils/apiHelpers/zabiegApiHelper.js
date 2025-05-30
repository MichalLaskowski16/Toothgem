export async function getZabiegs() {
  const res = await fetch(`https://localhost:7098/api/zabieg`);
  if(!res.ok) throw new Error(`Nie udało się pobrać zabiegów`);
  return res.json();
}

export async function createZabieg(zabiegRequestDto) {
  const res = await fetch(`https://localhost:7098/api/zabieg`, {
    method: "POST",
    headers: {"Content-Type": "application/json; charset=utf-8"},
    body: JSON.stringify({
      "nazwa": zabiegRequestDto.nazwa,
      "cena": zabiegRequestDto.cena,
      "opis": zabiegRequestDto.opis,
    })
  });
  if(!res.ok) throw new Error(`Nie udało się stworzyć nowego zabiegu`);
  return await res.json();
}

export async function getZabiegById(id) {
  const res = await fetch(`https://localhost:7098/api/zabieg/${id}`);
  if(!res.ok) throw new Error(`Nie udało się pobrać zabiegu o id: ${id}`);
  const data = await res.json();
  return Array.isArray(data) ? data[0] : data;
}

export async function updateZabiegById(id, zabiegRequestDto) {
  const res = await fetch(`https://localhost:7098/api/zabieg/${id}`, {
    method: "PUT",
    headers: {"Content-Type": "application/json; charset=utf-8"},
    body: JSON.stringify({
      "nazwa": zabiegRequestDto.nazwa,
      "cena": zabiegRequestDto.cena,
      "opis": zabiegRequestDto.opis,
    })
  });
  if(!res.ok) throw new Error(`Nie udało się zaktualizować zabiegu o id: ${id}`);
  return await res.json();
}

export async function deleteZabiegById(id) {
  const res = await fetch(`https://localhost:7098/api/zabieg/${id}`, {
    method: "DELETE",
  });
  if(!res.ok) throw new Error(`Nie udało się usunąć zabiegu o id: ${id}`);
  return await res.json();
}