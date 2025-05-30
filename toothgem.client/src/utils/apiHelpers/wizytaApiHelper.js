export async function getWizyty(){
  const res = await fetch(`https://localhost:7098/api/wizyta`);
  if(!res.ok) throw new Error(`Nie udało się pobrać wizyt`);
  return res.json();
}

export async function createWizyta(wizytaRequestDto){
  const res = await fetch(`https://localhost:7098/api/wizyta`, {
    method: "POST",
    headers: {"Content-Type": "application/json; charset=utf-8"},
    body: JSON.stringify({
      "data": wizytaRequestDto.data,
      "godzinaod": wizytaRequestDto.godzinaod,
      "godzinado": wizytaRequestDto.godzinado,
      "pacjentid": wizytaRequestDto.pacjentid,
      "pracownikid": wizytaRequestDto.pracownikid,
      "placowkaid": wizytaRequestDto.placowkaid,
      "status": wizytaRequestDto.status,
      "opis": wizytaRequestDto.opis
    })
  });
  if(!res.ok) throw new Error(`Nie udało się stworzyć nowej wizyty`);
  return await res.json();
}

export async function getWizytaById(id) {
  const res = await fetch(`https://localhost:7098/api/wizyta/${id}`);
  if(!res.ok) throw new Error(`Nie udało się pobrać wizyty o id: ${id}`);
  const data = await res.json();
  return Array.isArray(data) ? data[0] : data;
}

export async function deleteWizytaById(id) {
  const res = await fetch(`https://localhost:7098/api/wizyta/${id}`, {
    method: "DELETE",
  });
  if(!res.ok) throw new Error(`Nie udało się usunąć wizyty o id: ${id}`);
  return await res.json();
}

export async function updateWizytaById(id, wizytaRequestDto) {
  const res = await fetch(`https://localhost:7098/api/wizyta/${id}`, {
    method: "PUT",
    headers: {"Content-Type": "application/json; charset=utf-8"},
    body: JSON.stringify({
      "data": wizytaRequestDto.data,
      "godzinaod": wizytaRequestDto.godzinaod,
      "godzinado": wizytaRequestDto.godzinado,
      "pacjentid": wizytaRequestDto.pacjentid,
      "pracownikid": wizytaRequestDto.pracownikid,
      "placowkaid": wizytaRequestDto.placowkaid,
      "status": wizytaRequestDto.status,
      "opis": wizytaRequestDto.opis
    })
  });
  if(!res.ok) throw new Error(`Nie udało się zaktualizować wizyty o id: ${id}`);
  return await res.json();
}