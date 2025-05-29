export async function getAddresses() {
  const res = await fetch('https://localhost:7098/adres');
  if(!res.ok) throw new Error('Nie udało się pobrać listy adresów');
  return await res.json();
 }

 export async function createAddress(ulica, nrDomu, nrMieszkania, miejscowosc) {
  const res = await fetch(`https://localhost:7098/adres`, {
      method: 'POST',
      headers: { "Content-Type": "application/json; charset=utf-8" },
      body: JSON.stringify({
        "ulica": ulica,
        "nrDomu": nrDomu,
        "nrMieszkania": nrMieszkania,
        "miejscowosc": miejscowosc
        })
  });
  if(!res.ok) throw new Error('Nie udało się dodać nowego adresu');
  return await res.json();
 }

 export async function deleteAddress(id) {
    const res = await fetch(`https://localhost:7098/adres/${id}`, {
      method: 'DELETE'
    });
    if(!res.ok) throw new Error(`Nie udało się usunąć adresu o id: ${id}`);
    return await res.json();
 }

 export async function updateAddress(id, ulica, nrDomu, nrMieszkania, miejscowosc) {
  const res = await fetch(`https://localhost:7098/adres/${id}`, {
    method: 'PUT',
    headers: {"Content-Type": "application/json; charset=utf-8"},
    body: JSON.stringify({
      "ulica": ulica,
      "nrDomu": nrDomu,
      "nrMieszkania": nrMieszkania,
      "miejscowosc": miejscowosc
    })
  });
  if(!res.ok) throw new Error(`Nie udało się zaktualizować adresu o id ${id}`);
  return await res.json();
 }