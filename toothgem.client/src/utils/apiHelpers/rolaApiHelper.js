export async function getRolas() {
  const res = await fetch(`https://localhost:7098/rola`);
  if(!res.ok) throw new Error(`Nie udało się pobrać ról`);
  return await res.json();
}

export async function createRola(nazwaRoli) {
  const res = await fetch(`https://localhost:7098/rola`, {
    method:"POST",
    headers: {"Content-Type": "application/json; charset=utf-8"},
    body: 
      JSON.stringify({
        nazwa: nazwaRoli
      })
  });
  if(!res.ok) throw new Error(`Nie udało się dodać roli`);
  return await res.json();
}

export async function deleteRolaById(id) {
  const res = await fetch(`https://localhost:7098/rola/${id}`,{
    method: "DELETE"
  });
  if(!res.ok) throw new Error(`Nie udało się usunąć roli o id: ${id}`);
  return await res.json();
}