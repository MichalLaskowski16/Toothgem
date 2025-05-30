export async function getPacjents(){
  const res = await fetch(`https://localhost:7098/api/pacjent`);
  if(!res.ok) throw new Error('Nie udało się pobrać pacjentów');
  return await res.json();
}

export async function createPacjent(pacjentRequestDto) {
  const res = await fetch(`https://localhost:7098/api/pacjent`, {
    method: "POST",
    headers: { "Content-Type": "application/json; charset=utf-8" },
    body: JSON.stringify({
      "email": pacjentRequestDto.email,
      "haslo": pacjentRequestDto.haslo,
      "imie": pacjentRequestDto.imie,
      "nazwisko": pacjentRequestDto.nazwisko,
      "pesel": pacjentRequestDto.pesel,
      "telefon": pacjentRequestDto.telefon,
      "adresId": pacjentRequestDto.adresId
      })
  });
  if(!res.ok) throw new Error('Nie udało się dodać nowego pacjenta');
  return await res.json();
}

export async function updatePacjent(pacjentRequestDto) {
  const res = await fetch(`https://localhost:7098/api/pacjent/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json; charset=utf-8" },
    body: JSON.stringify({
      "email": pacjentRequestDto.email,
      "haslo": pacjentRequestDto.haslo,
      "imie": pacjentRequestDto.imie,
      "nazwisko": pacjentRequestDto.nazwisko,
      "pesel": pacjentRequestDto.pesel,
      "telefon": pacjentRequestDto.telefon,
      "adresId": pacjentRequestDto.adresId
      })
  });
  if(!res.ok) throw new Error(`Nie udało się zaktualizować pacjenta o id: ${id}`);
  return await res.json();
}

export async function getPacjentListPaginated(pageNumber, pageSize) {
  const res = await fetch(`https://localhost:7098/api/pacjent?pageNumer=${pageNumber}&pageSize=${pageSize}`);
  if(!res.ok) throw new Error('Nie udało się pobrać listy pacjentów');
  return await res.json();
}

export async function getPacjentById(id) {
  const res = await fetch(`https://localhost:7098/api/pacjent/${id}`);
  if(!res.ok) throw new Error(`Nie udało się pobrać pacjenta o id: ${id}`);
  const data = await res.json();
  return Array.isArray(data) ? data[0] : data;
}

export async function deletePacjentById(id) {
  const res = await fetch(`https://localhost:7098/api/pacjent/${id}`, {
    method: "DELETE"
  });
  if(!res.ok) throw new Error(`Nie udało się usunąć pacjenta o id: ${id}`);
  return await res.json();
}

export async function getPacjentByIdAndVisitDate(id, data){
  const url = new URL(`https://localhost:7098/api/pacjent/${id}/wizyty`);
  url.searchParams.set("data", data);

  const res = await fetch(url.toString(), {
    method: "GET",
    headers: {
      "Content-Type": "application/json; charset=utf-8"
    },
  });

  if(!res.ok) throw new Error(`Nie udało się pobrać wizyt pacjenta o id: ${id} dla daty: ${data}`);
  const data = await res.json();
  return Array.isArray(data) ? data[0] : data;
}
