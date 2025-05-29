export async function getMaterials(){
  const res = await fetch('https://localhost:7098/api/material');
  if(!res.ok) throw new Error('Nie udało się pobrać listy materiałów');
  return await res.json();
}

export async function getMaterialById(id) {
  const res = await fetch(`https://localhost:7098/api/material/${id}`);
  if(!res.ok) throw new Error(`Nie udało się pobrać materiału o id: ${id}`);
  const data = await res.json();
  return Array.isArray(data) ? data[0] : data;
}

export async function createMaterial(materialRequestDto) {
  const res = await fetch('https://localhost:7098/api/material', {
    method: 'POST',
    headers: { "Content-Type": "application/json; charset=utf-8" },
    body: JSON.stringify({
      "nazwa": materialRequestDto.nazwa,
      })
  });
  if(!res.ok) throw new Error('Nie udało się dodać nowego materiału');
  return await res.json();
}

export async function updateMaterial(materialRequestDto) {
  const res = await fetch(`https://localhost:7098/api/material/${id}`, {
    method: 'PUT',
    headers: { "Content-Type": "application/json; charset=utf-8" },
    body: JSON.stringify({
      "nazwa": materialRequestDto.nazwa,
      })
  });
  if(!res.ok) throw new Error(`Nie udało się zaktualizować materiału o id: ${id}`);
  return await res.json();
}

export async function deleteMaterial(id) {
  const res = await fetch(`https://localhost:7098/api/material/${id}`, {
    method: 'DELETE'
  });
  if(!res.ok) throw new Error(`Nie udało się usunąć materiału o id: ${id}`);
  return await res.json();
}

