export async function getFakturas(){
  const res = await fetch(`https://localhost:7098/api/faktura`);
  if(!res.ok) throw new Error('Nie udało się pobrać listy faktur');
  return await res.json();
}

export async function getFakturaById(id) {
  const res = await fetch(`https://localhost:7098/api/faktura/${id}`);
  if(!res.ok) throw new Error(`Nie udało się pobrać faktury o id: ${id}`);
  const data = await res.json();
  return Array.isArray(data) ? data[0] : data;
}

export async function createFaktura(fakturaDto) {
  const res = await fetch(`https://localhost:7098/api/faktura`, {
    method: 'POST',
      headers: { "Content-Type": "application/json; charset=utf-8" },
      body: JSON.stringify({
        "sygnatura": fakturaDto.sygnatura,
        "data": fakturaDto.data,
        "kwota": fakturaDto.kwota,
        "vat": fakturaDto.vat,
        "nip": fakturaDto.nip,
        "wizytaId": fakturaDto.wizytaId
        })
  });
  if(!res.ok) throw new Error('Nie udało się dodać nowej faktury');
  return await res.json();
}

export async function deleteFaktura(id) {
  const res = await fetch(`https://localhost:7098/api/faktura/${id}`,{
    method: 'DELETE'
  });
  if(!res.ok) throw new Error(`Nie udało się usunąć faktury o id: ${id}`);
  return await res.json();
}