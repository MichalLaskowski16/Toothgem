export async function getParagon() {
  const res = await fetch(`https://localhost:7098/api/paragon`);
  if(!res.ok) throw new Error('Nie udało się pobrać paragonów');
  return await res.json();
}

export async function createParagon(paragonDto) {
  const res = await fetch(`https://localhost:7098/api/paragon`,{
    method: "POST",
    headers: {"Content-Type": "application/json; charset=utf-8"},
    body: JSON.stringify({
      "sygnatura": paragonDto.sygnatura,
      "data": paragonDto.data,
      "kwota": paragonDto.kwota,
      "vat": paragonDto.vat,
      "wizytaid": paragonDto.wizytaid,
    })
  });
  if(!res.ok) throw new Error(`Nie udało się dodać noweg paragonu`);
  return await res.json();
}

export async function getParagonById(id) {
  const res = await fetch(`https://localhost:7098/api/paragon/${id}`);
  if(!res.ok) throw new Error(`Nie udało się pobrać paragonu o id: ${id}`);
  const data = await res.json();
  return Array.isArray(data) ? data[0] : data;
}

export async function deleteParagonById(id) {
  const res = await fetch(`https://localhost:7098/api/paragon/${id}`, {
    method: "DELETE"
  });
  if(!res.ok) throw new Error(`Nie udało się usunąć paragonu o id: ${id}`);
  return await res.json();
}