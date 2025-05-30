export async function getRtg() {
  const res = await fetch(`https://localhost:7098/api/rtg`);
  if(!res.ok) throw new Error(`Nie udało się pobrać rtg`);
  return await res.json();
}

export async function createRtg(pacjentId, opisRtg, dataRtg, file) {
  const formattedDate = new Date(dataRtg).toISOString().split('T')[0];
  
  const url = `https://localhost:7098/api/rtg`;
  url.searchParams.set(["pacjentId", pacjentId],["opis", opisRtg], ["data", formattedDate]);
  const formData = new FormData();
  formData.append('file', file);

  const res = await fetch(url, {
    method: 'POST',
    body: formData
  });

  if (!res.ok) {
    throw new Error(`Nie udało się usunąć rtg o id: ${id}`);  
  }
  return await res.json();
}

export async function deleteRtgById(id) {
  const res = await fetch(`https://localhost:7098/api/rtg/${id}`,{
    method: "DELETE"
  });
  if(!res.ok) throw new Error(`Nie udało się usunąć rtg o id: ${id}`);
  return await res.json();
}