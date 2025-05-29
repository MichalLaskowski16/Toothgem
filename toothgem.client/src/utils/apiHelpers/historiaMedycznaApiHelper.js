export async function createHistoriaMedyczna(historiaMedycznaDto) {
  const res = await fetch(`https://localhost:7098/api/historiamedyczna`, {
    method: 'POST',
    headers: { "Content-Type": "application/json; charset=utf-8" },
    body: JSON.stringify({
      "opis": historiaMedycznaDto.opis,
      "wizytaId": historiaMedycznaDto.wizytaId,
      "zabId": historiaMedycznaDto.zabId
      })
  });
  if(!res.ok) throw new Error(`Nie udało się dodać nowej historii medycznej`);
  return await res.json();
}

export async function deleteHistoriaMedycznaById(id) {
  const res = await fetch(`https://localhost:7098/api/historiamedyczna/${id}`, {
    method: 'DELETE'
  });
  if(!res.ok) throw new Error(`Nie udało się usunąć historii medycznej o id: ${id}`);
  return await res.json();
}