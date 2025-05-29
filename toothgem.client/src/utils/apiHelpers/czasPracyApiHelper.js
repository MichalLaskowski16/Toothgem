export async function getCzasPracys() {
  const res = await fetch('https://localhost:7098/api/czaspracy');
  if(!res.ok) throw new Error('Nie udało się pobrać listy Czasu Pracy');
  return await res.json();
}

export async function getCzasPracyById(id){
  const res = await fetch(`https://localhost:7098/api/czaspracy/${id}`);
  if(!res.ok) throw new Error(`Nie udało się pobrać Czasu Pracy o id: ${id}`);
  const data = await res.json();
  return Array.isArray(data) ? data[0] : data;
}

export async function createCzasPracy(czasPracyDto) {
  const res = await fetch(`https://localhost:7098/api/czaspracy`, {
      method: 'POST',
      headers: { "Content-Type": "application/json; charset=utf-8" },
      body: JSON.stringify({
        "pracownikId": czasPracyDto.pracownikId,
        "placowkaId": czasPracyDto.placowkaId,
        "data": czasPracyDto.data,
        "czasOd": czasPracyDto.czasOd,
        "czasDo": czasPracyDto.czasDo
        })
  });
  if(!res.ok) throw new Error('Nie udało się dodać nowego czasu pracy');
  return await res.json();
 }

 export async function updateCzasPracyById(id, czasPracyDto) {
  const res = await fetch(`https://localhost:7098/api/czaspracy/${id}`, {
    method: 'PUT',
      headers: { "Content-Type": "application/json; charset=utf-8" },
      body: JSON.stringify({
        "pracownikId": czasPracyDto.pracownikId,
        "placowkaId": czasPracyDto.placowkaId,
        "data": czasPracyDto.data,
        "czasOd": czasPracyDto.czasOd,
        "czasDo": czasPracyDto.czasDo
        })
  });
  if(!res.ok) throw new Error(`Nie udało się zaktualizować czasu pracy o id: ${id}`);
  return await res.json();
 }

 export async function deleteCzasPracy(id) {
    const res = await fetch(`https://localhost:7098/api/czaspracy/${id}`, {
      method: 'DELETE'
    });
    if(!res.ok) throw new Error(`Nie udało się usunąć czasu pracy o id: ${id}`);
    return await res.json();
 }