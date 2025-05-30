export async function getPracowniks() {
  const res = await fetch(`https://localhost:7098/api/pracownik`);
  if(!res.ok) throw new Error(`Nie udało się pobrać pracowników`);
  return await res.json();
}

export async function createPracownik(pracownikRequestDto) {
  const res = await fetch(`https://localhost:7098/api/pracownik`, {
    method: "POST",
    headers: {"Content-Type": "application/json; charset=utf-8"},
    body: JSON.stringify({
      "email": pracownikRequestDto.email,
      "haslo": pracownikRequestDto.haslo,
      "imie": pracownikRequestDto.imie,
      "nazwisko": pracownikRequestDto.nazwisko,
      "pesel": pracownikRequestDto.pesel,
      "telefon": pracownikRequestDto.telefon,
      "zarobki": pracownikRequestDto.zarobki,
      "adresid": pracownikRequestDto.adresid,
      "rolaid": pracownikRequestDto.rolaid,
      "specjalizacjaids": pracownikRequestDto.specjalizacjaids,
    })
  });
  if(!res.ok) throw new Error(`Nie udało się stworzyć nowego pracownika`);
  return await res.json();
}

export async function getPracownikById(id) {
  const res = await fetch(`https://localhost:7098/api/pracownik/${id}`);
  if(!res.ok) throw new Error(`Nie udało się pobrać pracownika o id: ${id}`);
  const data = await res.json();
  return Array.isArray(data) ? data[0] : data;
}

export async function updatePracownikById(id, pracownikRequestDto) {
  const res = await fetch(`https://localhost:7098/api/pracownik/${id}`, {
    method: "PUT",
    headers: {"Content-Type": "application/json; charset=utf-8"},
    body: JSON.stringify({
      "email": pracownikRequestDto.email,
      "haslo": pracownikRequestDto.haslo,
      "imie": pracownikRequestDto.imie,
      "nazwisko": pracownikRequestDto.nazwisko,
      "pesel": pracownikRequestDto.pesel,
      "telefon": pracownikRequestDto.telefon,
      "zarobki": pracownikRequestDto.zarobki,
      "adresid": pracownikRequestDto.adresid,
      "rolaid": pracownikRequestDto.rolaid,
      "specjalizacjaids": pracownikRequestDto.specjalizacjaids,
    })
  });
  if(!res.ok) throw new Error(`Nie udało się zaktualizować pracownika o id: ${id}`);
  return await res.json();
}

export async function deletePracownikById(id) {
  const res = await fetch(`https://localhost:7098/api/pracownik/${id}`, {
    method: "DELETE",
  });
  if(!res.ok) throw new Error(`Nie udało się usunąć pracownika o id ${id}`);
  return await res.json();
}

export async function getPracownikByIdAndVisitDate(id, data) {
  const url = new URL(`https://localhost:7098/api/pracownik/${id}/wizyty`);
  url.searchParams.set("data", data);
  const res = await fetch(url.toString(), {
    method: "GET",
    headers: {
      "Content-Type": "application/json; charset=utf-8"
    },
  });

  if(!res.ok) throw new Error(`Nie udało się pobrać wizyt pracownika o id: ${id} dla daty: ${data}`);
  const data = await res.json();
  return Array.isArray(data) ? data[0] : data;
}

export async function getLekarze() {
  const res = await fetch(`https://localhost:7098/api/pracownik/lekarze`);
  if(!res.ok) throw new Error(`Nie udało się pobrać lekarzy`);
  return await res.json();
}

export async function deleteLekarzById(id) {
  const res = await fetch(`https://localhost:7098/api/pracownik/lekarze/${id}`, {
    method: "DELETE",
  });
  if(!res.ok) throw new Error(`Nie udało się usunąć lekarza o id ${id}`);
  return await res.json();
}

export async function addSpecjalizacjaToLekarz(lekarzId, specjalizacjaId) {
  const res = await fetch(`https://localhost:7098/api/pracownik/${lekarzId}/specjalizacje`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({ specjalizacjaId})
  });
  if(!res.ok) throw new Error(`Nie udało się przypisać specjalizacji od id: ${specjalizacjaId} u lekarza o id: ${lekarzId}`);
  return await res.json();
}

export async function removeSpecjalizacjaFromLekarz(lekarzId, specjalizacjaId) {
  const res = await fetch(`https://localhost:7098/api/pracownik/${lekarzId}/specjalizacje/${specjalizacjaId}`, {
    method: 'DELETE'
  });
  if(!res.ok) throw new Error(`Nie udało się usunąć specjalizacji o id: ${specjalizacjaId} u lekarza o id: ${id}`);
  return await res.json();
}